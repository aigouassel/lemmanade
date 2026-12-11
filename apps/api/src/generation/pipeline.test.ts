import { describe, expect, it, vi } from "vitest";
import { generateQuestions, MAX_ATTEMPTS } from "./pipeline.ts";
import { GenerationError, type Draft, type GenerationSteps, type Slot } from "./steps.ts";

const SLOTS: Slot[] = [
  { domain: "series", level: "L1-L2" },
  { domain: "groups", level: "L3" },
  { domain: "topology", level: "M1" },
];

const draft = (statement: string): Draft => ({ statement, solution: "S", explanation: "E" });

/** Steps that always succeed; override any of them per test. */
function fakeSteps(overrides: Partial<GenerationSteps> = {}): GenerationSteps {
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

  it("aborts the other slots as soon as one fails, to stop spending the user's credit", async () => {
    const signals: AbortSignal[] = [];
    const steps = fakeSteps({
      write: vi.fn(async (slot: Slot, _avoid, _rejected, signal: AbortSignal) => {
        signals.push(signal);
        if (slot.domain === "groups") throw new GenerationError("refused");
        return draft(slot.domain);
      }),
    });

    expect((await generateQuestions(steps, SLOTS, new Map())).failure).toEqual(new GenerationError("refused"));
    expect(signals.every((s) => s.aborted)).toBe(true);
  });

  it("keeps the questions completed before a failure, and reports the first failure, not the aborts", async () => {
    const steps = fakeSteps({
      // topology fails only once the two others are done (a few microtasks later).
      check: vi.fn(async (slot: Slot) => {
        if (slot.domain !== "topology") return { agrees: true as const };
        await new Promise((resolve) => setTimeout(resolve, 5));
        return { agrees: false as const, issue: "no" };
      }),
    });

    const outcome = await generateQuestions(steps, SLOTS, new Map());

    expect(outcome.generated.map((q) => q.domain)).toEqual(["series", "groups"]);
    expect(outcome.failure).toEqual(new GenerationError("unverified"));
  });

  it("keeps the question without references when the search fails", async () => {
    const steps = fakeSteps({ findReferences: vi.fn(async () => Promise.reject(new Error("search down"))) });
    vi.spyOn(console, "warn").mockImplementation(() => {});

    const { generated } = await generateQuestions(steps, SLOTS, new Map());

    expect(generated.map((q) => q.references)).toEqual([[], [], []]);
  });
});
