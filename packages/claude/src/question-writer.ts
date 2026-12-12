import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import type { BetaMessageParam, BetaToolUnion } from "@anthropic-ai/sdk/resources/beta/messages/messages";
import type { UsageMeter } from "@lemmanade/domain/account";
import type { QuestionWriter } from "@lemmanade/domain/quiz";
import { z } from "zod";
import { assertNotRefused, billed as bill, COMMON, createClient, type ClientOptions } from "./client.ts";
import {
  CHECKER_SYSTEM,
  comparePrompt,
  REFERENCES_NUDGE,
  REFERENCES_SYSTEM,
  referencesPrompt,
  solvePrompt,
  WRITER_SYSTEM,
  writerPrompt,
} from "./writing-prompts.ts";
import { collectSeenUrls, keepSeenReferences } from "./references.ts";

const DraftOutput = z.object({ statement: z.string(), solution: z.string(), explanation: z.string() });
const CheckOutput = z.object({ verdict: z.enum(["agree", "disagree"]), issue: z.string() });
const SubmittedReferences = z.object({ references: z.array(z.unknown()) });

/** The tool Claude calls to hand in its references. `strict`: its input always matches the schema. */
const SUBMIT_REFERENCES: BetaToolUnion = {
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

const REFERENCE_TOOLS: BetaToolUnion[] = [
  { type: "web_search_20260318", name: "web_search", max_uses: 6 },
  { type: "web_fetch_20260318", name: "web_fetch", max_uses: 8 },
  SUBMIT_REFERENCES,
];

/** Turns of the references loop: searches can pause (`pause_turn`) and need resuming. */
const MAX_REFERENCE_TURNS = 6;

/**
 * The domain's QuestionWriter, backed by Claude with the user's own key: write a draft, check
 * it blind, find references. Each response is priced on `meter`.
 */
export function claudeQuestionWriter(apiKey: string, meter: UsageMeter, options: ClientOptions = {}): QuestionWriter {
  const client = createClient(apiKey, options);
  const billed = <M extends Parameters<typeof bill>[1]>(message: M): M => bill(meter, message);

  return {
    async write(slot, avoid, rejected, signal) {
      const message = billed(
        await client.beta.messages.parse(
          {
            ...COMMON,
            output_config: { effort: "high", format: betaZodOutputFormat(DraftOutput) },
            system: WRITER_SYSTEM,
            messages: [{ role: "user", content: writerPrompt(slot, avoid, rejected) }],
          },
          { signal },
        ),
      );
      assertNotRefused(message);
      if (!message.parsed_output) throw new Error(`Unparseable draft (stop_reason: ${message.stop_reason})`);
      return message.parsed_output;
    },

    async check(slot, draft, signal) {
      // Turn 1, blind: the checker solves the statement without seeing the intended answer.
      const solve: BetaMessageParam = { role: "user", content: solvePrompt(slot, draft.statement) };
      const solved = billed(
        await client.beta.messages.create(
          { ...COMMON, output_config: { effort: "high" }, system: CHECKER_SYSTEM, messages: [solve] },
          { signal },
        ),
      );
      assertNotRefused(solved);

      // Turn 2: its own solution stays in context (sent back unchanged, thinking included),
      // and only now does it see the answer to compare.
      const compared = billed(
        await client.beta.messages.parse(
          {
            ...COMMON,
            output_config: { effort: "high", format: betaZodOutputFormat(CheckOutput) },
            system: CHECKER_SYSTEM,
            messages: [
              solve,
              { role: "assistant", content: solved.content },
              { role: "user", content: comparePrompt(draft) },
            ],
          },
          { signal },
        ),
      );
      assertNotRefused(compared);
      const verdict = compared.parsed_output;
      if (!verdict) throw new Error(`Unparseable check (stop_reason: ${compared.stop_reason})`);
      return verdict.verdict === "agree" ? { agrees: true } : { agrees: false, issue: verdict.issue };
    },

    async findReferences(slot, draft, signal) {
      const messages: BetaMessageParam[] = [{ role: "user", content: referencesPrompt(slot, draft) }];
      const seen = new Set<string>();
      let nudged = false;

      for (let turn = 0; turn < MAX_REFERENCE_TURNS; turn++) {
        const message = billed(
          await client.beta.messages.create(
            { ...COMMON, output_config: { effort: "medium" }, system: REFERENCES_SYSTEM, tools: REFERENCE_TOOLS, messages },
            { signal },
          ),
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
    },
  };
}
