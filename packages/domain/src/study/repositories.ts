import type { NotionGraph } from "./graph.ts";
import type { Notion, NotionSlug } from "./notion.ts";
import type { Sheet, SheetId, SheetSummary } from "./sheet.ts";
import type { SheetKind } from "./vocabulary.ts";

/** A notion with its neighbours in the graph, as its page shows it. */
export type NotionNeighbourhood = {
  notion: Notion;
  /** Notions to know first (incoming `prerequisite` links), by title. */
  prerequisites: Notion[];
  /** Notions it is a prerequisite of (outgoing `prerequisite` links), by title. */
  leadsTo: Notion[];
  /** Notions to explore alongside (`related` links), by title. */
  related: Notion[];
  /** How many bank questions work on it. */
  questionCount: number;
  /** Its bank sheets, course before method. */
  sheets: { id: SheetId; kind: SheetKind }[];
};

/** Reads the notion graph. Notions are written by db:seed-notions from the source files. */
export interface NotionRepository {
  /** The whole graph, in a stable order (notions by slug, links by `from` then `to`). */
  graph(): Promise<NotionGraph>;
  /** A notion and its neighbours, or `null` when no notion has this slug. */
  neighbourhood(slug: NotionSlug): Promise<NotionNeighbourhood | null>;
}

/** Reads sheets. Who may see one is the sheet's rule (`Sheet.isReadableBy`), not the repository's. */
export interface SheetRepository {
  /** A sheet with its notion and its owner, whoever may read it; `null` when there is none. */
  findById(id: SheetId): Promise<Sheet | null>;
  /** Every sheet of the bank, without content, in any order. */
  listBank(): Promise<SheetSummary[]>;
}
