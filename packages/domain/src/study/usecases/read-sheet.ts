import type { Sheet } from "../entities/sheet.ts";
import type { SheetRepository } from "../repositories/sheet-repository.ts";
import type { SheetId } from "../types.ts";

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
  return sheet?.isReadableBy(viewerId) ? sheet : null;
}
