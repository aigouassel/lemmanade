import type { Domain } from "../../curriculum.ts";

/** A choice of favourite domains as it is kept: each domain once, in the curriculum's order. */
export function favouriteDomainsOf(chosen: ReadonlyArray<Domain>, all: ReadonlyArray<Domain>): Domain[] {
  return all.filter((domain) => chosen.includes(domain));
}
