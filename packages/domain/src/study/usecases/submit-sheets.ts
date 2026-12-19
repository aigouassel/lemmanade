import { unclosedFormulas } from "../entities/sheet.ts";
import type { SheetWorkshopRepository } from "../repositories/sheet-workshop-repository.ts";
import type { SheetSubmissionResult, SubmittedSheet } from "../types.ts";

/**
 * Takes a batch from the writing task, its shape already checked against the shared schema.
 * Each sheet is judged on its own, so one bad sheet does not lose the others. Accepted sheets
 * enter the bank `pending`, never served until the verifier agrees.
 */
export async function submitSheets(
  workshop: SheetWorkshopRepository,
  sheets: SubmittedSheet[],
): Promise<SheetSubmissionResult[]> {
  const taken = await workshop.takenKinds([...new Set(sheets.map((s) => s.notion))]);
  const written = new Set([...taken].flatMap(([slug, kinds]) => kinds.map((kind) => `${slug}\n${kind}`)));

  // Sequential: a sheet of the batch is already written when an earlier one was accepted.
  const verdicts: (SheetSubmissionResult | { accepted: true; sheet: SubmittedSheet })[] = sheets.map((s) => {
    const key = `${s.notion}\n${s.kind}`;
    const open = unclosedFormulas(s.content)[0];
    if (!taken.has(s.notion)) return { accepted: false, reason: "unknown_notion", detail: s.notion };
    if (written.has(key)) return { accepted: false, reason: "already_written" };
    if (open !== undefined) return { accepted: false, reason: "unclosed_formula", detail: open };
    written.add(key);
    return { accepted: true, sheet: s };
  });

  const ids = await workshop.addPending(verdicts.flatMap((v) => ("sheet" in v ? [v.sheet] : [])));
  let next = 0;
  return verdicts.map((v) => ("sheet" in v ? { accepted: true, id: ids[next++]! } : v));
}
