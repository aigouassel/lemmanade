import type { Level } from "../curriculum.ts";
import type { BankCandidate, Composition } from "./composition.ts";
import type { QuizPage, QuizUnavailable, RegistryEntry } from "./quiz.ts";

/**
 * A user's quizzes. Each method is one atomic operation: the aggregate's boundary is the
 * transaction's boundary, so the domain never opens a transaction itself.
 */
export interface QuizRepository {
  /**
   * Creates a quiz dated `date` from bank questions the user has never seen, chosen by
   * `choose` among one random candidate per level and domain. Complete, it is ready at once
   * and its questions are marked seen; otherwise it is generating, with its bank questions in
   * their slots. One composition at a time per user. `null` when a quiz is already generating.
   */
  compose(
    userId: string,
    date: string,
    choose: (candidates: BankCandidate[]) => ReadonlyMap<Level, BankCandidate>,
  ): Promise<Composition | null>;
  /** The user's registry, newest first. */
  listRegistry(userId: string): Promise<RegistryEntry[]>;
  /** One quiz of the user as the registry shows it (it must exist). */
  summary(userId: string, quizId: string): Promise<RegistryEntry>;
  /** A ready quiz with its questions and the user's answers, solutions per `revealsSolution`. */
  page(userId: string, quizId: string): Promise<QuizPage | QuizUnavailable>;
  /**
   * Saves the user's answer to a question. A changed answer loses its grading and any
   * correction running or failed on the old text; the same text again keeps all of it.
   */
  saveAnswer(userId: string, quizId: string, position: number, content: string): Promise<QuizUnavailable | "saved">;
  /** Removes a failed quiz of the user. A quiz with questions keeps its history: "not_removable". */
  removeFailed(userId: string, quizId: string): Promise<"removed" | "not_removable" | "not_found">;
}
