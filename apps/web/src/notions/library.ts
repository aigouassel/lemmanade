import { DOMAINS, LEVELS, SHEET_KINDS, type Domain, type Level, type SheetKind, type SheetListItem } from "@lemmanade/shared";

/** The library's search: a text on the notion title, and facets (empty: no constraint). */
export type LibraryFilters = { query: string; domains: Domain[]; kinds: SheetKind[]; levels: Level[] };
export type LibraryFacet = "domains" | "kinds" | "levels";

export const NO_LIBRARY_FILTERS: LibraryFilters = { query: "", domains: [], kinds: [], levels: [] };

/** Lowercase, without accents: "Théorème" and "theoreme" match. */
function fold(text: string): string {
  return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLocaleLowerCase("fr").trim();
}

const valueOf = {
  domains: (s: SheetListItem) => s.notion.domain,
  kinds: (s: SheetListItem) => s.kind,
  levels: (s: SheetListItem) => s.notion.level,
} as const;

/** Whether a sheet passes the filters, leaving one facet aside (to count that facet's options). */
function passes(sheet: SheetListItem, filters: LibraryFilters, except?: LibraryFacet): boolean {
  const words = fold(filters.query).split(/\s+/).filter(Boolean);
  const title = fold(sheet.notion.title);
  if (!words.every((w) => title.includes(w))) return false;
  return (["domains", "kinds", "levels"] as const).every((facet) => {
    const chosen: readonly string[] = filters[facet];
    return facet === except || chosen.length === 0 || chosen.includes(valueOf[facet](sheet));
  });
}

/** The sheets that pass every filter, in the order given (the API's: notion title, then kind). */
export function searchSheets(sheets: SheetListItem[], filters: LibraryFilters): SheetListItem[] {
  return sheets.filter((s) => passes(s, filters));
}

/**
 * How many sheets each option of a facet would give, with the other filters applied: ticking
 * an option adds exactly that many (options of one facet combine with "or").
 */
export function facetCounts(sheets: SheetListItem[], filters: LibraryFilters, facet: LibraryFacet): Map<string, number> {
  const counts = new Map<string, number>();
  for (const s of sheets) {
    if (!passes(s, filters, facet)) continue;
    const value = valueOf[facet](s);
    counts.set(value, (counts.get(value) ?? 0) + 1);
  }
  return counts;
}

/*
 * The filters live in the address (?q=…&domaine=…&type=…&niveau=…), so a search can be shared
 * and survives "back". Parameter names are French like the route; values are the stable keys.
 */
const PARAM = { query: "q", domains: "domaine", kinds: "type", levels: "niveau" } as const;

function listParam<T extends string>(params: URLSearchParams, name: string, allowed: readonly T[]): T[] {
  const values = params.getAll(name).flatMap((v) => v.split(","));
  return allowed.filter((a) => values.includes(a));
}

/** The filters an address asks for; unknown values are ignored. */
export function filtersFromParams(params: URLSearchParams): LibraryFilters {
  return {
    query: params.get(PARAM.query) ?? "",
    domains: listParam(params, PARAM.domains, DOMAINS),
    kinds: listParam(params, PARAM.kinds, SHEET_KINDS),
    levels: listParam(params, PARAM.levels, LEVELS),
  };
}

/** The address of some filters: only what constrains, in a stable order. */
export function filtersToParams(filters: LibraryFilters): URLSearchParams {
  const params = new URLSearchParams();
  if (filters.query.trim()) params.set(PARAM.query, filters.query);
  for (const facet of ["domains", "kinds", "levels"] as const) {
    if (filters[facet].length > 0) params.set(PARAM[facet], filters[facet].join(","));
  }
  return params;
}
