import { describe, expect, it } from "vitest";
import type { Domain, Level } from "../../curriculum.ts";
import { programmeOf } from "../entities/programme.ts";

const n = (slug: string, title = slug, domain: Domain = "linear-algebra", level: Level = "L1-L2") => ({ slug, domain, level, title });
const pre = (from: string, to: string) => ({ from, to, kind: "prerequisite" });
const slugs = (list: { slug: string }[]) => list.map((x) => x.slug);

describe("programmeOf", () => {
  it("keeps only the domain and the level asked", () => {
    const notions = [n("a"), n("b", "b", "groups"), n("c", "c", "linear-algebra", "L3")];
    expect(slugs(programmeOf(notions, [], "linear-algebra", "L1-L2"))).toEqual(["a"]);
  });

  it("puts every notion after its prerequisites, even against the title order", () => {
    const notions = [n("basis", "Base"), n("vector-space", "Espace vectoriel"), n("dimension", "Dimension")];
    const links = [pre("vector-space", "basis"), pre("basis", "dimension")];
    expect(slugs(programmeOf(notions, links, "linear-algebra", "L1-L2"))).toEqual(["vector-space", "basis", "dimension"]);
  });

  it("orders notions ready together by French title", () => {
    const notions = [n("z", "Zéro"), n("e", "Écart"), n("d", "Dual"), n("root", "Ab")];
    const links = [pre("root", "z"), pre("root", "e"), pre("root", "d")];
    expect(slugs(programmeOf(notions, links, "linear-algebra", "L1-L2"))).toEqual(["root", "d", "e", "z"]);
  });

  it("ignores prerequisites from outside the selection, and related links", () => {
    const notions = [n("b", "B"), n("a", "A"), n("outside", "O", "groups")];
    const links = [pre("outside", "a"), { from: "b", to: "a", kind: "related" }];
    expect(slugs(programmeOf(notions, links, "linear-algebra", "L1-L2"))).toEqual(["a", "b"]);
  });

  it("gives the same order whatever the input order", () => {
    const notions = [n("c", "C"), n("a", "A"), n("b", "B")];
    const links = [pre("c", "a")];
    const once = slugs(programmeOf(notions, links, "linear-algebra", "L1-L2"));
    expect(slugs(programmeOf([...notions].reverse(), [...links], "linear-algebra", "L1-L2"))).toEqual(once);
    expect(once).toEqual(["b", "c", "a"]);
  });

  it("loses no notion if a cycle slipped in", () => {
    const notions = [n("a", "A"), n("b", "B"), n("c", "C")];
    const links = [pre("a", "b"), pre("b", "a")];
    expect(slugs(programmeOf(notions, links, "linear-algebra", "L1-L2"))).toEqual(["c", "a", "b"]);
  });
});
