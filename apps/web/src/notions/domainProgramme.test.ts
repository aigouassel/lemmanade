import type { NotionGraph } from "@lemmanade/shared";
import { describe, expect, it } from "vitest";
import { countsByLevel, domainRows, parseDomain } from "./domainProgramme.ts";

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
    expect(countsByLevel(graph, "linear-algebra")).toEqual({ "L1-L2": 2, L3: 1, M1: 0 });
  });
});

describe("domainRows", () => {
  it("lists all fifteen domains by label, with their counts", () => {
    const rows = domainRows(graph, (d) => d);
    expect(rows).toHaveLength(15);
    expect(rows[0]!.domain).toBe("combinatorics");
    expect(rows.find((r) => r.domain === "linear-algebra")).toEqual({
      domain: "linear-algebra",
      counts: { "L1-L2": 2, L3: 1, M1: 0 },
      total: 3,
    });
  });
});
