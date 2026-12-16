import type { Domain } from "@terramath/domain/curriculum";
import { positionOf, type GenerationFailure, type GenerationRepository, type Slot } from "@terramath/domain/quiz";
import { and, desc, eq, ne } from "drizzle-orm";
import type { Db } from "../client.ts";
import { question, quiz, quizQuestion } from "../schema.ts";
import { addToBank, placeInQuiz } from "./bank.ts";
import type { GeneratedQuestion } from "@terramath/domain/quiz";

/** The storage side of generations, in Postgres with Drizzle. */
export class DrizzleGenerationRepository implements GenerationRepository {
  constructor(private readonly db: Db) {}

  async domainsInQuiz(quizId: string): Promise<Domain[]> {
    const fromBank = await this.db
      .select({ domain: question.domain })
      .from(quizQuestion)
      .innerJoin(question, eq(question.id, quizQuestion.questionId))
      .where(eq(quizQuestion.quizId, quizId));
    return fromBank.map((q) => q.domain);
  }

  async statementsInBank(slots: readonly Slot[], perSlot: number): Promise<Map<Domain, string[]>> {
    const byDomain = new Map<Domain, string[]>();
    // At most three slots: one short query each, so the limit applies per slot.
    for (const slot of slots) {
      const rows = await this.db
        .select({ statement: question.statement })
        .from(question)
        .where(and(eq(question.domain, slot.domain), eq(question.level, slot.level), ne(question.status, "refused")))
        .orderBy(desc(question.createdAt))
        .limit(perSlot);
      byDomain.set(
        slot.domain,
        rows.map((r) => r.statement),
      );
    }
    return byDomain;
  }

  complete(quizId: string, generated: GeneratedQuestion[]): Promise<void> {
    return completeQuiz(this.db, quizId, generated);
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

/** Adds the generated questions to the bank and to their slots, then marks the quiz ready, all or nothing. */
async function completeQuiz(db: Db, quizId: string, generated: GeneratedQuestion[]): Promise<void> {
  await db.transaction(async (tx) => {
    const ids = await addToBank(tx, generated, "verified");
    await placeInQuiz(
      tx,
      quizId,
      ids,
      generated.map((q) => positionOf(q.level)),
    );
    await tx.update(quiz).set({ status: "ready" }).where(eq(quiz.id, quizId));
  });
}
