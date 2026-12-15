import type { Domain } from "@terramath/domain/curriculum";
import { positionOf, type GenerationFailure, type GenerationRepository } from "@terramath/domain/quiz";
import { and, desc, eq, inArray, max } from "drizzle-orm";
import type { Db } from "../../db/client.ts";
import { question, questionSeen, quiz, quizQuestion } from "../../db/schema.ts";
import { addToBank, markSeen, placeInQuiz } from "../../quiz/bank.ts";
import type { GeneratedQuestion } from "@terramath/domain/quiz";

/** The storage side of generations, in Postgres with Drizzle. */
export class DrizzleGenerationRepository implements GenerationRepository {
  constructor(private readonly db: Db) {}

  async context(userId: string, quizId: string): Promise<{ inQuiz: Domain[]; lastUsed: Map<Domain, Date> }> {
    const fromBank = await this.db
      .select({ domain: question.domain })
      .from(quizQuestion)
      .innerJoin(question, eq(question.id, quizQuestion.questionId))
      .where(eq(quizQuestion.quizId, quizId));
    return { inQuiz: fromBank.map((q) => q.domain), lastUsed: await domainsLastUsed(this.db, userId) };
  }

  alreadyAsked(userId: string, domains: Domain[], perDomain: number): Promise<Map<Domain, string[]>> {
    return statementsAlreadyAsked(this.db, userId, domains, perDomain);
  }

  complete(userId: string, quizId: string, generated: GeneratedQuestion[]): Promise<void> {
    return completeQuiz(this.db, userId, quizId, generated);
  }

  async keepInBank(generated: GeneratedQuestion[]): Promise<void> {
    // Each of them passed the blind verifier.
    await addToBank(this.db, generated, "verified");
  }

  async fail(quizId: string, reason: GenerationFailure): Promise<void> {
    await this.db
      .update(quiz)
      .set({ status: "failed", failure: reason })
      .where(and(eq(quiz.id, quizId), eq(quiz.status, "generating")));
  }

  async markInterrupted(): Promise<number> {
    const rows = await this.db
      .update(quiz)
      .set({ status: "failed", failure: "interrupted" })
      .where(eq(quiz.status, "generating"))
      .returning({ id: quiz.id });
    return rows.length;
  }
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

async function statementsAlreadyAsked(db: Db, userId: string, domains: Domain[], perDomain: number): Promise<Map<Domain, string[]>> {
  const rows = await db
    .select({ domain: question.domain, statement: question.statement })
    .from(questionSeen)
    .innerJoin(question, eq(question.id, questionSeen.questionId))
    .where(and(eq(questionSeen.userId, userId), inArray(question.domain, domains)))
    .orderBy(desc(questionSeen.seenAt));

  const byDomain = new Map<Domain, string[]>();
  for (const { domain, statement } of rows) {
    const list = byDomain.get(domain) ?? [];
    if (list.length < perDomain) list.push(statement);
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
    const ids = await addToBank(tx, generated, "verified");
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
