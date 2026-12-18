/*
 * @terramath/domain/curriculum: the shared kernel, the curriculum every context speaks of. Values are stable English keys;
 * the web app maps them to French labels for display.
 */

/** University levels, from the first years to the master's second year. */
export const LEVELS = ["L1-L2", "L3", "M1", "M2"] as const;
export type Level = (typeof LEVELS)[number];

/** The branches of mathematics a notion or a question belongs to. */
export const DOMAINS = [
  "real-analysis",
  "linear-algebra",
  "groups",
  "rings-and-fields",
  "number-theory",
  "topology",
  "differential-calculus",
  "complex-analysis",
  "measure-and-integration",
  "functional-analysis",
  "probability",
  "combinatorics",
  "geometry",
  "odes",
  "series",
  "algebraic-geometry",
  "pdes",
  "stochastic-calculus",
] as const;
export type Domain = (typeof DOMAINS)[number];
