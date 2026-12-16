import type { Grade } from "@terramath/sdk";
import { asc, eq, ne, sql, TransactionRollbackError } from "drizzle-orm";
import { db, type Db } from "../src/db/client.ts";
import { answer, exerciseDraw, question, quiz, quizQuestion, reference, tutoringSession } from "@terramath/db/schema";
import { addToBank, fillSlots } from "@terramath/db/quiz";

/** Neon Auth test account of the dev branch (created once, see apps/api/README.md). */
export const TEST_EMAIL = process.env.DEV_TEST_EMAIL ?? "dev@terramath.local";

/**
 * Runs `fn` in a transaction that is always rolled back: tests write freely,
 * the `dev` database keeps no trace of it.
 */
export async function inRolledBackTransaction(fn: (tx: Db) => Promise<void>): Promise<void> {
  try {
    await db.transaction(async (tx) => {
      await fn(tx);
      tx.rollback();
    });
  } catch (e) {
    if (!(e instanceof TransactionRollbackError)) throw e;
  }
}

export async function testAccountId(): Promise<string> {
  const [account] = await db.execute<{ id: string }>(sql`select id from neon_auth."user" where email = ${TEST_EMAIL}`);
  if (!account) throw new Error(`Test account ${TEST_EMAIL} missing from neon_auth.user (dev branch): see apps/api/README.md.`);
  return account.id;
}

/** Creates a throwaway Neon Auth user (use it inside a rolled-back transaction). */
export async function createThrowawayAccount(tx: Db, email: string): Promise<string> {
  const [account] = await tx.execute<{ id: string }>(
    sql`insert into neon_auth."user" (id, name, email, "emailVerified", "createdAt", "updatedAt")
        values (gen_random_uuid(), ${email}, ${email}, false, now(), now()) returning id`,
  );
  if (!account) throw new Error("Could not insert the throwaway account");
  return account.id;
}

/** Inserts a known quiz for a user: date, 3 domains, the given answers (null = no answer). */
export async function createQuiz(
  tx: Db,
  userId: string,
  date: string,
  answers: ({ content: string; grade?: Grade } | null)[],
): Promise<string> {
  const [q] = await tx.insert(quiz).values({ userId, date }).returning({ id: quiz.id });
  if (!q) throw new Error("Could not insert the quiz");

  const domains = ["series", "groups", "topology"] as const;
  const levels = ["L1-L2", "L3", "M1"] as const;
  const ids = await addToBank(
    tx,
    domains.map((domain, i) => ({
      domain,
      level: levels[i]!,
      statement: `Statement ${i + 1}`,
      solution: "Solution",
      explanation: "Explanation",
    })),
    "verified",
  );
  await fillSlots(tx, q.id, ids);

  const rows = answers.flatMap((a, i) =>
    a
      ? [
          {
            quizId: q.id,
            position: i + 1,
            content: a.content,
            ...(a.grade && { grade: a.grade, verdict: "v", feedback: "f", gradedAt: new Date() }),
          },
        ]
      : [],
  );
  if (rows.length > 0) await tx.insert(answer).values(rows);
  return q.id;
}

/** Starts a user from scratch: no quizzes, draws nor tutoring sessions (the bank itself is untouched). */
export async function clearHistory(tx: Db, userId: string): Promise<void> {
  await tx.delete(quiz).where(eq(quiz.userId, userId));
  await tx.delete(exerciseDraw).where(eq(exerciseDraw.userId, userId));
  await tx.delete(tutoringSession).where(eq(tutoringSession.userId, userId));
}

/** The questions of a quiz, slot by slot. */
export async function quizQuestions(tx: Db, quizId: string) {
  return tx
    .select({ position: quizQuestion.position, question })
    .from(quizQuestion)
    .innerJoin(question, eq(question.id, quizQuestion.questionId))
    .where(eq(quizQuestion.quizId, quizId))
    .orderBy(asc(quizQuestion.position))
    .then((rows) => rows.map((r) => ({ position: r.position, ...r.question })));
}

/** The references of a quiz's questions. */
export async function quizReferences(tx: Db, quizId: string) {
  return tx
    .select({ reference })
    .from(reference)
    .innerJoin(quizQuestion, eq(quizQuestion.questionId, reference.questionId))
    .where(eq(quizQuestion.quizId, quizId))
    .then((rows) => rows.map((r) => r.reference));
}

/**
 * Makes the shared bank look empty: every question already in it becomes refused, so it is
 * neither served nor shown to the writer. Tests run against the dev branch, whose bank holds
 * real questions; the transaction of the test is rolled back, so they are never changed.
 */
export async function hideBank(tx: Db): Promise<void> {
  await tx.update(question).set({ status: "refused" }).where(ne(question.status, "refused"));
}
