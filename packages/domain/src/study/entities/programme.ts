import type { Domain, Level } from "../../curriculum.ts";

/** What the programme needs of a notion: any shape carrying these (a stored notion, an API node). */
type ProgrammeNotion = { slug: string; domain: Domain; level: Level; title: string };
type ProgrammeLink = { from: string; to: string; kind: string };

const titleCollator = new Intl.Collator("fr", { sensitivity: "base", numeric: true });

/**
 * The programme of a domain at a level: its notions, each after its prerequisites. Only the
 * prerequisites inside the selection order it (one from another domain or an earlier level is
 * known beforehand). Among notions ready at the same time, the title decides (French collation),
 * so the same graph always gives the same programme.
 *
 * Kahn's algorithm: repeatedly take, among the notions whose prerequisites are all placed, the
 * first by title. The graph has no cycle (NotionGraph.validate); were one there, its notions
 * would still be appended, by title, rather than lost.
 */
export function programmeOf<N extends ProgrammeNotion>(notions: N[], links: ProgrammeLink[], domain: Domain, level: Level): N[] {
  const selected = new Map(notions.filter((n) => n.domain === domain && n.level === level).map((n) => [n.slug, n]));
  const waiting = new Map<string, number>([...selected.keys()].map((slug) => [slug, 0]));
  const unlocks = new Map<string, string[]>();
  for (const { from, to, kind } of links) {
    if (kind !== "prerequisite" || !selected.has(from) || !selected.has(to)) continue;
    waiting.set(to, waiting.get(to)! + 1);
    unlocks.set(from, [...(unlocks.get(from) ?? []), to]);
  }

  const compare = (a: N, b: N) => titleCollator.compare(a.title, b.title) || (a.slug < b.slug ? -1 : 1);
  const ready = [...selected.values()].filter((n) => waiting.get(n.slug) === 0);
  const order: N[] = [];
  while (ready.length > 0) {
    ready.sort(compare);
    const next = ready.shift()!;
    order.push(next);
    for (const slug of unlocks.get(next.slug) ?? []) {
      const left = waiting.get(slug)! - 1;
      waiting.set(slug, left);
      if (left === 0) ready.push(selected.get(slug)!);
    }
  }
  if (order.length < selected.size) {
    const placed = new Set(order);
    order.push(...[...selected.values()].filter((n) => !placed.has(n)).sort(compare));
  }
  return order;
}
