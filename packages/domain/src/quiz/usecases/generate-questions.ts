import { GenerationError } from "../entities/generation-error.ts";
import type { GeneratedQuestion, GenerationOutcome, QuestionWriter, Rejection, Slot } from "../types.ts";

/** Drafts per slot: the first one plus two regenerations after a failed check. */
export const MAX_ATTEMPTS = 3;

/*
 * The verification policy, a rule of the product: a question joins the bank only once an
 * independent solver, who never saw its answer, agrees with it; at most MAX_ATTEMPTS drafts
 * per slot, each rejection fed back to the writer.
 */

/**
 * Generates the questions of the given slots, in parallel (one slot each): write →
 * independent check → (regenerate if the check disagrees) → references.
 *
 * When one slot fails, the others still run to the end: what they complete joins the bank.
 * A failure from the credit or the network makes them fail too, so letting them run costs
 * little; a question that never passes its check says nothing about the other slots.
 *
 * @param avoid per domain, statements the bank already holds for the slot of that domain
 */
export async function generateQuestions(
  writer: QuestionWriter,
  slots: readonly Slot[],
  avoid: ReadonlyMap<string, readonly string[]>,
): Promise<GenerationOutcome> {
  // Never aborted today; kept so a step can still be cancelled (a timeout, a shutdown).
  const signal = new AbortController().signal;
  let failure: { reason: unknown } | undefined;
  const results = await Promise.all(
    slots.map((slot) =>
      generateQuestion(writer, slot, avoid.get(slot.domain) ?? [], signal).catch((e: unknown) => {
        // The first failure is the one reported on the quiz.
        failure ??= { reason: e };
        return null;
      }),
    ),
  );
  const generated = results.filter((q): q is GeneratedQuestion => q !== null);
  return failure ? { generated, failure: failure.reason } : { generated };
}

async function generateQuestion(
  writer: QuestionWriter,
  slot: Slot,
  avoid: readonly string[],
  signal: AbortSignal,
): Promise<GeneratedQuestion> {
  const rejected: Rejection[] = [];
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    const draft = await writer.write(slot, avoid, rejected, signal);
    const check = await writer.check(slot, draft, signal);
    if (check.agrees) {
      // References are a bonus: a quiz without them is still a good quiz.
      const references = await writer.findReferences(slot, draft, signal).catch((e: unknown) => {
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
