import type { Tutor, TutoringInput, TutoringTurn, TutorReply } from "@terramath/domain/quiz";
import { z } from "zod";
import { assertNotRefused, type AnthropicGateway, type ClaudeMessageParam } from "../anthropic/gateway.ts";
import { exercisePrompt, studentMessage, TUTOR_SYSTEM } from "./prompts.ts";

const TutorOutput = z.object({ off_topic: z.boolean(), reply: z.string() });
type TutorOutput = z.infer<typeof TutorOutput>;

/**
 * Business need: reply to a student working on an exercise, guiding without giving the
 * solution, and refuse what is off topic. The domain's Tutor, on whatever gateway it is given
 * (the SDK in production, a fake in tests).
 */
export class ClaudeTutor implements Tutor {
  constructor(private readonly claude: AnthropicGateway) {}

  async reply(input: TutoringInput): Promise<TutorReply> {
    const { message, output } = await this.claude.parse({
      system: TUTOR_SYSTEM,
      messages: conversation(input),
      effort: "high",
      schema: TutorOutput,
    });
    assertNotRefused(message);
    if (!output) throw new Error(`Unparseable tutor reply (stop_reason: ${message.stop_reason})`);
    return output.off_topic ? { offTopic: true } : { offTopic: false, text: output.reply };
  }
}

/**
 * The session as Claude reads it: the exercise opens the first user message, then the turns
 * alternate. A past reply is sent back in the shape Claude gives it (the structured output),
 * text only: earlier thinking is never sent back, the same way on every turn.
 */
export function conversation({ turns, ...exercise }: TutoringInput): ClaudeMessageParam[] {
  if (turns.at(-1)?.role !== "student") throw new Error("A tutoring session must end with a message of the student");
  return turns.map((turn, i) => {
    if ((turn.role === "student") !== (i % 2 === 0)) throw new Error(`Turns must alternate, starting with the student (turn ${i})`);
    if (turn.role === "tutor") return { role: "assistant", content: JSON.stringify(pastOutput(turn)) };
    const text = studentMessage(turn.text);
    return { role: "user", content: i === 0 ? `${exercisePrompt(exercise)}\n\n${text}` : text };
  });
}

function pastOutput(turn: Extract<TutoringTurn, { role: "tutor" }>): TutorOutput {
  return turn.offTopic ? { off_topic: true, reply: "" } : { off_topic: false, reply: turn.text };
}
