import { z } from "zod";
import { NotionNode } from "./notion.ts";
import { Domain, Level, Reference } from "./quiz.ts";

/*
 * An exercise: a verified question of the bank, read on its own page. Public, solution
 * included. "Exercise" is the word of the interface; the code and the database say `question`
 * (see docs/exercises.md).
 */

/** An exercise as a list shows it: its statement, and where it stands. */
export const ExerciseSummary = z.object({ id: z.uuid(), domain: Domain, level: Level, statement: z.string() });
export type ExerciseSummary = z.infer<typeof ExerciseSummary>;

/** Response of `GET /api/exercises` (public): the whole bank, by level, then by domain, then oldest first. */
export const ExerciseList = z.object({ exercises: z.array(ExerciseSummary) });
export type ExerciseList = z.infer<typeof ExerciseList>;

/** Response of `GET /api/exercises/:id` (public). */
export const Exercise = z.object({
  id: z.uuid(),
  domain: Domain,
  level: Level,
  statement: z.string(),
  /** The expected answer, short. */
  solution: z.string(),
  explanation: z.string(),
  references: z.array(Reference),
  /** The notions it touches, sorted by title; none for a question written before the notions. */
  notions: z.array(NotionNode),
});
export type Exercise = z.infer<typeof Exercise>;

/** Error codes of the exercise routes, in `{ error }` bodies. */
export const EXERCISE_ERRORS = {
  /** 404: no such question in the bank, or one that is not verified. */
  notFound: "exercise_not_found",
} as const;
