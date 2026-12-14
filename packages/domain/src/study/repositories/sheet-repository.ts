import type { Sheet } from "../entities/sheet.ts";
import type { SheetId, SheetSummary } from "../types.ts";

/** Reads sheets. Who may see one is the sheet's rule (`Sheet.isReadableBy`), not the repository's. */
export interface SheetRepository {
  /** A sheet with its notion and its owner, whoever may read it; `null` when there is none. */
  findById(id: SheetId): Promise<Sheet | null>;
  /** Every sheet of the bank, without content, in any order. */
  listBank(): Promise<SheetSummary[]>;
}
