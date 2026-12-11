import { z } from "zod";

/**
 * Data contract shared by the API and the web app.
 * The model follows the original product spec (docs/petit-lemme.md).
 * Values are stable English keys; the web app maps them to French labels for display.
 * Text fields are plain text with LaTeX between `$…$`.
 */

export const LEVELS = ["L1-L2", "L3", "M1"] as const;
export const Level = z.enum(LEVELS);
export type Level = z.infer<typeof Level>;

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
] as const;
export const Domain = z.enum(DOMAINS);
export type Domain = z.infer<typeof Domain>;

/** Whether a reference covers the whole topic or this question only. */
export const SCOPES = ["topic", "question"] as const;

export const Reference = z.object({
  title: z.string(),
  url: z.url(),
  source: z.string(),
  scope: z.enum(SCOPES),
  note: z.string().optional(),
});
export type Reference = z.infer<typeof Reference>;

export const Question = z.object({
  domain: Domain,
  level: Level,
  statement: z.string(),
  /** The expected answer, short. */
  solution: z.string(),
  explanation: z.string(),
  references: z.array(Reference),
});
export type Question = z.infer<typeof Question>;

/**
 * UUID. Petit Lemme used `YYYY-MM-DD`, but on-demand creation and multiple users make
 * collisions likely: the date lives in its own field.
 */
export const QuizId = z.uuid();

export const Quiz = z.object({
  id: QuizId,
  date: z.iso.date(),
  createdAt: z.iso.datetime(),
  questions: z.array(Question).length(3),
});
export type Quiz = z.infer<typeof Quiz>;

/** Claude's grade for an answer. */
export const GRADES = ["correct", "partial", "incorrect"] as const;
export const Grade = z.enum(GRADES);
export type Grade = z.infer<typeof Grade>;

/** What the registry shows per question: a grade, an answer awaiting grading, or no answer. */
export const BADGES = [...GRADES, "ungraded", "empty"] as const;
export const Badge = z.enum(BADGES);
export type Badge = z.infer<typeof Badge>;

/** Summary of a quiz for the home page registry. */
export const QuizSummary = z.object({
  id: QuizId,
  date: z.iso.date(),
  domains: z.array(Domain).length(3),
  badges: z.array(Badge).length(3),
});
export type QuizSummary = z.infer<typeof QuizSummary>;

const WEIGHTS: Record<Badge, number> = {
  correct: 1,
  partial: 0.5,
  incorrect: 0,
  ungraded: 0,
  empty: 0,
};

/** Score out of 3 (partial = 0.5), as defined by the registry. */
export function score(badges: readonly Badge[]): number {
  return badges.reduce((total, b) => total + WEIGHTS[b], 0);
}
