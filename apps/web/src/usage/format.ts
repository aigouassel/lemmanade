import type { UsagePeriod } from "@lemmanade/shared";

/**
 * A "nice" axis for costs: about four steps of 1, 2, 2.5 or 5 × 10^k, from 0 up to a top at
 * or above `max`. With nothing to show, a single cent keeps the axis readable.
 */
export function niceScale(max: number, steps = 4): { top: number; ticks: number[] } {
  if (max <= 0) return { top: 0.01, ticks: [0, 0.01] };
  const target = max / steps;
  const magnitude = 10 ** Math.floor(Math.log10(target));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * magnitude).find((s) => s >= target)!;
  const count = Math.max(1, Math.ceil(max / step - 1e-9));
  // Rounded to 6 decimals: 0.1 + 0.2 must read 0.3, not 0.30000000000000004.
  const ticks = Array.from({ length: count + 1 }, (_, i) => Math.round(i * step * 1e6) / 1e6);
  return { top: ticks.at(-1)!, ticks };
}

// Bucket starts are calendar dates ("2026-12-07"): read and format them in UTC, so the
// viewer's own time zone can never shift them by a day.
const fmt = (options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("fr-FR", { ...options, timeZone: "UTC" });
const dayShort = fmt({ day: "numeric", month: "short" });
const dayLong = fmt({ weekday: "long", day: "numeric", month: "long", year: "numeric" });
const dateLong = fmt({ day: "numeric", month: "long", year: "numeric" });
const monthShort = fmt({ month: "short" });
const monthLong = fmt({ month: "long", year: "numeric" });

const toDate = (start: string) => new Date(`${start}T00:00:00Z`);

/** Short label, for the chart's x axis: "11 déc.", "7 déc." (week of), "déc.". */
export function shortBucketLabel(period: UsagePeriod, start: string): string {
  return period === "month" ? monthShort.format(toDate(start)) : dayShort.format(toDate(start));
}

/** Full label, for the tooltip and the table: "vendredi 11 décembre 2026", "semaine du 7 décembre 2026", "décembre 2026". */
export function longBucketLabel(period: UsagePeriod, start: string): string {
  const date = toDate(start);
  if (period === "day") return dayLong.format(date);
  if (period === "week") return `semaine du ${dateLong.format(date)}`;
  return monthLong.format(date);
}

/**
 * Which x-axis ticks get a label, counted back from the current period: every 5 days, 2 weeks
 * or month ("major" or "minor"); on narrow screens only the "major" half stays visible.
 */
export function tickLabel(period: UsagePeriod, index: number, count: number): "major" | "minor" | null {
  const every = period === "day" ? 5 : period === "week" ? 2 : 1;
  const fromEnd = count - 1 - index;
  if (fromEnd % every !== 0) return null;
  return fromEnd % (every * 2) === 0 ? "major" : "minor";
}

export const formatLongDate = (iso: string) => dateLong.format(new Date(iso));
