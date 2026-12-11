import { and, eq, sql } from "drizzle-orm";
import type { Db } from "../db/client.ts";
import { answer, question, quiz, quizQuestion } from "../db/schema.ts";
import { classifyFailure } from "../generation/failure.ts";
import type { QuizUnavailable } from "../quiz/detail.ts";
import type { UsageMeter } from "../usage/meter.ts";
import { recordUsage } from "../usage/record.ts";
import type { Grader } from "./grader.ts";
import type { GradingInput } from "./prompts.ts";

export type GradingRefusal = QuizUnavailable | "answer_required" | "already_graded" | "grading_in_progress";

/** A correction ready to run: who asked, which answer, and what Claude will read. */
export type GradingJob = { userId: string; quizId: string; position: number; input: GradingInput };

/**
 * Marks an answer as being graded, if it can be: a saved, ungraded answer of a ready quiz of
 * this user, with no correction already running. A failed correction can be started again.
 */
export async function startGrading(
  db: Db,
  userId: string,
  quizId: string,
  position: number,
): Promise<GradingJob | GradingRefusal> {
  const [row] = await db
    .select({ status: quiz.status, question, answer })
    .from(quiz)
    .leftJoin(quizQuestion, and(eq(quizQuestion.quizId, quiz.id), eq(quizQuestion.position, position)))
    .leftJoin(question, eq(question.id, quizQuestion.questionId))
    .leftJoin(answer, and(eq(answer.quizId, quiz.id), eq(answer.position, position)))
    .where(and(eq(quiz.id, quizId), eq(quiz.userId, userId)));
  if (!row) return "not_found";
  if (row.status !== "ready") return "not_ready";
  if (!row.question) return "not_found";
  if (!row.answer) return "answer_required";
  if (row.answer.grade) return "already_graded";
  if (row.answer.gradingStatus === "grading") return "grading_in_progress";

  // Conditional on what was just read: if a concurrent request got there first, no row
  // matches and this one backs off, so a correction never starts twice.
  const started = await db
    .update(answer)
    .set({ gradingStatus: "grading", gradingFailure: null })
    .where(
      and(
        eq(answer.quizId, quizId),
        eq(answer.position, position),
        eq(answer.content, row.answer.content),
        sql`${answer.grade} is null`,
        sql`${answer.gradingStatus} is distinct from 'grading'`,
      ),
    )
    .returning({ position: answer.position });
  if (started.length === 0) return "grading_in_progress";

  const { domain, level, statement, solution, explanation } = row.question;
  return {
    userId,
    quizId,
    position,
    input: { domain, level, statement, solution, explanation, answer: row.answer.content },
  };
}

/**
 * Runs a correction in the background and stores its result. The result only lands on the
 * text that was graded: if the user changed the answer meanwhile, it is dropped (the new
 * text is not graded, and its status was already cleared by the save).
 */
export async function runGrading(db: Db, grader: Grader, meter: UsageMeter, job: GradingJob): Promise<void> {
  const { userId, quizId, position, input } = job;
  const sameText = and(
    eq(answer.quizId, quizId),
    eq(answer.position, position),
    eq(answer.content, input.answer),
    eq(answer.gradingStatus, "grading"),
  );

  let failure: unknown;
  let result: Awaited<ReturnType<Grader["grade"]>> | undefined;
  try {
    result = await grader.grade(input);
  } catch (e) {
    failure = e;
  }
  await recordUsage(db, meter, { userId, quizId, purpose: "grading" });

  if (result) {
    await db
      .update(answer)
      .set({ ...result, gradedAt: sql`now()`, gradingStatus: null, gradingFailure: null })
      .where(sameText);
    return;
  }
  const reason = classifyFailure(failure);
  if (reason === "internal") console.error(`[grading] quiz ${quizId} Q${position} failed:`, failure);
  await db.update(answer).set({ gradingStatus: "failed", gradingFailure: reason }).where(sameText);
}

/** At startup: a correction still running belongs to a process that is gone. */
export async function markInterruptedGradings(db: Db): Promise<number> {
  const rows = await db
    .update(answer)
    .set({ gradingStatus: "failed", gradingFailure: "interrupted" })
    .where(eq(answer.gradingStatus, "grading"))
    .returning({ quizId: answer.quizId });
  return rows.length;
}
