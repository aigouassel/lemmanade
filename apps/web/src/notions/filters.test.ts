import type { NotionGraph } from "@lemmanade/shared";
import { describe, expect, it } from "vitest";
import { capitalized, filteredOut, leavesLevelsOpen, mapViewFromParams, mapViewToParams, NO_FILTERS, type MapView } from "./filters.ts";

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

describe("the map's view in the address", () => {
  const plain: MapView = { filters: NO_FILTERS, setAside: "veiled", focus: null };
  const address = (view: MapView, starting: ("L1-L2" | "L3" | "M1")[] = []) => mapViewToParams(view, starting).toString();

  it("writes nothing for a visitor's plain map", () => {
    expect(address(plain)).toBe("");
  });

  it("always writes the chosen levels, the student's own too: the address reads the same for everyone", () => {
    expect(address({ ...plain, filters: { levels: ["L3"], domains: [] } }, ["L3"])).toBe("niveau=L3");
    expect(mapViewFromParams(new URLSearchParams("niveau=L3"), ["M1"]).filters.levels).toEqual(["L3"]);
    expect(mapViewFromParams(new URLSearchParams("niveau=L3"), []).filters.levels).toEqual(["L3"]);
  });

  it("writes the rest when it differs from the default, values in a stable order", () => {
    const view: MapView = {
      filters: { levels: ["L3", "L1-L2"], domains: ["topology", "linear-algebra"] },
      setAside: "hidden",
      focus: { slug: "eigenvalues", reach: "chain", setAside: "hidden" },
    };
    expect(address(view)).toBe(
      "niveau=L1-L2%2CL3&domaine=linear-algebra%2Ctopology&ecarte=hidden&focus=eigenvalues&portee=chain&hors-chemins=hidden",
    );
  });

  it("says every level on purpose when the student's level is unticked", () => {
    expect(address(plain, ["L3"])).toBe("niveau=all");
    expect(mapViewFromParams(new URLSearchParams("niveau=all"), ["L3"]).filters.levels).toEqual([]);
  });

  it("tells an address that leaves the levels to its reader", () => {
    expect(leavesLevelsOpen(new URLSearchParams("domaine=topology"))).toBe(true);
    expect(leavesLevelsOpen(new URLSearchParams("niveau=all"))).toBe(false);
  });

  it("starts on the student's level when the address says nothing of levels", () => {
    expect(mapViewFromParams(new URLSearchParams("domaine=topology"), ["L3"]).filters).toEqual({ levels: ["L3"], domains: ["topology"] });
  });

  it("reads a view back, ignoring unknown values", () => {
    const view = mapViewFromParams(new URLSearchParams("niveau=L3,L9&domaine=nope&ecarte=x&focus=eigenvalues&portee=chain"), []);
    expect(view).toEqual({
      filters: { levels: ["L3"], domains: [] },
      setAside: "veiled",
      focus: { slug: "eigenvalues", reach: "chain", setAside: "veiled" },
    });
  });

  it("round-trips", () => {
    const view: MapView = { filters: { levels: ["M1"], domains: ["topology"] }, setAside: "hidden", focus: { slug: "a", reach: "neighbours", setAside: "veiled" } };
    expect(mapViewFromParams(mapViewToParams(view, ["L3"]), ["L3"])).toEqual(view);
  });
});
