import { z } from "zod";
import { Domain, Level } from "./quiz.ts";

/*
 * Discovery mode: a quiz drawn from the question bank for visitors without an account.
 * No Claude, nothing stored: the solution is shown after each answer, without a verdict.
 */

/** A bank question as discovery serves it: the statement, never the solution. */
export const DiscoveryQuestion = z.object({
  id: z.uuid(),
  position: z.number().int().min(1).max(3),
  domain: Domain,
  level: Level,
  statement: z.string(),
});
export type DiscoveryQuestion = z.infer<typeof DiscoveryQuestion>;

/**
 * Response of `GET /api/discovery`: one question per level, three different domains, drawn
 * at random from the whole bank. Fewer than three when the bank has no question for a level.
 */
export const DiscoveryQuiz = z.object({ questions: z.array(DiscoveryQuestion).max(3) });
export type DiscoveryQuiz = z.infer<typeof DiscoveryQuiz>;

/** Error codes of the discovery routes, in `{ error }` bodies. */
export const DISCOVERY_ERRORS = {
  /** 404: no such question in the bank. */
  notFound: "question_not_found",
  /** 400: a blank answer, or one longer than 20,000 characters. */
  invalidAnswer: "invalid_answer",
} as const;
