import type { Sheet } from "../entities/sheet.ts";
import type { SheetId, SheetSummary } from "../types.ts";

/** Reads the sheets of the bank that can be served: the verified ones, all public. */
export interface SheetRepository {
  /** A verified sheet with its notion; `null` when there is none (or it is not verified). */
  findById(id: SheetId): Promise<Sheet | null>;
  /** Every verified sheet of the bank, without content, in any order. */
  listBank(): Promise<SheetSummary[]>;
}
