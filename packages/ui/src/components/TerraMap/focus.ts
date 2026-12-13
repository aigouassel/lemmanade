/*
 * Focus on a node: what the map keeps of its graph. Pure graph logic, on the edges alone: the
 * map knows which way a directed edge points, not what it means (a prerequisite, in the app).
 */
import type { TerraMapEdge } from "./types.ts";

/**
 * How far the kept paths go. `neighbours`: the edges touching the node. `chain`: every directed
 * path that reaches it or leaves from it, step by step, plus its own undirected edges (followed
 * further they would soon take in the whole map).
 */
export type FocusReach = "neighbours" | "chain";

export type Focus = {
  /** The nodes kept: the focused one, and those on a kept path. */
  nodes: ReadonlySet<string>;
  /** Whether an edge is one of the kept paths. */
  keeps: (edge: TerraMapEdge) => boolean;
};

/** Every node reached from `start` following `next`, `start` left out. */
function reach(start: string, next: Map<string, string[]>): Set<string> {
  const seen = new Set<string>();
  const queue = [start];
  for (let node = queue.pop(); node !== undefined; node = queue.pop()) {
    for (const other of next.get(node) ?? []) {
      if (other === start || seen.has(other)) continue;
      seen.add(other);
      queue.push(other);
    }
  }
  return seen;
}

function push(map: Map<string, string[]>, key: string, value: string) {
  const list = map.get(key);
  if (list) list.push(value);
  else map.set(key, [value]);
}

/** What a focus on `id` keeps of the graph. */
export function focusOn(edges: ReadonlyArray<TerraMapEdge>, id: string, how: FocusReach): Focus {
  const touches = (e: TerraMapEdge) => e.from === id || e.to === id;
  if (how === "neighbours") {
    const nodes = new Set([id]);
    for (const e of edges) if (touches(e)) nodes.add(e.from).add(e.to);
    return { nodes, keeps: touches };
  }

  const forward = new Map<string, string[]>();
  const backward = new Map<string, string[]>();
  for (const e of edges) {
    if (!e.directed) continue;
    push(forward, e.from, e.to);
    push(backward, e.to, e.from);
  }
  // Upstream: all that leads to the node. Downstream: all it leads to.
  const upstream = reach(id, backward).add(id);
  const downstream = reach(id, forward).add(id);
  const nodes = new Set([...upstream, ...downstream]);
  for (const e of edges) if (!e.directed && touches(e)) nodes.add(e.from).add(e.to);
  return {
    nodes,
    // A directed edge is on a path through the node when it stays on one side of it.
    keeps: (e) =>
      e.directed
        ? (upstream.has(e.from) && upstream.has(e.to)) || (downstream.has(e.from) && downstream.has(e.to))
        : touches(e),
  };
}
