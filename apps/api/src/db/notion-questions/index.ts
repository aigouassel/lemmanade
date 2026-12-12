import type { NotionQuestion } from "./define.ts";
import { COMBINATORICS_QUESTIONS } from "./combinatorics.ts";
import { COMPLEX_ANALYSIS_QUESTIONS } from "./complex-analysis.ts";
import { DIFFERENTIAL_CALCULUS_QUESTIONS } from "./differential-calculus.ts";
import { FUNCTIONAL_ANALYSIS_QUESTIONS } from "./functional-analysis.ts";
import { GEOMETRY_QUESTIONS } from "./geometry.ts";
import { GROUPS_QUESTIONS } from "./groups.ts";
import { LINEAR_ALGEBRA_QUESTIONS } from "./linear-algebra.ts";
import { MEASURE_AND_INTEGRATION_QUESTIONS } from "./measure-and-integration.ts";
import { NUMBER_THEORY_QUESTIONS } from "./number-theory.ts";
import { ODES_QUESTIONS } from "./odes.ts";
import { PROBABILITY_QUESTIONS } from "./probability.ts";
import { REAL_ANALYSIS_QUESTIONS } from "./real-analysis.ts";
import { RINGS_AND_FIELDS_QUESTIONS } from "./rings-and-fields.ts";
import { SERIES_QUESTIONS } from "./series.ts";
import { TOPOLOGY_QUESTIONS } from "./topology.ts";

export type { NotionQuestion } from "./define.ts";

/** Hand-written questions written with their notions, one file per domain. */
export const NOTION_QUESTIONS: NotionQuestion[] = [
  ...COMBINATORICS_QUESTIONS,
  ...COMPLEX_ANALYSIS_QUESTIONS,
  ...DIFFERENTIAL_CALCULUS_QUESTIONS,
  ...FUNCTIONAL_ANALYSIS_QUESTIONS,
  ...GEOMETRY_QUESTIONS,
  ...GROUPS_QUESTIONS,
  ...LINEAR_ALGEBRA_QUESTIONS,
  ...MEASURE_AND_INTEGRATION_QUESTIONS,
  ...NUMBER_THEORY_QUESTIONS,
  ...ODES_QUESTIONS,
  ...PROBABILITY_QUESTIONS,
  ...REAL_ANALYSIS_QUESTIONS,
  ...RINGS_AND_FIELDS_QUESTIONS,
  ...SERIES_QUESTIONS,
  ...TOPOLOGY_QUESTIONS,
];
