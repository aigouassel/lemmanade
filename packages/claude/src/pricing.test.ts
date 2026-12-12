import { describe, expect, it, vi } from "vitest";
import { UsageMeter } from "@lemmanade/domain/account";
import { priceCall } from "./pricing.ts";

const usage = (input: number, output: number, extra: object = {}) => ({ input_tokens: input, output_tokens: output, ...extra });

describe("priceCall", () => {
  it("prices Opus 5.5 at $4 / $20 per million tokens, in micro-dollars", () => {
    const meter = new UsageMeter();
    meter.record(priceCall({ model: "claude-opus-5-5", usage: usage(1_000, 2_000) }));

    // 1,000 × 4 µ$ + 2,000 × 20 µ$ = 44,000 µ$ = $0.044
    expect(meter.totals).toMatchObject({ calls: 1, inputTokens: 1_000, outputTokens: 2_000, costMicroUsd: 44_000 });
  });

  it("adds cache tokens and web searches ($10 per 1,000)", () => {
    const meter = new UsageMeter();
    meter.record(priceCall({
      model: "claude-opus-5-5",
      usage: usage(0, 0, {
        cache_read_input_tokens: 10_000,
        cache_creation_input_tokens: 1_000,
        server_tool_use: { web_search_requests: 3 },
      }),
    }));

    // 10,000 × 0.2 + 1,000 × 5 + 3 × 10,000 = 37,000 µ$
    expect(meter.totals).toMatchObject({ cacheReadTokens: 10_000, cacheWriteTokens: 1_000, webSearches: 3, costMicroUsd: 37_000 });
  });

  it("sums several calls, each at its own model's price", () => {
    const meter = new UsageMeter();
    meter.record(priceCall({ model: "claude-opus-5-5", usage: usage(1_000, 0) }));
    meter.record(priceCall({ model: "claude-opus-4-8", usage: usage(1_000, 0) }));

    expect(meter.totals).toMatchObject({ calls: 2, inputTokens: 2_000, costMicroUsd: 4_000 + 5_000 });
  });

  it("prices an unknown model as Opus 5.5, and says so", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const meter = new UsageMeter();
    meter.record(priceCall({ model: "claude-future-9", usage: usage(1_000, 0) }));

    expect(meter.totals.costMicroUsd).toBe(4_000);
    expect(warn).toHaveBeenCalled();
  });
});
