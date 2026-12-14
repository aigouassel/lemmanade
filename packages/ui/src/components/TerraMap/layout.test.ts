import { describe, expect, it } from "vitest";
import { overviewNodes } from "./overview.ts";
import { wrapLabel } from "./label.ts";
import { GROUP_GAP, GROUP_PADDING, layoutMap, NODE_SPACING, type LayoutInput } from "./layout.ts";
import { levelAt, revealAt } from "./zoom.ts";

/** Three groups of different sizes, linked inside and across. */
function sample(): LayoutInput {
  const groups = [{ id: "a" }, { id: "b" }, { id: "c" }];
  const nodes = [
    ...Array.from({ length: 12 }, (_, i) => ({ id: `a${i}`, group: "a" })),
    ...Array.from({ length: 5 }, (_, i) => ({ id: `b${i}`, group: "b" })),
    ...Array.from({ length: 20 }, (_, i) => ({ id: `c${i}`, group: "c" })),
  ];
  const edges = [
    { from: "a0", to: "a1" },
    { from: "a1", to: "a2" },
    { from: "a0", to: "b0" },
    { from: "b1", to: "c3" },
    { from: "c0", to: "c1" },
  ];
  return { groups, nodes, edges };
}

describe("layoutMap", () => {
  it("is deterministic: the same graph gives the same map", () => {
    const first = layoutMap(sample());
    const second = layoutMap(sample());
    expect([...second.nodes]).toEqual([...first.nodes]);
    expect([...second.groups]).toEqual([...first.groups]);
  });

  it("gives every cell the same size", () => {
    const cells = [...layoutMap(sample()).groups.values()];
    for (const c of cells) expect([c.w, c.h]).toEqual([cells[0]!.w, cells[0]!.h]);
  });

  it("keeps every node inside its own cell, clear of the padding", () => {
    const input = sample();
    const layout = layoutMap(input);
    for (const n of input.nodes) {
      const p = layout.nodes.get(n.id)!;
      const c = layout.groups.get(n.group)!;
      expect(Math.abs(p.x - c.x)).toBeLessThanOrEqual(c.w / 2 - GROUP_PADDING + 1e-6);
      expect(Math.abs(p.y - c.y)).toBeLessThanOrEqual(c.h / 2 - GROUP_PADDING + 1e-6);
    }
  });

  it("keeps cells at least a gap apart", () => {
    const cells = [...layoutMap(sample()).groups.values()];
    for (let i = 0; i < cells.length; i++) {
      for (let j = i + 1; j < cells.length; j++) {
        const a = cells[i]!;
        const b = cells[j]!;
        const apartX = Math.abs(a.x - b.x) - (a.w + b.w) / 2;
        const apartY = Math.abs(a.y - b.y) - (a.h + b.h) / 2;
        expect(Math.max(apartX, apartY)).toBeGreaterThanOrEqual(GROUP_GAP - 1e-6);
      }
    }
  });

  it("keeps nodes of a cell roughly a spacing apart", () => {
    const layout = layoutMap(sample());
    const points = [...layout.nodes.values()];
    let closest = Infinity;
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        closest = Math.min(closest, Math.hypot(points[i]!.x - points[j]!.x, points[i]!.y - points[j]!.y));
      }
    }
    expect(closest).toBeGreaterThan(NODE_SPACING * 0.7);
  });

  it("spreads many groups into a landscape grid, wider than tall", () => {
    const groups = Array.from({ length: 15 }, (_, g) => ({ id: `g${g}` }));
    const nodes = groups.flatMap((g, i) => Array.from({ length: 10 + (i % 4) * 5 }, (_, n) => ({ id: `${g.id}-${n}`, group: g.id })));
    const layout = layoutMap({ groups, nodes, edges: [] });
    const { bounds } = layout;
    const aspect = (bounds.x1 - bounds.x0) / (bounds.y1 - bounds.y0);
    expect(aspect).toBeGreaterThan(1.4);
    expect(aspect).toBeLessThan(2.2);
    expect(new Set([...layout.groups.values()].map((c) => c.y)).size).toBe(3);
  });

  it("frames every cell in its bounds", () => {
    const layout = layoutMap(sample());
    for (const c of layout.groups.values()) {
      expect(c.x - c.w / 2).toBeGreaterThanOrEqual(layout.bounds.x0);
      expect(c.x + c.w / 2).toBeLessThanOrEqual(layout.bounds.x1);
    }
  });
});

describe("layoutMap, with nodes not drawn", () => {
  /** Everything but the groups' ids in `gone`'s nodes. */
  const without = (input: LayoutInput, gone: (id: string) => boolean) => new Set(input.nodes.filter((n) => !gone(n.id)).map((n) => n.id));

  it("is the same map when every node is drawn", () => {
    const input = sample();
    const all = layoutMap(input, new Set(input.nodes.map((n) => n.id)));
    expect([...all.nodes]).toEqual([...layoutMap(input).nodes]);
    expect([...all.groups]).toEqual([...layoutMap(input).groups]);
  });

  it("gives no cell to a group with no node left, and places only the drawn nodes", () => {
    const input = sample();
    const layout = layoutMap(input, without(input, (id) => id.startsWith("b")));
    expect([...layout.groups.keys()].sort()).toEqual(["a", "c"]);
    expect(layout.nodes.has("b0")).toBe(false);
    expect(layout.nodes.size).toBe(32);
  });

  it("closes in: fewer cells make a smaller map", () => {
    const input = sample();
    const area = (b: { x0: number; y0: number; x1: number; y1: number }) => (b.x1 - b.x0) * (b.y1 - b.y0);
    const full = layoutMap(input).bounds;
    const closer = layoutMap(input, without(input, (id) => id.startsWith("c"))).bounds;
    expect(area(closer)).toBeLessThan(area(full));
  });

  it("shrinks a group that lost nodes, and keeps the others at the largest's size", () => {
    const input = sample();
    const layout = layoutMap(input, without(input, (id) => ["a3", "a4", "a5", "a6", "a7", "a8", "a9", "a10", "a11"].includes(id)));
    const a = layout.groups.get("a")!;
    const b = layout.groups.get("b")!;
    const c = layout.groups.get("c")!;
    expect(a.w).toBeLessThan(c.w);
    expect(b.w).toBe(c.w);
  });

  it("keeps the drawn nodes inside their (smaller) cell", () => {
    const input = sample();
    const drawn = without(input, (id) => id.startsWith("c") && Number(id.slice(1)) > 3);
    const layout = layoutMap(input, drawn);
    for (const n of input.nodes.filter((n) => drawn.has(n.id))) {
      const p = layout.nodes.get(n.id)!;
      const c = layout.groups.get(n.group)!;
      expect(Math.abs(p.x - c.x)).toBeLessThanOrEqual(c.w / 2 - GROUP_PADDING + 1e-6);
      expect(Math.abs(p.y - c.y)).toBeLessThanOrEqual(c.h / 2 - GROUP_PADDING + 1e-6);
    }
  });

  it("keeps cells at least a gap apart, unequal as they are", () => {
    const input = sample();
    const cells = [...layoutMap(input, without(input, (id) => id.startsWith("a") && Number(id.slice(1)) > 2)).groups.values()];
    for (let i = 0; i < cells.length; i++) {
      for (let j = i + 1; j < cells.length; j++) {
        const a = cells[i]!;
        const b = cells[j]!;
        const apartX = Math.abs(a.x - b.x) - (a.w + b.w) / 2;
        const apartY = Math.abs(a.y - b.y) - (a.h + b.h) / 2;
        expect(Math.max(apartX, apartY)).toBeGreaterThanOrEqual(GROUP_GAP - 1e-6);
      }
    }
  });

  it("is deterministic", () => {
    const input = sample();
    const drawn = without(input, (id) => id.startsWith("b"));
    expect([...layoutMap(input, drawn).nodes]).toEqual([...layoutMap(input, drawn).nodes]);
  });
});

describe("zoom", () => {
  it("opens on the groups, then shows nodes, then room for a sheet", () => {
    expect(levelAt(0.3)).toBe("groups");
    expect(levelAt(0.59)).toBe("groups");
    expect(levelAt(0.6)).toBe("nodes");
    expect(levelAt(1.2)).toBe("nodes");
    expect(levelAt(2)).toBe("sheet");
  });

  it("lifts the fog in step with the zoom, between 0.6 and 0.95", () => {
    expect(revealAt(0.5, false)).toBe(0);
    expect(revealAt(0.775, false)).toBeCloseTo(0.5);
    expect(revealAt(1.2, false)).toBe(1);
  });

  it("with reduced motion, jumps to the final state at the threshold", () => {
    expect(revealAt(0.9, true)).toBe(0);
    expect(revealAt(0.95, true)).toBe(1);
  });
});

describe("overviewNodes", () => {
  const nodes = [
    { id: "a", group: "g" },
    { id: "b", group: "g" },
    { id: "c", group: "g" },
    { id: "d", group: "h" },
  ];
  const edges = [
    { from: "a", to: "c" },
    { from: "b", to: "c" },
    { from: "c", to: "d" },
  ];

  it("keeps each group's most connected nodes, ties in the given order", () => {
    expect(overviewNodes(nodes, edges, 2)).toEqual(new Set(["c", "a", "d"]));
  });

  it("keeps every node of a group within the limit", () => {
    expect(overviewNodes(nodes, edges, 8)).toEqual(new Set(["a", "b", "c", "d"]));
  });
});

describe("wrapLabel", () => {
  it("cuts between words", () => {
    expect(wrapLabel("Théorème des valeurs intermédiaires")).toEqual(["Théorème des", "valeurs", "intermédiaires"]);
  });

  it("keeps a short label on one line", () => {
    expect(wrapLabel("Diagonalisation")).toEqual(["Diagonalisation"]);
  });

  it("ends a label too long for three lines with an ellipsis", () => {
    expect(wrapLabel("Fonction continue sur un segment : bornée et atteint ses bornes")).toEqual([
      "Fonction continue",
      "sur un segment :",
      "bornée et atteint…",
    ]);
  });
});
