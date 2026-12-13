import { GRADES, type AnswerGrader, type GradingInput, type GradingResult } from "@lemmanade/domain/quiz";
import { z } from "zod";
import { assertNotRefused, type AnthropicGateway } from "../anthropic/gateway.ts";
import { GRADER_SYSTEM, gradingPrompt, OFF_TOPIC } from "./prompts.ts";

const GradingOutput = z.object({ grade: z.enum(GRADES), verdict: z.string(), feedback: z.string() });

/**
 * Business need: grade a user's answer, and refuse what is off topic (grade `off_topic`). The domain's AnswerGrader, on whatever gateway it is
 * given (the SDK in production, a fake in tests).
 */
export class ClaudeAnswerGrader implements AnswerGrader {
  constructor(private readonly claude: AnthropicGateway) {}

  async grade(input: GradingInput): Promise<GradingResult> {
    const { message, output } = await this.claude.parse({
      system: GRADER_SYSTEM,
      messages: [{ role: "user", content: gradingPrompt(input) }],
      effort: "high",
      schema: GradingOutput,
    });
    assertNotRefused(message);
    if (!output) throw new Error(`Unparseable grading (stop_reason: ${message.stop_reason})`);
    // Off topic: the refusal is the app's own words, whatever the model wrote.
    return output.grade === "off_topic" ? { grade: "off_topic", ...OFF_TOPIC } : output;
  }
}
