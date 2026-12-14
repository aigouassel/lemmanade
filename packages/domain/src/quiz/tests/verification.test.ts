import { describe, expect, it, vi } from "vitest";
import { GenerationError } from "../entities/generation-error.ts";
import { MAX_ATTEMPTS, generateQuestions } from "../usecases/generate-questions.ts";
import type { Draft, QuestionWriter, Slot } from "../types.ts";

const SLOTS: Slot[] = [
  { domain: "series", level: "L1-L2" },
  { domain: "groups", level: "L3" },
  { domain: "topology", level: "M1" },
];

const draft = (statement: string): Draft => ({ statement, solution: "S", explanation: "E" });

/** Steps that always succeed; override any of them per test. */
function fakeSteps(overrides: Partial<QuestionWriter> = {}): QuestionWriter {
  return {
    write: vi.fn(async (slot: Slot) => draft(`About ${slot.domain}`)),
    check: vi.fn(async () => ({ agrees: true as const })),
    findReferences: vi.fn(async () => [
      { title: "T", url: "https://a.example", source: "S", scope: "topic" as const, note: "N" },
    ]),
    ...overrides,
  };
}

describe("generateQuestions", () => {
  it("writes, checks and references one question per slot, in slot order", async () => {
    const outcome = await generateQuestions(fakeSteps(), SLOTS, new Map());

    expect(outcome).not.toHaveProperty("failure");
    const questions = outcome.generated;
    expect(questions.map((q) => [q.domain, q.level, q.statement])).toEqual([
      ["series", "L1-L2", "About series"],
      ["groups", "L3", "About groups"],
      ["topology", "M1", "About topology"],
    ]);
    expect(questions.every((q) => q.references.length === 1)).toBe(true);
  });

  it("gives each slot the statements already asked in its domain", async () => {
    const steps = fakeSteps();
    await generateQuestions(steps, SLOTS, new Map([["groups", ["Old question"]]]));

    expect(steps.write).toHaveBeenCalledWith(SLOTS[1], ["Old question"], [], expect.any(AbortSignal));
    expect(steps.write).toHaveBeenCalledWith(SLOTS[0], [], [], expect.any(AbortSignal));
  });

  it("regenerates a rejected draft, telling the writer why it was rejected", async () => {
    let calls = 0;
    const steps = fakeSteps({
      write: vi.fn(async (slot: Slot) => draft(`${slot.domain} #${++calls}`)),
      check: vi.fn(async (_slot: Slot, d: Draft) =>
        d.statement === "series #1" ? { agrees: false as const, issue: "wrong sum" } : { agrees: true as const },
      ),
    });

    const [first] = (await generateQuestions(steps, SLOTS.slice(0, 1), new Map())).generated;

    expect(first!.statement).toBe("series #2");
    expect(steps.write).toHaveBeenLastCalledWith(
      SLOTS[0],
      [],
      [{ statement: "series #1", issue: "wrong sum" }],
      expect.any(AbortSignal),
    );
  });

  it(`fails as "unverified" after ${MAX_ATTEMPTS} rejected drafts`, async () => {
    const steps = fakeSteps({ check: vi.fn(async () => ({ agrees: false as const, issue: "no" })) });

    expect(await generateQuestions(steps, SLOTS.slice(0, 1), new Map())).toEqual({
      generated: [],
      failure: new GenerationError("unverified"),
    });
    expect(steps.write).toHaveBeenCalledTimes(MAX_ATTEMPTS);
  });

  it("lets the other slots finish when one fails, and keeps what they complete", async () => {
    const signals: AbortSignal[] = [];
    const steps = fakeSteps({
      write: vi.fn(async (slot: Slot, _avoid, _rejected, signal: AbortSignal) => {
        signals.push(signal);
        // groups fails at once; the two others only finish afterwards.
        if (slot.domain === "groups") throw new GenerationError("refused");
        await new Promise((resolve) => setTimeout(resolve, 5));
        return draft(slot.domain);
      }),
    });

    const outcome = await generateQuestions(steps, SLOTS, new Map());

    expect(outcome.generated.map((q) => q.domain)).toEqual(["series", "topology"]);
    expect(outcome.failure).toEqual(new GenerationError("refused"));
    expect(signals.some((s) => s.aborted)).toBe(false);
  });

  it("reports the first failure when several slots fail", async () => {
    const steps = fakeSteps({
      write: vi.fn(async (slot: Slot) => {
        if (slot.domain === "series") throw new GenerationError("insufficient_credit");
        await new Promise((resolve) => setTimeout(resolve, 5));
        throw new GenerationError("unavailable");
      }),
    });

    expect(await generateQuestions(steps, SLOTS, new Map())).toEqual({
      generated: [],
      failure: new GenerationError("insufficient_credit"),
    });
  });

  it("keeps the question without references when the search fails", async () => {
    const steps = fakeSteps({ findReferences: vi.fn(async () => Promise.reject(new Error("search down"))) });
    vi.spyOn(console, "warn").mockImplementation(() => {});

    const { generated } = await generateQuestions(steps, SLOTS, new Map());

    expect(generated.map((q) => q.references)).toEqual([[], [], []]);
  });
});
