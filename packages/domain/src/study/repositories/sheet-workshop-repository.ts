import type {
  NotionLackingSheets,
  PendingSheet,
  RefusedSheet,
  SheetKind,
  SheetStatusCounts,
  SheetVerdict,
  SubmittedSheet,
} from "../types.ts";

/** The sheets of the bank as the sheet workshop uses them: what is missing, what awaits its check. */
export interface SheetWorkshopRepository {
  /**
   * Every notion with at least one kind of sheet neither verified nor pending, in any order. A
   * kind whose sheet was refused is missing again, and its refusal is given.
   */
  lackingSheets(): Promise<NotionLackingSheets[]>;
  /**
   * For each of these slugs that names a notion, the kinds it already has verified or pending.
   * A slug that names no notion is absent from the map.
   */
  takenKinds(slugs: string[]): Promise<Map<string, SheetKind[]>>;
  countPending(): Promise<number>;
  /**
   * Adds the sheets as `pending`; their ids, in order. A refused sheet of the same notion and kind
   * is replaced, its reason dropped.
   */
  addPending(sheets: SubmittedSheet[]): Promise<string[]>;
  /** The pending sheets, oldest first. */
  pending(): Promise<PendingSheet[]>;
  /** Makes a pending sheet `verified` or `refused`; `false`: it was not pending. */
  settle(sheetId: string, verdict: SheetVerdict): Promise<boolean>;
  /** How many sheets are at each status, every status present. */
  countByStatus(): Promise<SheetStatusCounts>;
  /**
   * The `limit` latest refused sheets, most recently refused first. A refused sheet written again
   * is pending, no longer refused: only the refusals that stand are listed.
   */
  refused(limit: number): Promise<RefusedSheet[]>;
}
