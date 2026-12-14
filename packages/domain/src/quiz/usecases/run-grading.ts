import type { UsageMeter } from "../../account/entities/usage-meter.ts";
import type { UsageRepository } from "../../account/repositories/usage-repository.ts";
import type { GradingRepository } from "../repositories/grading-repository.ts";
import type { AnswerGrader, ClassifyFailure, GradingJob, GradingResult } from "../types.ts";

/**
 * Runs a correction (in the background) and stores its outcome. Its cost is recorded first,
 * whatever happens, so a finished correction never shows without it. Never throws.
 */
export async function runGrading(
  deps: { grader: AnswerGrader; gradings: GradingRepository; usage: UsageRepository; meter: UsageMeter; classify: ClassifyFailure },
  job: GradingJob,
): Promise<void> {
  let failure: unknown;
  let result: GradingResult | undefined;
  try {
    result = await deps.grader.grade(job.input);
  } catch (e) {
    failure = e;
  }
  await deps.usage.record({ userId: job.userId, quizId: job.quizId, purpose: "grading" }, deps.meter.totals);

  if (result) return deps.gradings.saveResult(job, result);
  const reason = deps.classify(failure);
  if (reason === "internal") console.error(`[grading] quiz ${job.quizId} Q${job.position} failed:`, failure);
  await deps.gradings.fail(job, reason);
}
