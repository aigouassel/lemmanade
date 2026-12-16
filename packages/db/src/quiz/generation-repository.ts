import { QUIZ_SIZE, type GenerationFailure, type GenerationRepository, type Slot } from "@terramath/domain/quiz";
import { and, desc, eq, ne } from "drizzle-orm";
import type { Db } from "../client.ts";
import { question, quiz, quizQuestion } from "../schema.ts";
import { addToBank, placeInQuiz } from "./bank.ts";
import type { GeneratedQuestion } from "@terramath/domain/quiz";

/** The storage side of generations, in Postgres with Drizzle. */
export class DrizzleGenerationRepository implements GenerationRepository {
  constructor(private readonly db: Db) {}

  async statementsInBank(slots: readonly Slot[], perSlot: number): Promise<string[][]> {
    // At most three slots: one short query each, so the limit applies per slot.
    const statements: string[][] = [];
    for (const slot of slots) {
      const rows = await this.db
        .select({ statement: question.statement })
        .from(question)
        .where(and(eq(question.domain, slot.domain), eq(question.level, slot.level), ne(question.status, "refused")))
        .orderBy(desc(question.createdAt))
        .limit(perSlot);
      statements.push(rows.map((r) => r.statement));
    }
    return statements;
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

/** Adds the generated questions to the bank and to the quiz's free slots, in order, then marks the quiz ready, all or nothing. */
async function completeQuiz(db: Db, quizId: string, generated: GeneratedQuestion[]): Promise<void> {
  await db.transaction(async (tx) => {
    const ids = await addToBank(tx, generated, "verified");
    const taken = await tx.select({ position: quizQuestion.position }).from(quizQuestion).where(eq(quizQuestion.quizId, quizId));
    const free = Array.from({ length: QUIZ_SIZE }, (_, i) => i + 1).filter((p) => !taken.some((t) => t.position === p));
    await placeInQuiz(tx, quizId, ids, free.slice(0, ids.length));
    await tx.update(quiz).set({ status: "ready" }).where(eq(quiz.id, quizId));
  });
}
