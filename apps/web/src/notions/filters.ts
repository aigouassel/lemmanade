import type { Domain, Level, NotionNode } from "@lemmanade/shared";

/** What the notion map shows: the chosen levels and domains. None chosen means all of them. */
export type NotionFilters = { levels: ReadonlyArray<Level>; domains: ReadonlyArray<Domain> };

export const NO_FILTERS: NotionFilters = { levels: [], domains: [] };

export function isFiltering(filters: NotionFilters): boolean {
  return filters.levels.length > 0 || filters.domains.length > 0;
}

export function matchesFilters(notion: NotionNode, filters: NotionFilters): boolean {
  return (
    (filters.levels.length === 0 || filters.levels.includes(notion.level)) &&
    (filters.domains.length === 0 || filters.domains.includes(notion.domain))
  );
}

/** The notions the filters set aside: the map veils or hides them, at their place. */
export function filteredOut(notions: ReadonlyArray<NotionNode>, filters: NotionFilters): Set<string> {
  return new Set(notions.filter((n) => !matchesFilters(n, filters)).map((n) => n.slug));
}

/** "algèbre linéaire" → "Algèbre linéaire": a domain label at the start of a line. */
export function capitalized(label: string): string {
  return label.charAt(0).toLocaleUpperCase("fr") + label.slice(1);
}
