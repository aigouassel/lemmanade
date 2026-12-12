import type { UsageRepository } from "@lemmanade/domain/account";
import type { Db } from "../../db/client.ts";
import { claudeUsage } from "../../db/schema.ts";

/** What Claude tasks cost, in Postgres (table `claude_usage`) with Drizzle. */
export function drizzleUsageRepository(db: Db): UsageRepository {
  return {
    async record(task, { calls, ...totals }) {
      if (calls === 0) return;
      try {
        await db.insert(claudeUsage).values({ ...task, calls, ...totals });
      } catch (e) {
        console.error(`[usage] could not record the ${task.purpose} usage of quiz ${task.quizId}:`, e);
      }
    },
  };
}
