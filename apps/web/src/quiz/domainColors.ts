import type { TagTone } from "@terramath/ui";
import type { Domain } from "@terramath/sdk";

/**
 * Domains grouped by branch of mathematics: one color per branch.
 * Documented in docs/domain-tags.md: keep that table in sync when changing this file.
 */
type Branch = "analysis" | "algebra" | "arithmetic" | "geometry" | "probability";

const DOMAIN_BRANCH: Record<Domain, Branch> = {
  "real-analysis": "analysis",
  "complex-analysis": "analysis",
  "functional-analysis": "analysis",
  "measure-and-integration": "analysis",
  "differential-calculus": "analysis",
  odes: "analysis",
  series: "analysis",
  "linear-algebra": "algebra",
  groups: "algebra",
  "rings-and-fields": "algebra",
  "number-theory": "arithmetic",
  combinatorics: "arithmetic",
  topology: "geometry",
  geometry: "geometry",
  "algebraic-geometry": "geometry",
  pdes: "analysis",
  probability: "probability",
  "stochastic-calculus": "probability",
};

/** The design system's tag tone of a domain: one tone per branch (red is not one of them). */
export function domainTone(domain: Domain): TagTone {
  return DOMAIN_BRANCH[domain];
}
