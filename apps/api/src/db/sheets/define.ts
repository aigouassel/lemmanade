import type { SheetBody } from "@lemmanade/shared";

/**
 * A hand-written sheet of the bank, for the notion with this slug. Synced by db:seed-sheets:
 * the bank holds one sheet per notion and kind, so editing a file here replaces that sheet.
 * Every text is Markdown with LaTeX between $…$ (inline) and $$…$$ (display); write it with
 * String.raw so that backslashes stay as typed.
 */
export type HandwrittenSheet = { notion: string } & SheetBody;
