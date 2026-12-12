/*
 * What Claude calls cost their user (BYOK: each call is billed on the user's own key). The
 * adapter prices each response (@lemmanade/claude knows the models' prices); the domain adds
 * them up per task, and the API stores the totals on the quiz.
 */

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

/**
 * Adds up the calls of one task (a generation, a grading). Calls run in parallel: `record`
 * only adds, so the order doesn't matter. A call aborted mid-flight reports nothing.
 * Mutable on purpose: every billed response is recorded as soon as it arrives, even when the
 * step then fails (a refusal, an unparseable answer), so a failed task still shows its cost.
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

  record(call: CallUsage): void {
    const t = this.#totals;
    t.calls += 1;
    t.inputTokens += call.inputTokens;
    t.outputTokens += call.outputTokens;
    t.cacheReadTokens += call.cacheReadTokens;
    t.cacheWriteTokens += call.cacheWriteTokens;
    t.webSearches += call.webSearches;
    t.costMicroUsd += call.costMicroUsd;
  }

  get totals(): Readonly<UsageTotals> {
    return { ...this.#totals };
  }
}
