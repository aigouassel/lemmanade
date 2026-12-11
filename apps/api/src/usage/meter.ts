import { pricesOf, WEB_SEARCH_MICRO_USD } from "./pricing.ts";

/** What a Claude response reports about its own consumption (the fields we use of `usage`). */
export type MessageUsage = {
  model: string;
  usage: {
    input_tokens: number;
    output_tokens: number;
    cache_read_input_tokens?: number | null;
    cache_creation_input_tokens?: number | null;
    server_tool_use?: { web_search_requests: number } | null;
  };
};

export type UsageTotals = {
  calls: number;
  inputTokens: number;
  outputTokens: number;
  cacheReadTokens: number;
  cacheWriteTokens: number;
  webSearches: number;
  /** Integer micro-dollars (1 USD = 1,000,000): exact sums, no floating-point drift. */
  costMicroUsd: number;
};

/**
 * Adds up the consumption of every Claude call of one task (a generation), priced at each
 * response's own model. Calls run in parallel: `record` only adds, so the order doesn't matter.
 * Thinking tokens are part of `output_tokens`. A call aborted mid-flight reports nothing.
 */
export class UsageMeter {
  #totals: UsageTotals = {
    calls: 0,
    inputTokens: 0,
    outputTokens: 0,
    cacheReadTokens: 0,
    cacheWriteTokens: 0,
    webSearches: 0,
    costMicroUsd: 0,
  };

  record({ model, usage }: MessageUsage): void {
    const prices = pricesOf(model);
    const cacheRead = usage.cache_read_input_tokens ?? 0;
    const cacheWrite = usage.cache_creation_input_tokens ?? 0;
    const searches = usage.server_tool_use?.web_search_requests ?? 0;
    const t = this.#totals;
    t.calls += 1;
    t.inputTokens += usage.input_tokens;
    t.outputTokens += usage.output_tokens;
    t.cacheReadTokens += cacheRead;
    t.cacheWriteTokens += cacheWrite;
    t.webSearches += searches;
    t.costMicroUsd += Math.round(
      usage.input_tokens * prices.input +
        usage.output_tokens * prices.output +
        cacheRead * prices.cacheRead +
        cacheWrite * prices.cacheWrite +
        searches * WEB_SEARCH_MICRO_USD,
    );
  }

  get totals(): Readonly<UsageTotals> {
    return { ...this.#totals };
  }
}
