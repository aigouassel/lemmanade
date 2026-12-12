import type { Level } from "../curriculum.ts";
import type { BankCandidate, Composition } from "./composition.ts";
import type { QuizUsage, RegistryEntry } from "./projections.ts";
import type { AnswerDecision, Quiz } from "./quiz.ts";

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
  /** The user's quiz with its questions and answers; `null`: no such quiz for this user. */
  findById(userId: string, quizId: string): Promise<Quiz | null>;
  /** Any user's quiz by its slug; `null`: no such quiz. */
  findBySlug(slug: string): Promise<Quiz | null>;
  /** The slug of a ready quiz drawn at random among everyone's; `null`: none yet. */
  randomReadySlug(): Promise<string | null>;
  /** What Claude calls cost the quiz, all tasks together; `null`: no call recorded. */
  usage(quizId: string): Promise<QuizUsage | null>;
  /**
   * Stores the answer the quiz decided on, only if the stored one is still `previous` (a
   * concurrent request may have changed it since it was read). Whether it was stored.
   */
  saveAnswer(quizId: string, position: number, decision: AnswerDecision): Promise<boolean>;
  /** Removes a quiz that is removable (failed). Whether it was removed. */
  remove(quiz: Quiz): Promise<boolean>;
}
