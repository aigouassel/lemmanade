import type { CallUsage, KeyVerdict, UsageMeter } from "@terramath/domain/account";
import type { AnswerGrader, GenerationFailure, QuestionWriter, Tutor } from "@terramath/domain/quiz";
import { ClaudeAnswerGrader } from "./answer-grading/answer-grader.ts";
import { classifyFailure } from "./anthropic/failure.ts";
import type { AnthropicGateway } from "./anthropic/gateway.ts";
import { verifyAnthropicKey } from "./anthropic/key-verifier.ts";
import { priceCall, type MessageUsage } from "./anthropic/pricing.ts";
import { SdkAnthropicGateway, type ClientOptions } from "./anthropic/sdk-gateway.ts";
import { ClaudeQuestionWriter } from "./question-writing/question-writer.ts";
import { ClaudeTutor } from "./tutoring/tutor.ts";

/** What a ClaudeModule needs: the user's own key (BYOK), the meter each call is priced on, and test hooks. */
export type ClaudeModuleConfig = { apiKey: string; meter: UsageMeter } & ClientOptions;

/**
 * Everything TerraMath asks of Claude, behind one class: one method per business need, each
 * handing back the domain's port it implements. It only assembles: each need lives in its
 * module, on the same gateway. What needs no key (verifying one, classifying a failure,
 * pricing a response) is static.
 */
export class ClaudeModule {
  private readonly gateway: AnthropicGateway;

  constructor({ apiKey, meter, ...options }: ClaudeModuleConfig) {
    this.gateway = new SdkAnthropicGateway(apiKey, meter, options);
  }

  /** Writing a question: write, check blind, find references (the domain chains them). */
  questionWriting(): QuestionWriter {
    return new ClaudeQuestionWriter(this.gateway);
  }

  /** Grading a user's answer. */
  answerGrading(): AnswerGrader {
    return new ClaudeAnswerGrader(this.gateway);
  }

  /** Tutoring: replying to a student working on an exercise. */
  tutoring(): Tutor {
    return new ClaudeTutor(this.gateway);
  }

  /** Checks a key before it is saved: an authenticated call that uses no tokens. */
  static verifyKey(apiKey: string, options: { fetch?: typeof fetch } = {}): Promise<KeyVerdict> {
    return verifyAnthropicKey(apiKey, options);
  }

  /** Maps whatever stopped a task to the reason stored and shown to the user. */
  static classifyFailure(e: unknown): GenerationFailure {
    return classifyFailure(e);
  }

  /** The price of one response, at its own model. */
  static priceCall(response: MessageUsage): CallUsage {
    return priceCall(response);
  }
}
