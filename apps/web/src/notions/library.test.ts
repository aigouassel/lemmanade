import type { SheetListItem } from "@lemmanade/shared";
import { describe, expect, it } from "vitest";
import {
  facetCounts,
  filtersFromParams,
  filtersToParams,
  groupByNotion,
  NO_LIBRARY_FILTERS,
  searchNotions,
  type LibraryFilters,
  type LibraryNotion,
} from "./library.ts";

const sheet = (
  id: string,
  kind: SheetListItem["kind"],
  slug: string,
  title: string,
  domain: SheetListItem["notion"]["domain"],
  level: SheetListItem["notion"]["level"],
): SheetListItem => ({ id, kind, notion: { slug, title, domain, level } });

const SHEETS = [
  sheet("1", "course", "diagonalization", "Diagonalisation", "linear-algebra", "L1-L2"),
  sheet("2", "method", "diagonalization", "Diagonalisation", "linear-algebra", "L1-L2"),
  sheet("3", "method", "taylor-expansions", "Développements limités", "real-analysis", "L1-L2"),
  sheet("4", "course", "intermediate-value-theorem", "Théorème des valeurs intermédiaires", "real-analysis", "L1-L2"),
  sheet("5", "course", "rouche-theorem", "Théorème de Rouché", "complex-analysis", "L3"),
];
const ROWS = groupByNotion(SHEETS);
const slugs = (list: LibraryNotion[]) => list.map((r) => r.notion.slug);
const filters = (f: Partial<LibraryFilters>): LibraryFilters => ({ ...NO_LIBRARY_FILTERS, ...f });

describe("groupByNotion", () => {
  it("gives one row per notion, with the id of each kind it has, in the order of the sheets", () => {
    expect(ROWS.map((r) => [r.notion.slug, r.sheets])).toEqual([
      ["diagonalization", { course: "1", method: "2" }],
      ["taylor-expansions", { method: "3" }],
      ["intermediate-value-theorem", { course: "4" }],
      ["rouche-theorem", { course: "5" }],
    ]);
  });
});

describe("searchNotions", () => {
  it("keeps everything without filters", () => {
    expect(slugs(searchNotions(ROWS, NO_LIBRARY_FILTERS))).toEqual(slugs(ROWS));
  });

  it("searches the title without case or accents, every word", () => {
    expect(slugs(searchNotions(ROWS, filters({ query: "theoreme" })))).toEqual(["intermediate-value-theorem", "rouche-theorem"]);
    expect(slugs(searchNotions(ROWS, filters({ query: "  THÉORÈME rouché " })))).toEqual(["rouche-theorem"]);
    expect(slugs(searchNotions(ROWS, filters({ query: "jordan" })))).toEqual([]);
  });

  it("combines options of a facet with or, facets with and", () => {
    expect(slugs(searchNotions(ROWS, filters({ domains: ["linear-algebra", "complex-analysis"] })))).toEqual(["diagonalization", "rouche-theorem"]);
    expect(slugs(searchNotions(ROWS, filters({ domains: ["complex-analysis"], levels: ["L1-L2"] })))).toEqual([]);
  });
});

describe("facetCounts", () => {
  it("counts notions, not sheets, with the other filters applied but not its own", () => {
    const f = filters({ domains: ["real-analysis"], levels: ["L3"] });
    expect(Object.fromEntries(facetCounts(ROWS, f, "domains"))).toEqual({ "complex-analysis": 1 });
    expect(Object.fromEntries(facetCounts(ROWS, f, "levels"))).toEqual({ "L1-L2": 2 });
    // Diagonalisation has two sheets but counts once.
    expect(Object.fromEntries(facetCounts(ROWS, NO_LIBRARY_FILTERS, "domains"))["linear-algebra"]).toBe(1);
  });
});

describe("filters in the address", () => {
  it("round-trips, keeping only what constrains", () => {
    const f = filters({ query: "diag", domains: ["linear-algebra", "groups"], levels: ["L3"] });
    const params = filtersToParams(f);
    expect(params.toString()).toBe("q=diag&domaine=linear-algebra%2Cgroups&niveau=L3");
    // Read back in the order of DOMAINS, whatever the order in the address.
    const back = filtersFromParams(params);
    expect({ ...back, domains: [...back.domains].sort() }).toEqual({ ...f, domains: [...f.domains].sort() });
    expect(filtersToParams(NO_LIBRARY_FILTERS).toString()).toBe("");
  });

  it("ignores unknown values, and the old type filter", () => {
    expect(filtersFromParams(new URLSearchParams("type=course&niveau=L9&domaine=topology"))).toEqual(filters({ domains: ["topology"] }));
  });
});
