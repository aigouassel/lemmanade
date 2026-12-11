import type { Badge, Domain, QuizSummary, QuizUsage } from "@lemmanade/shared";
import { and, asc, desc, eq, sql } from "drizzle-orm";
import type { Db } from "../db/client.ts";
import { answer, claudeUsage, question, quiz, quizQuestion } from "../db/schema.ts";

/**
 * Whether a question of a quiz came from the bank: it existed before the quiz was created,
 * whereas a question generated for the quiz is created after it. No column to keep in sync.
 */
export const takenFromBank = sql<boolean>`${question.createdAt} < ${quiz.createdAt}`;

/** A blank or missing answer → "empty"; written but not graded yet → "ungraded". */
function badge(a: { content: string | null; grade: Badge | null }): Badge {
  if (a.content === null || a.content.trim() === "") return "empty";
  return a.grade ?? "ungraded";
}

/**
 * Claude usage summed per quiz, as a subquery to join on `quiz.id`. Summing first keeps one
 * row per quiz: joining usage rows directly would multiply the question rows. Postgres
 * returns `sum` as numeric (a string): mapped to numbers. Cached tokens count as input.
 */
export function usageByQuiz(db: Db) {
  return db
    .select({
      quizId: claudeUsage.quizId,
      costMicroUsd: sql<number>`sum(${claudeUsage.costMicroUsd})`.mapWith(Number).as("cost_micro_usd"),
      inputTokens: sql<number>`sum(${claudeUsage.inputTokens} + ${claudeUsage.cacheReadTokens} + ${claudeUsage.cacheWriteTokens})`
        .mapWith(Number)
        .as("input_tokens"),
      outputTokens: sql<number>`sum(${claudeUsage.outputTokens})`.mapWith(Number).as("output_tokens"),
      webSearches: sql<number>`sum(${claudeUsage.webSearches})`.mapWith(Number).as("web_searches"),
    })
    .from(claudeUsage)
    .groupBy(claudeUsage.quizId)
    .as("usage");
}

/** The joined usage columns of a quiz as the contract's `QuizUsage` (`null`: no Claude call recorded). */
export function toQuizUsage(row: {
  costMicroUsd: number | null;
  inputTokens: number | null;
  outputTokens: number | null;
  webSearches: number | null;
}): QuizUsage | null {
  if (row.costMicroUsd === null) return null;
  return {
    costUsd: row.costMicroUsd / 1_000_000,
    inputTokens: row.inputTokens ?? 0,
    outputTokens: row.outputTokens ?? 0,
    webSearches: row.webSearches ?? 0,
  };
}

/**
 * A user's registry, newest first.
 * One query (quiz ⟕ question ⟕ answer), then grouped in memory: up to 3 rows per quiz, and
 * the SQL order is already the display order. A quiz still generating, or failed, has no
 * question yet: the outer join keeps it, with a single row of NULL question columns.
 */
export async function listRegistry(db: Db, userId: string, onlyQuizId?: string): Promise<QuizSummary[]> {
  const usage = usageByQuiz(db);

  const rows = await db
    .select({
      id: quiz.id,
      date: quiz.date,
      status: quiz.status,
      failure: quiz.failure,
      domain: question.domain,
      fromBank: takenFromBank,
      content: answer.content,
      grade: answer.grade,
      costMicroUsd: usage.costMicroUsd,
      inputTokens: usage.inputTokens,
      outputTokens: usage.outputTokens,
      webSearches: usage.webSearches,
    })
    .from(quiz)
    .leftJoin(quizQuestion, eq(quizQuestion.quizId, quiz.id))
    .leftJoin(question, eq(question.id, quizQuestion.questionId))
    .leftJoin(answer, and(eq(answer.quizId, quizQuestion.quizId), eq(answer.position, quizQuestion.position)))
    .leftJoin(usage, eq(usage.quizId, quiz.id))
    .where(and(eq(quiz.userId, userId), onlyQuizId === undefined ? undefined : eq(quiz.id, onlyQuizId)))
    .orderBy(desc(quiz.date), desc(quiz.createdAt), asc(quiz.id), asc(quizQuestion.position));

  const byQuiz = new Map<string, (typeof rows)[number][]>();
  for (const row of rows) {
    const group = byQuiz.get(row.id);
    if (group) group.push(row);
    else byQuiz.set(row.id, [row]);
  }

  return [...byQuiz.values()].map((group): QuizSummary => {
    const first = group[0]!;
    const { id, date, status, failure } = first;
    if (status === "generating") return { id, date, status };
    const quizUsage = toQuizUsage(first);
    // The check constraint `quiz_failure_check` guarantees a reason for a failed quiz.
    if (status === "failed") return { id, date, status, failure: failure ?? "internal", usage: quizUsage };
    return {
      id,
      date,
      status,
      usage: quizUsage,
      fromBank: group.filter((r) => r.fromBank === true).length,
      domains: group.map((r) => r.domain).filter((d): d is Domain => d !== null),
      badges: group.map(badge),
    };
  });
}

/** One quiz of the user as the registry shows it (it must exist). */
export async function getQuizSummary(db: Db, userId: string, quizId: string): Promise<QuizSummary> {
  const [summary] = await listRegistry(db, userId, quizId);
  if (!summary) throw new Error(`No quiz ${quizId} for this user`);
  return summary;
}
