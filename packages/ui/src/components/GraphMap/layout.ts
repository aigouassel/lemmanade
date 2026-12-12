import {
  forceCollide,
  forceLink,
  forceManyBody,
  forceSimulation,
  forceX,
  forceY,
  type SimulationLinkDatum,
  type SimulationNodeDatum,
} from "d3-force";

/*
 * Lays a grouped graph out as a map: each group is a round region, its nodes inside.
 * Deterministic: the same input (in the same order) always gives the same map, so a reader
 * finds each region where they left it. d3-force draws its jitter from a seeded generator,
 * and every initial position below is computed, never random.
 *
 * Units are "world" units: at zoom 1, one unit is one CSS pixel.
 */

/** Distance between two neighbouring nodes: at zoom 1, room for one wrapped label. */
export const NODE_SPACING = 140;
/** Empty margin between a group's outermost node and its border. */
const GROUP_PADDING = 80;
/** Minimum gap between two group regions: wide, so each group reads as its own island. */
export const GROUP_GAP = 360;
const TICKS = 300;
/**
 * The shape the groups spread into: landscape, as a screen held sideways. Fixed rather than taken
 * from the window, so the map is the same on every screen and does not move on resize.
 */
export const MAP_ASPECT = 16 / 9;
/** Golden angle: successive points on a sunflower spiral never line up. */
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

export type LayoutInput = {
  groups: ReadonlyArray<{ id: string }>;
  nodes: ReadonlyArray<{ id: string; group: string }>;
  edges: ReadonlyArray<{ from: string; to: string }>;
};

export type Point = { x: number; y: number };
export type Region = Point & { r: number };
export type Bounds = { x0: number; y0: number; x1: number; y1: number };

export type MapLayout = {
  nodes: Map<string, Point>;
  groups: Map<string, Region>;
  /** Everything drawn, groups included. */
  bounds: Bounds;
};

type GroupDatum = SimulationNodeDatum & { id: string; r: number };
type NodeDatum = SimulationNodeDatum & { id: string; group: string };

/** Radius of a disc holding `count` nodes `NODE_SPACING` apart (packing density ≈ 0.8). */
function estimatedRadius(count: number): number {
  return (NODE_SPACING / 2) * Math.sqrt(Math.max(count, 1) / 0.8) + GROUP_PADDING;
}

/** The i-th point of a sunflower spiral around (0, 0), `step` apart on average. */
function spiral(i: number, step: number): Point {
  const radius = step * Math.sqrt(i + 0.5) * 0.5;
  return { x: radius * Math.cos(i * GOLDEN_ANGLE), y: radius * Math.sin(i * GOLDEN_ANGLE) };
}

/**
 * The groups in rows, for a map about MAP_ASPECT wide: as many rows as that shape asks for,
 * filled from top to bottom by the simulated height, each row left to right by the simulated
 * abscissa (so neighbours stay neighbours), centred, `GROUP_GAP` apart.
 */
function arrangeInRows(placed: GroupDatum[]): Map<string, Point> {
  const rowCount = Math.max(1, Math.round(Math.sqrt(placed.length / MAP_ASPECT)));
  const byHeight = [...placed].sort((a, b) => (a.y ?? 0) - (b.y ?? 0) || a.id.localeCompare(b.id));
  const rows: GroupDatum[][] = [];
  for (let i = 0; i < rowCount; i++) {
    const start = Math.round((i * byHeight.length) / rowCount);
    const end = Math.round(((i + 1) * byHeight.length) / rowCount);
    rows.push(byHeight.slice(start, end).sort((a, b) => (a.x ?? 0) - (b.x ?? 0) || a.id.localeCompare(b.id)));
  }

  const centres = new Map<string, Point>();
  const heights = rows.map((row) => Math.max(0, ...row.map((g) => g.r)));
  const total = heights.reduce((sum, h) => sum + 2 * h, 0) + GROUP_GAP * (rows.length - 1);
  let top = -total / 2;
  rows.forEach((row, i) => {
    const y = top + heights[i]!;
    const width = row.reduce((sum, g) => sum + 2 * g.r, 0) + GROUP_GAP * (row.length - 1);
    let left = -width / 2;
    for (const g of row) {
      centres.set(g.id, { x: left + g.r, y });
      left += 2 * g.r + GROUP_GAP;
    }
    top += 2 * heights[i]! + GROUP_GAP;
  });
  return centres;
}

export function layoutMap({ groups, nodes, edges }: LayoutInput): MapLayout {
  const groupOf = new Map(nodes.map((n) => [n.id, n.group]));
  const count = new Map(groups.map((g) => [g.id, 0]));
  for (const n of nodes) count.set(n.group, (count.get(n.group) ?? 0) + 1);

  // 1. The regions: groups linked by many edges are placed side by side.
  const weights = new Map<string, number>();
  for (const e of edges) {
    const a = groupOf.get(e.from);
    const b = groupOf.get(e.to);
    if (!a || !b || a === b) continue;
    const key = a < b ? `${a}\n${b}` : `${b}\n${a}`;
    weights.set(key, (weights.get(key) ?? 0) + 1);
  }
  const maxWeight = Math.max(1, ...weights.values());
  const groupData: GroupDatum[] = groups.map((g, i) => {
    const r = estimatedRadius(count.get(g.id) ?? 0);
    return { id: g.id, r, ...spiral(i, 4 * estimatedRadius(20)) };
  });
  const groupLinks: (SimulationLinkDatum<GroupDatum> & { weight: number })[] = [...weights].map(([key, weight]) => {
    const [source, target] = key.split("\n") as [string, string];
    return { source, target, weight };
  });
  forceSimulation(groupData)
    .force(
      "link",
      forceLink<GroupDatum, (typeof groupLinks)[number]>(groupLinks)
        .id((d) => d.id)
        .distance((l) => (l.source as GroupDatum).r + (l.target as GroupDatum).r + GROUP_GAP)
        .strength((l) => 0.05 + (0.5 * l.weight) / maxWeight),
    )
    .force("charge", forceManyBody<GroupDatum>().strength(-300))
    .force("collide", forceCollide<GroupDatum>((d) => d.r + GROUP_GAP / 2).iterations(3))
    .force("x", forceX<GroupDatum>(0).strength(0.03))
    .force("y", forceY<GroupDatum>(0).strength(0.03))
    .stop()
    .tick(TICKS);
  // The simulation says who neighbours whom; rows give the landscape shape.
  const centre = arrangeInRows(groupData);

  // 2. The nodes: pulled towards their region's centre, kept apart, linked ones close.
  const rank = new Map<string, number>();
  const nodeData: NodeDatum[] = nodes.map((n) => {
    const i = rank.get(n.group) ?? 0;
    rank.set(n.group, i + 1);
    const c = centre.get(n.group) ?? { x: 0, y: 0 };
    const offset = spiral(i, NODE_SPACING);
    return { id: n.id, group: n.group, x: c.x + offset.x, y: c.y + offset.y };
  });
  const innerLinks: SimulationLinkDatum<NodeDatum>[] = edges
    .filter((e) => groupOf.get(e.from) !== undefined && groupOf.get(e.from) === groupOf.get(e.to))
    .map((e) => ({ source: e.from, target: e.to }));
  forceSimulation(nodeData)
    .force("link", forceLink<NodeDatum, SimulationLinkDatum<NodeDatum>>(innerLinks).id((d) => d.id).distance(NODE_SPACING).strength(0.15))
    .force("collide", forceCollide<NodeDatum>(NODE_SPACING / 2).iterations(2))
    .force("x", forceX<NodeDatum>((d) => centre.get(d.group)?.x ?? 0).strength(0.12))
    .force("y", forceY<NodeDatum>((d) => centre.get(d.group)?.y ?? 0).strength(0.12))
    .stop()
    .tick(TICKS);

  // 3. Each region around its nodes, then regions pushed apart until none overlap.
  const regions = new Map<string, Region>();
  for (const g of groups) {
    const members = nodeData.filter((n) => n.group === g.id);
    const c = centre.get(g.id)!;
    if (members.length > 0) {
      c.x = members.reduce((s, n) => s + n.x!, 0) / members.length;
      c.y = members.reduce((s, n) => s + n.y!, 0) / members.length;
    }
    const reach = Math.max(0, ...members.map((n) => Math.hypot(n.x! - c.x, n.y! - c.y)));
    regions.set(g.id, { x: c.x, y: c.y, r: reach + GROUP_PADDING });
  }
  const list = [...regions.values()];
  const shift = new Map(groups.map((g) => [g.id, { x: 0, y: 0 }]));
  const ids = [...regions.keys()];
  for (let pass = 0; pass < 200; pass++) {
    let moved = false;
    for (let i = 0; i < list.length; i++) {
      for (let j = i + 1; j < list.length; j++) {
        const a = list[i]!;
        const b = list[j]!;
        let dx = b.x - a.x;
        let dy = b.y - a.y;
        let d = Math.hypot(dx, dy);
        const min = a.r + b.r + GROUP_GAP;
        if (d >= min) continue;
        if (d === 0) [dx, dy, d] = [1, 0, 1];
        const push = (min - d) / 2;
        const ux = (dx / d) * push;
        const uy = (dy / d) * push;
        a.x -= ux;
        a.y -= uy;
        b.x += ux;
        b.y += uy;
        const sa = shift.get(ids[i]!)!;
        const sb = shift.get(ids[j]!)!;
        sa.x -= ux;
        sa.y -= uy;
        sb.x += ux;
        sb.y += uy;
        moved = true;
      }
    }
    if (!moved) break;
  }

  const placed = new Map<string, Point>();
  for (const n of nodeData) {
    const s = shift.get(n.group) ?? { x: 0, y: 0 };
    placed.set(n.id, { x: n.x! + s.x, y: n.y! + s.y });
  }

  return { nodes: placed, groups: regions, bounds: boundsOf(regions.values()) };
}

/** How far the reader moved each group from where the layout put it, in world units. */
export type GroupOffsets = Readonly<Record<string, Point>>;

/** The smallest box around the regions. */
export function boundsOf(regions: Iterable<Region>): Bounds {
  const bounds: Bounds = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
  for (const r of regions) {
    bounds.x0 = Math.min(bounds.x0, r.x - r.r);
    bounds.y0 = Math.min(bounds.y0, r.y - r.r);
    bounds.x1 = Math.max(bounds.x1, r.x + r.r);
    bounds.y1 = Math.max(bounds.y1, r.y + r.r);
  }
  return Number.isFinite(bounds.x0) ? bounds : { x0: 0, y0: 0, x1: 0, y1: 0 };
}

/**
 * The layout with each group moved by its offset, its nodes along with it. An offset for a
 * group the layout does not know is ignored (a group removed since it was moved).
 */
export function shiftLayout(layout: MapLayout, groupOf: ReadonlyMap<string, string>, offsets: GroupOffsets): MapLayout {
  const shift = (group: string | undefined) => (group !== undefined ? offsets[group] : undefined) ?? { x: 0, y: 0 };
  const groups = new Map([...layout.groups].map(([id, r]) => [id, { x: r.x + shift(id).x, y: r.y + shift(id).y, r: r.r }]));
  const nodes = new Map(
    [...layout.nodes].map(([id, p]) => {
      const s = shift(groupOf.get(id));
      return [id, { x: p.x + s.x, y: p.y + s.y }];
    }),
  );
  return { nodes, groups, bounds: boundsOf(groups.values()) };
}
