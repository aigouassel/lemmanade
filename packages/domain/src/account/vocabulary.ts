/** The spans a usage report is cut into. */
export const USAGE_PERIODS = ["day", "week", "month"] as const;
export type UsagePeriod = (typeof USAGE_PERIODS)[number];

/** How many periods the report covers, the current one included. */
export const USAGE_BUCKET_COUNTS: Record<UsagePeriod, number> = { day: 30, week: 12, month: 12 };
