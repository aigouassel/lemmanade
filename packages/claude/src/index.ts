/*
 * @lemmanade/claude: everything that speaks to Claude. It implements the domain's ports with
 * the Anthropic SDK, on the user's own key (BYOK): the domain never knows Claude exists.
 * See docs/architecture.md.
 */
export { MODEL, type ClientOptions } from "./client.ts";
export { claudeQuestionWriter } from "./question-writer.ts";
export { claudeAnswerGrader } from "./answer-grader.ts";
export { anthropicKeyVerifier, type KeyVerdict, type VerifyAnthropicKey } from "./key-verifier.ts";
export { classifyFailure } from "./failure.ts";
export { MODEL_PRICES, priceCall, pricesOf, WEB_SEARCH_MICRO_USD, type MessageUsage } from "./pricing.ts";
