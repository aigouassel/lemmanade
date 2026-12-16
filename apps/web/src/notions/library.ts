import { DOMAINS, LEVELS, type Domain, type Level, type NotionNode, type SheetKind, type SheetListItem } from "@terramath/sdk";
import { listLeftOpen, readList, sameChoice, writeList } from "./addressLists.ts";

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
export function fold(text: string): string {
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

/**
 * What a reader's library starts from when the address does not say: their level and favourite
 * domains (the student's, on their account, as on the map). The title search is never theirs:
 * it always starts empty.
 */
export type LibraryDefaults = { levels: ReadonlyArray<Level>; domains: ReadonlyArray<Domain> };

/** A visitor's library, and anyone's who set nothing: every level and domain. */
export const NO_LIBRARY_DEFAULTS: LibraryDefaults = { levels: [], domains: [] };

/*
 * The filters live in the address (?q=…&domaine=…&niveau=…), so a search can be shared and
 * survives "back". Parameter names are French like the route; values are the stable keys. An
 * old address with ?type=… still opens: the parameter is ignored.
 *
 * As on the map, the address is the only source of truth and says the same to whoever opens it.
 * A level or domain list it does not carry is left to its reader and takes their default; the
 * page writes it in at once (`libraryLeavesOpen`), so that sharing the address shares what is on
 * screen. `all` says "every level" or "every domain", for a reader whose default is narrower.
 */
const PARAM = { query: "q", domains: "domaine", levels: "niveau" } as const;
const ALLOWED = { domains: DOMAINS, levels: LEVELS } as const;

/** The filters an address asks for, completed by its reader's defaults; unknown values are ignored. */
export function filtersFromParams(params: URLSearchParams, defaults: LibraryDefaults = NO_LIBRARY_DEFAULTS): LibraryFilters {
  return {
    query: params.get(PARAM.query) ?? "",
    domains: readList(params, PARAM.domains, DOMAINS, defaults.domains),
    levels: readList(params, PARAM.levels, LEVELS, defaults.levels),
  };
}

/** Whether an address leaves to its reader a list their defaults set: the page then writes it in. */
export function libraryLeavesOpen(params: URLSearchParams, defaults: LibraryDefaults): boolean {
  return FACETS.some((facet) => listLeftOpen(params, PARAM[facet], defaults[facet]));
}

/**
 * The address of some filters for a reader with these defaults, in a stable order: only what
 * constrains, and `all` where the reader's default would otherwise narrow it.
 */
export function filtersToParams(filters: LibraryFilters, defaults: LibraryDefaults = NO_LIBRARY_DEFAULTS): URLSearchParams {
  const params = new URLSearchParams();
  if (filters.query.trim()) params.set(PARAM.query, filters.query);
  writeList(params, PARAM.domains, filters.domains, ALLOWED.domains, defaults.domains);
  writeList(params, PARAM.levels, filters.levels, ALLOWED.levels, defaults.levels);
  return params;
}

/** Whether the reader has defaults to come back to. */
export function hasLibraryDefaults(defaults: LibraryDefaults): boolean {
  return FACETS.some((facet) => defaults[facet].length > 0);
}

/** Whether the levels and domains are the reader's own (the title search aside). */
export function matchesDefaults(filters: LibraryFilters, defaults: LibraryDefaults): boolean {
  return sameChoice(filters.domains, defaults.domains) && sameChoice(filters.levels, defaults.levels);
}

/** The reader's own levels and domains, keeping the title search as it is. */
export function withDefaults(filters: LibraryFilters, defaults: LibraryDefaults): LibraryFilters {
  return { query: filters.query, domains: DOMAINS.filter((d) => defaults.domains.includes(d)), levels: LEVELS.filter((l) => defaults.levels.includes(l)) };
}
