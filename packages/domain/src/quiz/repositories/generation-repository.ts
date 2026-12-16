import type { GeneratedQuestion, GenerationFailure, Slot } from "../types.ts";

/** The generations of quizzes. Each method is one atomic operation. */
export interface GenerationRepository {
  /**
   * Per slot, in the same order, the statements the bank already holds for its domain and level,
   * newest first, at most `perSlot` each. Refused questions are left out.
   */
  statementsInBank(slots: readonly Slot[], perSlot: number): Promise<string[][]>;
  /**
   * Adds the generated questions to the bank and to the quiz's free slots, in order, and marks
   * the quiz ready: all or nothing.
   */
  complete(quizId: string, generated: GeneratedQuestion[]): Promise<void>;
  /** Adds verified questions to the bank only (their quiz failed, but they were paid for). */
  keepInBank(generated: GeneratedQuestion[]): Promise<void>;
  /** Marks a quiz still generating as failed, with its reason. */
  fail(quizId: string, reason: GenerationFailure): Promise<void>;
  /** At startup: generations still running belong to a process that is gone. How many. */
  markInterrupted(): Promise<number>;
}
