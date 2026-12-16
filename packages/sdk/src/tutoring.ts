import { z } from "zod";
import { EXERCISE_ERRORS } from "./exercise.ts";
import { GenerationFailure, QUIZ_ERRORS } from "./quiz.ts";

/*
 * Working on an exercise with the tutor (docs/tutoring.md): a signed-in student sends messages,
 * Claude replies in the background, on the student's own key. The page follows the session
 * until the last reply is written.
 */

const repliedAt = z.iso.datetime({ offset: true });

/** The tutor's reply to a message: being written, written (a text, or off topic: the page shows its own refusal), or failed. */
export const ExchangeReply = z.union([
  z.object({ status: z.literal("pending") }),
  z.object({ status: z.literal("ready"), offTopic: z.literal(false), text: z.string(), repliedAt }),
  z.object({ status: z.literal("ready"), offTopic: z.literal(true), repliedAt }),
  z.object({ status: z.literal("failed"), failure: GenerationFailure }),
]);
export type ExchangeReply = z.infer<typeof ExchangeReply>;

/** One turn: the student's message and the tutor's reply. Positions start at 1. */
export const TutoringExchange = z.object({
  position: z.number().int().positive(),
  message: z.string(),
  sentAt: z.iso.datetime({ offset: true }),
  reply: ExchangeReply,
});
export type TutoringExchange = z.infer<typeof TutoringExchange>;

/** A session, as its student sees it: its turns, in order. */
export const TutoringSession = z.object({
  id: z.uuid(),
  questionId: z.uuid(),
  createdAt: z.iso.datetime({ offset: true }),
  exchanges: z.array(TutoringExchange),
});
export type TutoringSession = z.infer<typeof TutoringSession>;

/**
 * Response of every tutoring route: the student's most recent session on the exercise,
 * `null` before their first message.
 */
export const TutoringState = z.object({ session: TutoringSession.nullable() });
export type TutoringState = z.infer<typeof TutoringState>;

/** Body of `POST /api/exercises/:id/tutoring/messages`. */
export const TutoringMessageInput = z.object({ message: z.string() });
export type TutoringMessageInput = z.infer<typeof TutoringMessageInput>;

/** Error codes of the tutoring routes, in `{ error }` bodies. */
export const TUTORING_ERRORS = {
  /** 404: no such exercise, or one that is not verified. */
  notFound: EXERCISE_ERRORS.notFound,
  /** 409: no Anthropic key saved, and a reply needs one. The same code as for a quiz. */
  keyRequired: QUIZ_ERRORS.keyRequired,
  /** 400: the body is not `{ message: string }`, or the message is empty. */
  invalidMessage: "invalid_message",
  /** 409: the last message is still waiting for its reply (one turn at a time). */
  replyInProgress: "reply_in_progress",
  /** 409: the last reply failed: retry it, or restart, before sending anything else. */
  replyFailed: "reply_failed",
  /** 409, on a retry: the last reply did not fail. */
  nothingToRetry: "nothing_to_retry",
} as const;
