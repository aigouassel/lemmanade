import { describe, expect, it, vi } from "vitest";
import { UsageMeter } from "../../account/entities/usage-meter.ts";
import type { UsageRepository } from "../../account/repositories/usage-repository.ts";
import { GenerationError } from "../entities/generation-error.ts";
import type { GenerationRepository } from "../repositories/generation-repository.ts";
import type { GradingRepository } from "../repositories/grading-repository.ts";
import { runGeneration } from "../usecases/run-generation.ts";
import { runGrading } from "../usecases/run-grading.ts";
import type { GradingJob, QuestionWriter, Slot } from "../types.ts";

/*
 * The two background tasks, with in-memory repositories: what they store, and in which order.
 * The order matters to the user: a quiz that leaves `generating` must already show its cost.
 */

const PRICED_CALL = { inputTokens: 10, outputTokens: 20, cacheReadTokens: 0, cacheWriteTokens: 0, webSearches: 0, costMicroUsd: 500 };
const classify = (e: unknown) => (e instanceof GenerationError ? e.failure : "internal");

/** Every write lands in `log`, in order, so a test can check what happened before what. */
function memory() {
  const log: string[] = [];
  const usage: UsageRepository = {
    record: vi.fn(async (task, totals) => {
      log.push(`usage:${task.purpose}:${totals.costMicroUsd}`);
    }),
    report: async () => null,
  };
  const generations: GenerationRepository = {
    statementsInBank: async (slots) => slots.map(() => []),
    complete: vi.fn(async (_q, generated) => {
      log.push(`complete:${generated.length}`);
    }),
    keepInBank: vi.fn(async (generated) => {
      log.push(`bank:${generated.length}`);
    }),
    fail: vi.fn(async (_q, reason) => {
      log.push(`fail:${reason}`);
    }),
    markInterrupted: async () => 0,
  };
  return { log, usage, generations };
}

/** A writer that prices each call on `meter`; `failOn` makes that level's writing throw. */
function writer(meter: UsageMeter, failOn?: Slot["level"]): QuestionWriter {
  return {
    write: async (slot) => {
      meter.record(PRICED_CALL);
      if (slot.level === failOn) throw new GenerationError("refused");
      return { statement: `About ${slot.domain}`, solution: "S", explanation: "E" };
    },
    check: async () => ({ agrees: true }),
    findReferences: async () => [],
  };
}

describe("runGeneration", () => {
  const MISSING: Slot[] = [
    { domain: "groups", level: "L3" },
    { domain: "topology", level: "M1" },
  ];

  it("records the cost, then completes the quiz with the questions it misses", async () => {
    const { log, usage, generations } = memory();
    const meter = new UsageMeter();

    await runGeneration(
      { writer: writer(meter), generations, usage, meter, classify },
      { quizId: "q", userId: "u", missing: MISSING },
    );

    expect(log).toEqual(["usage:generation:1000", "complete:2"]);
  });

  it("keeps the questions already verified in the bank when a slot fails, and fails the quiz", async () => {
    const { log, usage, generations } = memory();
    const meter = new UsageMeter();

    await runGeneration(
      { writer: writer(meter, "M1"), generations, usage, meter, classify },
      { quizId: "q", userId: "u", missing: MISSING },
    );

    // The failed draft was billed too: its cost is counted.
    expect(log).toEqual(["usage:generation:1000", "bank:1", "fail:refused"]);
  });
});

describe("runGrading", () => {
  const job: GradingJob = {
    userId: "u",
    quizId: "q",
    position: 1,
    input: { domain: "series", level: "L1-L2", statement: "S", solution: "S", explanation: "E", answer: "A" },
  };

  function gradings(log: string[]): GradingRepository {
    return {
      markStarted: async () => true,
      saveResult: async (_j, result) => {
        log.push(`graded:${result.grade}`);
      },
      fail: async (_j, reason) => {
        log.push(`fail:${reason}`);
      },
      markInterrupted: async () => 0,
    };
  }

  it("records the cost even when the grader fails after being billed", async () => {
    const { log, usage } = memory();
    const meter = new UsageMeter();
    const grader = {
      grade: async () => {
        meter.record(PRICED_CALL);
        throw new GenerationError("unavailable");
      },
    };

    await runGrading({ grader, gradings: gradings(log), usage, meter, classify }, job);

    expect(log).toEqual(["usage:grading:500", "fail:unavailable"]);
  });
});
