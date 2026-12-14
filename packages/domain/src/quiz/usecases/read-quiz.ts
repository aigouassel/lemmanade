import type { Quiz } from "../entities/quiz.ts";
import type { QuizRepository } from "../repositories/quiz-repository.ts";
import type { PublicQuizPage, QuizPage, QuizPageBySlug, QuizUnavailable } from "../types.ts";

/** The quiz's page for its owner: its questions, their answers, the solutions they unlock. */
export async function readQuiz(quizzes: QuizRepository, userId: string, quizId: string): Promise<QuizPage | QuizUnavailable> {
  const quiz = await quizzes.findById(userId, quizId);
  if (!quiz) return "not_found";
  if (!quiz.isReady) return "not_ready";
  return ownerPage(quizzes, quiz);
}

/**
 * A quiz found by its slug (its shared URL), as `viewerId` may see it: the full page for its
 * owner, statements only for anyone else, signed in or not (`null`).
 */
export async function readQuizBySlug(
  quizzes: QuizRepository,
  viewerId: string | null,
  slug: string,
): Promise<QuizPageBySlug | QuizUnavailable> {
  const quiz = await quizzes.findBySlug(slug);
  if (!quiz) return "not_found";
  if (!quiz.isReady) return "not_ready";
  return quiz.isOwnedBy(viewerId) ? { access: "owner", quiz: await ownerPage(quizzes, quiz) } : { access: "public", quiz: publicPage(quiz) };
}

/** Statements only: no answer, no solution. */
export function publicPage(quiz: Quiz): PublicQuizPage {
  const { title, slug, date, slots } = quiz.format();
  return {
    title,
    slug,
    date,
    questions: slots.map(({ position, question }) => ({
      position,
      domain: question.domain,
      level: question.level,
      statement: question.statement,
    })),
  };
}

async function ownerPage(quizzes: QuizRepository, quiz: Quiz): Promise<QuizPage> {
  const { id, title, slug, date, slots } = quiz.format();
  return {
    id,
    title,
    slug,
    date,
    usage: await quizzes.usage(id),
    fromBank: slots.filter((s) => s.fromBank).length,
    questions: slots.map(({ position, question, answer }) => ({
      position,
      domain: question.domain,
      level: question.level,
      statement: question.statement,
      answer,
      reveal: quiz.solutionAt(position),
    })),
  };
}
