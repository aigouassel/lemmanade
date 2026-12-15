import { DOMAINS, LEVELS, levelOf, type Domain, type Level, type NotionGraph } from "@terramath/sdk";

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

/** A row of the domains index: a domain and its notions per level. */
export type DomainRow = { domain: Domain; counts: Record<Level, number>; total: number };

/** Every domain, in the order of its French name, with its notions per level. */
export function domainRows(graph: NotionGraph, label: (domain: Domain) => string): DomainRow[] {
  return [...DOMAINS]
    .sort((a, b) => label(a).localeCompare(label(b), "fr"))
    .map((domain) => {
      const counts = countsByLevel(graph, domain);
      return { domain, counts, total: counts["L1-L2"] + counts.L3 + counts.M1 };
    });
}

/** A domain in the index: whether the reader favours it, and the level they study it at (docs/domain-focus.md). */
export type IndexRow = DomainRow & { favourite: boolean; level: Level | null };

/**
 * The index of the domains for this reader (`null`: a visitor). The domains a student favours
 * come first, then the others; each group in the order of its French names. A favoured domain
 * carries its level: the one set for it, else the student's, else none.
 */
export function indexRows(rows: ReadonlyArray<DomainRow>, student: FocusStudent | null): IndexRow[] {
  const indexed = rows.map((row) => {
    const favourite = student?.favouriteDomains.includes(row.domain) ?? false;
    return { ...row, favourite, level: student && favourite ? levelOf(student, row.domain) : null };
  });
  // A stable sort: each group keeps the order of the rows it was given.
  return indexed.sort((a, b) => Number(b.favourite) - Number(a.favourite));
}

/**
 * How a domain's page shows itself (docs/domain-focus.md). `normal`: the three levels, for a
 * visitor or a student who does not favour the domain. `focus`: one level, for a student who
 * does; no level when they declared none. `full`: the three levels for that same student, who
 * asked for them and can go back to their level.
 */
export type DomainView = { kind: "normal" } | { kind: "focus"; level: Level | null } | { kind: "full"; level: Level | null };

/** What the view needs of a student: their level, the ones they set per domain, and what they favour. */
type FocusStudent = { level: Level | null; favouriteDomains: ReadonlyArray<Domain>; domainLevels: Partial<Record<Domain, Level>> };

/** The view of a domain's page for this reader (`null`: a visitor), who may ask for the full programme. */
export function domainView(student: FocusStudent | null, domain: Domain, asksFull: boolean): DomainView {
  if (!student || !student.favouriteDomains.includes(domain)) return { kind: "normal" };
  return { kind: asksFull ? "full" : "focus", level: levelOf(student, domain) };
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
