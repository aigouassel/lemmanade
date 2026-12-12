import type { Domain, Level } from "../curriculum.ts";
import type { NotionLinkKind } from "./vocabulary.ts";

/**
 * A notion: the unit of study (see docs/notions.md). It has one home domain and one level, the
 * one where it is introduced. Its slug is its identity: unique across the whole graph, frozen
 * once synced, and precise enough never to become ambiguous.
 */
export type Notion = {
  slug: NotionSlug;
  domain: Domain;
  level: Level;
  /** User-facing, in French, plain text (no LaTeX: the map draws it as SVG text). */
  title: string;
};

/** Stable English identifier of a notion: lowercase words joined by hyphens. */
export type NotionSlug = string;
export const NOTION_SLUG_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;

/** An edge of the graph, by slug: see NOTION_LINK_KINDS for its direction. */
export type NotionLink = { from: NotionSlug; to: NotionSlug; kind: NotionLinkKind };

/** The whole graph: every notion, and every link between them. */
export type NotionGraph = { notions: Notion[]; links: NotionLink[] };

/** Orders notions for reading: by title, French collation. */
export function byTitle(a: Notion, b: Notion): number {
  return a.title.localeCompare(b.title, "fr");
}
