import type { VerdictTicket } from "@terramath/domain/quiz";
import { createHmac } from "node:crypto";
import { sameText } from "../auth.ts";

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
