import type { Level } from "../../curriculum.ts";
import type { UsageMeter } from "../../account/entities/usage-meter.ts";
import type { UsageRepository } from "../../account/repositories/usage-repository.ts";
import { pickSlots } from "../entities/pick-slots.ts";
import type { GenerationRepository } from "../repositories/generation-repository.ts";
import type { ClassifyFailure, GeneratedQuestion, QuestionWriter } from "../types.ts";
import { generateQuestions } from "./generate-questions.ts";

/** Statements shown to the writer per domain, so it doesn't ask the same question twice. */
export const AVOID_PER_DOMAIN = 20;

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
