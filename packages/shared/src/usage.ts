import { z } from "zod";

/** Granularity of the usage report. Weeks start on Monday (ISO 8601, like Postgres). */
export const USAGE_PERIODS = ["day", "week", "month"] as const;
export const UsagePeriod = z.enum(USAGE_PERIODS);
export type UsagePeriod = z.infer<typeof UsagePeriod>;

/** How many periods the report covers, the current one included. */
export const USAGE_BUCKET_COUNTS: Record<UsagePeriod, number> = { day: 30, week: 12, month: 12 };

/** What Claude calls cost over some span of time. */
export const UsageAmount = z.object({
  costUsd: z.number().nonnegative(),
  /** Input tokens, cache reads and writes included. */
  inputTokens: z.number().int().nonnegative(),
  outputTokens: z.number().int().nonnegative(),
  webSearches: z.number().int().nonnegative(),
  calls: z.number().int().nonnegative(),
});
export type UsageAmount = z.infer<typeof UsageAmount>;

/** Usage split by what it paid for: generating quizzes, grading answers. */
export const UsageSplit = z.object({ generation: UsageAmount, grading: UsageAmount });
export type UsageSplit = z.infer<typeof UsageSplit>;

/** One period of the report: `start` is its first day, in the requested time zone. */
export const UsageBucket = UsageSplit.extend({ start: z.iso.date() });
export type UsageBucket = z.infer<typeof UsageBucket>;

export const UsageReport = z.object({
  period: UsagePeriod,
  timeZone: z.string(),
  /** When the account was created: the start of `total`. */
  since: z.iso.datetime({ offset: true }),
  total: UsageSplit,
  /** Oldest first, one per period, empty periods included. */
  buckets: z.array(UsageBucket),
});
export type UsageReport = z.infer<typeof UsageReport>;

/** Error codes of GET /api/usage, in `{ error }` bodies. */
export const USAGE_ERRORS = {
  invalidPeriod: "invalid_period",
  invalidTimeZone: "invalid_time_zone",
} as const;

/** Sum of two amounts (e.g. generation + grading). */
export function addUsage(a: UsageAmount, b: UsageAmount): UsageAmount {
  return {
    costUsd: a.costUsd + b.costUsd,
    inputTokens: a.inputTokens + b.inputTokens,
    outputTokens: a.outputTokens + b.outputTokens,
    webSearches: a.webSearches + b.webSearches,
    calls: a.calls + b.calls,
  };
}
