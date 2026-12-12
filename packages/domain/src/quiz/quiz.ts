import type { Domain, Level } from "../curriculum.ts";
import type { Reference } from "./generation.ts";
import type { Badge, GenerationFailure, Grade, GradingStatus } from "./vocabulary.ts";

/*
 * A quiz as the user sees it: in the registry (one line per quiz) and on its own page. Dates
 * are ISO strings (`YYYY-MM-DD` for a quiz's day, full date-times otherwise).
 */

/** What Claude calls cost the quiz's owner, all tasks together. Cached tokens count as input. */
export type QuizUsage = { costUsd: number; inputTokens: number; outputTokens: number; webSearches: number };

/** One line of the registry. */
export type RegistryEntry =
  | { id: string; date: string; status: "generating" }
  | {
      id: string;
      date: string;
      status: "ready";
      usage: QuizUsage | null;
      /** How many of its questions came from the bank (free) rather than generated for it. */
      fromBank: number;
      domains: Domain[];
      badges: Badge[];
    }
  | { id: string; date: string; status: "failed"; failure: GenerationFailure; usage: QuizUsage | null };

export type Grading = { grade: Grade; verdict: string; feedback: string; gradedAt: string };

export type AnswerState = {
  content: string;
  updatedAt: string;
  /** `null` until graded, and again as soon as the answer changes. */
  grading: Grading | null;
  gradingStatus: GradingStatus | null;
  gradingFailure: GenerationFailure | null;
};

export type QuestionPage = {
  position: number;
  domain: Domain;
  level: Level;
  statement: string;
  answer: AnswerState | null;
  /** The solution, withheld until the user has answered (see `revealsSolution`). */
  reveal: { solution: string; explanation: string; references: Reference[] } | null;
};

/** A ready quiz, for its page. */
export type QuizPage = { id: string; date: string; usage: QuizUsage | null; fromBank: number; questions: QuestionPage[] };

/** Why a quiz page can't be served: not this user's quiz, or no questions (generating / failed). */
export type QuizUnavailable = "not_found" | "not_ready";

/** A blank or missing answer → "empty"; written but not graded yet → "ungraded". */
export function badgeOf(answer: { content: string | null; grade: Grade | null }): Badge {
  if (answer.content === null || answer.content.trim() === "") return "empty";
  return answer.grade ?? "ungraded";
}

/**
 * The rule "no solution before an answer": a question's solution, explanation and references
 * reach the user only once an answer is saved for it. Enforced by the server, never by hiding.
 */
export function revealsSolution(answer: unknown | null): boolean {
  return answer !== null;
}
