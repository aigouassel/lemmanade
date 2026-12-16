import type { Sheet } from "../entities/sheet.ts";
import type { SheetId, SheetSummary } from "../types.ts";

/** Reads the sheets of the bank. Every sheet is public. */
export interface SheetRepository {
  /** A sheet with its notion; `null` when there is none. */
  findById(id: SheetId): Promise<Sheet | null>;
  /** Every sheet of the bank, without content, in any order. */
  listBank(): Promise<SheetSummary[]>;
}
