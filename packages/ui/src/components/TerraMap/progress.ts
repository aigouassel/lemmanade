/*
 * The reader's progress on the map (Terra incognita): every node is in one of three states.
 *   explored  worked on: sharp, in ink
 *   frontier  within reach (the app decides: its prerequisites are known), ringed, waiting
 *   fog       the rest, asleep under the hatched fog: the frontier's ring and "?" for now, its label greyed
 * The design system only draws these states; the app computes them.
 */
export type NodeState = "explored" | "frontier" | "fog";

/** How an edge is drawn, from the states of its two ends. */
export type EdgeKind =
  /** Both ends explored: a thin line, the ground already covered. */
  | "known"
  /** One end within reach: a dashed path, the way to go. */
  | "path"
  /** An end under the fog: a paler dashed path, the way not open yet. */
  | "unknown";

export function edgeKind(from: NodeState, to: NodeState): EdgeKind {
  if (from === "fog" || to === "fog") return "unknown";
  if (from === "frontier" || to === "frontier") return "path";
  return "known";
}

/** The nodes that became explored between two renders: "a notion conquered" (effect 2). */
export function conquered(before: ReadonlyMap<string, NodeState>, after: ReadonlyMap<string, NodeState>): Set<string> {
  const ids = new Set<string>();
  for (const [id, state] of after) {
    const previous = before.get(id);
    if (state === "explored" && previous !== undefined && previous !== "explored") ids.add(id);
  }
  return ids;
}

/**
 * The paths a conquest opens, in the order they are traced: edges from a conquered node to a node
 * now within reach.
 */
export function openedPaths<E extends { from: string; to: string }>(
  edges: ReadonlyArray<E>,
  won: ReadonlySet<string>,
  state: ReadonlyMap<string, NodeState>,
): E[] {
  return edges.filter(
    (e) => (won.has(e.from) && state.get(e.to) === "frontier") || (won.has(e.to) && state.get(e.from) === "frontier"),
  );
}
