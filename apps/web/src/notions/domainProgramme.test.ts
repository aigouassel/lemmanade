import { DOMAINS, type NotionGraph } from "@terramath/sdk";
import { describe, expect, it } from "vitest";
import { countsByLevel, domainHref, domainLevelHref, domainRows, domainView, indexLevelFrom, indexLevelParams, indexRows, parseDomain } from "./domainProgramme.ts";

const graph: NotionGraph = {
  notions: [
    { slug: "basis", domain: "linear-algebra", level: "L1-L2", title: "Base" },
    { slug: "vector-space", domain: "linear-algebra", level: "L1-L2", title: "Espace vectoriel" },
    { slug: "jordan", domain: "linear-algebra", level: "L3", title: "Réduction de Jordan" },
    { slug: "group", domain: "groups", level: "L1-L2", title: "Groupe" },
  ],
  links: [{ from: "vector-space", to: "basis", kind: "prerequisite" }],
};

describe("parseDomain", () => {
  it("accepts a stable English key and nothing else", () => {
    expect(parseDomain("linear-algebra")).toBe("linear-algebra");
    expect(parseDomain("algebre-lineaire")).toBeNull();
  });
});

describe("countsByLevel", () => {
  it("counts the notions of the domain per level", () => {
    expect(countsByLevel(graph, "linear-algebra")).toEqual({ "L1-L2": 2, L3: 1, M1: 0, M2: 0 });
  });
});

describe("domainRows", () => {
  it("lists every domain by label, with their counts", () => {
    const rows = domainRows(graph, (d) => d);
    expect(rows).toHaveLength(DOMAINS.length);
    expect(rows[0]!.domain).toBe("algebraic-geometry");
    expect(rows.find((r) => r.domain === "linear-algebra")).toEqual({
      domain: "linear-algebra",
      counts: { "L1-L2": 2, L3: 1, M1: 0, M2: 0 },
      total: 3,
      covered: ["L1-L2", "L3"],
    });
  });
});

describe("indexLevelFrom", () => {
  const params = (query: string) => new URLSearchParams(query);

  it("reads the level the address asks for, all levels included", () => {
    expect(indexLevelFrom(params("niveau=M1"), "L3")).toBe("M1");
    expect(indexLevelFrom(params("niveau=all"), "L3")).toBe("all");
  });

  it("opens at the student's level without one, else at all levels, and ignores what it can't read", () => {
    expect(indexLevelFrom(params(""), "L3")).toBe("L3");
    expect(indexLevelFrom(params(""), null)).toBe("all");
    expect(indexLevelFrom(params("niveau=M3"), null)).toBe("all");
  });

  it("writes the level back as it reads it", () => {
    for (const level of ["L1-L2", "M1", "all"] as const) expect(indexLevelFrom(indexLevelParams(level), null)).toBe(level);
  });
});

describe("indexRows", () => {
  const rows = domainRows(graph, (d) => d);

  it("shows every domain at all levels, with all its notions, leading to its page", () => {
    const index = indexRows(rows, null, "all");
    expect(index.map((r) => r.domain)).toEqual(rows.map((r) => r.domain));
    expect(index.find((r) => r.domain === "linear-algebra")).toEqual({ domain: "linear-algebra", count: 3, favourite: false, href: domainHref("linear-algebra") });
  });

  it("keeps at one level only the domains that cover it, with their notions at that level, leading to that level", () => {
    const index = indexRows(rows, null, "L3");
    expect(index).toEqual([{ domain: "linear-algebra", count: 1, favourite: false, href: domainLevelHref("linear-algebra", "L3") }]);
    expect(indexRows(rows, null, "M1")).toEqual([]);
  });

  it("marks the domains a student favours, without moving them", () => {
    const index = indexRows(rows, { favouriteDomains: ["topology", "groups"] }, "all");
    expect(index.map((r) => r.domain)).toEqual(rows.map((r) => r.domain));
    expect(index.filter((r) => r.favourite).map((r) => r.domain)).toEqual(["groups", "topology"]);
  });
});

describe("domainView", () => {
  const covered = ["L1-L2", "L3"] as const;
  const params = (query: string) => new URLSearchParams(query);

  it("focuses on a level the address asks for, when the domain covers it", () => {
    expect(domainView(covered, params("niveau=L3"))).toEqual({ kind: "focus", level: "L3" });
  });

  it("is normal without a level, at a level the domain does not cover, and at one that does not exist", () => {
    expect(domainView(covered, params(""))).toEqual({ kind: "normal" });
    expect(domainView(covered, params("niveau=M1"))).toEqual({ kind: "normal" });
    expect(domainView(covered, params("niveau=M3"))).toEqual({ kind: "normal" });
  });

  it("reads what domainLevelHref writes", () => {
    const [path, query] = domainLevelHref("probability", "L1-L2").split("?");
    expect(path).toBe(domainHref("probability"));
    expect(domainView(covered, params(query!))).toEqual({ kind: "focus", level: "L1-L2" });
  });
});
