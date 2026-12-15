import { LEVELS, type Domain } from "@terramath/domain/curriculum";
import type { Level } from "@terramath/domain/curriculum";
import {
  Answer,
  positionOf,
  Question,
  Quiz,
  type AnswerDecision,
  type BankCandidate,
  type Composition,
  type QuizRepository,
  type QuizUsage,
  type RegistryEntry,
} from "@terramath/domain/quiz";
import { and, asc, desc, eq, inArray, isNull, notExists, sql, type SQL } from "drizzle-orm";
import { drawQuizTitle, slugOf } from "../../quiz/title.ts";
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

/** How many titles to draw at once when looking for one whose slug is free. */
const TITLE_CANDIDATES = 10;

/**
 * A title whose slug no quiz has yet. With thousands of words on each side, a collision is
 * rare: the first draw almost always fits, and ten candidates leave no realistic chance of
 * running out.
 */
async function freeTitle(tx: Db): Promise<string> {
  for (;;) {
    const titles = Array.from({ length: TITLE_CANDIDATES }, drawQuizTitle);
    const taken = await tx
      .select({ slug: quiz.slug })
      .from(quiz)
      .where(inArray(quiz.slug, titles.map(slugOf)));
    const free = titles.find((t) => !taken.some((r) => r.slug === slugOf(t)));
    if (free) return free;
  }
}

/** A user's quizzes in Postgres, with Drizzle: each method is one atomic operation. */
export class DrizzleQuizRepository implements QuizRepository {
  constructor(private readonly db: Db) {}

  async compose(
    userId: string,
    date: string,
    choose: (candidates: BankCandidate[]) => ReadonlyMap<Level, BankCandidate>,
  ): Promise<Composition | null> {
  return this.db.transaction(async (tx) => {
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
    // Only verified ones: a pending or refused question is never served.
    const candidates = await tx
      .selectDistinctOn([question.level, question.domain], { id: question.id, level: question.level, domain: question.domain })
      .from(question)
      .where(
        and(
          eq(question.status, "verified"),
          notExists(
            tx
              .select({ one: sql`1` })
              .from(questionSeen)
              .where(and(eq(questionSeen.userId, userId), eq(questionSeen.questionId, question.id))),
          ),
        ),
      )
      .orderBy(question.level, question.domain, sql`random()`);

    const picks = choose(candidates);
    const missing = LEVELS.filter((level) => !picks.has(level));

    const [created] = await tx
      .insert(quiz)
      .values({ userId, date, title: await freeTitle(tx), status: missing.length === 0 ? "ready" : "generating" })
      // Only the "one generation per user" index: a taken slug (a race, after freeTitle) must
      // fail loudly, not pass for a generation in progress.
      .onConflictDoNothing({ target: quiz.userId, where: sql`${quiz.status} = 'generating'` })
      .returning({ id: quiz.id, date: quiz.date, title: quiz.title });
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
  }

  listRegistry(userId: string): Promise<RegistryEntry[]> {
    return this.registry(userId);
  }

  async summary(userId: string, quizId: string): Promise<RegistryEntry> {
    const [summary] = await this.registry(userId, quizId);
    if (!summary) throw new Error(`No quiz ${quizId} for this user`);
    return summary;
  }

  findById(userId: string, quizId: string): Promise<Quiz | null> {
    return this.load(and(eq(quiz.id, quizId), eq(quiz.userId, userId)));
  }

  findBySlug(slug: string): Promise<Quiz | null> {
    return this.load(eq(quiz.slug, slug));
  }

  async randomReadySlug(): Promise<string | null> {
    const [row] = await this.db.select({ slug: quiz.slug }).from(quiz).where(eq(quiz.status, "ready")).orderBy(sql`random()`).limit(1);
    return row?.slug ?? null;
  }

  /** The quiz matching `where`, with its questions, their references and its answers. */
  private async load(where: SQL | undefined): Promise<Quiz | null> {
    const [row] = await this.db
      .select({
        id: quiz.id,
        userId: quiz.userId,
        title: quiz.title,
        slug: quiz.slug,
        date: quiz.date,
        status: quiz.status,
        failure: quiz.failure,
      })
      .from(quiz)
      .where(where);
    if (!row) return null;
    const quizId = row.id;

    const slots = await this.db
      .select({ position: quizQuestion.position, fromBank: takenFromBank, question, answer })
      .from(quizQuestion)
      .innerJoin(quiz, eq(quiz.id, quizQuestion.quizId))
      .innerJoin(question, eq(question.id, quizQuestion.questionId))
      .leftJoin(answer, and(eq(answer.quizId, quizQuestion.quizId), eq(answer.position, quizQuestion.position)))
      .where(eq(quizQuestion.quizId, quizId));

    const questionIds = slots.map((s) => s.question.id);
    const references =
      questionIds.length === 0
        ? []
        : await this.db
            .select()
            .from(reference)
            .where(inArray(reference.questionId, questionIds))
            .orderBy(asc(reference.scope), asc(reference.title));

    return Quiz.restore({
      ...row,
      slots: slots.map(({ position, fromBank, question: q, answer: a }) => ({
        position,
        fromBank,
        question: Question.restore({
          ...q,
          references: references
            .filter((r) => r.questionId === q.id)
            .map((r) => ({ title: r.title, url: r.url, source: r.source, scope: r.scope, ...(r.note && { note: r.note }) })),
        }),
        answer:
          a &&
          Answer.restore({
            content: a.content,
            updatedAt: a.updatedAt,
            grading:
              a.grade && a.verdict !== null && a.feedback !== null && a.gradedAt
                ? { grade: a.grade, verdict: a.verdict, feedback: a.feedback, gradedAt: a.gradedAt }
                : null,
            gradingStatus: a.gradingStatus,
            gradingFailure: a.gradingFailure,
          }),
      })),
    });
  }

  async usage(quizId: string): Promise<QuizUsage | null> {
    const usage = usageByQuiz(this.db);
    const [row] = await this.db.select().from(usage).where(eq(usage.quizId, quizId));
    return row ? toQuizUsage(row) : null;
  }

  async saveAnswer(quizId: string, position: number, { previous, next }: AnswerDecision): Promise<boolean> {
    const values = {
      content: next.content,
      updatedAt: next.updatedAt,
      grade: next.grading?.grade ?? null,
      verdict: next.grading?.verdict ?? null,
      feedback: next.grading?.feedback ?? null,
      gradedAt: next.grading?.gradedAt ?? null,
      gradingStatus: next.gradingStatus,
      gradingFailure: next.gradingFailure,
    };
    if (!previous) {
      // A first answer: stored unless another one got there first.
      const inserted = await this.db
        .insert(answer)
        .values({ quizId, position, ...values })
        .onConflictDoNothing()
        .returning({ position: answer.position });
      return inserted.length > 0;
    }
    // Only over the answer that was read: same text, same correction state.
    const updated = await this.db
      .update(answer)
      .set(values)
      .where(
        and(
          eq(answer.quizId, quizId),
          eq(answer.position, position),
          eq(answer.content, previous.content),
          previous.grading ? eq(answer.grade, previous.grading.grade) : isNull(answer.grade),
          previous.gradingStatus ? eq(answer.gradingStatus, previous.gradingStatus) : isNull(answer.gradingStatus),
        ),
      )
      .returning({ position: answer.position });
    return updated.length > 0;
  }

  async remove(target: Quiz): Promise<boolean> {
    const deleted = await this.db
      .delete(quiz)
      .where(and(eq(quiz.id, target.id), eq(quiz.userId, target.userId), eq(quiz.status, "failed")))
      .returning({ id: quiz.id });
    return deleted.length > 0;
  }

  /**
   * The registry, or one quiz of it. One query (quiz ⟕ question ⟕ answer), then grouped in
   * memory: up to 3 rows per quiz, and the SQL order is already the display order. A quiz
   * still generating, or failed, has no question yet: the outer join keeps it, with a single
   * row of NULL question columns.
   */
  private async registry(userId: string, onlyQuizId?: string): Promise<RegistryEntry[]> {
    const usage = usageByQuiz(this.db);

    const rows = await this.db
      .select({
        id: quiz.id,
        date: quiz.date,
        title: quiz.title,
        slug: quiz.slug,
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
      const { id, date, title, slug, status, failure } = first;
      if (status === "generating") return { id, date, title, slug, status };
      const quizUsage = toQuizUsage(first);
      // The check constraint `quiz_failure_check` guarantees a reason for a failed quiz.
      if (status === "failed") return { id, date, title, slug, status, failure: failure ?? "internal", usage: quizUsage };
      return {
        id,
        date,
        title,
        slug,
        status,
        usage: quizUsage,
        fromBank: group.filter((r) => r.fromBank === true).length,
        domains: group.map((r) => r.domain).filter((d): d is Domain => d !== null),
        badges: group.map((r) => Answer.badgeOf(r)),
      };
    });
  }
}
