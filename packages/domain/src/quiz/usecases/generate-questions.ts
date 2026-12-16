import { GenerationError } from "../entities/generation-error.ts";
import type { GeneratedQuestion, GenerationOutcome, QuestionWriter, Rejection, Slot, WritingOutcome } from "../types.ts";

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

/** One question of a quiz: verified, or the slot fails as `unverified` and its drafts are dropped. */
async function generateQuestion(
  writer: QuestionWriter,
  slot: Slot,
  avoid: readonly string[],
  signal: AbortSignal,
): Promise<GeneratedQuestion> {
  const outcome = await writeVerified(writer, slot, avoid, signal);
  if ("verified" in outcome) return outcome.verified;
  throw new GenerationError("unverified");
}

/**
 * The verification policy on one slot: write → independent check → (regenerate if the check
 * disagrees) → references. Ends on a verified question, or on the last draft once every attempt
 * was refused: the caller decides what an unverified draft is worth.
 */
export async function writeVerified(
  writer: QuestionWriter,
  slot: Slot,
  avoid: readonly string[],
  signal: AbortSignal,
): Promise<WritingOutcome> {
  const rejected: Rejection[] = [];
  let draft = await writer.write(slot, avoid, rejected, signal);
  for (let attempt = 1; ; attempt++) {
    const check = await writer.check(slot, draft, signal);
    if (check.agrees) {
      const verified = draft;
      // References are a bonus: a question without them is still a good question.
      const references = await writer.findReferences(slot, verified, signal).catch((e: unknown) => {
        if (signal.aborted) throw e;
        console.warn(`[generation] references skipped for ${slot.domain}:`, e);
        return [];
      });
      return { verified: { ...slot, ...verified, references } };
    }
    if (attempt === MAX_ATTEMPTS) return { unverified: draft };
    rejected.push({ statement: draft.statement, issue: check.issue });
    draft = await writer.write(slot, avoid, rejected, signal);
  }
}
