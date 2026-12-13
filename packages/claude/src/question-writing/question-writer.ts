import type { Draft, QuestionWriter, Rejection, Slot, CheckResult, Reference } from "@lemmanade/domain/quiz";
import { z } from "zod";
import { assertNotRefused, type AnthropicGateway, type ClaudeMessageParam, type ClaudeTool } from "../anthropic/gateway.ts";
import {
  CHECKER_SYSTEM,
  comparePrompt,
  REFERENCES_NUDGE,
  REFERENCES_SYSTEM,
  referencesPrompt,
  solvePrompt,
  WRITER_SYSTEM,
  writerPrompt,
} from "./prompts.ts";
import { collectSeenUrls, keepSeenReferences } from "./references.ts";

const DraftOutput = z.object({ statement: z.string(), solution: z.string(), explanation: z.string() });
const CheckOutput = z.object({ verdict: z.enum(["agree", "disagree"]), issue: z.string() });
const SubmittedReferences = z.object({ references: z.array(z.unknown()) });

/** The tool Claude calls to hand in its references. `strict`: its input always matches the schema. */
const SUBMIT_REFERENCES: ClaudeTool = {
  name: "submit_references",
  description: "Hand in the selected reading references. Call it once, when the selection is final.",
  strict: true,
  input_schema: {
    type: "object",
    additionalProperties: false,
    required: ["references"],
    properties: {
      references: {
        type: "array",
        items: {
          type: "object",
          additionalProperties: false,
          required: ["title", "url", "source", "scope", "note"],
          properties: {
            title: { type: "string", description: "Title of the page, in French when it exists." },
            url: { type: "string", description: "Exactly as returned by web_search or web_fetch." },
            source: { type: "string", description: "Site or author, e.g. Wikipédia, Math StackExchange." },
            scope: { type: "string", enum: ["topic", "question"] },
            note: { type: "string", description: "One sentence in French: why read it." },
          },
        },
      },
    },
  },
};

const REFERENCE_TOOLS: ClaudeTool[] = [
  { type: "web_search_20260318", name: "web_search", max_uses: 6 },
  { type: "web_fetch_20260318", name: "web_fetch", max_uses: 8 },
  SUBMIT_REFERENCES,
];

/** Turns of the references loop: searches can pause (`pause_turn`) and need resuming. */
const MAX_REFERENCE_TURNS = 6;

/**
 * Business need: write a question. The domain's QuestionWriter, on whatever gateway it is
 * given: write a draft, check it blind, find references. The domain chains the steps.
 */
export class ClaudeQuestionWriter implements QuestionWriter {
  constructor(private readonly claude: AnthropicGateway) {}

  async write(slot: Slot, avoid: readonly string[], rejected: readonly Rejection[], signal: AbortSignal): Promise<Draft> {
    const { message, output } = await this.claude.parse(
      {
        system: WRITER_SYSTEM,
        messages: [{ role: "user", content: writerPrompt(slot, avoid, rejected) }],
        effort: "high",
        schema: DraftOutput,
      },
      signal,
    );
    assertNotRefused(message);
    if (!output) throw new Error(`Unparseable draft (stop_reason: ${message.stop_reason})`);
    return output;
  }

  async check(slot: Slot, draft: Draft, signal: AbortSignal): Promise<CheckResult> {
    // Turn 1, blind: the checker solves the statement without seeing the intended answer.
    const solve: ClaudeMessageParam = { role: "user", content: solvePrompt(slot, draft.statement) };
    const solved = await this.claude.create({ system: CHECKER_SYSTEM, messages: [solve], effort: "high" }, signal);
    assertNotRefused(solved);

    // Turn 2: its own solution stays in context (sent back unchanged, thinking included),
    // and only now does it see the answer to compare.
    const { message: compared, output: verdict } = await this.claude.parse(
      {
        system: CHECKER_SYSTEM,
        messages: [solve, { role: "assistant", content: solved.content }, { role: "user", content: comparePrompt(draft) }],
        effort: "high",
        schema: CheckOutput,
      },
      signal,
    );
    assertNotRefused(compared);
    if (!verdict) throw new Error(`Unparseable check (stop_reason: ${compared.stop_reason})`);
    return verdict.verdict === "agree" ? { agrees: true } : { agrees: false, issue: verdict.issue };
  }

  async findReferences(slot: Slot, draft: Draft, signal: AbortSignal): Promise<Reference[]> {
    const messages: ClaudeMessageParam[] = [{ role: "user", content: referencesPrompt(slot, draft) }];
    const seen = new Set<string>();
    let nudged = false;

    for (let turn = 0; turn < MAX_REFERENCE_TURNS; turn++) {
      const message = await this.claude.create(
        { system: REFERENCES_SYSTEM, messages, effort: "medium", tools: REFERENCE_TOOLS },
        signal,
      );
      if (message.stop_reason === "refusal") return [];
      collectSeenUrls(message.content, seen);

      const submitted = message.content.find((b) => b.type === "tool_use" && b.name === "submit_references");
      if (submitted?.type === "tool_use") {
        const input = SubmittedReferences.safeParse(submitted.input);
        return input.success ? keepSeenReferences(input.data.references, seen) : [];
      }

      // Paused server-side search: send the turn back as is, the server picks up where it stopped.
      if (message.stop_reason === "pause_turn") {
        messages.push({ role: "assistant", content: message.content });
        continue;
      }
      // Finished without handing in its selection: ask once, explicitly.
      if (message.stop_reason === "end_turn" && !nudged) {
        nudged = true;
        messages.push({ role: "assistant", content: message.content }, { role: "user", content: REFERENCES_NUDGE });
        continue;
      }
      return [];
    }
    return [];
  }
}
