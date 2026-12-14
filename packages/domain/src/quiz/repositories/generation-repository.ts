import type { Domain } from "../../curriculum.ts";
import type { GeneratedQuestion, GenerationFailure } from "../types.ts";

/** The generations of quizzes. Each method is one atomic operation. */
export interface GenerationRepository {
  /** The domains already in the quiz (from the bank), and when the user last saw each domain. */
  context(userId: string, quizId: string): Promise<{ inQuiz: Domain[]; lastUsed: Map<Domain, Date> }>;
  /** Per domain, the statements this user saw most recently, at most `perDomain` each. */
  alreadyAsked(userId: string, domains: Domain[], perDomain: number): Promise<Map<Domain, string[]>>;
  /**
   * Adds the generated questions to the bank and to their slots, marks every question of the
   * quiz seen (those from the bank included) and the quiz ready: all or nothing.
   */
  complete(userId: string, quizId: string, generated: GeneratedQuestion[]): Promise<void>;
  /** Adds verified questions to the bank only (their quiz failed, but they were paid for). */
  keepInBank(generated: GeneratedQuestion[]): Promise<void>;
  /** Marks a quiz still generating as failed, with its reason. */
  fail(quizId: string, reason: GenerationFailure): Promise<void>;
  /** At startup: generations still running belong to a process that is gone. How many. */
  markInterrupted(): Promise<number>;
}
