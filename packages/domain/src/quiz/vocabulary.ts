/*
 * The quiz context: bank questions, quizzes of three levels, answers and their grading.
 */

/** Whether a reference covers the whole topic or this question only. */
export const REFERENCE_SCOPES = ["topic", "question"] as const;
export type ReferenceScope = (typeof REFERENCE_SCOPES)[number];

/**
 * How a graded answer is judged. `off_topic`: what the user wrote has nothing to do with the
 * exercise or the notions it uses ("quel temps fait-il ?"); the grader refuses it.
 */
export const GRADES = ["correct", "partial", "incorrect", "off_topic"] as const;
export type Grade = (typeof GRADES)[number];

/** What the registry shows per question: a grade, an answer awaiting grading, or no answer. */
export const BADGES = [...GRADES, "ungraded", "empty"] as const;
export type Badge = (typeof BADGES)[number];

/**
 * Lifecycle of a quiz. Its missing questions are generated in the background: the quiz exists
 * as soon as the user asks for it (`generating`), then gets its questions (`ready`) or a failure
 * reason (`failed`).
 */
export const QUIZ_STATUSES = ["generating", "ready", "failed"] as const;
export type QuizStatus = (typeof QUIZ_STATUSES)[number];

/** Why a generation failed. Stable keys: the web app shows a French message for each. */
export const GENERATION_FAILURES = [
  /** Anthropic refused the user's key (revoked since it was saved). */
  "key_rejected",
  /** The user's Anthropic account has no credit left. */
  "insufficient_credit",
  /** Anthropic was unreachable, overloaded or rate-limited the key. */
  "unavailable",
  /** Claude declined the request (safety stop). */
  "refused",
  /** No question survived the independent check, even after regenerating. */
  "unverified",
  /** The API stopped during the generation (restart, crash). */
  "interrupted",
  /** Anything else: a bug on our side. */
  "internal",
] as const;
export type GenerationFailure = (typeof GENERATION_FAILURES)[number];

/** A correction under way (graded in the background), or one that failed. */
export const GRADING_STATUSES = ["grading", "failed"] as const;
export type GradingStatus = (typeof GRADING_STATUSES)[number];
