import type { Level } from "../../curriculum.ts";
import type { WorkshopRepository } from "../repositories/workshop-repository.ts";
import type { BankCell } from "../types.ts";
import { BadLevelReason, MalformedBadLevelReasonError } from "../value-objects/bad-level-reason.ts";

/** What became of a question refused for its level. */
export type Relevelling = {
  id: string;
  from: Level;
  /** The level its reason names; `null` when the reason names none. */
  to: Level | null;
  outcome:
    | "relevelled"
    /** Moved once already: a second refusal for the level stands. */
    | "moved_before"
    /** The reason names the level the question already has. */
    | "same_level"
    /** The target cell already holds the same statement. */
    | "duplicate"
    /** The reason starts with `BAD_LEVEL` but names no level. */
    | "malformed"
    /** No longer refused at its level when moved: another run got there first. */
    | "taken";
};

/**
 * The catch-up of questions refused for their level alone (`BAD_LEVEL: <level>`): each is moved
 * to the level its reason names and made `pending` again, without a reason, so the verifier
 * checks it once more. A question is moved once at most, never onto its own level, nor into a
 * cell that already holds its statement: those stay refused. Run twice, it moves nothing twice.
 */
export async function relevelQuestions(workshop: WorkshopRepository): Promise<Relevelling[]> {
  const results: Relevelling[] = [];
  for (const q of await workshop.misleveled()) {
    const from = q.level;
    let to: Level;
    try {
      const reason = BadLevelReason.parse(q.reason);
      // `misleveled` only gives reasons that start with BAD_LEVEL: null is not expected here.
      if (!reason) continue;
      to = reason.level;
    } catch (e) {
      if (!(e instanceof MalformedBadLevelReasonError)) throw e;
      results.push({ id: q.id, from, to: null, outcome: "malformed" });
      continue;
    }
    if (q.badLevelRefusals > 1) {
      results.push({ id: q.id, from, to, outcome: "moved_before" });
    } else if (to === from) {
      results.push({ id: q.id, from, to, outcome: "same_level" });
    } else if (await holdsStatement(workshop, { level: to, domain: q.domain }, q.statement)) {
      results.push({ id: q.id, from, to, outcome: "duplicate" });
    } else {
      const moved = await workshop.relevel(q.id, from, to);
      results.push({ id: q.id, from, to, outcome: moved ? "relevelled" : "taken" });
    }
  }
  return results;
}

async function holdsStatement(workshop: WorkshopRepository, cell: BankCell, statement: string): Promise<boolean> {
  const known = await workshop.statementsOf([cell]);
  return known.some((k) => k.statement.trim() === statement.trim());
}
