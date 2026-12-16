import type { BankRepository } from "../repositories/bank-repository.ts";
import type { Exercise, ExerciseSummary } from "../types.ts";

/**
 * A bank question read as an exercise: its statement, its solution and its notions, public.
 * Only a verified question is one: a pending or refused question is never shown. `null`: no
 * such exercise.
 */
export async function readExercise(bank: BankRepository, questionId: string): Promise<Exercise | null> {
  const found = await bank.find(questionId);
  if (!found || found.status !== "verified") return null;
  return { ...found.question.format(), notions: found.notions };
}

/** Every exercise of the bank: its verified questions, and no other. */
export function listExercises(bank: BankRepository): Promise<ExerciseSummary[]> {
  return bank.list("verified");
}
