import type { Domain, Level } from "../../curriculum.ts";

/** A choice of favourite domains as it is kept: each domain once, in the curriculum's order. */
export function favouriteDomainsOf(chosen: ReadonlyArray<Domain>, all: ReadonlyArray<Domain>): Domain[] {
  return all.filter((domain) => chosen.includes(domain));
}

/**
 * The level a student studies a domain at: the one they set for it, else the level they identify
 * with; `null` when they declared neither. A domain's own level stays theirs whether or not the
 * domain is among their favourites.
 */
export function levelOf(student: { level: Level | null; domainLevels: Partial<Record<Domain, Level>> }, domain: Domain): Level | null {
  return student.domainLevels[domain] ?? student.level;
}

/**
 * The level a student may draw an exercise at from a domain's page: the domain is among their
 * favourites, and has a level (`levelOf`). `null`: one of the two is missing, and nothing is drawn.
 */
export function drawLevelOf(
  student: { level: Level | null; favouriteDomains: ReadonlyArray<Domain>; domainLevels: Partial<Record<Domain, Level>> },
  domain: Domain,
): Level | null {
  return student.favouriteDomains.includes(domain) ? levelOf(student, domain) : null;
}
