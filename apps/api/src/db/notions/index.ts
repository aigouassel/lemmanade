import type { NotionSource } from "@lemmanade/domain/study";
import { COMBINATORICS } from "./combinatorics.ts";
import { COMPLEX_ANALYSIS } from "./complex-analysis.ts";
import { DIFFERENTIAL_CALCULUS } from "./differential-calculus.ts";
import { FUNCTIONAL_ANALYSIS } from "./functional-analysis.ts";
import { GEOMETRY } from "./geometry.ts";
import { GROUPS } from "./groups.ts";
import { LINEAR_ALGEBRA } from "./linear-algebra.ts";
import { MEASURE_AND_INTEGRATION } from "./measure-and-integration.ts";
import { NUMBER_THEORY } from "./number-theory.ts";
import { ODES } from "./odes.ts";
import { PROBABILITY } from "./probability.ts";
import { REAL_ANALYSIS } from "./real-analysis.ts";
import { RINGS_AND_FIELDS } from "./rings-and-fields.ts";
import { SERIES } from "./series.ts";
import { TOPOLOGY } from "./topology.ts";

/*
 * Every notion of the graph, written by hand: the source of truth that
 * `pnpm db:seed-notions` syncs to the database. See docs/notions.md.
 */
export const NOTIONS: NotionSource[] = [
  ...COMBINATORICS,
  ...NUMBER_THEORY,
  ...RINGS_AND_FIELDS,
  ...REAL_ANALYSIS,
  ...SERIES,
  ...LINEAR_ALGEBRA,
  ...GROUPS,
  ...TOPOLOGY,
  ...DIFFERENTIAL_CALCULUS,
  ...ODES,
  ...COMPLEX_ANALYSIS,
  ...MEASURE_AND_INTEGRATION,
  ...FUNCTIONAL_ANALYSIS,
  ...PROBABILITY,
  ...GEOMETRY,
];

export { QUESTION_NOTIONS } from "./question-notions.ts";
