/** The spans a usage report is cut into. */
export const USAGE_PERIODS = ["day", "week", "month"] as const;
export type UsagePeriod = (typeof USAGE_PERIODS)[number];

/** How many periods the report covers, the current one included. */
export const USAGE_BUCKET_COUNTS: Record<UsagePeriod, number> = { day: 30, week: 12, month: 12 };

/** What the user may see of their key (a read projection): never the key, only its last four characters. */
export type KeyStatus = { present: false } | { present: true; lastFour: string; verifiedAt: Date };

/** What Anthropic says of a key, asked without spending tokens. */
export type KeyVerdict = "valid" | "rejected" | "unavailable";

/** Checks a key against Anthropic (an adapter: `@terramath/claude` in production). */
export type KeyVerifier = (key: string) => Promise<KeyVerdict>;

/** One priced call. Integer micro-dollars (1 USD = 1,000,000): exact sums, no floating-point drift. */
export type CallUsage = {
  inputTokens: number;
  outputTokens: number;
  cacheReadTokens: number;
  cacheWriteTokens: number;
  webSearches: number;
  costMicroUsd: number;
};

export type UsageTotals = CallUsage & { calls: number };

/** What Claude calls cost over some span of time. Input tokens include cache reads and writes. */
export type UsageAmount = { costUsd: number; inputTokens: number; outputTokens: number; webSearches: number; calls: number };

/** Usage split by what it paid for: generating questions, grading answers, tutoring. */
export type UsageSplit = { generation: UsageAmount; grading: UsageAmount; tutoring: UsageAmount };

/** One period of the report: `start` is its first day (`YYYY-MM-DD`) in the report's time zone. */
export type UsageBucket = UsageSplit & { start: string };

/** A user's usage: the last periods, oldest first and empty ones included, and the total since `since`. */
export type UsageReport = { period: UsagePeriod; timeZone: string; since: string; total: UsageSplit; buckets: UsageBucket[] };

/** The task a consumption belongs to: a quiz's generation, the grading of one of its answers, the draw of an exercise, or a tutoring session. */
export type UsageTask = { userId: string; purpose: "generation" | "grading" | "tutoring" } & ({ quizId: string } | { drawId: string } | { tutoringSessionId: string });
