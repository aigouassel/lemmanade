import type { NotionGraph, SheetListItem } from "@lemmanade/shared";
import { describe, expect, it } from "vitest";
import { chosenLevel, countsByLevel, domainRows, parseDomain, programmeSteps } from "./domainProgramme.ts";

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

describe("chosenLevel", () => {
  const counts = countsByLevel(graph, "linear-algebra");

  it("counts the notions of the domain per level", () => {
    expect(counts).toEqual({ "L1-L2": 2, L3: 1, M1: 0 });
  });

  it("takes the level of the address when it is valid, even an empty one", () => {
    expect(chosenLevel("M1", counts)).toBe("M1");
  });

  it("falls back on the first level with notions", () => {
    expect(chosenLevel("L9", { "L1-L2": 0, L3: 4, M1: 1 })).toBe("L3");
    expect(chosenLevel(null, { "L1-L2": 0, L3: 0, M1: 0 })).toBe("L1-L2");
  });
});

describe("programmeSteps", () => {
  it("orders the notions by prerequisites and attaches their sheets", () => {
    const sheets: SheetListItem[] = [
      { id: "11111111-1111-4111-8111-111111111111", kind: "course", notion: graph.notions[0]! },
      { id: "22222222-2222-4222-8222-222222222222", kind: "method", notion: graph.notions[0]! },
    ];
    expect(programmeSteps(graph, sheets, "linear-algebra", "L1-L2")).toEqual([
      { notion: graph.notions[1], sheets: {} },
      { notion: graph.notions[0], sheets: { course: sheets[0]!.id, method: sheets[1]!.id } },
    ]);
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
