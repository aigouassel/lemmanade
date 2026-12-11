import type { Badge, Domain, QuizSummary } from "@lemmanade/shared";
import { and, asc, desc, eq } from "drizzle-orm";
import type { Db } from "../db/client.ts";
import { answer, question, quiz } from "../db/schema.ts";

/** A blank or missing answer → "empty"; written but not graded yet → "ungraded". */
function badge(a: { content: string | null; grade: Badge | null }): Badge {
  if (a.content === null || a.content.trim() === "") return "empty";
  return a.grade ?? "ungraded";
}

/**
 * A user's registry, newest first.
 * One query (quiz ⋈ question ⟕ answer), then grouped in memory:
 * 3 rows per quiz, and the SQL order is already the display order.
 */
export async function listRegistry(db: Db, userId: string): Promise<QuizSummary[]> {
  const rows = await db
    .select({
      id: quiz.id,
      date: quiz.date,
      domain: question.domain,
      content: answer.content,
      grade: answer.grade,
    })
    .from(quiz)
    .innerJoin(question, eq(question.quizId, quiz.id))
    .leftJoin(answer, and(eq(answer.quizId, question.quizId), eq(answer.position, question.position)))
    .where(eq(quiz.userId, userId))
    .orderBy(desc(quiz.date), desc(quiz.createdAt), asc(quiz.id), asc(question.position));

  const byQuiz = new Map<string, { id: string; date: string; domains: Domain[]; badges: Badge[] }>();
  for (const row of rows) {
    let summary = byQuiz.get(row.id);
    if (!summary) {
      summary = { id: row.id, date: row.date, domains: [], badges: [] };
      byQuiz.set(row.id, summary);
    }
    summary.domains.push(row.domain);
    summary.badges.push(badge(row));
  }
  return [...byQuiz.values()];
}
