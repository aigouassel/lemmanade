import { describe, expect, it } from "vitest";
import { wrapLabel } from "./label.ts";
import { GROUP_GAP, GROUP_PADDING, layoutMap, NODE_SPACING, type LayoutInput } from "./layout.ts";
import { conquered, edgeKind, openedPaths, type NodeState } from "./progress.ts";
import { detailAt, revealAt } from "./zoom.ts";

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

describe("zoom", () => {
  it("opens on the groups, then shows nodes, then room for a sheet", () => {
    expect(detailAt(0.3)).toBe("groups");
    expect(detailAt(0.8)).toBe("nodes");
    expect(detailAt(1.2)).toBe("nodes");
    expect(detailAt(2)).toBe("detail");
  });

  it("lifts the fog in step with the zoom, between 0.75 and 0.95", () => {
    expect(revealAt(0.5, false)).toBe(0);
    expect(revealAt(0.85, false)).toBeCloseTo(0.5);
    expect(revealAt(1.2, false)).toBe(1);
  });

  it("with reduced motion, jumps to the final state at the threshold", () => {
    expect(revealAt(0.9, true)).toBe(0);
    expect(revealAt(0.95, true)).toBe(1);
  });
});

describe("progress", () => {
  it("draws an edge from the states of its ends", () => {
    expect(edgeKind("explored", "explored")).toBe("known");
    expect(edgeKind("explored", "frontier")).toBe("path");
    expect(edgeKind("frontier", "fog")).toBe("hidden");
  });

  it("finds the nodes conquered since the last render, not the new ones", () => {
    const before = new Map<string, NodeState>([
      ["a", "frontier"],
      ["b", "explored"],
      ["c", "fog"],
    ]);
    const after = new Map<string, NodeState>([
      ["a", "explored"],
      ["b", "explored"],
      ["c", "frontier"],
      ["d", "explored"],
    ]);
    expect(conquered(before, after)).toEqual(new Set(["a"]));
  });

  it("traces the paths from a conquered node to what it brings within reach", () => {
    const state = new Map<string, NodeState>([
      ["a", "explored"],
      ["b", "frontier"],
      ["c", "explored"],
      ["d", "fog"],
    ]);
    const edges = [
      { from: "a", to: "b" },
      { from: "a", to: "c" },
      { from: "d", to: "a" },
      { from: "c", to: "b" },
    ];
    expect(openedPaths(edges, new Set(["a"]), state)).toEqual([{ from: "a", to: "b" }]);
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
