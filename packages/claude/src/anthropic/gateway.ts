import type {
  BetaMessage,
  BetaMessageParam,
  BetaToolUnion,
} from "@anthropic-ai/sdk/resources/beta/messages/messages";
import { GenerationError } from "@terramath/domain/quiz";
import type { z } from "zod";

/*
 * The gateway: what a business module needs from Claude, and nothing more. Modules depend on
 * this interface (dependency inversion), never on the SDK client: SdkAnthropicGateway
 * implements it, and a test can hand in a fake. The message shapes are the API's own: they
 * are re-exported here so a module imports nothing from the SDK itself.
 */

export type ClaudeMessage = BetaMessage;
export type ClaudeMessageParam = BetaMessageParam;
export type ClaudeTool = BetaToolUnion;

/** How hard Claude thinks (adaptive thinking): "high" to write and tutor, "medium" to search. */
export type Effort = "high" | "medium";

/** One request: a system prompt (the business context), the conversation, and the depth. */
export type ClaudeRequest = {
  system: string;
  messages: ClaudeMessageParam[];
  effort: Effort;
  tools?: ClaudeTool[];
};

/** A structured answer: the response, and its output parsed against the schema (null if it does not fit). */
export type Parsed<T> = { message: ClaudeMessage; output: T | null };

export interface AnthropicGateway {
  /** A free-form response. Every response is billed before it is returned, refusals included. */
  create(request: ClaudeRequest, signal?: AbortSignal): Promise<ClaudeMessage>;
  /** A response constrained to `schema` (structured output). Billed the same way. */
  parse<T>(request: ClaudeRequest & { schema: z.ZodType<T> }, signal?: AbortSignal): Promise<Parsed<T>>;
}

/** Claude declined (safety): the task fails with a clear reason rather than a parse error. */
export function assertNotRefused(message: ClaudeMessage): void {
  if (message.stop_reason === "refusal") throw new GenerationError("refused");
}
