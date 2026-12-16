import {
  USAGE_BUCKET_COUNTS,
  type UsageAmount,
  type UsagePeriod,
  type UsageReport,
  type UsageRepository,
  type UsageSplit,
  type UsageTask,
  type UsageTotals,
} from "@terramath/domain/account";
import { sql } from "drizzle-orm";
import type { Db } from "../client.ts";
import { claudeUsage } from "../schema.ts";

type Row = {
  start: string;
  purpose: "generation" | "grading" | "tutoring" | null;
  cost_micro_usd: string;
  input_tokens: string;
  output_tokens: string;
  web_searches: string;
  calls: string;
};

const ZERO: UsageAmount = { costUsd: 0, inputTokens: 0, outputTokens: 0, webSearches: 0, calls: 0 };
const emptySplit = (): UsageSplit => ({ generation: { ...ZERO }, grading: { ...ZERO }, tutoring: { ...ZERO } });

function toAmount(row: Row): UsageAmount {
  return {
    costUsd: Number(row.cost_micro_usd) / 1_000_000,
    inputTokens: Number(row.input_tokens),
    outputTokens: Number(row.output_tokens),
    webSearches: Number(row.web_searches),
    calls: Number(row.calls),
  };
}

const SUMS = sql`
  coalesce(sum(u.cost_micro_usd), 0) as cost_micro_usd,
  coalesce(sum(u.input_tokens + u.cache_read_tokens + u.cache_write_tokens), 0) as input_tokens,
  coalesce(sum(u.output_tokens), 0) as output_tokens,
  coalesce(sum(u.web_searches), 0) as web_searches,
  coalesce(sum(u.calls), 0) as calls`;

/** What Claude tasks cost, in Postgres (table `claude_usage`) with Drizzle. */
export class DrizzleUsageRepository implements UsageRepository {
  constructor(private readonly db: Db) {}

  async record(task: UsageTask, { calls, ...totals }: UsageTotals): Promise<void> {
    if (calls === 0) return;
    try {
      await this.db.insert(claudeUsage).values({ ...task, calls, ...totals });
    } catch (e) {
      const of = "quizId" in task ? `quiz ${task.quizId}` : "drawId" in task ? `draw ${task.drawId}` : `tutoring session ${task.tutoringSessionId}`;
      console.error(`[usage] could not record the ${task.purpose} usage of ${of}:`, e);
    }
  }

  async report(userId: string, period: UsagePeriod, timeZone: string, now: Date = new Date()): Promise<UsageReport | null> {
    const [profile] = await this.db.execute<{ created_at: string }>(
      sql`select to_json(created_at)#>>'{}' as created_at from user_profile where id = ${userId}`,
    );
    if (!profile) return null;

    // `period` comes from a closed list: safe to inline as the date_trunc unit and intervals.
    const unit = sql.raw(`'${period}'`);
    const step = sql.raw(`interval '1 ${period}'`);
    const span = sql.raw(`interval '${USAGE_BUCKET_COUNTS[period] - 1} ${period}'`);

    // Periods are computed on local wall-clock time (timestamp without time zone), then each
    // usage row is converted to local time before being truncated to its period.
    const bucketRows = await this.db.execute<Row>(sql`
      with bounds as (
        select date_trunc(${unit}, ${now.toISOString()}::timestamptz at time zone ${timeZone}) as current
      ),
      buckets as (
        select generate_series(current - ${span}, current, ${step}) as start from bounds
      )
      select to_char(b.start, 'YYYY-MM-DD') as start, u.purpose, ${SUMS}
      from buckets b
      left join claude_usage u
        on u.user_id = ${userId}
        and u.created_at >= (select min(start) from buckets) at time zone ${timeZone}
        and date_trunc(${unit}, u.created_at at time zone ${timeZone}) = b.start
      group by b.start, u.purpose
      order by b.start`);

    const buckets = new Map<string, UsageSplit>();
    for (const row of bucketRows) {
      const split = buckets.get(row.start) ?? emptySplit();
      if (row.purpose) split[row.purpose] = toAmount(row);
      buckets.set(row.start, split);
    }

    const totalRows = await this.db.execute<Row>(sql`
      select '' as start, u.purpose, ${SUMS}
      from claude_usage u where u.user_id = ${userId}
      group by u.purpose`);
    const total = emptySplit();
    for (const row of totalRows) if (row.purpose) total[row.purpose] = toAmount(row);

    return {
      period,
      timeZone,
      since: profile.created_at,
      total,
      buckets: [...buckets].map(([start, split]) => ({ start, ...split })),
    };
  }
}
