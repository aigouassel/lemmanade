import type { QuizRepository } from "../repositories/quiz-repository.ts";
import type { DiscoveryQuiz } from "../types.ts";
import { solutionOf } from "./read-quiz.ts";

/** The ready quiz with this slug, for discovery; `null`: no such ready quiz. */
export async function discoveryQuiz(quizzes: QuizRepository, slug: string): Promise<DiscoveryQuiz | null> {
  const quiz = await quizzes.findBySlug(slug);
  if (!quiz || !quiz.isReady) return null;
  const { title, date, slots } = quiz.format();
  return {
    title,
    slug,
    date,
    questions: slots.map(({ position, question }) => ({
      id: question.id,
      position,
      domain: question.domain,
      level: question.level,
      statement: question.statement,
      reveal: solutionOf(question),
    })),
  };
}
