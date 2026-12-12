import type { Domain, Level } from "../curriculum.ts";
import type { Reference } from "./generation.ts";
import type { Badge, GenerationFailure, Grade, GradingStatus } from "./vocabulary.ts";

/*
 * Read projections: a quiz as the user sees it, in the registry (one line per quiz) and on
 * its own page. Plain types without behaviour; the rules live on the entities (Quiz, Question,
 * Answer). Dates are ISO strings (`YYYY-MM-DD` for a quiz's day, full date-times otherwise).
 */

/** What Claude calls cost the quiz's owner, all tasks together. Cached tokens count as input. */
export type QuizUsage = { costUsd: number; inputTokens: number; outputTokens: number; webSearches: number };

/** One line of the registry. Every quiz has a title, drawn at creation, to tell apart a day's quizzes. */
export type RegistryEntry =
  | { id: string; date: string; title: string; status: "generating" }
  | {
      id: string;
      date: string;
      title: string;
      status: "ready";
      usage: QuizUsage | null;
      /** How many of its questions came from the bank (free) rather than generated for it. */
      fromBank: number;
      domains: Domain[];
      badges: Badge[];
    }
  | { id: string; date: string; title: string; status: "failed"; failure: GenerationFailure; usage: QuizUsage | null };

/** A correction as the page shows it. */
export type GradingView = { grade: Grade; verdict: string; feedback: string; gradedAt: string };

export type AnswerState = {
  content: string;
  updatedAt: string;
  /** `null` until graded, and again as soon as the answer changes. */
  grading: GradingView | null;
  gradingStatus: GradingStatus | null;
  gradingFailure: GenerationFailure | null;
};

export type QuestionPage = {
  position: number;
  domain: Domain;
  level: Level;
  statement: string;
  answer: AnswerState | null;
  /** The solution, withheld until the user has answered (see `Question.solutionFor`). */
  reveal: { solution: string; explanation: string; references: Reference[] } | null;
};

/** A ready quiz, for its page. */
export type QuizPage = { id: string; date: string; usage: QuizUsage | null; fromBank: number; questions: QuestionPage[] };

/** Why a quiz page can't be served: not this user's quiz, or no questions (generating / failed). */
export type QuizUnavailable = "not_found" | "not_ready";
