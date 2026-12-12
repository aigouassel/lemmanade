import type { GradingJob, GradingRepository } from "@lemmanade/domain/quiz";
import { and, eq, sql } from "drizzle-orm";
import type { Db } from "../../db/client.ts";
import { answer, question, quiz, quizQuestion } from "../../db/schema.ts";

/** The answer a job graded, still on the same text and still being graded. */
const sameText = ({ quizId, position, input }: GradingJob) =>
  and(eq(answer.quizId, quizId), eq(answer.position, position), eq(answer.content, input.answer), eq(answer.gradingStatus, "grading"));

/** The corrections of answers, in Postgres with Drizzle. */
export function drizzleGradingRepository(db: Db): GradingRepository {
  return {
    async start(userId, quizId, position) {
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
    },
    async saveResult(job, result) {
      await db
        .update(answer)
        .set({ ...result, gradedAt: sql`now()`, gradingStatus: null, gradingFailure: null })
        .where(sameText(job));
    },
    async fail(job, reason) {
      await db.update(answer).set({ gradingStatus: "failed", gradingFailure: reason }).where(sameText(job));
    },
    async markInterrupted() {
      const rows = await db
        .update(answer)
        .set({ gradingStatus: "failed", gradingFailure: "interrupted" })
        .where(eq(answer.gradingStatus, "grading"))
        .returning({ quizId: answer.quizId });
      return rows.length;
    },
  };
}
