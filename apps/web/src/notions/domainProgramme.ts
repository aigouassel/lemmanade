import { DOMAINS, LEVELS, programmeOf, type Domain, type Level, type NotionGraph, type NotionNode, type SheetKind, type SheetListItem } from "@lemmanade/shared";

/** A step of a domain's programme: a notion, and the id of each kind of sheet it has in the bank. */
export type ProgrammeStep = { notion: NotionNode; sheets: Partial<Record<SheetKind, string>> };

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

/**
 * The level to show: the one in the address when it is valid, else the first level where the
 * domain has notions (L1–L2 if it has none at all).
 */
export function chosenLevel(param: string | null, counts: Record<Level, number>): Level {
  if (param && (LEVELS as readonly string[]).includes(param)) return param as Level;
  return LEVELS.find((l) => counts[l] > 0) ?? LEVELS[0];
}

/** The programme of a domain at a level, each notion with its sheets (none while they load). */
export function programmeSteps(graph: NotionGraph, sheets: SheetListItem[], domain: Domain, level: Level): ProgrammeStep[] {
  const bySlug = new Map<string, ProgrammeStep["sheets"]>();
  for (const { id, kind, notion } of sheets) bySlug.set(notion.slug, { ...bySlug.get(notion.slug), [kind]: id });
  return programmeOf(graph.notions, graph.links, domain, level).map((notion) => ({ notion, sheets: bySlug.get(notion.slug) ?? {} }));
}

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
