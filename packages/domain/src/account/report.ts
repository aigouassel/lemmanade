import type { UsagePeriod } from "./vocabulary.ts";

/** What Claude calls cost over some span of time. Input tokens include cache reads and writes. */
export type UsageAmount = { costUsd: number; inputTokens: number; outputTokens: number; webSearches: number; calls: number };

/** Usage split by what it paid for: generating quizzes, grading answers. */
export type UsageSplit = { generation: UsageAmount; grading: UsageAmount };

/** One period of the report: `start` is its first day (`YYYY-MM-DD`) in the report's time zone. */
export type UsageBucket = UsageSplit & { start: string };

/** A user's usage: the last periods, oldest first and empty ones included, and the total since `since`. */
export type UsageReport = { period: UsagePeriod; timeZone: string; since: string; total: UsageSplit; buckets: UsageBucket[] };

/** True when `timeZone` is an IANA zone name that both Node and Postgres can use. */
export function isValidTimeZone(timeZone: string): boolean {
  if (timeZone.length === 0 || timeZone.length > 64) return false;
  try {
    new Intl.DateTimeFormat("en", { timeZone });
    return true;
  } catch {
    return false;
  }
}
