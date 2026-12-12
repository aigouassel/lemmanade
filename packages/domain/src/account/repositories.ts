import type { UsageTotals } from "./usage.ts";

/** The task a consumption belongs to: a quiz's generation, or the grading of one of its answers. */
export type UsageTask = { userId: string; quizId: string; purpose: "generation" | "grading" };

/** Stores what Claude tasks cost their user. */
export interface UsageRepository {
  /**
   * Stores a task's totals (nothing if it made no call). Never throws: losing this row must
   * not lose the task's result.
   */
  record(task: UsageTask, totals: UsageTotals): Promise<void>;
}
