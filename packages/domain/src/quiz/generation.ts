import type { Domain, Level } from "../curriculum.ts";
import type { GenerationFailure, ReferenceScope } from "./vocabulary.ts";

/*
 * Generating a question: the port between the verification policy (verification.ts) and
 * whoever writes (@lemmanade/claude, or a fake in tests). The policy only knows these three
 * steps.
 */

/** A reading reference shown with a question's solution. Its URL was seen, never invented. */
export type Reference = { title: string; url: string; source: string; scope: ReferenceScope; note?: string | undefined };

/** One of the three questions to write: its domain and level are chosen by code, not by Claude. */
export type Slot = { domain: Domain; level: Level };

/** A question as Claude writes it, before any check. Plain text with LaTeX between `$…$`. */
export type Draft = { statement: string; solution: string; explanation: string };

/** A draft the independent check refused, fed back to the writer so it doesn't repeat it. */
export type Rejection = { statement: string; issue: string };

export type CheckResult = { agrees: true } | { agrees: false; issue: string };

export type QuestionWriter = {
  /** Writes a new question for the slot, avoiding questions already asked and rejected drafts. */
  write(slot: Slot, avoid: readonly string[], rejected: readonly Rejection[], signal: AbortSignal): Promise<Draft>;
  /** Solves the statement without seeing the draft's answer, then compares. */
  check(slot: Slot, draft: Draft, signal: AbortSignal): Promise<CheckResult>;
  /** Finds 2 to 4 reading references with a real web search. Only URLs actually seen are kept. */
  findReferences(slot: Slot, draft: Draft, signal: AbortSignal): Promise<Reference[]>;
};

export type GeneratedQuestion = Slot & Draft & { references: Reference[] };

/** A generation that failed for a known reason, stored on the quiz as `failure`. */
export class GenerationError extends Error {
  constructor(readonly failure: GenerationFailure) {
    super(`Generation failed: ${failure}`);
    this.name = "GenerationError";
  }
}
