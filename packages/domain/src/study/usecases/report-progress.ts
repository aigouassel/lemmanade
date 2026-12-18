import { LEVELS } from "../../curriculum.ts";
import type { ProgressRepository } from "../repositories/progress-repository.ts";
import {
  SHEET_KINDS,
  type DomainProgress,
  type NotionMaterial,
  type NotionProgress,
  type ProgressReport,
  type ProgressSummary,
  type SheetProgress,
} from "../types.ts";
import { SHEET_WORKSHOP_ORDER, sheetWorkshopDomain } from "./write-sheet-brief.ts";

/**
 * Where the bank stands, notion by notion: the progress of each sheet and the exercises by status,
 * added up per domain and overall. The domains come in the sheet workshop's order.
 */
export async function reportProgress(progress: ProgressRepository): Promise<ProgressReport> {
  const notions = (await progress.material()).map(withEveryKind);
  const lacking = notions.filter((n) => SHEET_KINDS.some((k) => !isTaken(n.sheets[k])));
  const domains = SHEET_WORKSHOP_ORDER.flatMap((domain): DomainProgress[] => {
    const own = notions.filter((n) => n.domain === domain).sort(byLevelThenTitle);
    return own.length === 0 ? [] : [{ domain, summary: summarize(own), notions: own }];
  });
  return {
    current: sheetWorkshopDomain((d) => lacking.some((n) => n.domain === d)),
    total: summarize(notions),
    domains,
  };
}

/** A sheet the writer has no more to write: verified, or awaiting its check. */
const isTaken = (p: SheetProgress) => p === "verified" || p === "pending";

function withEveryKind({ sheets, ...n }: NotionMaterial): NotionProgress {
  return { ...n, sheets: { course: sheets.course ?? "missing", method: sheets.method ?? "missing" } };
}

function byLevelThenTitle(a: NotionProgress, b: NotionProgress): number {
  return LEVELS.indexOf(a.level) - LEVELS.indexOf(b.level) || a.title.localeCompare(b.title, "fr");
}

function summarize(notions: NotionProgress[]): ProgressSummary {
  // Every progress present, at 0 when no sheet has it; a new one fails to typecheck here.
  const sheets: ProgressSummary["sheets"] = { verified: 0, pending: 0, refused: 0, missing: 0 };
  const exercises = { verified: 0, pending: 0, refused: 0 };
  let covered = 0;
  let withoutExercise = 0;
  for (const n of notions) {
    for (const kind of SHEET_KINDS) sheets[n.sheets[kind]] += 1;
    if (SHEET_KINDS.every((k) => n.sheets[k] === "verified")) covered += 1;
    exercises.verified += n.exercises.verified;
    exercises.pending += n.exercises.pending;
    exercises.refused += n.exercises.refused;
    if (n.exercises.verified === 0) withoutExercise += 1;
  }
  return { notions: notions.length, covered, sheets, exercises, withoutExercise };
}
