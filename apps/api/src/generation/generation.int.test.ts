import { DOMAINS, QUIZ_ERRORS } from "@lemmanade/shared";
import { and, eq, inArray } from "drizzle-orm";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { backgroundTasks, createTestApp, fakeSteps, testKeyring } from "../../test/app.ts";
import { createQuiz, createThrowawayAccount, inRolledBackTransaction, TEST_EMAIL, testAccountId, clearHistory, quizQuestions, quizReferences } from "../../test/db.ts";
import { createTestIssuer } from "../../test/jwt.ts";
import type { AppDeps } from "../app.ts";
import { saveAnthropicKey } from "../byok/repository.ts";
import { sqlClient, type Db } from "../db/client.ts";
import { claudeUsage, questionSeen, quiz, userProfile } from "../db/schema.ts";
import { addToBank, fillSlots } from "../quiz/bank.ts";
import { UsageMeter } from "../usage/meter.ts";
import { markInterruptedGenerations } from "./runner.ts";

/*
 * Quiz generation through the API, against the real database (Neon dev branch), with fake
 * generation steps: no call to Claude. Each test runs in a rolled-back transaction.
 */

const USER_KEY = "sk-ant-api03-generation-test-key-0123456789";

let issuer: Awaited<ReturnType<typeof createTestIssuer>>;
let testUserId: string;

beforeAll(async () => {
  issuer = await createTestIssuer();
  testUserId = await testAccountId();
});

afterAll(async () => {
  await sqlClient.end();
});

/** The test account with an empty registry and, unless told otherwise, a saved key. */
async function resetTestAccount(tx: Db, { withKey = true } = {}) {
  await tx.insert(userProfile).values({ id: testUserId }).onConflictDoNothing();
  await clearHistory(tx, testUserId);
  if (withKey) await saveAnthropicKey(tx, testKeyring, testUserId, USER_KEY);
}

async function call(tx: Db, method: string, path: string, overrides: Partial<AppDeps> = {}, sub = testUserId) {
  const app = createTestApp(tx, issuer, overrides);
  const token = await issuer.sign(sub, { email: TEST_EMAIL });
  return app.request(`/api${path}`, { method, headers: { Authorization: `Bearer ${token}` } });
}

describe("POST /api/quizzes", () => {
  it("answers 202 with a quiz generating, then stores the questions and marks it ready", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      const background = backgroundTasks();
      const createSteps = vi.fn(() => fakeSteps());

      const res = await call(tx, "POST", "/quizzes", { createSteps, runInBackground: background.runInBackground });

      expect(res.status).toBe(202);
      const created = await res.json();
      expect(created).toMatchObject({ status: "generating" });
      // Claude is called with the user's own key, decrypted for the occasion.
      expect(createSteps).toHaveBeenCalledWith(USER_KEY, expect.any(UsageMeter));

      await background.settle();

      const [stored] = await tx.select().from(quiz).where(eq(quiz.id, created.id));
      expect(stored).toMatchObject({ status: "ready", failure: null });
      const questions = await quizQuestions(tx, created.id);
      expect(questions.map((q) => q.level)).toEqual(["L1-L2", "L3", "M1"]);
      expect(new Set(questions.map((q) => q.domain)).size).toBe(3);
      expect(await quizReferences(tx, created.id)).toHaveLength(3);
    });
  });

  it("refuses without a saved Anthropic key, and creates nothing", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx, { withKey: false });

      const res = await call(tx, "POST", "/quizzes");

      expect(res.status).toBe(409);
      expect(await res.json()).toEqual({ error: QUIZ_ERRORS.keyRequired });
      expect(await tx.select().from(quiz).where(eq(quiz.userId, testUserId))).toHaveLength(0);
    });
  });

  it("refuses a second generation while one is running", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      const background = backgroundTasks();
      await call(tx, "POST", "/quizzes", { runInBackground: background.runInBackground });

      const res = await call(tx, "POST", "/quizzes", { runInBackground: background.runInBackground });

      expect(res.status).toBe(409);
      expect(await res.json()).toEqual({ error: QUIZ_ERRORS.generationInProgress });
      await background.settle();
    });
  });

  it("stores the failure reason when the generation fails", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      const background = backgroundTasks();
      const createSteps = () => fakeSteps({ check: async () => ({ agrees: false, issue: "Wrong." }) });

      const res = await call(tx, "POST", "/quizzes", { createSteps, runInBackground: background.runInBackground });
      await background.settle();

      const [stored] = await tx.select().from(quiz).where(eq(quiz.id, (await res.json()).id));
      expect(stored).toMatchObject({ status: "failed", failure: "unverified" });
      expect(await quizQuestions(tx, stored!.id)).toHaveLength(0);
    });
  });

  it("does not reuse the domains of earlier quizzes while others remain unused", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      await createQuiz(tx, testUserId, "2026-12-01", [null, null, null]); // series, groups, topology
      const background = backgroundTasks();

      const res = await call(tx, "POST", "/quizzes", { runInBackground: background.runInBackground });
      await background.settle();

      const domains = await quizQuestions(tx, (await res.json()).id);
      expect(domains.map((d) => d.domain)).not.toContain("series");
      expect(domains.map((d) => d.domain)).not.toContain("groups");
      expect(domains.map((d) => d.domain)).not.toContain("topology");
    });
  });

  it("reuses the least recently used domains once all are used, with their past statements", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      // Five old quizzes cover the 15 domains; the first one (oldest) holds DOMAINS[0..2].
      for (let i = 0; i < 5; i++) {
        const [old] = await tx
          .insert(quiz)
          .values({ userId: testUserId, date: "2026-12-01", createdAt: new Date(Date.UTC(2026, 11, 1, i)) })
          .returning({ id: quiz.id });
        const ids = await addToBank(
          tx,
          DOMAINS.slice(3 * i, 3 * i + 3).map((domain) => ({
            domain,
            level: "L3" as const,
            statement: `Old ${domain}`,
            solution: "S",
            explanation: "E",
          })),
        );
        await fillSlots(tx, testUserId, old!.id, ids);
        // Inside one transaction now() never moves: date each sighting like its quiz.
        await tx
          .update(questionSeen)
          .set({ seenAt: new Date(Date.UTC(2026, 11, 1, i)) })
          .where(and(eq(questionSeen.userId, testUserId), inArray(questionSeen.questionId, ids)));
      }
      const avoided = new Map<string, readonly string[]>();
      const background = backgroundTasks();
      const createSteps = () =>
        fakeSteps({
          write: async (slot, avoid) => {
            avoided.set(slot.domain, avoid);
            return { statement: `New ${slot.domain}`, solution: "S", explanation: "E" };
          },
        });

      await call(tx, "POST", "/quizzes", { createSteps, runInBackground: background.runInBackground });
      await background.settle();

      const oldest = DOMAINS.slice(0, 3);
      expect([...avoided.keys()].sort()).toEqual([...oldest].sort());
      for (const domain of oldest) expect(avoided.get(domain)).toEqual([`Old ${domain}`]);
    });
  });
});

describe("usage of a generation", () => {
  /** Fake steps that report one Opus 5.5 call: 1,000 tokens in, 2,000 out = 44,000 µ$. */
  const billedSteps =
    (overrides: Parameters<typeof fakeSteps>[0] = {}) =>
    (_key: string, meter: UsageMeter) => {
      meter.record({ model: "claude-opus-5-5", usage: { input_tokens: 1_000, output_tokens: 2_000 } });
      return fakeSteps(overrides);
    };

  it("is recorded with the quiz, at the prices of the day", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      const background = backgroundTasks();

      const res = await call(tx, "POST", "/quizzes", { createSteps: billedSteps(), runInBackground: background.runInBackground });
      await background.settle();

      const id = (await res.json()).id;
      expect(await tx.select().from(claudeUsage).where(eq(claudeUsage.quizId, id))).toMatchObject([
        { userId: testUserId, purpose: "generation", calls: 1, inputTokens: 1_000, outputTokens: 2_000, costMicroUsd: 44_000 },
      ]);
    });
  });

  it("is recorded for a failed generation too, and outlives the removal of the quiz", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      const background = backgroundTasks();
      const createSteps = billedSteps({ check: async () => ({ agrees: false, issue: "Wrong." }) });

      const res = await call(tx, "POST", "/quizzes", { createSteps, runInBackground: background.runInBackground });
      await background.settle();
      const id = (await res.json()).id;
      expect(await tx.select().from(claudeUsage).where(eq(claudeUsage.quizId, id))).toHaveLength(1);

      expect((await call(tx, "DELETE", `/quizzes/${id}`)).status).toBe(204);

      expect(await tx.select().from(claudeUsage).where(eq(claudeUsage.userId, testUserId))).toMatchObject([
        { quizId: null, costMicroUsd: 44_000 },
      ]);
    });
  });
});

describe("DELETE /api/quizzes/:id", () => {
  async function insertQuiz(tx: Db, userId: string, status: "failed" | "generating") {
    const [row] = await tx
      .insert(quiz)
      .values({ userId, date: "2026-12-11", status, ...(status === "failed" && { failure: "unavailable" as const }) })
      .returning({ id: quiz.id });
    return row!.id;
  }

  it("removes a failed quiz", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      const id = await insertQuiz(tx, testUserId, "failed");

      const res = await call(tx, "DELETE", `/quizzes/${id}`);

      expect(res.status).toBe(204);
      expect(await tx.select().from(quiz).where(eq(quiz.id, id))).toHaveLength(0);
    });
  });

  it("refuses to remove a quiz with questions", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      const id = await createQuiz(tx, testUserId, "2026-12-01", [null, null, null]);

      const res = await call(tx, "DELETE", `/quizzes/${id}`);

      expect(res.status).toBe(409);
      expect(await res.json()).toEqual({ error: QUIZ_ERRORS.notRemovable });
    });
  });

  it("answers 404 for another user's quiz, and for a malformed id", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      const other = await createThrowawayAccount(tx, "other@lemmanade.test");
      await tx.insert(userProfile).values({ id: other });
      const id = await insertQuiz(tx, other, "failed");

      expect((await call(tx, "DELETE", `/quizzes/${id}`)).status).toBe(404);
      expect((await call(tx, "DELETE", "/quizzes/not-a-uuid")).status).toBe(404);
      expect(await tx.select().from(quiz).where(eq(quiz.id, id))).toHaveLength(1);
    });
  });
});

describe("markInterruptedGenerations", () => {
  it("fails the quizzes left generating by a previous process", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      const [left] = await tx
        .insert(quiz)
        .values({ userId: testUserId, date: "2026-12-11", status: "generating" })
        .returning({ id: quiz.id });

      expect(await markInterruptedGenerations(tx)).toBeGreaterThanOrEqual(1);
      const [stored] = await tx.select().from(quiz).where(eq(quiz.id, left!.id));
      expect(stored).toMatchObject({ status: "failed", failure: "interrupted" });
    });
  });
});
