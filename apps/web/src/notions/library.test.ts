import type { SheetListItem } from "@terramath/shared";
import { describe, expect, it } from "vitest";
import {
  facetCounts,
  filtersFromParams,
  filtersToParams,
  groupByNotion,
  hasLibraryDefaults,
  libraryLeavesOpen,
  matchesDefaults,
  NO_LIBRARY_DEFAULTS,
  NO_LIBRARY_FILTERS,
  searchNotions,
  withDefaults,
  type LibraryDefaults,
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

describe("filters left to the reader", () => {
  const reader: LibraryDefaults = { levels: ["L3"], domains: ["topology", "groups"] };
  const read = (query: string, defaults = reader) => filtersFromParams(new URLSearchParams(query), defaults);
  const address = (f: Partial<LibraryFilters>, defaults = reader) => filtersToParams(filters(f), defaults).toString();
  const sorted = (f: LibraryFilters) => ({ ...f, domains: [...f.domains].sort() });

  it("gives a bare address its reader's level and favourite domains, never a title search", () => {
    expect(sorted(read(""))).toEqual(filters({ levels: ["L3"], domains: ["groups", "topology"] }));
    expect(read("", NO_LIBRARY_DEFAULTS)).toEqual(NO_LIBRARY_FILTERS);
  });

  it("lets the address win over the reader, list by list", () => {
    expect(sorted(read("niveau=L1-L2"))).toEqual(filters({ levels: ["L1-L2"], domains: ["groups", "topology"] }));
    expect(read("niveau=M1&domaine=series")).toEqual(filters({ levels: ["M1"], domains: ["series"] }));
  });

  it("reads `all` as no filter, and writes it for a reader whose default is narrower", () => {
    expect(read("niveau=all&domaine=all")).toEqual(NO_LIBRARY_FILTERS);
    expect(address({})).toBe("domaine=all&niveau=all");
    expect(address({ levels: ["L3"] }, { levels: ["L3"], domains: [] })).toBe("niveau=L3");
    // A visitor's address stays bare.
    expect(address({}, NO_LIBRARY_DEFAULTS)).toBe("");
  });

  it("round-trips whatever the reader", () => {
    for (const f of [filters({}), filters({ query: "diag" }), filters({ levels: ["L1-L2", "M1"] }), filters({ domains: ["series"], levels: ["L3"] })]) {
      expect(filtersFromParams(filtersToParams(f, reader), reader)).toEqual(f);
    }
  });

  it("tells an address that leaves a list to its reader", () => {
    const open = (query: string, defaults = reader) => libraryLeavesOpen(new URLSearchParams(query), defaults);
    expect(open("")).toBe(true);
    expect(open("q=diag&niveau=L3")).toBe(true);
    expect(open("niveau=all&domaine=all")).toBe(false);
    expect(open("domaine=series", { levels: [], domains: ["topology"] })).toBe(false);
    expect(open("", NO_LIBRARY_DEFAULTS)).toBe(false);
  });

  it("knows the reader's own filters, whatever their order and the title search", () => {
    expect(hasLibraryDefaults(reader)).toBe(true);
    expect(hasLibraryDefaults(NO_LIBRARY_DEFAULTS)).toBe(false);
    expect(matchesDefaults(filters({ query: "diag", levels: ["L3"], domains: ["groups", "topology"] }), reader)).toBe(true);
    expect(matchesDefaults(filters({ levels: ["L3"], domains: ["topology"] }), reader)).toBe(false);
    expect(matchesDefaults(NO_LIBRARY_FILTERS, reader)).toBe(false);
  });

  it("comes back to the reader's filters, keeping the title search", () => {
    const back = withDefaults(filters({ query: "diag", levels: ["M1"] }), reader);
    expect(back.query).toBe("diag");
    expect(matchesDefaults(back, reader)).toBe(true);
    expect(filtersFromParams(filtersToParams(back, reader), reader)).toEqual(back);
  });
});
