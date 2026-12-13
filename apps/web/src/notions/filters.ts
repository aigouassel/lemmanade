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
/** How far a focus keeps a notion's paths: its direct neighbours, or its whole chain. */
export type Reach = "neighbours" | "chain";

const SET_ASIDES: readonly SetAside[] = ["veiled", "hidden"];
const REACHES: readonly Reach[] = ["neighbours", "chain"];

/** Everything the map's panel sets: the filters, and the focus on a notion when there is one. */
export type MapView = {
  filters: NotionFilters;
  setAside: SetAside;
  focus: { slug: string; reach: Reach; setAside: SetAside } | null;
};

/**
 * What a reader's map starts from when the address does not say: their level and favourite
 * domains (the student's, on their account), and what they set in the settings for the rest
 * (kept in their browser).
 */
export type MapDefaults = {
  levels: ReadonlyArray<Level>;
  domains: ReadonlyArray<Domain>;
  setAside: SetAside;
  reach: Reach;
  focusSetAside: SetAside;
};

/** A visitor's map, and anyone's who set nothing: every level and domain, the rest veiled, a focus on the neighbours. */
export const FACTORY_DEFAULTS: MapDefaults = { levels: [], domains: [], setAside: "veiled", reach: "neighbours", focusSetAside: "veiled" };

/*
 * The map's view lives in the address (?niveau=…&domaine=…&ecarte=…&focus=…), so it can be shared
 * and survives a reload. Parameter names are French like the route; values are the stable keys.
 *
 * The address is the only source of truth, and says the same to whoever opens it. A parameter it
 * does not carry is left to its reader: it takes their default. So that a reader's address always
 * describes what is on their screen, whatever differs from the factory default is written in:
 * their own defaults at once when they arrive (`leavesOpen`), then every choice they make. `all`
 * says "every level" or "every domain" on purpose, for a reader whose default is narrower.
 */
const PARAM = { levels: "niveau", domains: "domaine", setAside: "ecarte", focus: "focus", reach: "portee", focusSetAside: "hors-chemins" } as const;
const ALL = "all";

function listParam<T extends string>(params: URLSearchParams, name: string, allowed: readonly T[]): T[] {
  const values = params.getAll(name).flatMap((v) => v.split(","));
  return allowed.filter((a) => values.includes(a));
}

/** A list the address may leave to its reader: absent, their default; `all`, none chosen. */
function readList<T extends string>(params: URLSearchParams, name: string, allowed: readonly T[], fallback: ReadonlyArray<T>): T[] {
  const asked = params.get(name);
  if (asked === null) return allowed.filter((a) => fallback.includes(a));
  return asked === ALL ? [] : listParam(params, name, allowed);
}

function readChoice<T extends string>(params: URLSearchParams, name: string, allowed: readonly T[], fallback: T): T {
  const asked = params.get(name);
  return allowed.includes(asked as T) ? (asked as T) : fallback;
}

/** The view an address asks for, completed by its reader's defaults; unknown values are ignored. */
export function mapViewFromParams(params: URLSearchParams, defaults: MapDefaults = FACTORY_DEFAULTS): MapView {
  const slug = params.get(PARAM.focus);
  return {
    filters: {
      levels: readList(params, PARAM.levels, LEVELS, defaults.levels),
      domains: readList(params, PARAM.domains, DOMAINS, defaults.domains),
    },
    setAside: readChoice(params, PARAM.setAside, SET_ASIDES, defaults.setAside),
    focus: slug
      ? {
          slug,
          reach: readChoice(params, PARAM.reach, REACHES, defaults.reach),
          setAside: readChoice(params, PARAM.focusSetAside, SET_ASIDES, defaults.focusSetAside),
        }
      : null,
  };
}

/** Whether an address leaves to its reader something their defaults set: the page then writes it in. */
export function leavesOpen(params: URLSearchParams, defaults: MapDefaults): boolean {
  const open = (name: string, set: boolean) => set && !params.has(name);
  return (
    open(PARAM.levels, defaults.levels.length > 0) ||
    open(PARAM.domains, defaults.domains.length > 0) ||
    open(PARAM.setAside, defaults.setAside !== FACTORY_DEFAULTS.setAside) ||
    (params.has(PARAM.focus) &&
      (open(PARAM.reach, defaults.reach !== FACTORY_DEFAULTS.reach) ||
        open(PARAM.focusSetAside, defaults.focusSetAside !== FACTORY_DEFAULTS.focusSetAside)))
  );
}

/**
 * The address of a view for a reader with these defaults, in a stable order. A parameter is left
 * out only when both the view and the reader's default are the factory's: read by anyone else,
 * what is written means the same.
 */
export function mapViewToParams(view: MapView, defaults: MapDefaults = FACTORY_DEFAULTS): URLSearchParams {
  const params = new URLSearchParams();
  const list = <T extends string>(name: string, chosen: ReadonlyArray<T>, allowed: readonly T[], fallback: ReadonlyArray<T>) => {
    if (chosen.length > 0) params.set(name, allowed.filter((a) => chosen.includes(a)).join(","));
    else if (fallback.length > 0) params.set(name, ALL);
  };
  const choice = <T extends string>(name: string, value: T, factory: T, fallback: T) => {
    if (value !== factory || fallback !== factory) params.set(name, value);
  };
  list(PARAM.levels, view.filters.levels, LEVELS, defaults.levels);
  list(PARAM.domains, view.filters.domains, DOMAINS, defaults.domains);
  choice(PARAM.setAside, view.setAside, FACTORY_DEFAULTS.setAside, defaults.setAside);
  if (view.focus) {
    params.set(PARAM.focus, view.focus.slug);
    choice(PARAM.reach, view.focus.reach, FACTORY_DEFAULTS.reach, defaults.reach);
    choice(PARAM.focusSetAside, view.focus.setAside, FACTORY_DEFAULTS.focusSetAside, defaults.focusSetAside);
  }
  return params;
}
