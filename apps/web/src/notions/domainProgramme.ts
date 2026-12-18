import { DOMAINS, LEVELS, levelsCoveredBy, type Domain, type Level, type NotionGraph } from "@terramath/sdk";

/** The domain named by an address segment, or null: the key is the stable English one. */
export function parseDomain(segment: string): Domain | null {
  return (DOMAINS as readonly string[]).includes(segment) ? (segment as Domain) : null;
}

/** How many notions the domain has at each level. */
export function countsByLevel(graph: NotionGraph, domain: Domain): Record<Level, number> {
  // Every level, typed: a level added to the curriculum fails here until it is counted.
  const counts: Record<Level, number> = { "L1-L2": 0, L3: 0, M1: 0, M2: 0 };
  for (const n of graph.notions) if (n.domain === domain) counts[n.level] += 1;
  return counts;
}

/** The anchor of a level's programme on a domain's page (/domaines/:domain#L3). */
export const levelAnchor = (level: Level) => level;

/** A row of the domains index: a domain, its notions per level, and the levels it covers. */
export type DomainRow = { domain: Domain; counts: Record<Level, number>; total: number; covered: Level[] };

/** Every domain, in the order of its French name, with its notions per level. */
export function domainRows(graph: NotionGraph, label: (domain: Domain) => string): DomainRow[] {
  return [...DOMAINS]
    .sort((a, b) => label(a).localeCompare(label(b), "fr"))
    .map((domain) => {
      const counts = countsByLevel(graph, domain);
      return { domain, counts, total: LEVELS.reduce((sum, level) => sum + counts[level], 0), covered: levelsCoveredBy(graph.notions, domain) };
    });
}

/** The level the index of the domains is read at: one level, or all of them. */
export type IndexLevel = Level | "all";

/*
 * The level of the index is kept in the address (/domaines?niveau=L3, ?niveau=all), like the
 * filters of the map. Without it, the index opens at the student's level, else at all levels.
 */
const LEVEL_PARAM = "niveau";
const ALL_LEVELS = "all";

/** The level the address asks the index for, else the student's (`null`: a visitor, or no level declared), else all. */
export function indexLevelFrom(params: URLSearchParams, studentLevel: Level | null): IndexLevel {
  const asked = params.get(LEVEL_PARAM);
  if (asked === ALL_LEVELS) return "all";
  return LEVELS.find((level) => level === asked) ?? studentLevel ?? "all";
}

/** The address parameters that keep this level of the index. */
export function indexLevelParams(level: IndexLevel): URLSearchParams {
  return new URLSearchParams({ [LEVEL_PARAM]: level === "all" ? ALL_LEVELS : level });
}

/** A domain in the index: its notions at the level read, whether the reader favours it, and where it leads. */
export type IndexRow = { domain: Domain; count: number; favourite: boolean; href: string };

/**
 * The index of the domains at a level for this reader (`null`: a visitor), in the order of the
 * rows: favouring a domain does not move it. At one level, only the domains that cover it, each
 * with its notions at that level and leading to its page at that level; at all levels, every
 * domain, with all its notions.
 */
export function indexRows(rows: ReadonlyArray<DomainRow>, student: FocusStudent | null, level: IndexLevel): IndexRow[] {
  return rows
    .filter((row) => level === "all" || row.covered.includes(level))
    .map((row) => ({
      domain: row.domain,
      count: level === "all" ? row.total : row.counts[level],
      favourite: student?.favouriteDomains.includes(row.domain) ?? false,
      href: level === "all" ? domainHref(row.domain) : domainLevelHref(row.domain, level),
    }));
}

/**
 * How a domain's page shows itself (docs/domain-focus.md), the same for every reader. `normal`:
 * the levels the domain covers, one column each. `focus`: one level it covers, with what it takes
 * to study it, asked in the address (/domaines/probability?niveau=L3).
 */
export type DomainView = { kind: "normal" } | { kind: "focus"; level: Level };

/** What the view needs of a student: what they favour. */
type FocusStudent = { favouriteDomains: ReadonlyArray<Domain> };

/**
 * The view the address asks for, given the levels the domain covers: the focus on a level it
 * covers, else the normal view (no level asked, one it does not cover, or one that does not exist).
 */
export function domainView(covered: ReadonlyArray<Level>, params: URLSearchParams): DomainView {
  const level = covered.find((l) => l === params.get(LEVEL_PARAM));
  return level ? { kind: "focus", level } : { kind: "normal" };
}

/** The address of a domain's page: the normal view (a level's column with `#L3`). */
export function domainHref(domain: Domain): string {
  return `/domaines/${domain}`;
}

/** The address of a domain's page at a level (/domaines/probability?niveau=L3). */
export function domainLevelHref(domain: Domain, level: Level): string {
  return `/domaines/${domain}?${LEVEL_PARAM}=${level}`;
}
