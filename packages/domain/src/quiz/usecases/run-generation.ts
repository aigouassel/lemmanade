import type { UsageMeter } from "../../account/entities/usage-meter.ts";
import type { UsageRepository } from "../../account/repositories/usage-repository.ts";
import type { GenerationRepository } from "../repositories/generation-repository.ts";
import type { ClassifyFailure, GeneratedQuestion, QuestionWriter, Slot } from "../types.ts";
import { generateQuestions } from "./generate-questions.ts";

/** Bank statements shown to the writer per slot, so it doesn't write a question the bank already holds. */
export const AVOID_PER_SLOT = 20;

/**
 * Writes the questions a composed quiz still misses, on the slots its plan chose, under the
 * verification policy. Never throws: a failure is stored on
 * the quiz. Its cost is recorded whatever the outcome, and before the quiz leaves
 * `generating`, so the registry never shows a finished quiz without its cost.
 *
 * When a slot fails, the questions already completed still join the bank (verified and paid
 * for, they will serve a later quiz, this user's or anyone else's); the quiz itself fails.
 */
export async function runGeneration(
  deps: {
    writer: QuestionWriter;
    generations: GenerationRepository;
    usage: UsageRepository;
    meter: UsageMeter;
    classify: ClassifyFailure;
  },
  job: { quizId: string; userId: string; missing: readonly Slot[] },
): Promise<void> {
  const { generations } = deps;
  const { quizId, userId, missing } = job;
  let generated: GeneratedQuestion[] = [];
  let failure: { reason: unknown } | undefined;
  try {
    const avoid = await generations.statementsInBank(missing, AVOID_PER_SLOT);
    const outcome = await generateQuestions(deps.writer, missing, avoid);
    generated = outcome.generated;
    if ("failure" in outcome) failure = { reason: outcome.failure };
  } catch (e) {
    failure = { reason: e };
  }

  await deps.usage.record({ userId, quizId, purpose: "generation" }, deps.meter.totals);

  if (!failure) {
    try {
      return await generations.complete(quizId, generated);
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
