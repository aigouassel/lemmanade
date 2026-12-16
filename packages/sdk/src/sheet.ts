import { SHEET_KINDS, SHEET_STATUSES } from "@terramath/domain/study";
import { z } from "zod";

export { SHEET_KINDS, SHEET_STATUSES } from "@terramath/domain/study";
import { NotionNode } from "./notion.ts";

/**
 * Study sheets (see docs/study-sheets.md): written for one notion, in one of two kinds.
 *   course  definitions, theorems with the idea of their proof, examples
 *   method  how to handle a kind of exercise: steps, pitfalls, a worked example
 * The content is structured, each text in Markdown with LaTeX: a review can reject one item,
 * and the app renders each item with the design system's statement and proof frames.
 */
export const SheetKind = z.enum(SHEET_KINDS);
export type SheetKind = z.infer<typeof SheetKind>;

/** Where a sheet of the bank stands: only a `verified` one is served (docs/sheet-workshop.md). */
export const SheetStatus = z.enum(SHEET_STATUSES);
export type SheetStatus = z.infer<typeof SheetStatus>;

/** Markdown with LaTeX between $…$ and $$…$$. */
const Text = z.string().trim().min(1);

export const CourseSheetContent = z.object({
  /** One or two sentences: what the notion is about, what it is for. */
  intro: Text,
  definitions: z.array(z.object({ term: Text, statement: Text })).min(1),
  theorems: z.array(z.object({ name: Text, statement: Text, proofIdea: Text.optional() })),
  examples: z.array(z.object({ statement: Text, explanation: Text })),
});
export type CourseSheetContent = z.infer<typeof CourseSheetContent>;

export const MethodSheetContent = z.object({
  /** What the method achieves: "montrer qu'une matrice est diagonalisable". */
  goal: Text,
  /** The signs that call for it. */
  whenToUse: Text,
  steps: z.array(z.object({ title: Text, detail: Text })).min(2),
  pitfalls: z.array(z.object({ statement: Text, counterexample: Text.optional() })),
  workedExample: z.object({ statement: Text, solution: Text }),
});
export type MethodSheetContent = z.infer<typeof MethodSheetContent>;

/** A sheet's kind with the content of that kind: the shape stored in `sheet.content`, checked against `sheet.kind`. */
export const SheetBody = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("course"), content: CourseSheetContent }),
  z.object({ kind: z.literal("method"), content: MethodSheetContent }),
]);
export type SheetBody = z.infer<typeof SheetBody>;

export const SheetId = z.uuid();

/** A sheet as a notion's page lists it. */
export const SheetSummary = z.object({ id: SheetId, kind: SheetKind });
export type SheetSummary = z.infer<typeof SheetSummary>;

/** Response of `GET /api/sheets/:id`: the sheet and the notion it belongs to. */
export const SheetDetail = z.intersection(z.object({ id: SheetId, notion: NotionNode }), SheetBody);
export type SheetDetail = z.infer<typeof SheetDetail>;

/** A sheet as the library lists it: its kind and its notion, not its content. */
export const SheetListItem = z.object({ id: SheetId, kind: SheetKind, notion: NotionNode });
export type SheetListItem = z.infer<typeof SheetListItem>;

/** Response of `GET /api/sheets` (public): every sheet of the bank, by notion title then kind (course first). */
export const SheetLibrary = z.object({ sheets: z.array(SheetListItem) });
export type SheetLibrary = z.infer<typeof SheetLibrary>;

/** Error codes of the sheet routes, in `{ error }` bodies. */
export const SHEET_ERRORS = {
  /** 404: no such sheet. */
  notFound: "sheet_not_found",
} as const;
