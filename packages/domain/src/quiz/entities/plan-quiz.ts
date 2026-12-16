import type { Domain } from "../../curriculum.ts";
import type { BankCandidate, Slot } from "../types.ts";
import type { QuizCriteria } from "../value-objects/quiz-criteria.ts";

/** How many questions a quiz has. */
export const QUIZ_SIZE = 3;

/**
 * The questions of a new quiz, in their order: those taken from the bank (in a random order),
 * then those Claude still has to write, whose domain and level are chosen here, by code.
 */
export type QuizPlan = { fromBank: BankCandidate[]; toGenerate: Slot[] };

/*
 * Composing a quiz from criteria. Its three questions fit the chosen domains and levels:
 * - with three domains or more, three different domains; with fewer, each chosen domain is
 *   there, and one of them comes back (a single domain fills the whole quiz);
 * - levels are drawn among the allowed ones, with no slot per level: "L3 and below" may give
 *   three L3 questions;
 * - as many questions as possible come from the bank, at random among the best choices; only
 *   the rest is generated.
 */

/**
 * Plans a quiz from verified bank candidates (those outside the criteria are ignored).
 *
 * @param random injectable for tests (returns a number in [0, 1))
 */
export function planQuiz(candidates: readonly BankCandidate[], criteria: QuizCriteria, random: () => number = Math.random): QuizPlan {
  const { domains } = criteria;
  const distinctNeeded = Math.min(QUIZ_SIZE, domains.length);
  // How many questions one domain may hold: one with three domains or more, the remainder otherwise.
  const perDomain = QUIZ_SIZE - distinctNeeded + 1;

  // Keep at most `perDomain` random candidates per domain: no plan can use more, and it keeps
  // the enumeration small (at most 15 candidates when no domain repeats).
  const kept = domains.flatMap((domain) =>
    shuffle(
      candidates.filter((c) => c.domain === domain && criteria.allows(c)),
      random,
    ).slice(0, perDomain),
  );

  // A set of bank questions is valid if the generated ones can still complete it.
  const valid = (picks: readonly BankCandidate[]) => {
    const used = new Set(picks.map((p) => p.domain));
    if (domains.length >= QUIZ_SIZE) return used.size === picks.length;
    return used.size + (QUIZ_SIZE - picks.length) >= distinctNeeded;
  };

  let fromBank: BankCandidate[] = [];
  for (let size = Math.min(QUIZ_SIZE, kept.length); size >= 0; size--) {
    const best = combinations(kept, size).filter(valid);
    if (best.length > 0) {
      // Shuffled: the bank questions don't always come in the curriculum's order.
      fromBank = shuffle(best[Math.floor(random() * best.length)]!, random);
      break;
    }
  }

  return { fromBank, toGenerate: slotsToGenerate(fromBank, criteria, random) };
}

/** The slots that complete the bank questions into a valid quiz. */
function slotsToGenerate(fromBank: readonly BankCandidate[], criteria: QuizCriteria, random: () => number): Slot[] {
  const { domains, levels } = criteria;
  const count = QUIZ_SIZE - fromBank.length;
  const used = new Set(fromBank.map((c) => c.domain));
  // The chosen domains still absent come first, so that each is in the quiz (or, from three
  // domains on, so that none repeats); only then may a domain come back.
  const absent = shuffle(
    domains.filter((d) => !used.has(d)),
    random,
  );
  const picked: Domain[] = absent.slice(0, count);
  while (picked.length < count) picked.push(domains[Math.floor(random() * domains.length)]!);
  return picked.map((domain) => ({ domain, level: levels[Math.floor(random() * levels.length)]! }));
}

/** A shuffled copy (Fisher–Yates). */
function shuffle<T>(items: readonly T[], random: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j]!, copy[i]!];
  }
  return copy;
}

/** Every subset of `size` items, each in the items' order. */
function combinations<T>(items: readonly T[], size: number): T[][] {
  if (size === 0) return [[]];
  return items.flatMap((item, i) => combinations(items.slice(i + 1), size - 1).map((rest) => [item, ...rest]));
}
