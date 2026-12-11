import { describe, expect, it } from "vitest";
import { longBucketLabel, niceScale, shortBucketLabel, tickLabel } from "./format.ts";

describe("niceScale", () => {
  it("rounds the top up to a nice step", () => {
    expect(niceScale(1.24)).toEqual({ top: 1.5, ticks: [0, 0.5, 1, 1.5] });
    expect(niceScale(0.42)).toEqual({ top: 0.6, ticks: [0, 0.2, 0.4, 0.6] });
  });

  it("keeps a top equal to max when max is already nice", () => {
    expect(niceScale(2)).toEqual({ top: 2, ticks: [0, 0.5, 1, 1.5, 2] });
  });

  it("avoids floating-point noise in ticks", () => {
    expect(niceScale(0.3).ticks).toEqual([0, 0.1, 0.2, 0.3]);
  });

  it("shows one cent when there is nothing", () => {
    expect(niceScale(0)).toEqual({ top: 0.01, ticks: [0, 0.01] });
  });
});

describe("bucket labels", () => {
  it("formats days, weeks and months in French, without time-zone drift", () => {
    expect(shortBucketLabel("day", "2026-12-11")).toBe("11 déc.");
    expect(longBucketLabel("day", "2026-12-11")).toBe("vendredi 11 décembre 2026");
    expect(longBucketLabel("week", "2026-12-07")).toBe("semaine du 7 décembre 2026");
    expect(shortBucketLabel("month", "2026-12-01")).toBe("déc.");
    expect(longBucketLabel("month", "2026-12-01")).toBe("décembre 2026");
  });

  it("labels every fifth day, counted back from today, alternating major and minor", () => {
    const labels = Array.from({ length: 30 }, (_, i) => tickLabel("day", i, 30));
    expect(labels.flatMap((l, i) => (l ? [i] : []))).toEqual([4, 9, 14, 19, 24, 29]);
    expect(labels[29]).toBe("major");
    expect(labels[24]).toBe("minor");
    expect(tickLabel("month", 10, 12)).toBe("minor");
    expect(tickLabel("month", 11, 12)).toBe("major");
  });
});
