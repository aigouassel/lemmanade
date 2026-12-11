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
 * One query (quiz ⟕ question ⟕ answer), then grouped in memory: up to 3 rows per quiz, and
 * the SQL order is already the display order. A quiz still generating, or failed, has no
 * question yet: the outer join keeps it, with a single row of NULL question columns.
 */
export async function listRegistry(db: Db, userId: string): Promise<QuizSummary[]> {
  const rows = await db
    .select({
      id: quiz.id,
      date: quiz.date,
      status: quiz.status,
      failure: quiz.failure,
      domain: question.domain,
      content: answer.content,
      grade: answer.grade,
    })
    .from(quiz)
    .leftJoin(question, eq(question.quizId, quiz.id))
    .leftJoin(answer, and(eq(answer.quizId, question.quizId), eq(answer.position, question.position)))
    .where(eq(quiz.userId, userId))
    .orderBy(desc(quiz.date), desc(quiz.createdAt), asc(quiz.id), asc(question.position));

  const byQuiz = new Map<string, (typeof rows)[number][]>();
  for (const row of rows) {
    const group = byQuiz.get(row.id);
    if (group) group.push(row);
    else byQuiz.set(row.id, [row]);
  }

  return [...byQuiz.values()].map((group): QuizSummary => {
    const { id, date, status, failure } = group[0]!;
    if (status === "generating") return { id, date, status };
    // The check constraint `quiz_failure_check` guarantees a reason for a failed quiz.
    if (status === "failed") return { id, date, status, failure: failure ?? "internal" };
    return {
      id,
      date,
      status,
      domains: group.map((r) => r.domain).filter((d): d is Domain => d !== null),
      badges: group.map(badge),
    };
  });
}
