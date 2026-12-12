import { LEVELS, type Domain, type Level } from "../curriculum.ts";
import type { QuizRepository } from "./repositories.ts";

/*
 * Composing a new quiz: each level is taken from the shared bank when it holds a question the
 * user has never seen; only the levels left empty are generated.
 */

/** The slot of a level in a quiz: L1-L2 → 1, L3 → 2, M1 → 3. */
export function positionOf(level: Level): number {
  return LEVELS.indexOf(level) + 1;
}

/** A bank question the user has never seen. */
export type BankCandidate = { id: string; level: Level; domain: Domain };

/**
 * Chooses which bank questions fill which levels: as many levels as possible, with three
 * different domains (a quiz never repeats one), at random among the best assignments.
 * Rotation of domains only applies to what is generated, not to what is taken from the bank.
 *
 * @param random injectable for tests (returns a number in [0, 1))
 */
export function chooseBankSlots(
  candidates: readonly BankCandidate[],
  random: () => number = Math.random,
): Map<Level, BankCandidate> {
  const options = LEVELS.map((level) => [null, ...candidates.filter((c) => c.level === level)]);
  let best: (BankCandidate | null)[][] = [];
  let bestCount = 0;

  // At most 16 options per level (no question, or one per domain): 16³ assignments, cheap to enumerate.
  const visit = (chosen: (BankCandidate | null)[]) => {
    if (chosen.length === LEVELS.length) {
      const count = chosen.filter((c) => c !== null).length;
      if (count > bestCount) [best, bestCount] = [[chosen], count];
      else if (count === bestCount) best.push(chosen);
      return;
    }
    for (const option of options[chosen.length]!) {
      if (option && chosen.some((c) => c?.domain === option.domain)) continue;
      visit([...chosen, option]);
    }
  };
  visit([]);

  const pick = best[Math.floor(random() * best.length)] ?? [];
  return new Map(pick.flatMap((c, i) => (c ? [[LEVELS[i]!, c] as const] : [])));
}

/** Today in Paris, `YYYY-MM-DD` (the `en-CA` locale formats dates that way). */
export function todayInParis(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Paris" }).format(now);
}

/** A new quiz, and the levels Claude still has to generate (none: the quiz is ready). */
export type Composition = { id: string; date: string; title: string; missing: Level[] };

/**
 * Creates a new quiz for the user from the bank, choosing its questions with chooseBankSlots.
 * `null` when the user already has a quiz generating (one at a time).
 */
export function composeQuiz(
  quizzes: QuizRepository,
  userId: string,
  random: () => number = Math.random,
  now: Date = new Date(),
): Promise<Composition | null> {
  return quizzes.compose(userId, todayInParis(now), (candidates) => chooseBankSlots(candidates, random));
}
