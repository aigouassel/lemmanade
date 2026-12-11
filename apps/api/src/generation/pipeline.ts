import { GenerationError, type GeneratedQuestion, type GenerationSteps, type Rejection, type Slot } from "./steps.ts";

/** Drafts per slot: the first one plus two regenerations after a failed check. */
export const MAX_ATTEMPTS = 3;

/**
 * Generates the three questions of a quiz, in parallel (one slot each): write → independent
 * check → (regenerate if the check disagrees) → references.
 *
 * As soon as one slot fails, the others are aborted: every call is billed to the user's own
 * key, so we stop spending on a quiz that can no longer be completed.
 *
 * @param avoid per domain, statements already asked to this user
 */
export async function generateQuestions(
  steps: GenerationSteps,
  slots: readonly Slot[],
  avoid: ReadonlyMap<string, readonly string[]>,
): Promise<GeneratedQuestion[]> {
  const controller = new AbortController();
  try {
    return await Promise.all(
      slots.map((slot) => generateQuestion(steps, slot, avoid.get(slot.domain) ?? [], controller.signal)),
    );
  } finally {
    // A no-op after a success; after a failure, cancels the requests still in flight.
    controller.abort();
  }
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
