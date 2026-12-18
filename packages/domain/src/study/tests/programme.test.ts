import { describe, expect, it } from "vitest";
import type { Domain, Level } from "../../curriculum.ts";
import { assumedBy, levelsCoveredBy, programmeOf } from "../entities/programme.ts";

const n = (slug: string, title = slug, domain: Domain = "linear-algebra", level: Level = "L1-L2") => ({ slug, domain, level, title });
const pre = (from: string, to: string) => ({ from, to, kind: "prerequisite" });
const slugs = (list: { slug: string }[]) => list.map((x) => x.slug);

describe("levelsCoveredBy", () => {
  it("keeps the levels where the domain has a notion, in the order of the curriculum", () => {
    const notions = [n("m", "m", "linear-algebra", "M1"), n("a"), n("b"), n("g", "g", "groups", "L3")];
    expect(levelsCoveredBy(notions, "linear-algebra")).toEqual(["L1-L2", "M1"]);
  });

  it("covers nothing for a domain without notions", () => {
    expect(levelsCoveredBy([n("a")], "topology")).toEqual([]);
  });
});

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

describe("assumedBy", () => {
  const groups = (list: { domain: Domain; notions: { slug: string }[] }[]) => list.map((g) => [g.domain, slugs(g.notions)]);

  it("names the prerequisites outside the programme, its own domain first", () => {
    const notions = [
      n("density", "Densité", "probability", "L3"),
      n("discrete", "Variables discrètes", "probability", "L1-L2"),
      n("improper", "Intégrales impropres", "real-analysis", "L1-L2"),
      n("measurable", "Fonctions mesurables", "measure-and-integration", "L3"),
    ];
    const links = [pre("measurable", "density"), pre("improper", "density"), pre("discrete", "density")];
    expect(groups(assumedBy(notions, links, "probability", "L3"))).toEqual([
      ["probability", ["discrete"]],
      ["real-analysis", ["improper"]],
      ["measure-and-integration", ["measurable"]],
    ]);
  });

  it("leaves out what the programme holds, related links, and prerequisites of prerequisites", () => {
    const notions = [n("a", "A"), n("b", "B"), n("near", "Proche", "groups"), n("far", "Loin", "groups"), n("kin", "Parent", "groups")];
    const links = [pre("a", "b"), pre("near", "a"), pre("far", "near"), { from: "kin", to: "a", kind: "related" }];
    expect(groups(assumedBy(notions, links, "linear-algebra", "L1-L2"))).toEqual([["groups", ["near"]]]);
  });

  it("names a notion once, and orders a group by level then title", () => {
    const notions = [
      n("x", "X"),
      n("y", "Y"),
      n("late", "Avant", "groups", "L3"),
      n("zeta", "Zêta", "groups"),
      n("alpha", "Alpha", "groups"),
    ];
    const links = [pre("late", "x"), pre("zeta", "x"), pre("zeta", "y"), pre("alpha", "y")];
    expect(groups(assumedBy(notions, links, "linear-algebra", "L1-L2"))).toEqual([["groups", ["alpha", "zeta", "late"]]]);
  });

  it("assumes nothing for a programme that stands alone", () => {
    expect(assumedBy([n("a"), n("b")], [pre("a", "b")], "linear-algebra", "L1-L2")).toEqual([]);
  });
});
