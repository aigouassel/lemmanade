import type { SheetRepository } from "./repositories.ts";
import { canRead, libraryOrder, type Sheet, type SheetId, type SheetSummary } from "./sheet.ts";

/*
 * Use cases of the study context that read: they apply the domain's rules to what the
 * repositories return.
 */

/**
 * A sheet for this reader, or `null` when there is none they may read. Someone else's private
 * sheet answers like a missing one, so guessing an id tells nothing.
 */
export async function readSheet(sheets: SheetRepository, id: SheetId, viewerId: string | null): Promise<Sheet | null> {
  const sheet = await sheets.findById(id);
  return sheet && canRead(sheet, viewerId) ? sheet : null;
}

/** The library: every sheet of the bank, by notion title then course before method. */
export async function listLibrary(sheets: SheetRepository): Promise<SheetSummary[]> {
  return (await sheets.listBank()).sort(libraryOrder);
}
