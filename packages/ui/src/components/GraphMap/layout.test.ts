import { describe, expect, it } from "vitest";
import { detailAt, wrapLabel } from "./detail.ts";
import { GROUP_GAP, layoutMap, NODE_SPACING, shiftLayout, type LayoutInput } from "./layout.ts";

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

  it("keeps every node inside its own region", () => {
    const input = sample();
    const layout = layoutMap(input);
    for (const n of input.nodes) {
      const p = layout.nodes.get(n.id)!;
      const g = layout.groups.get(n.group)!;
      expect(Math.hypot(p.x - g.x, p.y - g.y)).toBeLessThan(g.r);
    }
  });

  it("keeps regions at least a gap apart", () => {
    const regions = [...layoutMap(sample()).groups.values()];
    for (let i = 0; i < regions.length; i++) {
      for (let j = i + 1; j < regions.length; j++) {
        const a = regions[i]!;
        const b = regions[j]!;
        expect(Math.hypot(a.x - b.x, a.y - b.y)).toBeGreaterThanOrEqual(a.r + b.r + GROUP_GAP - 1);
      }
    }
  });

  it("keeps nodes of a region roughly a spacing apart", () => {
    const layout = layoutMap(sample());
    const points = [...layout.nodes.values()];
    let closest = Infinity;
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        closest = Math.min(closest, Math.hypot(points[i]!.x - points[j]!.x, points[i]!.y - points[j]!.y));
      }
    }
    expect(closest).toBeGreaterThan(NODE_SPACING * 0.75);
  });

  it("spreads many groups into a landscape map, wider than tall", () => {
    const groups = Array.from({ length: 15 }, (_, g) => ({ id: `g${g}` }));
    const nodes = groups.flatMap((g, i) => Array.from({ length: 10 + (i % 4) * 5 }, (_, n) => ({ id: `${g.id}-${n}`, group: g.id })));
    const { bounds } = layoutMap({ groups, nodes, edges: [] });
    const aspect = (bounds.x1 - bounds.x0) / (bounds.y1 - bounds.y0);
    expect(aspect).toBeGreaterThan(1.4);
    expect(aspect).toBeLessThan(2.2);
  });

  it("frames every region in its bounds", () => {
    const layout = layoutMap(sample());
    for (const g of layout.groups.values()) {
      expect(g.x - g.r).toBeGreaterThanOrEqual(layout.bounds.x0);
      expect(g.x + g.r).toBeLessThanOrEqual(layout.bounds.x1);
    }
  });
});

describe("shiftLayout", () => {
  it("moves a group and its nodes by its offset, and nothing else", () => {
    const input = sample();
    const layout = layoutMap(input);
    const groupOf = new Map(input.nodes.map((n) => [n.id, n.group]));
    const shifted = shiftLayout(layout, groupOf, { b: { x: 500, y: -200 }, ghost: { x: 1, y: 1 } });

    expect(shifted.groups.get("b")).toEqual({ ...layout.groups.get("b")!, x: layout.groups.get("b")!.x + 500, y: layout.groups.get("b")!.y - 200 });
    expect(shifted.nodes.get("b0")).toEqual({ x: layout.nodes.get("b0")!.x + 500, y: layout.nodes.get("b0")!.y - 200 });
    expect(shifted.nodes.get("a0")).toEqual(layout.nodes.get("a0"));
    expect(shifted.groups.size).toBe(3);
  });
});

describe("detailAt", () => {
  it("opens on the groups, then shows nodes, then room for their items", () => {
    expect(detailAt(0.3)).toBe("groups");
    expect(detailAt(0.8)).toBe("nodes");
    expect(detailAt(1.5)).toBe("nodes");
    expect(detailAt(2)).toBe("items");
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
