import type { TutoringSession } from "../entities/tutoring-session.ts";
import type { GenerationFailure, TutoringExchange, TutoringJob, TutorReply } from "../types.ts";

/** The tutoring sessions. Each method is one atomic operation. */
export interface TutoringRepository {
  /** The user's most recent session on this exercise, the one its page shows; `null`: none yet. */
  latest(userId: string, questionId: string): Promise<TutoringSession | null>;
  /** Opens a new, empty session on the exercise; earlier ones are kept. */
  open(userId: string, questionId: string): Promise<TutoringSession>;
  /** Adds a turn, its reply pending. `false`: that position is already taken (another message got there first). */
  addExchange(sessionId: string, exchange: TutoringExchange): Promise<boolean>;
  /** Puts back to pending the reply of the turn at `position`, only if it failed. `false`: it had not. */
  retry(sessionId: string, position: number): Promise<boolean>;
  /** Stores the tutor's reply, only on a reply still pending. */
  saveReply(job: TutoringJob, reply: TutorReply, at: Date): Promise<void>;
  /** Marks a reply still pending as failed, with its reason. */
  fail(job: TutoringJob, reason: GenerationFailure): Promise<void>;
  /** At startup: replies still pending belong to a process that is gone. How many. */
  markInterrupted(): Promise<number>;
}
