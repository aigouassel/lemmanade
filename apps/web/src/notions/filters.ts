import type { Domain, Level, NotionGraph, NotionNode } from "@lemmanade/shared";
import { DOMAIN_LABELS } from "../i18n/labels.ts";

/** What the notion map shows: one level, one domain, or everything. */
export type NotionFilters = { level: Level | "all"; domain: Domain | "all" };

export const NO_FILTERS: NotionFilters = { level: "all", domain: "all" };

export function matchesFilters(notion: NotionNode, filters: NotionFilters): boolean {
  return (filters.level === "all" || notion.level === filters.level) && (filters.domain === "all" || notion.domain === filters.domain);
}

/** The notions a filter sets aside: the map fades them, at their place. */
export function filteredOut(notions: ReadonlyArray<NotionNode>, filters: NotionFilters): Set<string> {
  return new Set(notions.filter((n) => !matchesFilters(n, filters)).map((n) => n.slug));
}

/** "algèbre linéaire" → "Algèbre linéaire": a domain label at the start of a line. */
export function capitalized(label: string): string {
  return label.charAt(0).toLocaleUpperCase("fr") + label.slice(1);
}

export type ListedNotion = NotionNode & { prerequisites: string[]; related: string[] };
export type ListedDomain = { domain: Domain; notions: ListedNotion[] };

export const LEVEL_ORDER: Record<Level, number> = { "L1-L2": 0, L3: 1, M1: 2 };

/**
 * The text view of the map: the domains matching the filters (in French alphabetical order),
 * each with its notions by level then title, and the titles of their prerequisites and of the
 * notions to explore. A filter hides here what the map only fades.
 */
export function listNotions(graph: NotionGraph, filters: NotionFilters): ListedDomain[] {
  const title = new Map(graph.notions.map((n) => [n.slug, n.title]));
  const byTitle = (a: string, b: string) => a.localeCompare(b, "fr");
  const domains = new Map<Domain, ListedNotion[]>();
  for (const n of graph.notions) {
    if (!matchesFilters(n, filters)) continue;
    const prerequisites = graph.links.filter((l) => l.kind === "prerequisite" && l.to === n.slug).map((l) => title.get(l.from)!);
    const related = graph.links
      .filter((l) => l.kind === "related" && (l.from === n.slug || l.to === n.slug))
      .map((l) => title.get(l.from === n.slug ? l.to : l.from)!);
    const list = domains.get(n.domain) ?? [];
    list.push({ ...n, prerequisites: prerequisites.sort(byTitle), related: related.sort(byTitle) });
    domains.set(n.domain, list);
  }
  return [...domains]
    .map(([domain, notions]) => ({
      domain,
      notions: notions.sort((a, b) => LEVEL_ORDER[a.level] - LEVEL_ORDER[b.level] || byTitle(a.title, b.title)),
    }))
    .sort((a, b) => byTitle(DOMAIN_LABELS[a.domain], DOMAIN_LABELS[b.domain]));
}
