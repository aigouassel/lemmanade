import { DOMAINS, LEVELS } from "../../curriculum.ts";
import type { Domain, Level } from "../../curriculum.ts";
import type { Slot } from "../types.ts";

/**
 * Picks the domains of the questions to generate: the least recently seen ones (never seen
 * first), ties broken at random, then spread at random over the levels to fill.
 * Rotation is a hard rule of the product, so code decides it, not Claude.
 *
 * @param lastUsed when the user last saw a question of each domain
 * @param random injectable for tests (returns a number in [0, 1))
 * @param levels the levels to generate (all three by default)
 * @param exclude domains already in the quiz (taken from the bank): a quiz never repeats a domain
 */
export function pickSlots(
  lastUsed: ReadonlyMap<Domain, Date>,
  random: () => number = Math.random,
  { levels = LEVELS, exclude = [] }: { levels?: readonly Level[]; exclude?: readonly Domain[] } = {},
): Slot[] {
  const chosen = DOMAINS.filter((domain) => !exclude.includes(domain))
    .map((domain) => ({ domain, last: lastUsed.get(domain)?.getTime() ?? -Infinity, tie: random() }))
    .sort((a, b) => a.last - b.last || a.tie - b.tie)
    .slice(0, levels.length)
    .map((c) => c.domain);

  // Fisher–Yates shuffle: which of the three domains lands on L1-L2, L3 or M1.
  for (let i = chosen.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [chosen[i], chosen[j]] = [chosen[j]!, chosen[i]!];
  }
  return levels.map((level, i) => ({ domain: chosen[i]!, level }));
}
