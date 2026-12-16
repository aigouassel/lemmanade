import { DOMAINS, LEVELS } from "../../curriculum.ts";
import type { Domain, Level } from "../../curriculum.ts";
import type { Slot } from "../types.ts";

/**
 * Picks the domains of the questions to generate: drawn at random among those not already in
 * the quiz, one per level to fill. Code decides it, not Claude.
 *
 * @param random injectable for tests (returns a number in [0, 1))
 * @param levels the levels to generate (all three by default)
 * @param exclude domains already in the quiz (taken from the bank): a quiz never repeats a domain
 */
export function pickSlots(
  random: () => number = Math.random,
  { levels = LEVELS, exclude = [] }: { levels?: readonly Level[]; exclude?: readonly Domain[] } = {},
): Slot[] {
  const free = DOMAINS.filter((domain) => !exclude.includes(domain));

  // Fisher–Yates shuffle: the first domains of the shuffled list fill the levels, in order.
  for (let i = free.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [free[i], free[j]] = [free[j]!, free[i]!];
  }
  return levels.map((level, i) => ({ domain: free[i]!, level }));
}
