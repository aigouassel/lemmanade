import type { CallUsage } from "@terramath/domain/account";

/*
 * Anthropic list prices, checked on 2026-12-11 against the Claude API docs
 * (https://platform.claude.com/docs/en/about-claude/pricing). Update this table when they
 * change: costs are computed when a call is made and stored, so past rows keep their price.
 */

/** USD per million tokens. A price per million tokens is also micro-dollars per token. */
export type ModelPrices = { input: number; output: number; cacheRead: number; cacheWrite: number };

/** Opus 5.5 (the model we ask for), plus the models a safety fallback may answer from. */
export const MODEL_PRICES: Record<string, ModelPrices> = {
  "claude-opus-5-5": { input: 4, output: 20, cacheRead: 0.2, cacheWrite: 5 },
  "claude-opus-5": { input: 5, output: 25, cacheRead: 0.5, cacheWrite: 6.25 },
  "claude-opus-4-8": { input: 5, output: 25, cacheRead: 0.5, cacheWrite: 6.25 },
  "claude-sonnet-5-5": { input: 2, output: 10, cacheRead: 0.1, cacheWrite: 2.5 },
  "claude-sonnet-5": { input: 2, output: 10, cacheRead: 0.2, cacheWrite: 2.5 },
};

/** $10 per 1,000 searches. Web fetch has no fee of its own: only the tokens it adds count. */
export const WEB_SEARCH_MICRO_USD = 10_000;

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

/**
 * One response, priced at its own model (a safety fallback may answer from another one).
 * Thinking tokens are part of `output_tokens`.
 */
export function priceCall({ model, usage }: MessageUsage): CallUsage {
  const prices = pricesOf(model);
  const cacheReadTokens = usage.cache_read_input_tokens ?? 0;
  const cacheWriteTokens = usage.cache_creation_input_tokens ?? 0;
  const webSearches = usage.server_tool_use?.web_search_requests ?? 0;
  return {
    inputTokens: usage.input_tokens,
    outputTokens: usage.output_tokens,
    cacheReadTokens,
    cacheWriteTokens,
    webSearches,
    costMicroUsd: Math.round(
      usage.input_tokens * prices.input +
        usage.output_tokens * prices.output +
        cacheReadTokens * prices.cacheRead +
        cacheWriteTokens * prices.cacheWrite +
        webSearches * WEB_SEARCH_MICRO_USD,
    ),
  };
}

/** Prices of a model; an unknown one (a new fallback target) is priced as Opus 5.5, with a warning. */
export function pricesOf(model: string): ModelPrices {
  const prices = MODEL_PRICES[model];
  if (prices) return prices;
  console.warn(`[usage] no price for ${model}: priced as claude-opus-5-5`);
  return MODEL_PRICES["claude-opus-5-5"]!;
}
