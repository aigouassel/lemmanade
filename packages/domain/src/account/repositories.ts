import type { UsageReport } from "./report.ts";
import type { UsageTotals } from "./usage.ts";
import type { UsagePeriod } from "./vocabulary.ts";

/** The task a consumption belongs to: a quiz's generation, or the grading of one of its answers. */
export type UsageTask = { userId: string; quizId: string; purpose: "generation" | "grading" };

/** Stores what Claude tasks cost their user. */
export interface UsageRepository {
  /**
   * Stores a task's totals (nothing if it made no call). Never throws: losing this row must
   * not lose the task's result.
   */
  record(task: UsageTask, totals: UsageTotals): Promise<void>;
  /**
   * The user's report: the last periods, cut in `timeZone` (a valid one, see isValidTimeZone),
   * and the total since the account was created. `null` if the user has no profile yet.
   */
  report(userId: string, period: UsagePeriod, timeZone: string, now?: Date): Promise<UsageReport | null>;
}
