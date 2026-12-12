import type { HandwrittenSheet } from "./define.ts";
import { DIAGONALIZATION_COURSE, DIAGONALIZATION_METHOD } from "./diagonalization.ts";
import { INTERMEDIATE_VALUE_THEOREM_COURSE } from "./intermediate-value-theorem.ts";
import { TAYLOR_EXPANSIONS_METHOD } from "./taylor-expansions.ts";

export type { HandwrittenSheet } from "./define.ts";

/** The hand-written sheets of the bank, one file per notion. */
export const HANDWRITTEN_SHEETS: HandwrittenSheet[] = [
  DIAGONALIZATION_COURSE,
  DIAGONALIZATION_METHOD,
  INTERMEDIATE_VALUE_THEOREM_COURSE,
  TAYLOR_EXPANSIONS_METHOD,
];
