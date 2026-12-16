import type { ExerciseSummary } from "@terramath/sdk";
import { fold, type LibraryFacet, type LibraryFilters } from "../notions/library.ts";

/*
 * The bank of exercises as its page filters it. The filters are the library's (a text, levels,
 * domains), and so is their address (`filtersFromParams`, `filtersToParams`): only what a row
 * is differs. Here the text is searched in the statement.
 */

const valueOf = {
  domains: (e: ExerciseSummary) => e.domain,
  levels: (e: ExerciseSummary) => e.level,
} as const;

const FACETS = ["domains", "levels"] as const;

/** Whether an exercise passes the filters, leaving one facet aside (to count that facet's options). */
function passes(exercise: ExerciseSummary, filters: LibraryFilters, except?: LibraryFacet): boolean {
  const words = fold(filters.query).split(/\s+/).filter(Boolean);
  const statement = fold(exercise.statement);
  if (!words.every((w) => statement.includes(w))) return false;
  return FACETS.every((facet) => {
    const chosen: readonly string[] = filters[facet];
    return facet === except || chosen.length === 0 || chosen.includes(valueOf[facet](exercise));
  });
}

/** The exercises that pass every filter, in the order given. */
export function searchExercises(exercises: readonly ExerciseSummary[], filters: LibraryFilters): ExerciseSummary[] {
  return exercises.filter((e) => passes(e, filters));
}

/**
 * How many exercises each option of a facet would give, with the other filters applied: ticking
 * an option adds exactly that many (options of one facet combine with "or").
 */
export function exerciseFacetCounts(exercises: readonly ExerciseSummary[], filters: LibraryFilters, facet: LibraryFacet): Map<string, number> {
  const counts = new Map<string, number>();
  for (const e of exercises) {
    if (!passes(e, filters, facet)) continue;
    const value = valueOf[facet](e);
    counts.set(value, (counts.get(value) ?? 0) + 1);
  }
  return counts;
}
