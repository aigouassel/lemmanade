import type { Db } from "../db/client.ts";
import { claudeUsage } from "../db/schema.ts";
import type { UsageMeter } from "@lemmanade/domain/account";

/**
 * Stores what a Claude task cost (nothing if it made no call). Losing this row must not lose
 * the task's result: errors are logged, never thrown.
 */
export async function recordUsage(
  db: Db,
  meter: UsageMeter,
  task: { userId: string; quizId: string; purpose: "generation" | "grading" },
): Promise<void> {
  const { calls, ...totals } = meter.totals;
  if (calls === 0) return;
  try {
    await db.insert(claudeUsage).values({ ...task, calls, ...totals });
  } catch (e) {
    console.error(`[usage] could not record the ${task.purpose} usage of quiz ${task.quizId}:`, e);
  }
}
