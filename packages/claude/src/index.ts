/*
 * @terramath/claude: everything that speaks to Claude, behind one class. It implements the
 * domain's ports with the Anthropic SDK, on the user's own key (BYOK): the domain never knows
 * Claude exists. One module per business need (question-writing, answer-grading, tutoring), and
 * anthropic/ for the SDK, pricing and errors. See docs/architecture.md.
 */
export { ClaudeModule, type ClaudeModuleConfig } from "./claude-module.ts";
export type { MessageUsage } from "./anthropic/pricing.ts";
