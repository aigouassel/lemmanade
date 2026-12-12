import { DOMAINS, LEVELS, type Domain, type Level, type NotionNode, type SheetKind, type SheetListItem } from "@lemmanade/shared";

/** A row of the library: a notion, and the id of each kind of sheet it has in the bank. */
export type LibraryNotion = { notion: NotionNode; sheets: Partial<Record<SheetKind, string>> };

/** The library's search: a text on the notion title, and facets (empty: no constraint). */
export type LibraryFilters = { query: string; domains: Domain[]; levels: Level[] };
export type LibraryFacet = "domains" | "levels";

export const NO_LIBRARY_FILTERS: LibraryFilters = { query: "", domains: [], levels: [] };

const FACETS = ["domains", "levels"] as const;

/**
 * One row per notion, in the order of the sheets (the API's: notion title, then kind). A
 * notion appears once whatever its number of sheets.
 */
export function groupByNotion(sheets: SheetListItem[]): LibraryNotion[] {
  const rows = new Map<string, LibraryNotion>();
  for (const { id, kind, notion } of sheets) {
    const row = rows.get(notion.slug) ?? { notion, sheets: {} };
    row.sheets[kind] = id;
    rows.set(notion.slug, row);
  }
  return [...rows.values()];
}

/** Lowercase, without accents: "Théorème" and "theoreme" match. */
function fold(text: string): string {
  return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLocaleLowerCase("fr").trim();
}

const valueOf = {
  domains: (n: LibraryNotion) => n.notion.domain,
  levels: (n: LibraryNotion) => n.notion.level,
} as const;

/** Whether a notion passes the filters, leaving one facet aside (to count that facet's options). */
function passes(row: LibraryNotion, filters: LibraryFilters, except?: LibraryFacet): boolean {
  const words = fold(filters.query).split(/\s+/).filter(Boolean);
  const title = fold(row.notion.title);
  if (!words.every((w) => title.includes(w))) return false;
  return FACETS.every((facet) => {
    const chosen: readonly string[] = filters[facet];
    return facet === except || chosen.length === 0 || chosen.includes(valueOf[facet](row));
  });
}

/** The notions that pass every filter, in the order given. */
export function searchNotions(rows: LibraryNotion[], filters: LibraryFilters): LibraryNotion[] {
  return rows.filter((r) => passes(r, filters));
}

/**
 * How many notions each option of a facet would give, with the other filters applied: ticking
 * an option adds exactly that many (options of one facet combine with "or").
 */
export function facetCounts(rows: LibraryNotion[], filters: LibraryFilters, facet: LibraryFacet): Map<string, number> {
  const counts = new Map<string, number>();
  for (const r of rows) {
    if (!passes(r, filters, facet)) continue;
    const value = valueOf[facet](r);
    counts.set(value, (counts.get(value) ?? 0) + 1);
  }
  return counts;
}

/*
 * The filters live in the address (?q=…&domaine=…&niveau=…), so a search can be shared and
 * survives "back". Parameter names are French like the route; values are the stable keys. An
 * old address with ?type=… still opens: the parameter is ignored.
 */
const PARAM = { query: "q", domains: "domaine", levels: "niveau" } as const;

function listParam<T extends string>(params: URLSearchParams, name: string, allowed: readonly T[]): T[] {
  const values = params.getAll(name).flatMap((v) => v.split(","));
  return allowed.filter((a) => values.includes(a));
}

/** The filters an address asks for; unknown values are ignored. */
export function filtersFromParams(params: URLSearchParams): LibraryFilters {
  return {
    query: params.get(PARAM.query) ?? "",
    domains: listParam(params, PARAM.domains, DOMAINS),
    levels: listParam(params, PARAM.levels, LEVELS),
  };
}

/** The address of some filters: only what constrains, in a stable order. */
export function filtersToParams(filters: LibraryFilters): URLSearchParams {
  const params = new URLSearchParams();
  if (filters.query.trim()) params.set(PARAM.query, filters.query);
  for (const facet of FACETS) {
    if (filters[facet].length > 0) params.set(PARAM[facet], filters[facet].join(","));
  }
  return params;
}
