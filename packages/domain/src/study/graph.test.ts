import { describe, expect, it } from "vitest";
import { edgesOf, findCycle, validateNotions, type NotionSource } from "./graph.ts";

const notion = (slug: string, extra: Partial<NotionSource> = {}): NotionSource => ({
  slug,
  domain: "linear-algebra",
  level: "L1-L2",
  title: slug,
  ...extra,
});

describe("edgesOf", () => {
  it("orients a prerequisite from the prerequisite to the notion that needs it", () => {
    expect(edgesOf([notion("a"), notion("b", { prerequisites: ["a"] })])).toEqual([
      { from: "a", to: "b", kind: "prerequisite" },
    ]);
  });

  it("stores a related link once, whichever side declares it", () => {
    const edges = edgesOf([notion("b", { related: ["a"] }), notion("a", { related: ["b"] })]);
    expect(edges).toEqual([{ from: "a", to: "b", kind: "related" }]);
  });
});

describe("findCycle", () => {
  it("finds none in a DAG, even with shared descendants", () => {
    const edges = [
      { from: "a", to: "b" },
      { from: "a", to: "c" },
      { from: "b", to: "d" },
      { from: "c", to: "d" },
    ];
    expect(findCycle(edges)).toBeNull();
  });

  it("returns the cycle, closed on its first node", () => {
    const edges = [
      { from: "x", to: "a" },
      { from: "a", to: "b" },
      { from: "b", to: "c" },
      { from: "c", to: "a" },
    ];
    expect(findCycle(edges)).toEqual(["a", "b", "c", "a"]);
  });
});

describe("validateNotions", () => {
  it("accepts a sound graph", () => {
    const notions = [
      notion("eigenvalues"),
      notion("diagonalization", { prerequisites: ["eigenvalues"], related: ["trigonalization"] }),
      notion("trigonalization", { level: "L3", prerequisites: ["eigenvalues"] }),
    ];
    expect(validateNotions(notions, { q1: ["diagonalization", "eigenvalues"] })).toEqual([]);
  });

  it("reports bad slugs, duplicates, unknown and self links", () => {
    const errors = validateNotions([
      notion("Bad Slug"),
      notion("a", { prerequisites: ["a", "ghost"] }),
      notion("a", { title: "another title" }),
    ]);
    expect(errors).toEqual([
      'invalid slug "Bad Slug"',
      'duplicate slug "a"',
      '"a" links to itself',
      '"a" links to unknown notion "ghost"',
    ]);
  });

  it("refuses two notions with the same title, whatever the case", () => {
    const errors = validateNotions([notion("a", { title: "Diagonalisation" }), notion("b", { title: " diagonalisation " })]);
    expect(errors).toEqual(['"b" has the same title as "a": " diagonalisation "']);
  });

  it("refuses LaTeX in a title", () => {
    expect(validateNotions([notion("zn", { title: "$\\mathbb{Z}$" })])).toEqual(['"zn" has LaTeX in its title: use Unicode']);
  });

  it("refuses a prerequisite introduced at a later level", () => {
    const errors = validateNotions([notion("jordan", { level: "M1" }), notion("rank", { prerequisites: ["jordan"] })]);
    expect(errors).toEqual(['"jordan" (M1) cannot be a prerequisite of "rank" (L1-L2)']);
  });

  it("refuses two different links between the same pair", () => {
    const errors = validateNotions([notion("a", { related: ["b"] }), notion("b", { prerequisites: ["a"] })]);
    expect(errors).toEqual(['two links between "b" and "a": a ~ b and a → b']);
  });

  it("refuses a prerequisite cycle", () => {
    const errors = validateNotions([
      notion("a", { prerequisites: ["c"] }),
      notion("b", { prerequisites: ["a"] }),
      notion("c", { prerequisites: ["b"] }),
    ]);
    expect(errors).toEqual(["prerequisite cycle: c → a → b → c"]);
  });

  it("checks the question mapping", () => {
    const errors = validateNotions([notion("a")], { q1: [], q2: ["a", "a"], q3: ["ghost"] });
    expect(errors).toEqual([
      "question q1 has no notion",
      "question q2 lists a notion twice",
      'question q3 uses unknown notion "ghost"',
    ]);
  });
});
