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
