import type { VerdictTicket } from "@terramath/domain/quiz";
import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Verdict tickets signed with HMAC-SHA256: the ticket of a question is the signature of its
 * id. Without the secret it cannot be computed, and it is worth nothing for another question.
 */
export function hmacTickets(secret: string): VerdictTicket {
  const issue = (questionId: string) => createHmac("sha256", secret).update(questionId).digest("base64url");
  return {
    issue,
    isValid: (ticket, questionId) => sameText(ticket, issue(questionId)),
  };
}

/** Compares in constant time: how long it takes says nothing about where two texts differ. */
export function sameText(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}
