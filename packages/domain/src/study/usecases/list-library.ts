import { libraryOrder } from "../entities/sheet.ts";
import type { SheetRepository } from "../repositories/sheet-repository.ts";
import type { SheetSummary } from "../types.ts";

/** The library: every sheet of the bank, by notion title then course before method. */
export async function listLibrary(sheets: SheetRepository): Promise<SheetSummary[]> {
  return (await sheets.listBank()).sort(libraryOrder);
}
