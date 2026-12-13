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
 * Only what differs from the default is written. The level filter's default is the student's own
 * level: no `niveau` means that level, and `niveau=all` says every level, on purpose.
 */
const PARAM = { levels: "niveau", domains: "domaine", setAside: "ecarte", focus: "focus", reach: "portee", focusSetAside: "hors-chemins" } as const;
const ALL = "all";

function listParam<T extends string>(params: URLSearchParams, name: string, allowed: readonly T[]): T[] {
  const values = params.getAll(name).flatMap((v) => v.split(","));
  return allowed.filter((a) => values.includes(a));
}

const sameLevels = (a: ReadonlyArray<Level>, b: ReadonlyArray<Level>) => a.length === b.length && a.every((level) => b.includes(level));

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

/** The address of a view: only what differs from the default, in a stable order. */
export function mapViewToParams(view: MapView, startingLevels: ReadonlyArray<Level>): URLSearchParams {
  const params = new URLSearchParams();
  const { levels, domains } = view.filters;
  if (!sameLevels(levels, startingLevels)) params.set(PARAM.levels, levels.length > 0 ? LEVELS.filter((l) => levels.includes(l)).join(",") : ALL);
  if (domains.length > 0) params.set(PARAM.domains, DOMAINS.filter((d) => domains.includes(d)).join(","));
  if (view.setAside === "hidden") params.set(PARAM.setAside, "hidden");
  if (view.focus) {
    params.set(PARAM.focus, view.focus.slug);
    if (view.focus.reach === "chain") params.set(PARAM.reach, "chain");
    if (view.focus.setAside === "hidden") params.set(PARAM.focusSetAside, "hidden");
  }
  return params;
}
