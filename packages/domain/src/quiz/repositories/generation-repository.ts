import type { Domain } from "../../curriculum.ts";
import type { GeneratedQuestion, GenerationFailure, Slot } from "../types.ts";

/** The generations of quizzes. Each method is one atomic operation. */
export interface GenerationRepository {
  /** The domains already in the quiz (its questions taken from the bank). */
  domainsInQuiz(quizId: string): Promise<Domain[]>;
  /**
   * Per slot (keyed by its domain), the statements the bank already holds for that domain and
   * level, newest first, at most `perSlot` each. Refused questions are left out.
   */
  statementsInBank(slots: readonly Slot[], perSlot: number): Promise<Map<Domain, string[]>>;
  /** Adds the generated questions to the bank and to their slots, and marks the quiz ready: all or nothing. */
  complete(quizId: string, generated: GeneratedQuestion[]): Promise<void>;
  /** Adds verified questions to the bank only (their quiz failed, but they were paid for). */
  keepInBank(generated: GeneratedQuestion[]): Promise<void>;
  /** Marks a quiz still generating as failed, with its reason. */
  fail(quizId: string, reason: GenerationFailure): Promise<void>;
  /** At startup: generations still running belong to a process that is gone. How many. */
  markInterrupted(): Promise<number>;
}
