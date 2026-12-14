import { describe, expect, it } from "vitest";
import { NotionGraph, edgesOf, findCycle } from "../entities/notion-graph.ts";
import { InvalidNotionError, Notion } from "../entities/notion.ts";
import { InvalidNotionSlugError, NotionSlug } from "../value-objects/notion-slug.ts";
import type { NotionSource } from "../types.ts";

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

describe("NotionGraph.validate", () => {
  it("accepts a sound graph", () => {
    const notions = [
      notion("eigenvalues"),
      notion("diagonalization", { prerequisites: ["eigenvalues"], related: ["trigonalization"] }),
      notion("trigonalization", { level: "L3", prerequisites: ["eigenvalues"] }),
    ];
    expect(NotionGraph.validate(notions, { q1: ["diagonalization", "eigenvalues"] })).toEqual([]);
  });

  it("reports bad slugs, duplicates, unknown and self links", () => {
    const errors = NotionGraph.validate([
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
    const errors = NotionGraph.validate([notion("a", { title: "Diagonalisation" }), notion("b", { title: " diagonalisation " })]);
    expect(errors).toEqual(['"b" has the same title as "a": " diagonalisation "']);
  });

  it("refuses LaTeX in a title", () => {
    expect(NotionGraph.validate([notion("zn", { title: "$\\mathbb{Z}$" })])).toEqual(['"zn" has LaTeX in its title: use Unicode']);
  });

  it("refuses a prerequisite introduced at a later level", () => {
    const errors = NotionGraph.validate([notion("jordan", { level: "M1" }), notion("rank", { prerequisites: ["jordan"] })]);
    expect(errors).toEqual(['"jordan" (M1) cannot be a prerequisite of "rank" (L1-L2)']);
  });

  it("refuses two different links between the same pair", () => {
    const errors = NotionGraph.validate([notion("a", { related: ["b"] }), notion("b", { prerequisites: ["a"] })]);
    expect(errors).toEqual(['two links between "b" and "a": a ~ b and a → b']);
  });

  it("refuses a prerequisite cycle", () => {
    const errors = NotionGraph.validate([
      notion("a", { prerequisites: ["c"] }),
      notion("b", { prerequisites: ["a"] }),
      notion("c", { prerequisites: ["b"] }),
    ]);
    expect(errors).toEqual(["prerequisite cycle: c → a → b → c"]);
  });

  it("checks the question mapping", () => {
    const errors = NotionGraph.validate([notion("a")], { q1: [], q2: ["a", "a"], q3: ["ghost"] });
    expect(errors).toEqual([
      "question q1 has no notion",
      "question q2 lists a notion twice",
      'question q3 uses unknown notion "ghost"',
    ]);
  });
});

describe("Notion.create", () => {
  it("refuses a notion that breaks its own rules", () => {
    expect(() => NotionSlug.create("Bad Slug")).toThrow(InvalidNotionSlugError);
    expect(() => Notion.create({ slug: NotionSlug.create("group"), domain: "groups", level: "L3", title: "$G$" })).toThrow(InvalidNotionError);
  });

  it("only lets a notion precede one introduced at the same level or later", () => {
    const rank = Notion.create({ slug: NotionSlug.create("rank"), domain: "linear-algebra", level: "L1-L2", title: "Rang" });
    expect(rank.mayPrecede({ level: "M1" }, ["L1-L2", "L3", "M1"])).toBe(true);
    expect(Notion.create({ slug: NotionSlug.create("jordan"), domain: "linear-algebra", level: "M1", title: "Jordan" }).mayPrecede(rank.format(), ["L1-L2", "L3", "M1"])).toBe(false);
  });
});

describe("NotionSlug", () => {
  it("is a value: two slugs with the same text are equal", () => {
    expect(NotionSlug.create("rank").equals(NotionSlug.restore("rank"))).toBe(true);
    expect(NotionSlug.create("rank").equals(NotionSlug.create("jordan"))).toBe(false);
  });

  it("reads as its plain text", () => {
    expect(`${NotionSlug.create("jordan-form")}`).toBe("jordan-form");
    expect(NotionSlug.create("jordan-form").format()).toBe("jordan-form");
  });
});
