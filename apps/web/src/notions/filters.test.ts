import type { NotionGraph } from "@terramath/shared";
import { describe, expect, it } from "vitest";
import {
  capitalized,
  FACTORY_DEFAULTS,
  filteredOut,
  leavesOpen,
  mapViewFromParams,
  mapViewToParams,
  NO_FILTERS,
  type MapDefaults,
  type MapView,
} from "./filters.ts";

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
  const reader = (defaults: Partial<MapDefaults> = {}): MapDefaults => ({ ...FACTORY_DEFAULTS, ...defaults });
  const address = (view: MapView, defaults?: Partial<MapDefaults>) => mapViewToParams(view, reader(defaults)).toString();
  const read = (query: string, defaults?: Partial<MapDefaults>) => mapViewFromParams(new URLSearchParams(query), reader(defaults));

  it("writes nothing for a plain map read with the factory defaults", () => {
    expect(address(plain)).toBe("");
  });

  it("always writes the chosen levels and domains, the reader's own too: the address reads the same for everyone", () => {
    expect(address({ ...plain, filters: { levels: ["L3"], domains: ["topology"] } }, { levels: ["L3"], domains: ["topology"] })).toBe(
      "niveau=L3&domaine=topology",
    );
    expect(read("niveau=L3&domaine=topology", { levels: ["M1"], domains: ["groups"] }).filters).toEqual({ levels: ["L3"], domains: ["topology"] });
    expect(read("niveau=L3&domaine=topology").filters).toEqual({ levels: ["L3"], domains: ["topology"] });
  });

  it("writes the rest when it differs from the factory default, values in a stable order", () => {
    const view: MapView = {
      filters: { levels: ["L3", "L1-L2"], domains: ["topology", "linear-algebra"] },
      setAside: "hidden",
      focus: { slug: "eigenvalues", reach: "chain", setAside: "hidden" },
    };
    expect(address(view)).toBe(
      "niveau=L1-L2%2CL3&domaine=linear-algebra%2Ctopology&ecarte=hidden&focus=eigenvalues&portee=chain&hors-chemins=hidden",
    );
  });

  it("says every level or domain on purpose for a reader whose default is narrower", () => {
    expect(address(plain, { levels: ["L3"], domains: ["topology"] })).toBe("niveau=all&domaine=all");
    expect(read("niveau=all&domaine=all", { levels: ["L3"], domains: ["topology"] }).filters).toEqual(NO_FILTERS);
  });

  it("writes a factory choice too when the reader's own default differs", () => {
    const view: MapView = { ...plain, focus: { slug: "a", reach: "neighbours", setAside: "veiled" } };
    expect(address(view, { setAside: "hidden", reach: "chain", focusSetAside: "hidden" })).toBe(
      "ecarte=veiled&focus=a&portee=neighbours&hors-chemins=veiled",
    );
  });

  it("completes an address with its reader's defaults", () => {
    expect(read("domaine=topology", { levels: ["L3"] }).filters).toEqual({ levels: ["L3"], domains: ["topology"] });
    expect(read("focus=a", { domains: ["groups"], setAside: "hidden", reach: "chain", focusSetAside: "hidden" })).toEqual({
      filters: { levels: [], domains: ["groups"] },
      setAside: "hidden",
      focus: { slug: "a", reach: "chain", setAside: "hidden" },
    });
  });

  it("tells an address that leaves to its reader something their defaults set", () => {
    const open = (query: string, defaults?: Partial<MapDefaults>) => leavesOpen(new URLSearchParams(query), reader(defaults));
    expect(open("")).toBe(false);
    expect(open("domaine=topology", { levels: ["L3"] })).toBe(true);
    expect(open("niveau=all", { levels: ["L3"] })).toBe(false);
    expect(open("niveau=L3", { levels: ["L3"], domains: ["groups"] })).toBe(true);
    expect(open("", { setAside: "hidden" })).toBe(true);
    // The focus settings only matter to an address that has a focus.
    expect(open("", { reach: "chain" })).toBe(false);
    expect(open("focus=a", { reach: "chain" })).toBe(true);
    expect(open("focus=a&portee=chain", { reach: "chain" })).toBe(false);
  });

  it("reads a view back, ignoring unknown values", () => {
    expect(read("niveau=L3,L9&domaine=nope&ecarte=x&focus=eigenvalues&portee=chain")).toEqual({
      filters: { levels: ["L3"], domains: [] },
      setAside: "veiled",
      focus: { slug: "eigenvalues", reach: "chain", setAside: "veiled" },
    });
  });

  it("round-trips, whatever the reader's defaults", () => {
    const view: MapView = { filters: { levels: ["M1"], domains: [] }, setAside: "veiled", focus: { slug: "a", reach: "neighbours", setAside: "hidden" } };
    for (const defaults of [{}, { levels: ["L3" as const], domains: ["topology" as const], setAside: "hidden" as const, reach: "chain" as const }]) {
      expect(mapViewFromParams(mapViewToParams(view, reader(defaults)), reader(defaults))).toEqual(view);
    }
  });
});
