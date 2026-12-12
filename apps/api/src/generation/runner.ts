import { classifyFailure } from "@lemmanade/claude";
import type { Domain, Level } from "@lemmanade/domain/curriculum";
import { generateQuestions, pickSlots, positionOf, type GeneratedQuestion, type QuestionWriter } from "@lemmanade/domain/quiz";
import { and, desc, eq, inArray, max } from "drizzle-orm";
import type { Db } from "../db/client.ts";
import { question, questionSeen, quiz, quizQuestion } from "../db/schema.ts";
import { addToBank, markSeen, placeInQuiz } from "../quiz/bank.ts";
import type { UsageMeter } from "@lemmanade/domain/account";
import { recordUsage } from "../usage/record.ts";

/*
 * The storage side of a generation: run the pipeline in the background for the levels a
 * composed quiz misses, store its questions or its failure. Claude is reached only through
 * the domain's `QuestionWriter`, under its verification policy.
 */

/** Statements shown to the writer per domain, so it doesn't ask the same question twice. */
const AVOID_PER_DOMAIN = 20;

/**
 * Generates the levels a composed quiz still misses, in the least recently seen domains not
 * already in the quiz. Never throws: a failure is stored on the quiz.
 *
 * `meter` is the one the steps report to: its totals are recorded whatever the outcome, and
 * before the quiz leaves `generating`, so the registry never shows a finished quiz without
 * its cost.
 *
 * When a level fails, the questions already completed still join the bank (verified and paid
 * for, they will serve this user's next quiz or anyone else's); the quiz itself fails.
 */
export async function runGeneration(
  db: Db,
  writer: QuestionWriter,
  meter: UsageMeter,
  quizId: string,
  userId: string,
  missing: readonly Level[],
): Promise<void> {
  let generated: GeneratedQuestion[] = [];
  let failure: { reason: unknown } | undefined;
  try {
    const fromBank = await db
      .select({ domain: question.domain })
      .from(quizQuestion)
      .innerJoin(question, eq(question.id, quizQuestion.questionId))
      .where(eq(quizQuestion.quizId, quizId));
    const lastUsed = await domainsLastUsed(db, userId);
    const slots = pickSlots(lastUsed, Math.random, { levels: missing, exclude: fromBank.map((q) => q.domain) });
    const avoid = await statementsAlreadyAsked(
      db,
      userId,
      slots.map((s) => s.domain),
    );
    const outcome = await generateQuestions(writer, slots, avoid);
    generated = outcome.generated;
    if ("failure" in outcome) failure = { reason: outcome.failure };
  } catch (e) {
    failure = { reason: e };
  }

  await recordUsage(db, meter, { userId, quizId, purpose: "generation" });

  if (!failure) {
    try {
      return await completeQuiz(db, userId, quizId, generated);
    } catch (e) {
      failure = { reason: e };
    }
  } else if (generated.length > 0) {
    try {
      await addToBank(db, generated);
    } catch (e) {
      console.error(`[generation] quiz ${quizId}: completed questions not kept in the bank:`, e);
    }
  }

  const reason = classifyFailure(failure.reason);
  if (reason === "internal") console.error(`[generation] quiz ${quizId} failed:`, failure.reason);
  await db
    .update(quiz)
    .set({ status: "failed", failure: reason })
    .where(and(eq(quiz.id, quizId), eq(quiz.status, "generating")));
}

/**
 * At startup: a quiz still `generating` belongs to a process that is gone (restart, crash),
 * and nothing will ever finish it. Returns how many were marked as interrupted.
 */
export async function markInterruptedGenerations(db: Db): Promise<number> {
  const rows = await db
    .update(quiz)
    .set({ status: "failed", failure: "interrupted" })
    .where(eq(quiz.status, "generating"))
    .returning({ id: quiz.id });
  return rows.length;
}

/** When the user last saw a question of each domain (removed quizzes included). */
async function domainsLastUsed(db: Db, userId: string): Promise<Map<Domain, Date>> {
  const rows = await db
    .select({ domain: question.domain, last: max(questionSeen.seenAt) })
    .from(questionSeen)
    .innerJoin(question, eq(question.id, questionSeen.questionId))
    .where(eq(questionSeen.userId, userId))
    .groupBy(question.domain);
  return new Map(rows.flatMap((r) => (r.last ? [[r.domain, r.last] as const] : [])));
}

async function statementsAlreadyAsked(db: Db, userId: string, domains: Domain[]): Promise<Map<Domain, string[]>> {
  const rows = await db
    .select({ domain: question.domain, statement: question.statement })
    .from(questionSeen)
    .innerJoin(question, eq(question.id, questionSeen.questionId))
    .where(and(eq(questionSeen.userId, userId), inArray(question.domain, domains)))
    .orderBy(desc(questionSeen.seenAt));

  const byDomain = new Map<Domain, string[]>();
  for (const { domain, statement } of rows) {
    const list = byDomain.get(domain) ?? [];
    if (list.length < AVOID_PER_DOMAIN) list.push(statement);
    byDomain.set(domain, list);
  }
  return byDomain;
}

/**
 * Adds the generated questions to the bank and to their slots, then marks every question of
 * the quiz seen (those from the bank included) and the quiz ready, all or nothing.
 */
async function completeQuiz(db: Db, userId: string, quizId: string, generated: GeneratedQuestion[]): Promise<void> {
  await db.transaction(async (tx) => {
    const ids = await addToBank(tx, generated);
    await placeInQuiz(
      tx,
      quizId,
      ids,
      generated.map((q) => positionOf(q.level)),
    );
    const slots = await tx.select({ id: quizQuestion.questionId }).from(quizQuestion).where(eq(quizQuestion.quizId, quizId));
    await markSeen(
      tx,
      userId,
      slots.map((s) => s.id),
    );
    await tx.update(quiz).set({ status: "ready" }).where(eq(quiz.id, quizId));
  });
}
