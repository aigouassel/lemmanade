import { z } from "zod";
import { Domain, Level, QuizSlug } from "./quiz.ts";

/*
 * Discovery mode: an existing quiz, drawn at random, for visitors without an account.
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
 * Response of `GET /api/discovery/:slug`: an existing quiz, someone's, as a visitor sees it:
 * its title, its day and its statements, never its owner's answers.
 */
export const DiscoveryQuiz = z.object({
  title: z.string(),
  slug: QuizSlug,
  date: z.iso.date(),
  questions: z.array(DiscoveryQuestion).length(3),
});
/** Response of `GET /api/discovery`: the slug of a ready quiz drawn at random. */
export const DiscoveryDraw = z.object({ slug: QuizSlug });
export type DiscoveryDraw = z.infer<typeof DiscoveryDraw>;
export type DiscoveryQuiz = z.infer<typeof DiscoveryQuiz>;

/** Error codes of the discovery routes, in `{ error }` bodies. */
export const DISCOVERY_ERRORS = {
  /** 404: no such question in the bank. */
  notFound: "question_not_found",
  /** 404: no ready quiz with this slug, or none at all to draw. */
  quizNotFound: "discovery_quiz_not_found",
  /** 400: a blank answer, or one longer than 20,000 characters. */
  invalidAnswer: "invalid_answer",
} as const;
