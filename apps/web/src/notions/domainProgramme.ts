import { DOMAINS, type Domain, type Level, type NotionGraph } from "@lemmanade/shared";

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
