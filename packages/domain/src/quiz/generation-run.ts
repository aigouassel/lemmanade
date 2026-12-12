import type { UsageRepository } from "../account/repositories.ts";
import type { UsageMeter } from "../account/usage.ts";
import type { Domain, Level } from "../curriculum.ts";
import type { GeneratedQuestion, QuestionWriter } from "./generation.ts";
import type { ClassifyFailure } from "./grading.ts";
import { pickSlots } from "./slots.ts";
import { generateQuestions } from "./verification.ts";
import type { GenerationFailure } from "./vocabulary.ts";

/** Statements shown to the writer per domain, so it doesn't ask the same question twice. */
export const AVOID_PER_DOMAIN = 20;

/** The generations of quizzes. Each method is one atomic operation. */
export interface GenerationRepository {
  /** The domains already in the quiz (from the bank), and when the user last saw each domain. */
  context(userId: string, quizId: string): Promise<{ inQuiz: Domain[]; lastUsed: Map<Domain, Date> }>;
  /** Per domain, the statements this user saw most recently, at most `perDomain` each. */
  alreadyAsked(userId: string, domains: Domain[], perDomain: number): Promise<Map<Domain, string[]>>;
  /**
   * Adds the generated questions to the bank and to their slots, marks every question of the
   * quiz seen (those from the bank included) and the quiz ready: all or nothing.
   */
  complete(userId: string, quizId: string, generated: GeneratedQuestion[]): Promise<void>;
  /** Adds verified questions to the bank only (their quiz failed, but they were paid for). */
  keepInBank(generated: GeneratedQuestion[]): Promise<void>;
  /** Marks a quiz still generating as failed, with its reason. */
  fail(quizId: string, reason: GenerationFailure): Promise<void>;
  /** At startup: generations still running belong to a process that is gone. How many. */
  markInterrupted(): Promise<number>;
}

/**
 * Generates the levels a composed quiz still misses, in the least recently seen domains not
 * already in the quiz, under the verification policy. Never throws: a failure is stored on
 * the quiz. Its cost is recorded whatever the outcome, and before the quiz leaves
 * `generating`, so the registry never shows a finished quiz without its cost.
 *
 * When a level fails, the questions already completed still join the bank (verified and paid
 * for, they will serve this user's next quiz or anyone else's); the quiz itself fails.
 */
export async function runGeneration(
  deps: {
    writer: QuestionWriter;
    generations: GenerationRepository;
    usage: UsageRepository;
    meter: UsageMeter;
    classify: ClassifyFailure;
    random?: () => number;
  },
  job: { quizId: string; userId: string; missing: readonly Level[] },
): Promise<void> {
  const { generations } = deps;
  const { quizId, userId, missing } = job;
  let generated: GeneratedQuestion[] = [];
  let failure: { reason: unknown } | undefined;
  try {
    const { inQuiz, lastUsed } = await generations.context(userId, quizId);
    const slots = pickSlots(lastUsed, deps.random ?? Math.random, { levels: missing, exclude: inQuiz });
    const avoid = await generations.alreadyAsked(
      userId,
      slots.map((s) => s.domain),
      AVOID_PER_DOMAIN,
    );
    const outcome = await generateQuestions(deps.writer, slots, avoid);
    generated = outcome.generated;
    if ("failure" in outcome) failure = { reason: outcome.failure };
  } catch (e) {
    failure = { reason: e };
  }

  await deps.usage.record({ userId, quizId, purpose: "generation" }, deps.meter.totals);

  if (!failure) {
    try {
      return await generations.complete(userId, quizId, generated);
    } catch (e) {
      failure = { reason: e };
    }
  } else if (generated.length > 0) {
    try {
      await generations.keepInBank(generated);
    } catch (e) {
      console.error(`[generation] quiz ${quizId}: completed questions not kept in the bank:`, e);
    }
  }

  const reason = deps.classify(failure.reason);
  if (reason === "internal") console.error(`[generation] quiz ${quizId} failed:`, failure.reason);
  await generations.fail(quizId, reason);
}
