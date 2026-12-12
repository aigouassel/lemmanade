import { z } from "zod";

/**
 * Notions: the unit of study (see docs/notions.md). A notion has one home domain and one level,
 * the one where it is introduced. Notions are linked into a graph:
 *   prerequisite  oriented: `from` must be known before `to` ("from leads to to")
 *   related       lateral, "to explore": no dependency, stored once per pair
 */
export const NOTION_LINK_KINDS = ["prerequisite", "related"] as const;
export const NotionLinkKind = z.enum(NOTION_LINK_KINDS);
export type NotionLinkKind = z.infer<typeof NotionLinkKind>;

/** Stable English identifier of a notion: lowercase words joined by hyphens. */
export const NOTION_SLUG_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;
export const NotionSlug = z.string().regex(NOTION_SLUG_PATTERN);
export type NotionSlug = z.infer<typeof NotionSlug>;
