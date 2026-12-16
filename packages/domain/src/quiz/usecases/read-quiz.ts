import type { Quiz } from "../entities/quiz.ts";
import type { QuizRepository } from "../repositories/quiz-repository.ts";
import type { QuestionFormat } from "../entities/question.ts";
import type { PublicQuizPage, QuestionPage, QuizPage, QuizPageBySlug, QuizUnavailable, Solution } from "../types.ts";

/** The solution of a question, as a page carries it beside the statement. */
export function solutionOf({ solution, explanation, references }: QuestionFormat): Solution {
  return { solution, explanation, references };
}

/** The quiz's page for its owner: its questions, their solutions and what it cost. */
export async function readQuiz(quizzes: QuizRepository, userId: string, quizId: string): Promise<QuizPage | QuizUnavailable> {
  const quiz = await quizzes.findById(userId, quizId);
  if (!quiz) return "not_found";
  if (!quiz.isReady) return "not_ready";
  return ownerPage(quizzes, quiz);
}

/**
 * A quiz found by its slug (its shared URL), as `viewerId` may see it: the full page for its
 * owner (with its cost), the questions and their solutions for anyone else, signed in or not (`null`).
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

/** The questions and their solutions: not what the quiz cost its owner. */
export function publicPage(quiz: Quiz): PublicQuizPage {
  const { title, slug, date, slots } = quiz.format();
  return { title, slug, date, questions: slots.map(questionPage) };
}

/** A slot as a page shows it: the statement and the solution. */
function questionPage({ position, question }: { position: number; question: QuestionFormat }): QuestionPage {
  const { id, domain, level, statement } = question;
  return { id, position, domain, level, statement, reveal: solutionOf(question) };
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
    questions: slots.map(questionPage),
  };
}
