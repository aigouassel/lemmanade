import type { Notion } from "./notion.ts";
import type { SheetKind } from "./vocabulary.ts";

/*
 * Study sheets (see docs/study-sheets.md): written for one notion, in one of two kinds. Every
 * text is Markdown with LaTeX between $…$ and $$…$$. The content is structured: a review can
 * reject one item, and the app renders each item in its own frame.
 */

export type CourseContent = {
  /** One or two sentences: what the notion is about, what it is for. */
  intro: string;
  definitions: { term: string; statement: string }[];
  theorems: { name: string; statement: string; proofIdea?: string | undefined }[];
  examples: { statement: string; explanation: string }[];
};

export type MethodContent = {
  /** What the method achieves: "montrer qu'une matrice est diagonalisable". */
  goal: string;
  /** The signs that call for it. */
  whenToUse: string;
  steps: { title: string; detail: string }[];
  pitfalls: { statement: string; counterexample?: string | undefined }[];
  workedExample: { statement: string; solution: string };
};

/** A sheet's kind with the content of that kind. */
export type SheetBody = { kind: "course"; content: CourseContent } | { kind: "method"; content: MethodContent };

export type SheetId = string;

/**
 * A sheet and the notion it belongs to. `ownerId` null: a sheet of the bank, shared by
 * everyone; otherwise a private sheet, made on request for its owner.
 */
export type Sheet = { id: SheetId; notion: Notion; ownerId: string | null } & SheetBody;

/** A sheet as a list shows it: its kind and its notion, not its content. */
export type SheetSummary = { id: SheetId; kind: SheetKind; notion: Notion };

/**
 * Who may read a sheet: anyone for a bank sheet, only its owner for a private one. A visitor
 * (`viewerId` null) reads the bank only.
 */
export function canRead(sheet: Pick<Sheet, "ownerId">, viewerId: string | null): boolean {
  return sheet.ownerId === null || sheet.ownerId === viewerId;
}

/** The order of the library: by notion title (French collation), then course before method. */
export function libraryOrder(a: SheetSummary, b: SheetSummary): number {
  return a.notion.title.localeCompare(b.notion.title, "fr") || kindRank(a.kind) - kindRank(b.kind);
}

const kindRank = (kind: SheetKind) => (kind === "course" ? 0 : 1);

/** Every text of a sheet's content, with its path ("steps.2.detail"). */
export function sheetTexts(value: unknown, path = ""): [string, string][] {
  if (typeof value === "string") return [[path, value]];
  if (Array.isArray(value)) return value.flatMap((v, i) => sheetTexts(v, path ? `${path}.${i}` : String(i)));
  if (typeof value === "object" && value !== null)
    return Object.entries(value).flatMap(([k, v]) => sheetTexts(v, path ? `${path}.${k}` : k));
  return [];
}

/** Whether a text closes every formula it opens: an even number of unescaped `$`. */
export function closesFormulas(text: string): boolean {
  return (text.replace(/\\\$/g, "").match(/\$/g)?.length ?? 0) % 2 === 0;
}
