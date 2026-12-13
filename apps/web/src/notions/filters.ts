import { DOMAINS, LEVELS, type Domain, type Level, type NotionNode } from "@lemmanade/shared";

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

/** What becomes of the notions set aside: under the fog, or off the map. */
export type SetAside = "veiled" | "hidden";

/** Everything the map's panel sets: the filters, and the focus on a notion when there is one. */
export type MapView = {
  filters: NotionFilters;
  setAside: SetAside;
  focus: { slug: string; reach: "neighbours" | "chain"; setAside: SetAside } | null;
};

/*
 * The map's view lives in the address (?niveau=…&domaine=…&ecarte=…&focus=…), so it can be shared
 * and survives a reload. Parameter names are French like the route; values are the stable keys.
 * The address is the only source of truth, and says the same to whoever opens it: the chosen
 * levels are always written. Only an address without `niveau` depends on its reader: it starts on
 * the student's own level, and the page then writes that level in (`niveau=all` says every level,
 * on purpose). A visitor has no level: for them no `niveau` is every level.
 */
const PARAM = { levels: "niveau", domains: "domaine", setAside: "ecarte", focus: "focus", reach: "portee", focusSetAside: "hors-chemins" } as const;
const ALL = "all";

function listParam<T extends string>(params: URLSearchParams, name: string, allowed: readonly T[]): T[] {
  const values = params.getAll(name).flatMap((v) => v.split(","));
  return allowed.filter((a) => values.includes(a));
}

/** The view an address asks for; unknown values are ignored. `startingLevels`: the student's. */
export function mapViewFromParams(params: URLSearchParams, startingLevels: ReadonlyArray<Level>): MapView {
  const asked = params.get(PARAM.levels);
  const levels = asked === null ? startingLevels : asked === ALL ? [] : listParam(params, PARAM.levels, LEVELS);
  const slug = params.get(PARAM.focus);
  return {
    filters: { levels, domains: listParam(params, PARAM.domains, DOMAINS) },
    setAside: params.get(PARAM.setAside) === "hidden" ? "hidden" : "veiled",
    focus: slug
      ? {
          slug,
          reach: params.get(PARAM.reach) === "chain" ? "chain" : "neighbours",
          setAside: params.get(PARAM.focusSetAside) === "hidden" ? "hidden" : "veiled",
        }
      : null,
  };
}

/** Whether an address leaves the levels to its reader: the page settles it for a student. */
export function leavesLevelsOpen(params: URLSearchParams): boolean {
  return !params.has(PARAM.levels);
}

/**
 * The address of a view, in a stable order. The chosen levels are always written; no level at all
 * is written `all` for a reader who has a starting level (else it would start on it again).
 */
export function mapViewToParams(view: MapView, startingLevels: ReadonlyArray<Level>): URLSearchParams {
  const params = new URLSearchParams();
  const { levels, domains } = view.filters;
  if (levels.length > 0) params.set(PARAM.levels, LEVELS.filter((l) => levels.includes(l)).join(","));
  else if (startingLevels.length > 0) params.set(PARAM.levels, ALL);
  if (domains.length > 0) params.set(PARAM.domains, DOMAINS.filter((d) => domains.includes(d)).join(","));
  if (view.setAside === "hidden") params.set(PARAM.setAside, "hidden");
  if (view.focus) {
    params.set(PARAM.focus, view.focus.slug);
    if (view.focus.reach === "chain") params.set(PARAM.reach, "chain");
    if (view.focus.setAside === "hidden") params.set(PARAM.focusSetAside, "hidden");
  }
  return params;
}
