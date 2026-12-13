import { describe, expect, it } from "vitest";
import { focusOn } from "./focus.ts";
import type { TerraMapEdge } from "./types.ts";

const to = (from: string, target: string): TerraMapEdge => ({ from, to: target, directed: true });
const beside = (from: string, target: string): TerraMapEdge => ({ from, to: target, directed: false });

// a → b → c → d, with x → c from the side, c beside y, y beside z, and e → d reaching d another way.
const edges = [to("a", "b"), to("b", "c"), to("c", "d"), to("x", "c"), beside("c", "y"), beside("y", "z"), to("e", "d")];
const kept = (focus: ReturnType<typeof focusOn>) => edges.filter(focus.keeps).map((e) => `${e.from}${e.directed ? "→" : "~"}${e.to}`);

describe("focusOn", () => {
  it("keeps the edges touching the node, and their other ends, with neighbours", () => {
    const focus = focusOn(edges, "c", "neighbours");
    expect([...focus.nodes].sort()).toEqual(["b", "c", "d", "x", "y"]);
    expect(kept(focus)).toEqual(["b→c", "c→d", "x→c", "c~y"]);
  });

  it("follows the directed paths both ways with chain, and its own undirected edges only", () => {
    const focus = focusOn(edges, "c", "chain");
    expect([...focus.nodes].sort()).toEqual(["a", "b", "c", "d", "x", "y"]);
    expect(kept(focus)).toEqual(["a→b", "b→c", "c→d", "x→c", "c~y"]);
  });

  it("leaves out a path that reaches a later node without passing through the focused one", () => {
    // e → d ends downstream of c, but e is neither upstream nor downstream of c.
    const focus = focusOn(edges, "c", "chain");
    expect(focus.nodes.has("e")).toBe(false);
    expect(focus.keeps(to("e", "d"))).toBe(false);
  });

  it("keeps a node alone when nothing touches it", () => {
    const focus = focusOn(edges, "alone", "chain");
    expect([...focus.nodes]).toEqual(["alone"]);
    expect(kept(focus)).toEqual([]);
  });

  it("does not loop on a cycle", () => {
    const cycle = [to("a", "b"), to("b", "a")];
    expect([...focusOn(cycle, "a", "chain").nodes].sort()).toEqual(["a", "b"]);
  });
});
