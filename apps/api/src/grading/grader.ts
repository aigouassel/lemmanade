import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import { GRADES, type Grade } from "@lemmanade/shared";
import { z } from "zod";
import { assertNotRefused, COMMON } from "../generation/claude.ts";
import type { UsageMeter } from "../usage/meter.ts";
import { GRADER_SYSTEM, gradingPrompt, type GradingInput } from "./prompts.ts";

export type GradingResult = { grade: Grade; verdict: string; feedback: string };

/** Grades one answer. Injected into the app, so tests replace Claude with a fake. */
export type Grader = { grade(input: GradingInput): Promise<GradingResult> };

const GradingOutput = z.object({ grade: z.enum(GRADES), verdict: z.string(), feedback: z.string() });

/** A grader backed by Claude with the user's own key; `fetch` is injectable for offline tests. */
export function claudeGrader(
  apiKey: string,
  meter: UsageMeter,
  options: { fetch?: typeof fetch; maxRetries?: number } = {},
): Grader {
  const client = new Anthropic({ apiKey, maxRetries: 2, timeout: 10 * 60_000, ...options });
  return {
    async grade(input) {
      const message = await client.beta.messages.parse({
        ...COMMON,
        output_config: { effort: "high", format: betaZodOutputFormat(GradingOutput) },
        system: GRADER_SYSTEM,
        messages: [{ role: "user", content: gradingPrompt(input) }],
      });
      meter.record(message); // billed even when refused: recorded before anything else
      assertNotRefused(message);
      if (!message.parsed_output) throw new Error(`Unparseable grading (stop_reason: ${message.stop_reason})`);
      return message.parsed_output;
    },
  };
}
