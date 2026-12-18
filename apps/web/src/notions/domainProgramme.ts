import { DOMAINS, LEVELS, levelsCoveredBy, type Domain, type Level, type NotionGraph } from "@terramath/sdk";

/** The domain named by an address segment, or null: the key is the stable English one. */
export function parseDomain(segment: string): Domain | null {
  return (DOMAINS as readonly string[]).includes(segment) ? (segment as Domain) : null;
}

/** How many notions the domain has at each level. */
export function countsByLevel(graph: NotionGraph, domain: Domain): Record<Level, number> {
  const counts = { "L1-L2": 0, L3: 0, M1: 0 } satisfies Record<Level, number>;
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
      return { domain, counts, total: counts["L1-L2"] + counts.L3 + counts.M1, covered: levelsCoveredBy(graph.notions, domain) };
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
 * How a domain's page shows itself (docs/domain-focus.md). `normal`: the three levels, for a
 * visitor or a student who does not favour the domain. `focus`: one level, for a student who
 * does; no level when they declared none. `full`: the three levels for that same student, who
 * asked for them and can go back to their level.
 */
export type DomainView = { kind: "normal" } | { kind: "focus"; level: Level | null } | { kind: "full"; level: Level | null };

/**
 * What the view needs of a student: their level and what they favour. A level kept for one
 * domain is not read: the profile no longer sets it (docs/domain-focus.md).
 */
type FocusStudent = { level: Level | null; favouriteDomains: ReadonlyArray<Domain> };

/** The view of a domain's page for this reader (`null`: a visitor), who may ask for the full programme. */
export function domainView(student: FocusStudent | null, domain: Domain, asksFull: boolean): DomainView {
  if (!student || !student.favouriteDomains.includes(domain)) return { kind: "normal" };
  return { kind: asksFull ? "full" : "focus", level: student.level };
}

/*
 * The full programme is asked for in the address (?vue=full), so it survives a reload and "back"
 * leads to the focus. A link to one level's column (#L3, a breadcrumb's) asks for it too: the
 * column only exists there. Any other anchor (a section of the focus) asks for nothing.
 */
const VIEW_PARAM = "vue";
const FULL_VIEW = "full";

export function asksFullProgramme(params: URLSearchParams, hash: string): boolean {
  const anchor = decodeURIComponent(hash.slice(1));
  return params.get(VIEW_PARAM) === FULL_VIEW || LEVELS.some((level) => levelAnchor(level) === anchor);
}

/** The address of a domain's page, in its full programme when asked. */
export function domainHref(domain: Domain, view?: "full"): string {
  return view ? `/domaines/${domain}?${VIEW_PARAM}=${FULL_VIEW}` : `/domaines/${domain}`;
}

/** The address of a domain's page at a level (/domaines/probability?niveau=L3). */
export function domainLevelHref(domain: Domain, level: Level): string {
  return `/domaines/${domain}?${LEVEL_PARAM}=${level}`;
}
