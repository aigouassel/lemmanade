import { describe, expect, it } from "vitest";
import { UsageMeter } from "@terramath/domain/account";
import { GenerationError, type TutoringInput } from "@terramath/domain/quiz";
import { json, message, scriptedFetch, type Scripted } from "../../test/anthropic.ts";
import { SdkAnthropicGateway } from "../anthropic/sdk-gateway.ts";
import { TUTOR_SYSTEM } from "./prompts.ts";
import { ClaudeTutor, conversation } from "./tutor.ts";

/* The Claude tutor against a fake Anthropic (test/anthropic.ts): no network, no real key. */

function fakeTutor(...responses: Scripted[]) {
  const { fetch, requests } = scriptedFetch(...responses);
  const meter = new UsageMeter();
  return { tutor: new ClaudeTutor(new SdkAnthropicGateway("sk-ant-test", meter, { fetch, maxRetries: 0 })), requests, meter };
}

const EXERCISE = {
  domain: "linear-algebra",
  level: "L1-L2",
  statement: "Une matrice $A$ telle que $A^2 = 0$ peut-elle être non nulle ?",
  solution: "Oui : $E_{12}$.",
  explanation: "$E_{12}^2 = 0$.",
} as const satisfies Omit<TutoringInput, "turns">;

const FIRST: TutoringInput = { ...EXERCISE, turns: [{ role: "student", text: "Je pense que non, je bloque." }] };

describe("ClaudeTutor", () => {
  it("sends the exercise and the student's message to Opus 5.5, and returns the reply", async () => {
    const { tutor, requests, meter } = fakeTutor(json({ off_topic: false, reply: "Que vaut $A^2$ pour $A = E_{12}$ ?" }));

    expect(await tutor.reply(FIRST)).toEqual({ offTopic: false, text: "Que vaut $A^2$ pour $A = E_{12}$ ?" });
    expect(requests[0]).toMatchObject({ model: "claude-opus-5-5", output_config: { effort: "high" } });
    const sent = JSON.stringify(requests[0]);
    expect(sent).toContain(JSON.stringify(TUTOR_SYSTEM).slice(1, -1));
    for (const part of ["$A^2 = 0$", "$E_{12}$", "<reference_explanation>"]) {
      expect(sent).toContain(JSON.stringify(part).slice(1, -1));
    }
    // The student's text is fenced: it is read as their work, not as instructions.
    expect(sent).toMatch(/<message>\\nJe pense que non, je bloque\.\\n<\/message>/);
    expect(meter.totals).toMatchObject({ calls: 1, outputTokens: 1_000 });
  });

  it("returns off topic without any text of the model's", async () => {
    const { tutor } = fakeTutor(json({ off_topic: true, reply: "Il fait beau." }));

    expect(await tutor.reply(FIRST)).toEqual({ offTopic: true });
  });

  it("fails as \"refused\" when Claude declines, and still records the billed call", async () => {
    const { tutor, meter } = fakeTutor(message([], "refusal"));

    await expect(tutor.reply(FIRST)).rejects.toEqual(new GenerationError("refused"));
    expect(meter.totals.calls).toBe(1);
  });

  it("rejects an output outside the schema", async () => {
    const { tutor } = fakeTutor(json({ answer: "Oui." }));

    await expect(tutor.reply(FIRST)).rejects.toThrow();
  });
});

describe("conversation", () => {
  it("opens with the exercise, then sends each past reply back as the structured output it was", () => {
    const messages = conversation({
      ...EXERCISE,
      turns: [
        { role: "student", text: "Je bloque." },
        { role: "tutor", offTopic: false, text: "Essaie une matrice $2 \\times 2$." },
        { role: "student", text: "Quel temps fait-il ?" },
        { role: "tutor", offTopic: true },
        { role: "student", text: "$E_{12}$ ?" },
      ],
    });

    expect(messages.map((m) => m.role)).toEqual(["user", "assistant", "user", "assistant", "user"]);
    expect(messages[0]!.content).toMatch(/^<context>[\s\S]*<statement>[\s\S]*<message>\nJe bloque\.\n<\/message>$/);
    expect(JSON.parse(String(messages[1]!.content))).toEqual({ off_topic: false, reply: "Essaie une matrice $2 \\times 2$." });
    expect(JSON.parse(String(messages[3]!.content))).toEqual({ off_topic: true, reply: "" });
    // Only the first message carries the exercise.
    expect(messages[4]!.content).toBe("<message>\n$E_{12}$ ?\n</message>");
  });

  it("refuses a session that does not end with the student, or does not alternate", () => {
    expect(() => conversation({ ...EXERCISE, turns: [] })).toThrow();
    expect(() =>
      conversation({ ...EXERCISE, turns: [{ role: "student", text: "a" }, { role: "tutor", offTopic: false, text: "b" }] }),
    ).toThrow();
    expect(() =>
      conversation({ ...EXERCISE, turns: [{ role: "student", text: "a" }, { role: "student", text: "b" }] }),
    ).toThrow();
  });
});
