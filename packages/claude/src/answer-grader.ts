import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import type { UsageMeter } from "@lemmanade/domain/account";
import { GRADES, type AnswerGrader } from "@lemmanade/domain/quiz";
import { z } from "zod";
import { assertNotRefused, billed, COMMON, createClient, type ClientOptions } from "./client.ts";
import { GRADER_SYSTEM, gradingPrompt } from "./grading-prompts.ts";

const GradingOutput = z.object({ grade: z.enum(GRADES), verdict: z.string(), feedback: z.string() });

/** The domain's AnswerGrader, backed by Claude with the user's own key. Each response is priced on `meter`. */
export function claudeAnswerGrader(apiKey: string, meter: UsageMeter, options: ClientOptions = {}): AnswerGrader {
  const client = createClient(apiKey, options);
  return {
    async grade(input) {
      const message = billed(
        meter,
        await client.beta.messages.parse({
          ...COMMON,
          output_config: { effort: "high", format: betaZodOutputFormat(GradingOutput) },
          system: GRADER_SYSTEM,
          messages: [{ role: "user", content: gradingPrompt(input) }],
        }),
      );
      assertNotRefused(message);
      if (!message.parsed_output) throw new Error(`Unparseable grading (stop_reason: ${message.stop_reason})`);
      return message.parsed_output;
    },
  };
}
