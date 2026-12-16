import { QUIZ_ERRORS } from "@terramath/sdk";
import { and, eq } from "drizzle-orm";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createTestApp } from "../../test/app.ts";
import { createQuiz, createThrowawayAccount, inRolledBackTransaction, TEST_EMAIL, testAccountId, clearHistory, quizQuestions } from "../../test/db.ts";
import { createTestIssuer } from "../../test/jwt.ts";
import { sqlClient, type Db } from "../db/client.ts";
import { answer, question, quiz, reference, userProfile } from "@terramath/db/schema";

/*
 * The quiz page routes against the real database (Neon dev branch), with the test account.
 * Each test runs in a rolled-back transaction.
 */

let issuer: Awaited<ReturnType<typeof createTestIssuer>>;
let testUserId: string;

beforeAll(async () => {
  issuer = await createTestIssuer();
  testUserId = await testAccountId();
});

afterAll(async () => {
  await sqlClient.end();
});

async function resetTestAccount(tx: Db) {
  await tx.insert(userProfile).values({ id: testUserId }).onConflictDoNothing();
  await clearHistory(tx, testUserId);
}

/** A ready quiz whose solutions are recognisable, with one reference on Q1. */
async function quizWithSecrets(tx: Db, answers: Parameters<typeof createQuiz>[3] = [null, null, null]) {
  const id = await createQuiz(tx, testUserId, "2026-12-11", answers);
  const slots = await quizQuestions(tx, id);
  for (const { position, id: questionId } of slots) {
    await tx
      .update(question)
      .set({ solution: `SECRET-SOLUTION-${position}`, explanation: `SECRET-PROOF-${position}` })
      .where(eq(question.id, questionId));
  }
  await tx.insert(reference).values({
    questionId: slots[0]!.id,
    title: "SECRET-REFERENCE",
    url: "https://fr.wikipedia.org/wiki/Lemme",
    source: "Wikipédia",
    scope: "question",
  });
  return id;
}

async function call(tx: Db, method: string, path: string, body?: unknown) {
  const app = createTestApp(tx, issuer);
  const token = await issuer.sign(testUserId, { email: TEST_EMAIL });
  return app.request(`/api${path}`, {
    method,
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    ...(body !== undefined && { body: JSON.stringify(body) }),
  });
}

describe("GET /api/quizzes/:id", () => {
  it("serves the questions with their solutions from the start, answered or not", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      const id = await quizWithSecrets(tx);

      const res = await call(tx, "GET", `/quizzes/${id}`);

      expect(res.status).toBe(200);
      const detail = await res.json();
      expect(detail.questions.map((q: { statement: string }) => q.statement)).toEqual([
        "Statement 1",
        "Statement 2",
        "Statement 3",
      ]);
      expect(detail.questions.map((q: { reveal: { solution: string } }) => q.reveal.solution)).toEqual([
        "SECRET-SOLUTION-1",
        "SECRET-SOLUTION-2",
        "SECRET-SOLUTION-3",
      ]);
    });
  });

  it("gives the solution, explanation and references beside the answer", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      const id = await quizWithSecrets(tx, [{ content: "My answer", grade: "correct" }, null, null]);

      const detail = await (await call(tx, "GET", `/quizzes/${id}`)).json();

      expect(detail.questions[0]).toMatchObject({
        answer: { content: "My answer", grading: { grade: "correct", verdict: "v", feedback: "f" } },
        reveal: {
          solution: "SECRET-SOLUTION-1",
          explanation: "SECRET-PROOF-1",
          references: [{ title: "SECRET-REFERENCE", scope: "question" }],
        },
      });
      expect(detail.questions[1]).toMatchObject({ answer: null, reveal: { solution: "SECRET-SOLUTION-2" } });
    });
  });

  it("answers 409 for a quiz without questions, 404 for another user's or a malformed id", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      const [generating] = await tx
        .insert(quiz)
        .values({ userId: testUserId, date: "2026-12-11", status: "generating" })
        .returning({ id: quiz.id });
      const other = await createThrowawayAccount(tx, "other@terramath.test");
      await tx.insert(userProfile).values({ id: other });
      const theirs = await createQuiz(tx, other, "2026-12-11", [null, null, null]);

      const notReady = await call(tx, "GET", `/quizzes/${generating!.id}`);
      expect(notReady.status).toBe(409);
      expect(await notReady.json()).toEqual({ error: QUIZ_ERRORS.notReady });
      expect((await call(tx, "GET", `/quizzes/${theirs}`)).status).toBe(404);
      expect((await call(tx, "GET", "/quizzes/nope")).status).toBe(404);
    });
  });
});

describe("GET /api/quizzes/by-slug/:slug", () => {
  /** The test account's answered quiz: its slug. */
  async function myQuiz(tx: Db) {
    await resetTestAccount(tx);
    const id = await createQuiz(tx, testUserId, "2026-12-11", [{ content: "MY-ANSWER", grade: "correct" }, null, null]);
    const [row] = await tx.select({ slug: quiz.slug }).from(quiz).where(eq(quiz.id, id));
    return { id, slug: row!.slug };
  }

  it("gives its owner the full page, with the id the answers go to", async () => {
    await inRolledBackTransaction(async (tx) => {
      const { id, slug } = await myQuiz(tx);
      const res = await call(tx, "GET", `/quizzes/by-slug/${slug}`);

      expect(res.status).toBe(200);
      const body = await res.json();
      expect(body).toMatchObject({ access: "owner", quiz: { id, slug, date: "2026-12-11" } });
      expect(body.quiz.questions[0].answer.content).toBe("MY-ANSWER");
    });
  });

  it("gives anyone else, with or without an account, the questions and solutions, never the answers", async () => {
    await inRolledBackTransaction(async (tx) => {
      const { slug } = await myQuiz(tx);
      const other = await createThrowawayAccount(tx, "other@terramath.test");
      await tx.insert(userProfile).values({ id: other });
      const app = createTestApp(tx, issuer);

      for (const headers of [{}, { Authorization: `Bearer ${await issuer.sign(other, { email: "other@terramath.test" })}` }]) {
        const res = await app.request(`/api/quizzes/by-slug/${slug}`, { headers });
        expect(res.status).toBe(200);
        const body = await res.json();
        expect(body.access).toBe("public");
        expect(Object.keys(body.quiz).sort()).toEqual(["date", "questions", "slug", "title"]);
        expect(Object.keys(body.quiz.questions[0]).sort()).toEqual(["domain", "id", "level", "position", "reveal", "statement"]);
        expect(JSON.stringify(body)).not.toMatch(/MY-ANSWER/);
      }
    });
  });

  it("answers 404 for an unknown slug", async () => {
    await inRolledBackTransaction(async (tx) => {
      expect((await call(tx, "GET", "/quizzes/by-slug/no-such-quiz-anywhere")).status).toBe(404);
    });
  });
});

describe("PUT /api/quizzes/:id/answers/:position", () => {
  it("saves a trimmed answer and answers with the quiz", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      const id = await quizWithSecrets(tx);

      const res = await call(tx, "PUT", `/quizzes/${id}/answers/2`, { content: "  $x = 1$  " });

      expect(res.status).toBe(200);
      const detail = await res.json();
      expect(detail.questions[1]).toMatchObject({
        answer: { content: "$x = 1$", grading: null },
      });
      expect(detail.questions[0].answer).toBeNull();
    });
  });

  it("drops the grading when the answer changes, keeps it when the same text is saved again", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      const id = await quizWithSecrets(tx, [{ content: "Graded", grade: "partial" }, null, null]);
      const [before] = await tx.select().from(answer).where(eq(answer.quizId, id));

      const same = await (await call(tx, "PUT", `/quizzes/${id}/answers/1`, { content: "Graded" })).json();
      expect(same.questions[0].answer).toMatchObject({
        grading: { grade: "partial" },
        updatedAt: before!.updatedAt.toISOString(),
      });

      const changed = await (await call(tx, "PUT", `/quizzes/${id}/answers/1`, { content: "Better" })).json();
      expect(changed.questions[0].answer).toMatchObject({ content: "Better", grading: null });
    });
  });

  it("refuses a blank or oversized answer", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      const id = await quizWithSecrets(tx);

      for (const content of ["   ", "x".repeat(20_001)]) {
        const res = await call(tx, "PUT", `/quizzes/${id}/answers/1`, { content });
        expect(res.status).toBe(400);
        expect(await res.json()).toEqual({ error: QUIZ_ERRORS.invalidAnswer });
      }
      expect(await tx.select().from(answer).where(eq(answer.quizId, id))).toHaveLength(0);
    });
  });

  it("answers 404 for a question that doesn't exist or another user's quiz", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      const id = await quizWithSecrets(tx);
      const other = await createThrowawayAccount(tx, "other@terramath.test");
      await tx.insert(userProfile).values({ id: other });
      const theirs = await createQuiz(tx, other, "2026-12-11", [null, null, null]);

      expect((await call(tx, "PUT", `/quizzes/${id}/answers/4`, { content: "x" })).status).toBe(404);
      expect((await call(tx, "PUT", `/quizzes/${theirs}/answers/1`, { content: "x" })).status).toBe(404);
      expect(await tx.select().from(answer).where(eq(answer.quizId, theirs))).toHaveLength(0);
    });
  });
});
