import type { WorkshopRepository } from "../repositories/workshop-repository.ts";
import type { ReferenceAnswer, Verdict } from "../types.ts";

/**
 * Proof that the verifier answered a question before seeing its solution. The application
 * signs it (an HMAC): a ticket cannot be forged, nor used for another question.
 */
export type VerdictTicket = {
  issue(questionId: string): string;
  isValid(ticket: string, questionId: string): boolean;
};

export type SolutionOpening = "not_pending" | "blank_answer" | (ReferenceAnswer & { ticket: string });

/**
 * The blind check, first half: the verifier hands in its own answer, and only then receives
 * the reference answer, with the ticket its verdict will need. Its answer is not kept: what
 * matters is that the solution was not readable before it existed.
 */
export async function openSolution(
  workshop: WorkshopRepository,
  tickets: VerdictTicket,
  questionId: string,
  answer: string,
): Promise<SolutionOpening> {
  if (answer.trim() === "") return "blank_answer";
  const reference = await workshop.referenceAnswer(questionId);
  if (!reference) return "not_pending";
  return { ...reference, ticket: tickets.issue(questionId) };
}

export type Settlement = "settled" | "not_pending" | "invalid_ticket" | "reason_required";

/**
 * The blind check, second half: the verdict. It needs the ticket of this question, so nobody
 * judges a question without having answered it; a refusal says why, for whoever tunes the writer.
 */
export async function settleQuestion(
  workshop: WorkshopRepository,
  tickets: VerdictTicket,
  questionId: string,
  ticket: string,
  verdict: Verdict,
): Promise<Settlement> {
  if (!tickets.isValid(ticket, questionId)) return "invalid_ticket";
  if (!verdict.agrees && verdict.reason.trim() === "") return "reason_required";
  return (await workshop.settle(questionId, verdict)) ? "settled" : "not_pending";
}
