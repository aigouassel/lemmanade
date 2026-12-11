import { DOMAINS, LEVELS, type Domain } from "@lemmanade/shared";
import type { Slot } from "./steps.ts";

/**
 * Picks the three domains of a new quiz: the least recently used ones (never used first),
 * ties broken at random, then spread at random over the three levels.
 * Rotation is a hard rule of the product, so code decides it, not Claude.
 *
 * @param lastUsed when each domain last appeared in one of the user's quizzes
 * @param random injectable for tests (returns a number in [0, 1))
 */
export function pickSlots(lastUsed: ReadonlyMap<Domain, Date>, random: () => number = Math.random): Slot[] {
  const chosen = DOMAINS.map((domain) => ({ domain, last: lastUsed.get(domain)?.getTime() ?? -Infinity, tie: random() }))
    .sort((a, b) => a.last - b.last || a.tie - b.tie)
    .slice(0, LEVELS.length)
    .map((c) => c.domain);

  // Fisher–Yates shuffle: which of the three domains lands on L1-L2, L3 or M1.
  for (let i = chosen.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [chosen[i], chosen[j]] = [chosen[j]!, chosen[i]!];
  }
  return LEVELS.map((level, i) => ({ domain: chosen[i]!, level }));
}
