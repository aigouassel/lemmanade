import type { GenerationFailure, GradingJob, GradingRepository, GradingResult } from "@lemmanade/domain/quiz";
import { and, eq, sql } from "drizzle-orm";
import type { Db } from "../../db/client.ts";
import { answer } from "../../db/schema.ts";

/** The answer a job graded, still on the same text and still being graded. */
const sameText = ({ quizId, position, input }: GradingJob) =>
  and(eq(answer.quizId, quizId), eq(answer.position, position), eq(answer.content, input.answer), eq(answer.gradingStatus, "grading"));

/** The corrections of answers, in Postgres with Drizzle. */
export class DrizzleGradingRepository implements GradingRepository {
  constructor(private readonly db: Db) {}

  async markStarted({ quizId, position, input }: GradingJob): Promise<boolean> {
    // Conditional on what the quiz decided on: if a concurrent request got there first, no row
    // matches and this one backs off, so a correction never starts twice.
    const started = await this.db
      .update(answer)
      .set({ gradingStatus: "grading", gradingFailure: null })
      .where(
        and(
          eq(answer.quizId, quizId),
          eq(answer.position, position),
          eq(answer.content, input.answer),
          sql`${answer.grade} is null`,
          sql`${answer.gradingStatus} is distinct from 'grading'`,
        ),
      )
      .returning({ position: answer.position });
    return started.length > 0;
  }

  async saveResult(job: GradingJob, result: GradingResult): Promise<void> {
    await this.db
      .update(answer)
      .set({ ...result, gradedAt: sql`now()`, gradingStatus: null, gradingFailure: null })
      .where(sameText(job));
  }

  async fail(job: GradingJob, reason: GenerationFailure): Promise<void> {
    await this.db.update(answer).set({ gradingStatus: "failed", gradingFailure: reason }).where(sameText(job));
  }

  async markInterrupted(): Promise<number> {
    const rows = await this.db
      .update(answer)
      .set({ gradingStatus: "failed", gradingFailure: "interrupted" })
      .where(eq(answer.gradingStatus, "grading"))
      .returning({ quizId: answer.quizId });
    return rows.length;
  }
}
