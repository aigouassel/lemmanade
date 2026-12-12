import type { SheetListItem } from "@lemmanade/shared";
import { describe, expect, it } from "vitest";
import { facetCounts, filtersFromParams, filtersToParams, NO_LIBRARY_FILTERS, searchSheets, type LibraryFilters } from "./library.ts";

const sheet = (id: string, kind: SheetListItem["kind"], title: string, domain: SheetListItem["notion"]["domain"], level: SheetListItem["notion"]["level"]): SheetListItem => ({
  id,
  kind,
  notion: { slug: id, title, domain, level },
});

const SHEETS = [
  sheet("1", "course", "Diagonalisation", "linear-algebra", "L1-L2"),
  sheet("2", "method", "Diagonalisation", "linear-algebra", "L1-L2"),
  sheet("3", "method", "Développements limités", "real-analysis", "L1-L2"),
  sheet("4", "course", "Théorème des valeurs intermédiaires", "real-analysis", "L1-L2"),
  sheet("5", "course", "Théorème de Rouché", "complex-analysis", "L3"),
];
const ids = (list: SheetListItem[]) => list.map((s) => s.id);
const filters = (f: Partial<LibraryFilters>): LibraryFilters => ({ ...NO_LIBRARY_FILTERS, ...f });

describe("searchSheets", () => {
  it("keeps everything without filters", () => {
    expect(ids(searchSheets(SHEETS, NO_LIBRARY_FILTERS))).toEqual(["1", "2", "3", "4", "5"]);
  });

  it("searches the title without case or accents, every word", () => {
    expect(ids(searchSheets(SHEETS, filters({ query: "theoreme" })))).toEqual(["4", "5"]);
    expect(ids(searchSheets(SHEETS, filters({ query: "  THÉORÈME rouché " })))).toEqual(["5"]);
    expect(ids(searchSheets(SHEETS, filters({ query: "jordan" })))).toEqual([]);
  });

  it("combines options of a facet with or, facets with and", () => {
    expect(ids(searchSheets(SHEETS, filters({ domains: ["linear-algebra", "complex-analysis"] })))).toEqual(["1", "2", "5"]);
    expect(ids(searchSheets(SHEETS, filters({ domains: ["real-analysis"], kinds: ["course"] })))).toEqual(["4"]);
    expect(ids(searchSheets(SHEETS, filters({ levels: ["M1"] })))).toEqual([]);
  });
});

describe("facetCounts", () => {
  it("counts each option with the other filters applied, not its own", () => {
    const f = filters({ kinds: ["course"], domains: ["real-analysis"] });
    expect(Object.fromEntries(facetCounts(SHEETS, f, "domains"))).toEqual({ "linear-algebra": 1, "real-analysis": 1, "complex-analysis": 1 });
    expect(Object.fromEntries(facetCounts(SHEETS, f, "kinds"))).toEqual({ course: 1, method: 1 });
    expect(Object.fromEntries(facetCounts(SHEETS, f, "levels"))).toEqual({ "L1-L2": 1 });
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

  it("ignores unknown values", () => {
    expect(filtersFromParams(new URLSearchParams("type=course,poem&niveau=L9&domaine=topology"))).toEqual(
      filters({ kinds: ["course"], domains: ["topology"] }),
    );
  });
});
