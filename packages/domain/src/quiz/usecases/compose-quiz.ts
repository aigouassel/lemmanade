import { planQuiz } from "../entities/plan-quiz.ts";
import type { QuizRepository } from "../repositories/quiz-repository.ts";
import type { Composition } from "../types.ts";
import type { QuizCriteria } from "../value-objects/quiz-criteria.ts";

/** Today in Paris, `YYYY-MM-DD` (the `en-CA` locale formats dates that way). */
export function todayInParis(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Paris" }).format(now);
}

/**
 * Creates a new quiz for the user on the criteria, planned with planQuiz: from the bank as much
 * as possible, the rest left to generate. `null` when the user already has a quiz generating
 * (one at a time).
 */
export function composeQuiz(
  quizzes: QuizRepository,
  userId: string,
  criteria: QuizCriteria,
  random: () => number = Math.random,
  now: Date = new Date(),
): Promise<Composition | null> {
  return quizzes.compose(userId, todayInParis(now), criteria, (candidates) => planQuiz(candidates, criteria, random));
}
