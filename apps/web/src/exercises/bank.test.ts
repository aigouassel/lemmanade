import type { ExerciseSummary } from "@terramath/sdk";
import { describe, expect, it } from "vitest";
import { NO_LIBRARY_FILTERS } from "../notions/library.ts";
import { exerciseFacetCounts, searchExercises } from "./bank.ts";

const exercise = (id: string, level: ExerciseSummary["level"], domain: ExerciseSummary["domain"], statement: string): ExerciseSummary => ({
  id,
  level,
  domain,
  statement,
});

const BANK = [
  exercise("a", "L1-L2", "series", "La série harmonique converge-t-elle ?"),
  exercise("b", "L3", "series", "Étudier la série de terme général $u_n$."),
  exercise("c", "L3", "groups", "Montrer qu'un groupe d'ordre premier est cyclique."),
];

const ids = (list: ExerciseSummary[]) => list.map((e) => e.id);

describe("searchExercises", () => {
  it("keeps everything without a filter, in the order given", () => {
    expect(ids(searchExercises(BANK, NO_LIBRARY_FILTERS))).toEqual(["a", "b", "c"]);
  });

  it("searches the statement, every word, whatever the accents and the case", () => {
    expect(ids(searchExercises(BANK, { ...NO_LIBRARY_FILTERS, query: "SERIE etudier" }))).toEqual(["b"]);
  });

  it("combines levels and domains: any of each list, both lists at once", () => {
    expect(ids(searchExercises(BANK, { query: "", levels: ["L3"], domains: ["series", "topology"] }))).toEqual(["b"]);
    expect(ids(searchExercises(BANK, { query: "", levels: ["L1-L2", "L3"], domains: [] }))).toEqual(["a", "b", "c"]);
  });
});

describe("exerciseFacetCounts", () => {
  it("counts what each option would give, the facet's own choice left aside", () => {
    const filters = { query: "", levels: ["L3" as const], domains: ["series" as const] };

    expect(Object.fromEntries(exerciseFacetCounts(BANK, filters, "levels"))).toEqual({ "L1-L2": 1, L3: 1 });
    expect(Object.fromEntries(exerciseFacetCounts(BANK, filters, "domains"))).toEqual({ series: 1, groups: 1 });
  });
});
