import { SUBMISSION_REJECTIONS } from "@terramath/domain/quiz";
import { z } from "zod";
import { Question, Reference } from "./quiz.ts";

export { SUBMISSION_REJECTIONS } from "@terramath/domain/quiz";

/*
 * Contract of the question workshop: the Neon Function through which scheduled Claude tasks
 * feed the bank (apps/functions). Not called by the web app.
 */

/** How many questions one submission may carry. */
export const MAX_SUBMISSION = 6;

/** A question as the writing task submits it: nothing blank, 1 to 4 references, at least one notion. */
export const SubmittedQuestion = Question.extend({
  statement: z.string().trim().min(1),
  solution: z.string().trim().min(1),
  explanation: z.string().trim().min(1),
  references: z.array(Reference).min(1).max(4),
  /** Slugs of the notions the question works on. */
  notions: z.array(z.string().min(1)).min(1),
});
export type SubmittedQuestion = z.infer<typeof SubmittedQuestion>;

export const Submission = z.object({ questions: z.array(SubmittedQuestion).min(1).max(MAX_SUBMISSION) });
export type Submission = z.infer<typeof Submission>;

export const SubmissionRejection = z.enum(SUBMISSION_REJECTIONS);
export type SubmissionRejection = z.infer<typeof SubmissionRejection>;

/** The verifier's own answer to a pending question, handed in before it sees the solution. */
export const BlindAnswer = z.object({ answer: z.string().trim().min(1).max(20_000) });
export type BlindAnswer = z.infer<typeof BlindAnswer>;

/** The verifier's verdict, with the ticket received with the solution. A refusal says why. */
export const VerdictBody = z.discriminatedUnion("agrees", [
  z.object({ agrees: z.literal(true), ticket: z.string().min(1) }),
  z.object({ agrees: z.literal(false), ticket: z.string().min(1), reason: z.string().trim().min(1).max(2_000) }),
]);
export type VerdictBody = z.infer<typeof VerdictBody>;

/** Error codes of the workshop routes, questions and sheets alike, in `{ error }` bodies. */
export const WORKSHOP_ERRORS = {
  /** 401: no key, or an unknown one. */
  unauthorized: "unauthorized",
  /** 403: the key is valid, but for the other role (a writer cannot verify, nor a verifier write). */
  wrongRole: "wrong_role",
  /** 400: the body does not match the contract. */
  invalidBody: "invalid_body",
  /** 404: no such pending question (unknown, or already verified or refused). */
  notPending: "question_not_pending",
  /** 403: the ticket is not the one issued for this question. */
  invalidTicket: "invalid_ticket",
  /** 404: no such pending sheet (unknown, or already verified or refused). */
  sheetNotPending: "sheet_not_pending",
} as const;
