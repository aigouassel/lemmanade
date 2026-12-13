import { describe, expect, it } from "vitest";
import { json, message, scriptedFetch, type Scripted } from "../../test/anthropic.ts";
import { GenerationError, type GradingInput } from "@lemmanade/domain/quiz";
import { UsageMeter } from "@lemmanade/domain/account";
import { SdkAnthropicGateway } from "../anthropic/sdk-gateway.ts";
import type { AnthropicGateway, ClaudeMessage, ClaudeRequest } from "../anthropic/gateway.ts";
import { ClaudeAnswerGrader } from "./answer-grader.ts";
import { GRADER_SYSTEM, OFF_TOPIC } from "./prompts.ts";

/* The Claude grader against a fake Anthropic (test/anthropic.ts): no network, no real key. */

function fakeGrader(...responses: Scripted[]) {
  const { fetch, requests } = scriptedFetch(...responses);
  const meter = new UsageMeter();
  return { grader: new ClaudeAnswerGrader(new SdkAnthropicGateway("sk-ant-test", meter, { fetch, maxRetries: 0 })), requests, meter };
}

const INPUT: GradingInput = {
  domain: "linear-algebra",
  level: "L1-L2",
  statement: "Une matrice $A$ telle que $A^2 = 0$ peut-elle être non nulle ?",
  solution: "Oui : $E_{12}$.",
  explanation: "$E_{12}^2 = 0$.",
  answer: "Je ne sais pas, rappelle-moi ce qu'est une matrice nilpotente.",
};

describe("claudeGrader", () => {
  it("sends the statement, the reference and the answer to Opus 5.5 at high effort", async () => {
    const graded = { grade: "incorrect", verdict: "Pas de tentative.", feedback: "Une matrice est nilpotente si…" };
    const { grader, requests, meter } = fakeGrader(json(graded));

    expect(await grader.grade(INPUT)).toEqual(graded);
    expect(requests[0]).toMatchObject({
      model: "claude-opus-5-5",
      fallbacks: "default",
      output_config: { effort: "high" },
    });
    const sent = JSON.stringify(requests[0]);
    for (const part of ["$A^2 = 0$", "$E_{12}$", "rappelle-moi ce qu'est une matrice nilpotente"]) {
      expect(sent).toContain(JSON.stringify(part).slice(1, -1));
    }
    // The user's text is fenced: it is read as their work, not as instructions.
    expect(sent).toMatch(/<answer>\\n.*nilpotente\.\\n<\/answer>/);
    expect(meter.totals).toMatchObject({ calls: 1, outputTokens: 1_000 });
  });

  it("fails as \"refused\" when Claude declines, and still records the billed call", async () => {
    const { grader, meter } = fakeGrader(message([], "refusal"));

    await expect(grader.grade(INPUT)).rejects.toEqual(new GenerationError("refused"));
    expect(meter.totals.calls).toBe(1);
  });

  it("rejects a grade outside the scale", async () => {
    const { grader } = fakeGrader(json({ grade: "excellent", verdict: "v", feedback: "f" }));

    await expect(grader.grade(INPUT)).rejects.toThrow();
  });
});

describe("ClaudeAnswerGrader on a fake gateway", () => {
  /** A gateway that answers one structured output, and records what it was asked: no SDK, no fetch. */
  function fakeGateway(output: unknown, stop_reason = "end_turn") {
    const asked: ClaudeRequest[] = [];
    const gateway: AnthropicGateway = {
      create: () => Promise.reject(new Error("not used")),
      parse: async <T,>(request: ClaudeRequest) => {
        asked.push(request);
        return { message: { stop_reason } as ClaudeMessage, output: output as T };
      },
    };
    return { gateway, asked };
  }

  it("asks with the grading context and returns the parsed grade", async () => {
    const graded = { grade: "partial", verdict: "Presque.", feedback: "…" };
    const { gateway, asked } = fakeGateway(graded);

    expect(await new ClaudeAnswerGrader(gateway).grade(INPUT)).toEqual(graded);
    expect(asked[0]).toMatchObject({ system: GRADER_SYSTEM, effort: "high" });
  });

  it("fails as \"refused\" when the gateway reports a refusal", async () => {
    const { gateway } = fakeGateway(null, "refusal");

    await expect(new ClaudeAnswerGrader(gateway).grade(INPUT)).rejects.toEqual(new GenerationError("refused"));
  });
});

describe("off-topic answers", () => {
  const weather: GradingInput = { ...INPUT, answer: "Quel temps fait-il à Paris demain ?" };

  it("returns off_topic with the app's own refusal, whatever the model wrote", async () => {
    const { grader } = fakeGrader(json({ grade: "off_topic", verdict: "Il fera beau !", feedback: "Soleil." }));

    expect(await grader.grade(weather)).toEqual({ grade: "off_topic", ...OFF_TOPIC });
  });

  it("tells Claude what is in scope: help about the exercise is not off topic", () => {
    expect(GRADER_SYSTEM).toContain('"off_topic"');
    expect(GRADER_SYSTEM).toMatch(/when in doubt, it is on topic/);
    expect(GRADER_SYSTEM).toMatch(/c'est quoi un idéal/);
  });

  it("keeps a request for help as a graded answer", async () => {
    const help = { grade: "incorrect", verdict: "Pas de tentative.", feedback: "Une matrice est nilpotente si…" };
    const { grader } = fakeGrader(json(help));

    expect(await grader.grade(INPUT)).toEqual(help);
  });
});
