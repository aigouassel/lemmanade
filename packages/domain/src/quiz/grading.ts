import type { Domain, Level } from "../curriculum.ts";
import type { Grade } from "./vocabulary.ts";

/** What the grader needs: the question, its expected solution, and the user's answer. */
export type GradingInput = {
  domain: Domain;
  level: Level;
  statement: string;
  solution: string;
  explanation: string;
  answer: string;
};

export type GradingResult = { grade: Grade; verdict: string; feedback: string };

/**
 * Grades one answer: a port, implemented with Claude by @lemmanade/claude and by a fake in
 * tests. It throws a GenerationError for a known failure (a refusal).
 */
export type AnswerGrader = { grade(input: GradingInput): Promise<GradingResult> };
