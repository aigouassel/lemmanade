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
 * Lays a grouped graph out as a map: each group is a cell of a grid, its nodes inside.
 * Every cell has the same size (the largest group's), so the map reads as a sheet of squared
 * paper: neighbours on the grid are the groups linked by the most edges.
 * Deterministic: the same input (in the same order) always gives the same map, so a reader
 * finds each cell where they left it. d3-force draws its jitter from a seeded generator,
 * and every initial position below is computed, never random.
 *
 * Units are "world" units: at zoom 1, one unit is one CSS pixel.
 */

/** Distance between two neighbouring nodes: at zoom 1, room for one wrapped label. */
export const NODE_SPACING = 140;
/** Empty margin between a cell's outermost node and its border: room for the group's name. */
export const GROUP_PADDING = 80;
/** Gap between two cells of the grid. */
export const GROUP_GAP = 120;
const TICKS = 300;
/**
 * The shape the grid spreads into: landscape, as a screen held sideways. Fixed rather than taken
 * from the window, so the map is the same on every screen and does not move on resize.
 */
export const MAP_ASPECT = 16 / 9;
/** A cell's own shape: a little wider than tall, like a page of a notebook held sideways. */
export const CELL_ASPECT = 8 / 7;
/** Golden angle: successive points on a sunflower spiral never line up. */
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

export type LayoutInput = {
  groups: ReadonlyArray<{ id: string }>;
  nodes: ReadonlyArray<{ id: string; group: string }>;
  edges: ReadonlyArray<{ from: string; to: string }>;
};

export type Point = { x: number; y: number };
/** A cell, by its centre and its size. */
export type Region = Point & { w: number; h: number };
export type Bounds = { x0: number; y0: number; x1: number; y1: number };

export type MapLayout = {
  nodes: Map<string, Point>;
  groups: Map<string, Region>;
  /** Everything drawn, groups included. */
  bounds: Bounds;
};

type GroupDatum = SimulationNodeDatum & { id: string };
type NodeDatum = SimulationNodeDatum & { id: string; group: string };

/** The size of a cell holding `count` nodes `NODE_SPACING` apart (packing density ≈ 0.8). */
export function cellSize(count: number): { w: number; h: number } {
  const area = (Math.max(count, 1) * NODE_SPACING * NODE_SPACING) / 0.8;
  const inner = Math.sqrt(area * CELL_ASPECT);
  return { w: inner + 2 * GROUP_PADDING, h: inner / CELL_ASPECT + 2 * GROUP_PADDING };
}

/** Radius the neighbourhood simulation gives a group: cells are equal, so groups are too. */
const SIM_RADIUS = 400;

/** The i-th point of a sunflower spiral around (0, 0), `step` apart on average. */
function spiral(i: number, step: number): Point {
  const radius = step * Math.sqrt(i + 0.5) * 0.5;
  return { x: radius * Math.cos(i * GOLDEN_ANGLE), y: radius * Math.sin(i * GOLDEN_ANGLE) };
}

/**
 * The groups in a grid of `cell`-sized cells, for a map about MAP_ASPECT wide: as many rows as
 * that shape asks for, filled from top to bottom by the simulated height, each row left to
 * right by the simulated abscissa (so neighbours stay neighbours), centred, `GROUP_GAP` apart.
 */
function arrangeInGrid(placed: GroupDatum[], cell: { w: number; h: number }): Map<string, Point> {
  const rowCount = Math.max(1, Math.round(Math.sqrt(placed.length / MAP_ASPECT)));
  const byHeight = [...placed].sort((a, b) => (a.y ?? 0) - (b.y ?? 0) || a.id.localeCompare(b.id));
  const rows: GroupDatum[][] = [];
  for (let i = 0; i < rowCount; i++) {
    const start = Math.round((i * byHeight.length) / rowCount);
    const end = Math.round(((i + 1) * byHeight.length) / rowCount);
    rows.push(byHeight.slice(start, end).sort((a, b) => (a.x ?? 0) - (b.x ?? 0) || a.id.localeCompare(b.id)));
  }

  const centres = new Map<string, Point>();
  const stepX = cell.w + GROUP_GAP;
  const stepY = cell.h + GROUP_GAP;
  rows.forEach((row, i) => {
    const y = (i - (rows.length - 1) / 2) * stepY;
    row.forEach((g, j) => centres.set(g.id, { x: (j - (row.length - 1) / 2) * stepX, y }));
  });
  return centres;
}

export function layoutMap({ groups, nodes, edges }: LayoutInput): MapLayout {
  const groupOf = new Map(nodes.map((n) => [n.id, n.group]));
  const count = new Map(groups.map((g) => [g.id, 0]));
  for (const n of nodes) count.set(n.group, (count.get(n.group) ?? 0) + 1);

  // 1. The cells: groups linked by many edges are placed side by side.
  const weights = new Map<string, number>();
  for (const e of edges) {
    const a = groupOf.get(e.from);
    const b = groupOf.get(e.to);
    if (!a || !b || a === b) continue;
    const key = a < b ? `${a}\n${b}` : `${b}\n${a}`;
    weights.set(key, (weights.get(key) ?? 0) + 1);
  }
  const maxWeight = Math.max(1, ...weights.values());
  const groupData: GroupDatum[] = groups.map((g, i) => ({ id: g.id, ...spiral(i, 4 * SIM_RADIUS) }));
  const groupLinks: (SimulationLinkDatum<GroupDatum> & { weight: number })[] = [...weights].map(([key, weight]) => {
    const [source, target] = key.split("\n") as [string, string];
    return { source, target, weight };
  });
  forceSimulation(groupData)
    .force(
      "link",
      forceLink<GroupDatum, (typeof groupLinks)[number]>(groupLinks)
        .id((d) => d.id)
        .distance(2 * SIM_RADIUS + GROUP_GAP)
        .strength((l) => 0.05 + (0.5 * l.weight) / maxWeight),
    )
    .force("charge", forceManyBody<GroupDatum>().strength(-300))
    .force("collide", forceCollide<GroupDatum>(SIM_RADIUS + GROUP_GAP / 2).iterations(3))
    .force("x", forceX<GroupDatum>(0).strength(0.03))
    .force("y", forceY<GroupDatum>(0).strength(0.03))
    .stop()
    .tick(TICKS);
  // The simulation says who neighbours whom; the grid gives the landscape shape.
  const cell = cellSize(Math.max(0, ...count.values()));
  const centre = arrangeInGrid(groupData, cell);

  // 2. The nodes: pulled towards their cell's centre, kept apart, linked ones close, and held
  // inside the cell (its padding left free) after every step.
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
  const halfW = cell.w / 2 - GROUP_PADDING;
  const halfH = cell.h / 2 - GROUP_PADDING;
  const simulation = forceSimulation(nodeData)
    .force("link", forceLink<NodeDatum, SimulationLinkDatum<NodeDatum>>(innerLinks).id((d) => d.id).distance(NODE_SPACING).strength(0.15))
    .force("collide", forceCollide<NodeDatum>(NODE_SPACING / 2).iterations(2))
    .force("x", forceX<NodeDatum>((d) => centre.get(d.group)?.x ?? 0).strength(0.12))
    .force("y", forceY<NodeDatum>((d) => centre.get(d.group)?.y ?? 0).strength(0.12))
    .stop();
  for (let i = 0; i < TICKS; i++) {
    simulation.tick();
    for (const n of nodeData) {
      const c = centre.get(n.group) ?? { x: 0, y: 0 };
      n.x = Math.min(c.x + halfW, Math.max(c.x - halfW, n.x!));
      n.y = Math.min(c.y + halfH, Math.max(c.y - halfH, n.y!));
    }
  }

  const regions = new Map<string, Region>();
  for (const g of groups) {
    const c = centre.get(g.id) ?? { x: 0, y: 0 };
    regions.set(g.id, { x: c.x, y: c.y, w: cell.w, h: cell.h });
  }
  const placed = new Map<string, Point>(nodeData.map((n) => [n.id, { x: n.x!, y: n.y! }]));

  return { nodes: placed, groups: regions, bounds: boundsOf(regions.values()) };
}

/** The smallest box around the regions. */
export function boundsOf(regions: Iterable<Region>): Bounds {
  const bounds: Bounds = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
  for (const r of regions) {
    bounds.x0 = Math.min(bounds.x0, r.x - r.w / 2);
    bounds.y0 = Math.min(bounds.y0, r.y - r.h / 2);
    bounds.x1 = Math.max(bounds.x1, r.x + r.w / 2);
    bounds.y1 = Math.max(bounds.y1, r.y + r.h / 2);
  }
  return Number.isFinite(bounds.x0) ? bounds : { x0: 0, y0: 0, x1: 0, y1: 0 };
}
