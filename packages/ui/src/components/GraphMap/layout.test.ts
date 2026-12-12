import { describe, expect, it } from "vitest";
import { detailAt, wrapLabel } from "./detail.ts";
import { layoutMap, NODE_SPACING, type LayoutInput } from "./layout.ts";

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

  it("never lets two regions overlap", () => {
    const regions = [...layoutMap(sample()).groups.values()];
    for (let i = 0; i < regions.length; i++) {
      for (let j = i + 1; j < regions.length; j++) {
        const a = regions[i]!;
        const b = regions[j]!;
        expect(Math.hypot(a.x - b.x, a.y - b.y)).toBeGreaterThan(a.r + b.r);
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

  it("frames every region in its bounds", () => {
    const layout = layoutMap(sample());
    for (const g of layout.groups.values()) {
      expect(g.x - g.r).toBeGreaterThanOrEqual(layout.bounds.x0);
      expect(g.x + g.r).toBeLessThanOrEqual(layout.bounds.x1);
    }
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
