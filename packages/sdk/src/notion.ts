import { NOTION_LINK_KINDS, NOTION_SLUG_PATTERN } from "@terramath/domain/study";
import { z } from "zod";

export { NOTION_LINK_KINDS, NOTION_SLUG_PATTERN, assumedBy, levelsCoveredBy, programmeOf, type AssumedGroup } from "@terramath/domain/study";
import { Domain, Level } from "./quiz.ts";

/**
 * Notions: the unit of study (see docs/notions.md). A notion has one home domain and one level,
 * the one where it is introduced. Notions are linked into a graph:
 *   prerequisite  oriented: `from` must be known before `to` ("from leads to to")
 *   related       lateral, "to explore": no dependency, stored once per pair
 */
export const NotionLinkKind = z.enum(NOTION_LINK_KINDS);
export type NotionLinkKind = z.infer<typeof NotionLinkKind>;

/** Stable English identifier of a notion: lowercase words joined by hyphens. */
export const NotionSlug = z.string().regex(NOTION_SLUG_PATTERN);
export type NotionSlug = z.infer<typeof NotionSlug>;

/** A notion as the public map shows it. */
export const NotionNode = z.object({
  slug: NotionSlug,
  domain: Domain,
  level: Level,
  /** User-facing, in French. */
  title: z.string(),
});
export type NotionNode = z.infer<typeof NotionNode>;

/** An edge of the graph, by slug: see NOTION_LINK_KINDS for its direction. */
export const NotionEdge = z.object({ from: NotionSlug, to: NotionSlug, kind: NotionLinkKind });
export type NotionEdge = z.infer<typeof NotionEdge>;

/**
 * Response of `GET /api/notions` (public): the whole graph. Notions are sorted by slug and links
 * by (from, to): the same graph always comes in the same order, so the map lays it out the same.
 */
export const NotionGraph = z.object({ notions: z.array(NotionNode), links: z.array(NotionEdge) });
export type NotionGraph = z.infer<typeof NotionGraph>;

/**
 * Response of `GET /api/notions/:slug` (public): a notion and its neighbourhood in the graph.
 * Each list is sorted by title (French collation).
 */
export const NotionDetail = z.object({
  notion: NotionNode,
  /** What to know first (`prerequisite` links towards this notion). */
  prerequisites: z.array(NotionNode),
  /** What this notion opens onto (`prerequisite` links from it). */
  leadsTo: z.array(NotionNode),
  /** "To explore": `related` links, either way. */
  related: z.array(NotionNode),
  /** The exercises (verified bank questions) that touch this notion, by level then oldest first; each has its page. */
  exercises: z.array(z.object({ id: z.uuid(), domain: Domain, level: Level, statement: z.string() })), // ExerciseSummary (exercise.ts imports this file)
  /** Its sheets in the bank: one per kind at most, course first. Same shape as SheetSummary (sheet.ts imports this file, hence spelled out). */
  sheets: z.array(z.object({ id: z.uuid(), kind: z.enum(["course", "method"]) })),
});
export type NotionDetail = z.infer<typeof NotionDetail>;

/** Error codes of the notion routes, in `{ error }` bodies. */
export const NOTION_ERRORS = {
  /** 404: no notion with this slug. */
  notFound: "notion_not_found",
} as const;
