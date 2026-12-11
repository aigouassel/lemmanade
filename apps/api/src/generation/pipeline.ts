import { GenerationError, type GeneratedQuestion, type GenerationSteps, type Rejection, type Slot } from "./steps.ts";

/** Drafts per slot: the first one plus two regenerations after a failed check. */
export const MAX_ATTEMPTS = 3;

/**
 * What a generation produced: the questions completed (written, verified, referenced), in
 * slot order, and the first failure if a slot failed. A failed generation can still have
 * completed questions: they are worth keeping in the bank, the user has paid for them.
 */
export type GenerationOutcome = { generated: GeneratedQuestion[]; failure?: unknown };

/**
 * Generates the questions of the given slots, in parallel (one slot each): write →
 * independent check → (regenerate if the check disagrees) → references.
 *
 * As soon as one slot fails, the others are aborted: every call is billed to the user's own
 * key, so we stop spending on a quiz that can no longer be completed. Questions already
 * completed by then are kept in the outcome.
 *
 * @param avoid per domain, statements already asked to this user
 */
export async function generateQuestions(
  steps: GenerationSteps,
  slots: readonly Slot[],
  avoid: ReadonlyMap<string, readonly string[]>,
): Promise<GenerationOutcome> {
  const controller = new AbortController();
  let failure: { reason: unknown } | undefined;
  const results = await Promise.all(
    slots.map((slot) =>
      generateQuestion(steps, slot, avoid.get(slot.domain) ?? [], controller.signal).catch((e: unknown) => {
        // Only the first failure is the real cause: the next ones are the aborts it triggered.
        if (!failure) {
          failure = { reason: e };
          controller.abort();
        }
        return null;
      }),
    ),
  );
  const generated = results.filter((q): q is GeneratedQuestion => q !== null);
  return failure ? { generated, failure: failure.reason } : { generated };
}

async function generateQuestion(
  steps: GenerationSteps,
  slot: Slot,
  avoid: readonly string[],
  signal: AbortSignal,
): Promise<GeneratedQuestion> {
  const rejected: Rejection[] = [];
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    const draft = await steps.write(slot, avoid, rejected, signal);
    const check = await steps.check(slot, draft, signal);
    if (check.agrees) {
      // References are a bonus: a quiz without them is still a good quiz.
      const references = await steps.findReferences(slot, draft, signal).catch((e: unknown) => {
        if (signal.aborted) throw e;
        console.warn(`[generation] references skipped for ${slot.domain}:`, e);
        return [];
      });
      return { ...slot, ...draft, references };
    }
    rejected.push({ statement: draft.statement, issue: check.issue });
  }
  throw new GenerationError("unverified");
}
