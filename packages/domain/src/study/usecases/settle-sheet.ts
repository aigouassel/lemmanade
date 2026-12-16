import type { SheetWorkshopRepository } from "../repositories/sheet-workshop-repository.ts";
import type { SheetVerdict } from "../types.ts";

export type SheetSettlement = "settled" | "not_pending" | "reason_required";

/**
 * The verifier's verdict on a pending sheet. A sheet has no answer to find first, so there is
 * no blind step: the verifier rereads it and redoes its computations. A refusal says why: the
 * next brief gives it to the writer, who writes the sheet again.
 */
export async function settleSheet(
  workshop: SheetWorkshopRepository,
  sheetId: string,
  verdict: SheetVerdict,
): Promise<SheetSettlement> {
  if (!verdict.agrees && verdict.reason.trim() === "") return "reason_required";
  return (await workshop.settle(sheetId, verdict)) ? "settled" : "not_pending";
}
