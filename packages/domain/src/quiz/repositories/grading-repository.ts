import type { GenerationFailure, GradingJob, GradingResult } from "../types.ts";

/** The corrections of answers. Each method is one atomic operation. */
export interface GradingRepository {
  /**
   * Marks the job's answer as being graded, only if it is still ungraded, on the same text, and
   * not already being graded: a correction never starts twice, even under concurrent requests.
   * Whether it was marked.
   */
  markStarted(job: GradingJob): Promise<boolean>;
  /** Stores the result, only on the text that was graded: a changed answer drops it. */
  saveResult(job: GradingJob, result: GradingResult): Promise<void>;
  /** Marks the correction failed, with its reason, on the text that was graded. */
  fail(job: GradingJob, reason: GenerationFailure): Promise<void>;
  /** At startup: corrections still running belong to a process that is gone. How many. */
  markInterrupted(): Promise<number>;
}
