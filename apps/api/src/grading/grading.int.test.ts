import { QUIZ_ERRORS } from "@lemmanade/shared";
import { and, eq } from "drizzle-orm";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { backgroundTasks, createTestApp, fakeGrader, testKeyring } from "../../test/app.ts";
import { createQuiz, createThrowawayAccount, inRolledBackTransaction, TEST_EMAIL, testAccountId, clearHistory } from "../../test/db.ts";
import { createTestIssuer } from "../../test/jwt.ts";
import type { AppDeps } from "../app.ts";
import { AnthropicKey } from "@lemmanade/domain/account";
import { DrizzleAnthropicKeyRepository } from "../infrastructure/account/anthropic-key-repository.ts";
import { sqlClient, type Db } from "../db/client.ts";
import { answer, claudeUsage, quiz, userProfile } from "../db/schema.ts";
import { ClaudeModule } from "@lemmanade/claude";
import { UsageMeter } from "@lemmanade/domain/account";
import { GenerationError, type AnswerGrader } from "@lemmanade/domain/quiz";
import { DrizzleGradingRepository } from "../infrastructure/quiz/grading-repository.ts";

/*
 * Grading through the API, against the real database (Neon dev branch), with a fake grader:
 * no call to Claude. Each test runs in a rolled-back transaction.
 */

const USER_KEY = "sk-ant-api03-grading-test-key-0123456789";
const GRADED = { grade: "partial", verdict: "Bonne idée, rang absent.", feedback: "Détail…" } as const;

let issuer: Awaited<ReturnType<typeof createTestIssuer>>;
let testUserId: string;

beforeAll(async () => {
  issuer = await createTestIssuer();
  testUserId = await testAccountId();
});

afterAll(async () => {
  await sqlClient.end();
});

/** The test account with one ready quiz, Q1 answered (ungraded), and unless told otherwise a key. */
async function setUp(tx: Db, { withKey = true } = {}) {
  await tx.insert(userProfile).values({ id: testUserId }).onConflictDoNothing();
  await clearHistory(tx, testUserId);
  if (withKey) await new DrizzleAnthropicKeyRepository(tx, testKeyring).save(testUserId, AnthropicKey.create(USER_KEY));
  return createQuiz(tx, testUserId, "2026-12-11", [{ content: "My attempt" }, null, null]);
}

async function call(tx: Db, method: string, path: string, overrides: Partial<AppDeps> = {}, body?: unknown) {
  const app = createTestApp(tx, issuer, overrides);
  const token = await issuer.sign(testUserId, { email: TEST_EMAIL });
  return app.request(`/api${path}`, {
    method,
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    ...(body !== undefined && { body: JSON.stringify(body) }),
  });
}

const stored = async (tx: Db, quizId: string, position = 1) =>
  (await tx.select().from(answer).where(and(eq(answer.quizId, quizId), eq(answer.position, position))))[0];

/** A grader that bills one call, then answers (or fails) as told. */
const billedGrader =
  (grade: AnswerGrader["grade"] = async () => GRADED) =>
  (_key: string, meter: UsageMeter) => {
    meter.record(ClaudeModule.priceCall({ model: "claude-opus-5-5", usage: { input_tokens: 1_000, output_tokens: 2_000 } }));
    return fakeGrader(grade);
  };

describe("POST /api/quizzes/:id/answers/:position/grading", () => {
  it("answers 202 with the answer being graded, then stores the correction and its cost", async () => {
    await inRolledBackTransaction(async (tx) => {
      const id = await setUp(tx);
      const background = backgroundTasks();
      const grade = vi.fn(async () => GRADED);
      const createGrader = vi.fn(billedGrader(grade));

      const res = await call(tx, "POST", `/quizzes/${id}/answers/1/grading`, {
        createGrader,
        runInBackground: background.runInBackground,
      });

      expect(res.status).toBe(202);
      expect((await res.json()).questions[0].answer).toMatchObject({ gradingStatus: "grading", grading: null });
      expect(createGrader).toHaveBeenCalledWith(USER_KEY, expect.any(UsageMeter));
      expect(grade).toHaveBeenCalledWith(
        expect.objectContaining({ statement: "Statement 1", solution: "Solution", answer: "My attempt" }),
      );

      await background.settle();

      expect(await stored(tx, id)).toMatchObject({ ...GRADED, gradingStatus: null, gradingFailure: null });
      expect(await tx.select().from(claudeUsage).where(eq(claudeUsage.quizId, id))).toMatchObject([
        { purpose: "grading", calls: 1, costMicroUsd: 44_000 },
      ]);
    });
  });

  it("stores an off-topic correction, and the quiz shows its grade", async () => {
    await inRolledBackTransaction(async (tx) => {
      const id = await setUp(tx);
      const background = backgroundTasks();
      const offTopic = { grade: "off_topic", verdict: "Hors sujet.", feedback: "Réponds à l'énoncé." } as const;

      await call(tx, "POST", `/quizzes/${id}/answers/1/grading`, {
        createGrader: billedGrader(async () => offTopic),
        runInBackground: background.runInBackground,
      });
      await background.settle();

      expect(await stored(tx, id)).toMatchObject({ ...offTopic, gradingStatus: null });
      const page = await (await call(tx, "GET", `/quizzes/${id}`)).json();
      expect(page.questions[0].answer.grading).toMatchObject({ grade: "off_topic", verdict: "Hors sujet." });
    });
  });

  it("drops the correction if the answer changed while it was running", async () => {
    await inRolledBackTransaction(async (tx) => {
      const id = await setUp(tx);
      const background = backgroundTasks();
      let release = () => {};
      const released = new Promise<void>((resolve) => (release = resolve));
      const held = () => fakeGrader(async () => (await released, GRADED));
      await call(tx, "POST", `/quizzes/${id}/answers/1/grading`, {
        createGrader: held,
        runInBackground: background.runInBackground,
      });

      // Saved while Claude grades the old text: the running correction no longer applies.
      const saved = await (await call(tx, "PUT", `/quizzes/${id}/answers/1`, {}, { content: "Better attempt" })).json();
      expect(saved.questions[0].answer).toMatchObject({ content: "Better attempt", gradingStatus: null });
      release();
      await background.settle();

      expect(await stored(tx, id)).toMatchObject({ content: "Better attempt", grade: null, gradingStatus: null });
    });
  });

  it("stores a failure with its reason, and lets the user start again", async () => {
    await inRolledBackTransaction(async (tx) => {
      const id = await setUp(tx);
      const failing = billedGrader(async () => {
        throw new GenerationError("refused");
      });

      await call(tx, "POST", `/quizzes/${id}/answers/1/grading`, { createGrader: failing });
      await vi.waitFor(async () => expect((await stored(tx, id))?.gradingStatus).toBe("failed"));
      expect(await stored(tx, id)).toMatchObject({ gradingFailure: "refused", grade: null });
      // The failed call was billed: its cost is kept.
      expect(await tx.select().from(claudeUsage).where(eq(claudeUsage.quizId, id))).toHaveLength(1);

      const background = backgroundTasks();
      const retry = await call(tx, "POST", `/quizzes/${id}/answers/1/grading`, { runInBackground: background.runInBackground });
      expect(retry.status).toBe(202);
      await background.settle();
      expect(await stored(tx, id)).toMatchObject({ grade: "partial", gradingStatus: null, gradingFailure: null });
    });
  });

  it("refuses to grade twice, twice at once, without an answer or without a key", async () => {
    await inRolledBackTransaction(async (tx) => {
      const id = await setUp(tx);
      const pending = backgroundTasks();
      const path = `/quizzes/${id}/answers/1/grading`;
      // The first correction is held until released, so the second request finds it running.
      let release = () => {};
      const released = new Promise<void>((resolve) => (release = resolve));
      const held = () => fakeGrader(async () => (await released, GRADED));

      await call(tx, "POST", path, { createGrader: held, runInBackground: pending.runInBackground });
      const twice = await call(tx, "POST", path);
      expect(twice.status).toBe(409);
      expect(await twice.json()).toEqual({ error: QUIZ_ERRORS.gradingInProgress });
      release();
      await pending.settle();

      const regrade = await call(tx, "POST", path);
      expect(regrade.status).toBe(409);
      expect(await regrade.json()).toEqual({ error: QUIZ_ERRORS.alreadyGraded });

      const unanswered = await call(tx, "POST", `/quizzes/${id}/answers/2/grading`);
      expect(unanswered.status).toBe(409);
      expect(await unanswered.json()).toEqual({ error: QUIZ_ERRORS.answerRequired });
    });

    await inRolledBackTransaction(async (tx) => {
      const id = await setUp(tx, { withKey: false });
      const res = await call(tx, "POST", `/quizzes/${id}/answers/1/grading`);
      expect(res.status).toBe(409);
      expect(await res.json()).toEqual({ error: QUIZ_ERRORS.keyRequired });
      expect(await stored(tx, id)).toMatchObject({ gradingStatus: null });
    });
  });

  it("answers 404 for another user's quiz or a question that doesn't exist", async () => {
    await inRolledBackTransaction(async (tx) => {
      await setUp(tx);
      const other = await createThrowawayAccount(tx, "other@lemmanade.test");
      await tx.insert(userProfile).values({ id: other });
      const theirs = await createQuiz(tx, other, "2026-12-11", [{ content: "Theirs" }, null, null]);

      expect((await call(tx, "POST", `/quizzes/${theirs}/answers/1/grading`)).status).toBe(404);
      expect((await call(tx, "POST", `/quizzes/${theirs}/answers/4/grading`)).status).toBe(404);
      expect(await stored(tx, theirs)).toMatchObject({ gradingStatus: null });
    });
  });
});

describe("GradingRepository.markInterrupted", () => {
  it("marks corrections left running by a previous process as interrupted", async () => {
    await inRolledBackTransaction(async (tx) => {
      const id = await setUp(tx);
      await tx.update(answer).set({ gradingStatus: "grading" }).where(eq(answer.quizId, id));

      expect(await new DrizzleGradingRepository(tx).markInterrupted()).toBeGreaterThanOrEqual(1);
      expect(await stored(tx, id)).toMatchObject({ gradingStatus: "failed", gradingFailure: "interrupted" });
    });
  });
});
