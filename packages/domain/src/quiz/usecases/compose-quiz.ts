import { chooseBankSlots } from "../entities/choose-bank-slots.ts";
import type { QuizRepository } from "../repositories/quiz-repository.ts";
import type { Composition } from "../types.ts";

/** Today in Paris, `YYYY-MM-DD` (the `en-CA` locale formats dates that way). */
export function todayInParis(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Paris" }).format(now);
}

/**
 * Creates a new quiz for the user from the bank, choosing its questions with chooseBankSlots.
 * `null` when the user already has a quiz generating (one at a time).
 */
export function composeQuiz(
  quizzes: QuizRepository,
  userId: string,
  random: () => number = Math.random,
  now: Date = new Date(),
): Promise<Composition | null> {
  return quizzes.compose(userId, todayInParis(now), (candidates) => chooseBankSlots(candidates, random));
}
