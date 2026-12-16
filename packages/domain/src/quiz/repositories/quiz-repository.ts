import type { QuizPlan } from "../entities/plan-quiz.ts";
import type { Quiz } from "../entities/quiz.ts";
import type { QuizCriteria } from "../value-objects/quiz-criteria.ts";
import type { AnswerDecision, BankCandidate, Composition, QuizUsage, RegistryEntry } from "../types.ts";

/**
 * A user's quizzes. Each method is one atomic operation: the aggregate's boundary is the
 * transaction's boundary, so the domain never opens a transaction itself.
 */
export interface QuizRepository {
  /**
   * Creates a quiz dated `date` planned by `plan` from verified bank questions that fit the
   * criteria, at most `QUIZ_SIZE` random ones per domain and level; a question may come back
   * from one quiz to the next. Complete, it is ready at once; otherwise it is generating, with
   * its bank questions in the first slots. One composition at a time per user. `null` when a
   * quiz is already generating.
   */
  compose(
    userId: string,
    date: string,
    criteria: QuizCriteria,
    plan: (candidates: BankCandidate[]) => QuizPlan,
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
