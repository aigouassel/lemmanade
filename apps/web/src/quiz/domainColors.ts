import type { LabelColorOptions } from "@primer/react";
import type { TagTone } from "@lemmanade/ui";
import type { Domain } from "@lemmanade/shared";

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
  probability: "probability",
};

// "danger" is left out on purpose: red already means a wrong answer in the registry.
const BRANCH_VARIANT: Record<Branch, LabelColorOptions> = {
  analysis: "accent",
  algebra: "done",
  arithmetic: "sponsors",
  geometry: "success",
  probability: "severe",
};

export function domainLabelVariant(domain: Domain): LabelColorOptions {
  return BRANCH_VARIANT[DOMAIN_BRANCH[domain]];
}

/** The design system's tag tone of a domain: one tone per branch (red is not one of them). */
export function domainTone(domain: Domain): TagTone {
  return DOMAIN_BRANCH[domain];
}
