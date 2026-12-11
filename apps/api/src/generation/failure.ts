import Anthropic from "@anthropic-ai/sdk";
import type { GenerationFailure } from "@lemmanade/shared";
import { GenerationError } from "./steps.ts";

/** Maps whatever stopped a generation to the reason stored on the quiz and shown to the user. */
export function classifyFailure(e: unknown): GenerationFailure {
  if (e instanceof GenerationError) return e.failure;
  if (e instanceof Anthropic.AuthenticationError || e instanceof Anthropic.PermissionDeniedError) return "key_rejected";
  if (e instanceof Anthropic.APIError && (e.type === "billing_error" || e.status === 402)) return "insufficient_credit";
  if (
    e instanceof Anthropic.RateLimitError ||
    e instanceof Anthropic.APIConnectionError ||
    e instanceof Anthropic.InternalServerError
  ) {
    return "unavailable";
  }
  return "internal";
}
