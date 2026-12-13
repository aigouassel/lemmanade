/*
 * What the Continent shows of each group: a map of hundreds of nodes would be a cloud of dots
 * from afar, so only a few nodes per group are drawn there, the others appearing as the reader
 * zooms in.
 */

/**
 * The nodes drawn at the Continent level: for each group, its `limit` most connected nodes (the
 * crossroads of the group), ties broken by the order they were given in. Stable: the same data
 * give the same choice.
 */
export function overviewNodes(
  nodes: ReadonlyArray<{ id: string; group: string }>,
  edges: ReadonlyArray<{ from: string; to: string }>,
  limit: number,
): Set<string> {
  const degree = new Map<string, number>();
  for (const { from, to } of edges) {
    degree.set(from, (degree.get(from) ?? 0) + 1);
    degree.set(to, (degree.get(to) ?? 0) + 1);
  }
  const byGroup = new Map<string, string[]>();
  for (const n of nodes) {
    const members = byGroup.get(n.group);
    if (members) members.push(n.id);
    else byGroup.set(n.group, [n.id]);
  }
  const kept = new Set<string>();
  for (const members of byGroup.values()) {
    // Array.prototype.sort is stable: equal degrees keep the given order.
    const ranked = [...members].sort((a, b) => (degree.get(b) ?? 0) - (degree.get(a) ?? 0));
    for (const id of ranked.slice(0, Math.max(0, limit))) kept.add(id);
  }
  return kept;
}
