import type { Domain, Level } from "../curriculum.ts";
import type { Notion } from "./entities/notion.ts";

/*
 * The study context: notions, the graph between them, and the sheets written for them.
 */

/**
 * How two notions are linked (see docs/notions.md):
 *   prerequisite  oriented: `from` must be known before `to` ("from leads to to")
 *   related       lateral, "to explore": no dependency, stored once per pair
 */
export const NOTION_LINK_KINDS = ["prerequisite", "related"] as const;
export type NotionLinkKind = (typeof NOTION_LINK_KINDS)[number];

/** A course sheet (definitions, theorems, examples) or a method sheet (steps, pitfalls). */
export const SHEET_KINDS = ["course", "method"] as const;
export type SheetKind = (typeof SHEET_KINDS)[number];

/** An edge of the graph, by slug: see NOTION_LINK_KINDS for its direction. */
export type NotionLink = { from: string; to: string; kind: NotionLinkKind };

/**
 * A notion as it is defined, with its links named by slug (apps/api/src/db/notions/ writes
 * them; db:seed-notions checks them with validateNotions, then stores them).
 */
export type NotionSource = {
  slug: string;
  domain: Domain;
  level: Level;
  /** User-facing, in French. */
  title: string;
  /** Notions to know before this one: each gives a `prerequisite` link from it to this notion. */
  prerequisites?: string[];
  /** Notions to explore alongside: a `related` link, without dependency. */
  related?: string[];
};

/** Bank question id → slugs of the notions it works on. */
export type QuestionNotions = Record<string, string[]>;

/** An edge being built from the source files (same shape as a stored link). */
export type NotionEdge = NotionLink;

/** An exercise as a notion's page lists it: its statement, and where it stands. */
export type NotionExercise = { id: string; domain: Domain; level: Level; statement: string };

/** A notion with its neighbours in the graph, as its page shows it. */
export type NotionNeighbourhood = {
  notion: Notion;
  /** Notions to know first (incoming `prerequisite` links), by title. */
  prerequisites: Notion[];
  /** Notions it is a prerequisite of (outgoing `prerequisite` links), by title. */
  leadsTo: Notion[];
  /** Notions to explore alongside (`related` links), by title. */
  related: Notion[];
  /** The verified bank questions that touch it, read as exercises: by level, then oldest first. */
  exercises: NotionExercise[];
  /** Its bank sheets, course before method. */
  sheets: { id: SheetId; kind: SheetKind }[];
};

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

/** A sheet as a list shows it (a read projection): its kind and its notion, not its content. */
export type SheetSummary = { id: SheetId; kind: SheetKind; notion: Notion };

/**
 * A user as someone who studies, by what they tell of themselves: the level they identify with
 * (`null` when they declared none: the app is then not tailored to a level), and the domains
 * they prefer (none by default: no domain is then put forward). Declarations, not measures: they
 * say nothing of what they answered in quizzes.
 */
/**
 * A user as someone who studies. `level` is the level they identify with, everywhere (`null`:
 * none declared); `favouriteDomains` the domains they study at the moment; `domainLevels` the
 * level they set for a domain, apart from their own. A domain without one follows `level`.
 */
export type Student = { level: Level | null; favouriteDomains: Domain[]; domainLevels: Partial<Record<Domain, Level>> };
