import { describe, expect, it } from "vitest";
import { UsageMeter } from "../entities/usage-meter.ts";
import type { CallUsage } from "../types.ts";

const call = (over: Partial<CallUsage> = {}): CallUsage => ({
  inputTokens: 0,
  outputTokens: 0,
  cacheReadTokens: 0,
  cacheWriteTokens: 0,
  webSearches: 0,
  costMicroUsd: 0,
  ...over,
});

describe("UsageMeter", () => {
  it("adds up every call of a task, and counts them", () => {
    const meter = new UsageMeter();
    meter.record(call({ inputTokens: 1_000, costMicroUsd: 4_000 }));
    meter.record(call({ outputTokens: 2_000, webSearches: 3, costMicroUsd: 70_000 }));
    expect(meter.totals).toEqual({
      calls: 2,
      inputTokens: 1_000,
      outputTokens: 2_000,
      cacheReadTokens: 0,
      cacheWriteTokens: 0,
      webSearches: 3,
      costMicroUsd: 74_000,
    });
  });

  it("hands out a copy: the totals cannot be changed from outside", () => {
    const meter = new UsageMeter();
    (meter.totals as { calls: number }).calls = 99;
    expect(meter.totals.calls).toBe(0);
  });
});
