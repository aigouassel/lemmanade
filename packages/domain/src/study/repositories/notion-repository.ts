import type { NotionGraph } from "../entities/notion-graph.ts";
import type { NotionSlug } from "../value-objects/notion-slug.ts";
import type { NotionNeighbourhood } from "../types.ts";

/** Reads the notion graph. Notions are written by db:seed-notions from the source files. */
export interface NotionRepository {
  /** The whole graph, in a stable order (notions by slug, links by `from` then `to`). */
  graph(): Promise<NotionGraph>;
  /** A notion and its neighbours, or `null` when no notion has this slug. */
  neighbourhood(slug: NotionSlug): Promise<NotionNeighbourhood | null>;
}
