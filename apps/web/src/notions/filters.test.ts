import type { NotionGraph } from "@lemmanade/shared";
import { describe, expect, it } from "vitest";
import { capitalized, filteredOut, listNotions, NO_FILTERS } from "./filters.ts";

const graph: NotionGraph = {
  notions: [
    { slug: "diagonalization", domain: "linear-algebra", level: "L1-L2", title: "Diagonalisation" },
    { slug: "eigenvalues", domain: "linear-algebra", level: "L1-L2", title: "Valeurs propres" },
    { slug: "jordan-reduction", domain: "linear-algebra", level: "L3", title: "Réduction de Jordan" },
    { slug: "compactness", domain: "topology", level: "L3", title: "Compacité" },
  ],
  links: [
    { from: "eigenvalues", to: "diagonalization", kind: "prerequisite" },
    { from: "diagonalization", to: "jordan-reduction", kind: "related" },
  ],
};

describe("filteredOut", () => {
  it("sets nothing aside without a filter", () => {
    expect(filteredOut(graph.notions, NO_FILTERS)).toEqual(new Set());
  });

  it("sets aside what does not match the level and the domain", () => {
    expect(filteredOut(graph.notions, { level: "L3", domain: "linear-algebra" })).toEqual(
      new Set(["diagonalization", "eigenvalues", "compactness"]),
    );
  });
});

describe("listNotions", () => {
  it("lists domains in French order, notions by level then title, with their links", () => {
    expect(listNotions(graph, NO_FILTERS)).toEqual([
      {
        domain: "linear-algebra",
        notions: [
          { ...graph.notions[0], prerequisites: ["Valeurs propres"], related: ["Réduction de Jordan"] },
          { ...graph.notions[1], prerequisites: [], related: [] },
          { ...graph.notions[2], prerequisites: [], related: ["Diagonalisation"] },
        ],
      },
      { domain: "topology", notions: [{ ...graph.notions[3], prerequisites: [], related: [] }] },
    ]);
  });

  it("hides what the filters set aside, and the domains left empty", () => {
    expect(listNotions(graph, { level: "L3", domain: "topology" }).map((d) => d.domain)).toEqual(["topology"]);
  });
});

it("capitalizes a domain label", () => {
  expect(capitalized("algèbre linéaire")).toBe("Algèbre linéaire");
});
