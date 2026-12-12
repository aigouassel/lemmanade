import { LEVELS, type Domain } from "@lemmanade/domain/curriculum";
import {
  badgeOf,
  positionOf,
  revealsSolution,
  type QuestionPage,
  type QuizRepository,
  type QuizUsage,
  type Reference,
  type RegistryEntry,
} from "@lemmanade/domain/quiz";
import { and, asc, desc, eq, inArray, notExists, sql } from "drizzle-orm";
import type { Db } from "../../db/client.ts";
import { answer, claudeUsage, question, questionSeen, quiz, quizQuestion, reference, userProfile } from "../../db/schema.ts";
import { markSeen, placeInQuiz } from "../../quiz/bank.ts";

/**
 * Whether a question of a quiz came from the bank: it existed before the quiz was created,
 * whereas a question generated for the quiz is created after it. No column to keep in sync.
 */
const takenFromBank = sql<boolean>`${question.createdAt} < ${quiz.createdAt}`;

/**
 * Claude usage summed per quiz, as a subquery to join on `quiz.id`. Summing first keeps one
 * row per quiz: joining usage rows directly would multiply the question rows. Postgres
 * returns `sum` as numeric (a string): mapped to numbers. Cached tokens count as input.
 */
function usageByQuiz(db: Db) {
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
function toQuizUsage(row: {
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

/** A user's quizzes in Postgres, with Drizzle: each method is one atomic operation. */
export function drizzleQuizRepository(db: Db): QuizRepository {
  /**
   * The registry, or one quiz of it. One query (quiz ⟕ question ⟕ answer), then grouped in
   * memory: up to 3 rows per quiz, and the SQL order is already the display order. A quiz
   * still generating, or failed, has no question yet: the outer join keeps it, with a single
   * row of NULL question columns.
   */
  async function listRegistry(userId: string, onlyQuizId?: string): Promise<RegistryEntry[]> {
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

    return [...byQuiz.values()].map((group): RegistryEntry => {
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
        badges: group.map(badgeOf),
      };
    });
  }

  return {
    async compose(userId, date, choose) {
    return db.transaction(async (tx) => {
      // One composition at a time per user, so two clicks can't both take the same bank question:
      // the second one waits here until the first is committed, then sees its choices as seen.
      await tx.select({ id: userProfile.id }).from(userProfile).where(eq(userProfile.id, userId)).for("update");

      const [running] = await tx
        .select({ id: quiz.id })
        .from(quiz)
        .where(and(eq(quiz.userId, userId), eq(quiz.status, "generating")))
        .limit(1);
      if (running) return null;

      // One random unseen question per (level, domain): enough to choose the best assignment.
      const candidates = await tx
        .selectDistinctOn([question.level, question.domain], { id: question.id, level: question.level, domain: question.domain })
        .from(question)
        .where(
          notExists(
            tx
              .select({ one: sql`1` })
              .from(questionSeen)
              .where(and(eq(questionSeen.userId, userId), eq(questionSeen.questionId, question.id))),
          ),
        )
        .orderBy(question.level, question.domain, sql`random()`);

      const picks = choose(candidates);
      const missing = LEVELS.filter((level) => !picks.has(level));

      const [created] = await tx
        .insert(quiz)
        .values({ userId, date, status: missing.length === 0 ? "ready" : "generating" })
        .onConflictDoNothing()
        .returning({ id: quiz.id, date: quiz.date });
      // The partial unique index `quiz_one_generating_per_user_idx` stays the last safeguard.
      if (!created) return null;

      const taken = [...picks.values()];
      await placeInQuiz(
        tx,
        created.id,
        taken.map((c) => c.id),
        taken.map((c) => positionOf(c.level)),
      );
      if (missing.length === 0) {
        await markSeen(
          tx,
          userId,
          taken.map((c) => c.id),
        );
      }
      return { ...created, missing };
    });
    },

    listRegistry: (userId) => listRegistry(userId),

    async summary(userId, quizId) {
      const [summary] = await listRegistry(userId, quizId);
      if (!summary) throw new Error(`No quiz ${quizId} for this user`);
      return summary;
    },

    async page(userId, quizId) {
    const usage = usageByQuiz(db);
    const [row] = await db
      .select({
        id: quiz.id,
        date: quiz.date,
        status: quiz.status,
        costMicroUsd: usage.costMicroUsd,
        inputTokens: usage.inputTokens,
        outputTokens: usage.outputTokens,
        webSearches: usage.webSearches,
      })
      .from(quiz)
      .leftJoin(usage, eq(usage.quizId, quiz.id))
      .where(and(eq(quiz.id, quizId), eq(quiz.userId, userId)));
    if (!row) return "not_found";
    if (row.status !== "ready") return "not_ready";

    const questions = await db
      .select({ position: quizQuestion.position, fromBank: takenFromBank, question, answer })
      .from(quizQuestion)
      .innerJoin(quiz, eq(quiz.id, quizQuestion.quizId))
      .innerJoin(question, eq(question.id, quizQuestion.questionId))
      .leftJoin(answer, and(eq(answer.quizId, quizQuestion.quizId), eq(answer.position, quizQuestion.position)))
      .where(eq(quizQuestion.quizId, quizId))
      .orderBy(asc(quizQuestion.position));

    const questionIds = questions.map((q) => q.question.id);
    const references =
      questionIds.length === 0
        ? []
        : await db
            .select()
            .from(reference)
            .where(inArray(reference.questionId, questionIds))
            .orderBy(asc(reference.scope), asc(reference.title));

    return {
      id: row.id,
      date: row.date,
      usage: toQuizUsage(row),
      fromBank: questions.filter((q) => q.fromBank).length,
      questions: questions.map(({ position, question: q, answer: a }): QuestionPage => {
        const own: Reference[] = references
          .filter((r) => r.questionId === q.id)
          .map((r) => ({ title: r.title, url: r.url, source: r.source, scope: r.scope, ...(r.note && { note: r.note }) }));
        return {
          position,
          domain: q.domain,
          level: q.level,
          statement: q.statement,
          answer: a && {
            content: a.content,
            updatedAt: a.updatedAt.toISOString(),
            grading:
              a.grade && a.verdict !== null && a.feedback !== null && a.gradedAt
                ? { grade: a.grade, verdict: a.verdict, feedback: a.feedback, gradedAt: a.gradedAt.toISOString() }
                : null,
            gradingStatus: a.gradingStatus,
            gradingFailure: a.gradingFailure,
          },
          reveal: revealsSolution(a) ? { solution: q.solution, explanation: q.explanation, references: own } : null,
        };
      }),
    };
    },

    async removeFailed(userId, quizId) {
      const mine = and(eq(quiz.id, quizId), eq(quiz.userId, userId));
      const deleted = await db
        .delete(quiz)
        .where(and(mine, eq(quiz.status, "failed")))
        .returning({ id: quiz.id });
      if (deleted.length > 0) return "removed";
      const [exists] = await db.select({ id: quiz.id }).from(quiz).where(mine);
      return exists ? "not_removable" : "not_found";
    },

    async saveAnswer(userId, quizId, position, content) {
    const [target] = await db
      .select({ status: quiz.status, position: quizQuestion.position })
      .from(quiz)
      .leftJoin(quizQuestion, and(eq(quizQuestion.quizId, quiz.id), eq(quizQuestion.position, position)))
      .where(and(eq(quiz.id, quizId), eq(quiz.userId, userId)));
    if (!target) return "not_found";
    if (target.status !== "ready") return "not_ready";
    if (target.position === null) return "not_found";

    // `excluded` is the row we tried to insert; compared with the stored one in SQL, so the
    // decision and the write happen in one statement.
    const unchanged = sql`${answer.content} = excluded.content`;
    await db
      .insert(answer)
      .values({ quizId, position, content })
      .onConflictDoUpdate({
        target: [answer.quizId, answer.position],
        set: {
          content: sql`excluded.content`,
          grade: sql`case when ${unchanged} then ${answer.grade} end`,
          verdict: sql`case when ${unchanged} then ${answer.verdict} end`,
          feedback: sql`case when ${unchanged} then ${answer.feedback} end`,
          gradedAt: sql`case when ${unchanged} then ${answer.gradedAt} end`,
          gradingStatus: sql`case when ${unchanged} then ${answer.gradingStatus} end`,
          gradingFailure: sql`case when ${unchanged} then ${answer.gradingFailure} end`,
          updatedAt: sql`case when ${unchanged} then ${answer.updatedAt} else now() end`,
        },
      });
    return "saved";
    },
  };
}
