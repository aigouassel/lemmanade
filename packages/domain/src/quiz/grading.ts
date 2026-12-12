import type { UsageRepository } from "../account/repositories.ts";
import type { UsageMeter } from "../account/usage.ts";
import type { Domain, Level } from "../curriculum.ts";
import type { GenerationFailure, Grade } from "./vocabulary.ts";

/** What the grader needs: the question, its expected solution, and the user's answer. */
export type GradingInput = {
  domain: Domain;
  level: Level;
  statement: string;
  solution: string;
  explanation: string;
  answer: string;
};

export type GradingResult = { grade: Grade; verdict: string; feedback: string };

/**
 * Grades one answer: a port, implemented with Claude by @lemmanade/claude and by a fake in
 * tests. It throws a GenerationError for a known failure (a refusal).
 */
export type AnswerGrader = { grade(input: GradingInput): Promise<GradingResult> };

/** A correction ready to run: who asked, which answer, and what the grader will read. */
export type GradingJob = { userId: string; quizId: string; position: number; input: GradingInput };

/** Why a correction can't start. */
export type GradingRefusal = "not_found" | "not_ready" | "answer_required" | "already_graded" | "grading_in_progress";

/** Maps whatever stopped a task to the reason shown to the user (the adapter knows its errors). */
export type ClassifyFailure = (e: unknown) => GenerationFailure;

/** The corrections of answers. Each method is one atomic operation. */
export interface GradingRepository {
  /**
   * Marks an answer as being graded, if it can be: a saved, ungraded answer of a ready quiz of
   * this user, with no correction already running (a failed one can start again). Never
   * starts the same correction twice, even under concurrent requests.
   */
  start(userId: string, quizId: string, position: number): Promise<GradingJob | GradingRefusal>;
  /** Stores the result, only on the text that was graded: a changed answer drops it. */
  saveResult(job: GradingJob, result: GradingResult): Promise<void>;
  /** Marks the correction failed, with its reason, on the text that was graded. */
  fail(job: GradingJob, reason: GenerationFailure): Promise<void>;
  /** At startup: corrections still running belong to a process that is gone. How many. */
  markInterrupted(): Promise<number>;
}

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
