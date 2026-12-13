import type { NotionGraph } from "@lemmanade/shared";
import { describe, expect, it } from "vitest";
import { capitalized, filteredOut, NO_FILTERS } from "./filters.ts";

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
    expect(filteredOut(graph.notions, { levels: ["L3"], domains: ["linear-algebra"] })).toEqual(
      new Set(["diagonalization", "eigenvalues", "compactness"]),
    );
  });

  it("keeps every chosen level and domain", () => {
    expect(filteredOut(graph.notions, { levels: ["L1-L2", "L3"], domains: [] })).toEqual(new Set());
    expect(filteredOut(graph.notions, { levels: [], domains: ["linear-algebra", "topology"] })).toEqual(new Set());
    expect(filteredOut(graph.notions, { levels: ["L1-L2"], domains: [] })).toEqual(new Set(["jordan-reduction", "compactness"]));
  });
});

it("capitalizes a domain label", () => {
  expect(capitalized("algèbre linéaire")).toBe("Algèbre linéaire");
});
