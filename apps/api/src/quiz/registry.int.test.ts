import { eq } from "drizzle-orm";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createQuiz, createThrowawayAccount, inRolledBackTransaction, TEST_EMAIL, testAccountId, clearHistory } from "../../test/db.ts";
import { createTestApp } from "../../test/app.ts";
import { createTestIssuer } from "../../test/jwt.ts";
import { AUTH_ERRORS } from "../auth.ts";
import { sqlClient, type Db } from "../db/client.ts";
import { claudeUsage, quiz, userProfile } from "@terramath/db/schema";

/*
 * GET /api/quizzes against the real database (Neon dev branch), with the test account
 * dev@terramath.local. Each test runs in a rolled-back transaction.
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

async function getRegistry(tx: Db, sub: string) {
  const app = createTestApp(tx, issuer);
  const token = await issuer.sign(sub, { email: TEST_EMAIL });
  return app.request("/api/quizzes", { headers: { Authorization: `Bearer ${token}` } });
}

/** Starts the test account from an empty registry (inside the rolled-back transaction). */
async function resetTestAccount(tx: Db) {
  await clearHistory(tx, testUserId);
  await tx.insert(userProfile).values({ id: testUserId }).onConflictDoNothing();
}

describe("GET /api/quizzes", () => {
  it("returns the account's registry, newest first, with the right badges", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      const older = await createQuiz(tx, testUserId, "2026-12-01", [null, null, null]);
      const newer = await createQuiz(tx, testUserId, "2026-12-05", [
        { content: "ok", grade: "correct" },
        { content: "meh", grade: "partial" },
        { content: "not graded yet" },
      ]);

      const res = await getRegistry(tx, testUserId);

      expect(res.status).toBe(200);
      expect(await res.json()).toEqual([
        {
          id: newer,
          date: "2026-12-05",
          title: expect.any(String),
          slug: expect.any(String),
          status: "ready",
          domains: ["series", "groups", "topology"],
          badges: ["correct", "partial", "ungraded"],
          usage: null,
          fromBank: 0,
        },
        {
          id: older,
          date: "2026-12-01",
          title: expect.any(String),
          slug: expect.any(String),
          status: "ready",
          domains: ["series", "groups", "topology"],
          badges: ["empty", "empty", "empty"],
          usage: null,
          fromBank: 0,
        },
      ]);
    });
  });

  it("lists quizzes still generating or failed, without questions", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      const [failed] = await tx
        .insert(quiz)
        .values({ userId: testUserId, date: "2026-12-02", status: "failed", failure: "unverified" })
        .returning({ id: quiz.id });
      const [generating] = await tx
        .insert(quiz)
        .values({ userId: testUserId, date: "2026-12-03", status: "generating" })
        .returning({ id: quiz.id });

      const res = await getRegistry(tx, testUserId);

      expect(await res.json()).toEqual([
        { id: generating!.id, date: "2026-12-03", title: expect.any(String),
          slug: expect.any(String), status: "generating" },
        { id: failed!.id, date: "2026-12-02", title: expect.any(String),
          slug: expect.any(String), status: "failed", failure: "unverified", usage: null },
      ]);
    });
  });

  it("sums the usage of all Claude tasks of a quiz, cache tokens counted as input", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      const id = await createQuiz(tx, testUserId, "2026-12-05", [null, null, null]);
      const row = {
        userId: testUserId,
        quizId: id,
        purpose: "generation" as const,
        calls: 4,
        inputTokens: 1_000,
        outputTokens: 2_000,
        cacheReadTokens: 500,
        cacheWriteTokens: 0,
        webSearches: 3,
        costMicroUsd: 250_000,
      };
      await tx.insert(claudeUsage).values([row, { ...row, costMicroUsd: 170_000 }]);

      const res = await getRegistry(tx, testUserId);

      expect((await res.json())[0]).toMatchObject({
        id,
        badges: ["empty", "empty", "empty"],
        usage: { costUsd: 0.42, inputTokens: 3_000, outputTokens: 4_000, webSearches: 6 },
      });
    });
  });

  it("treats a blank answer as empty", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      await createQuiz(tx, testUserId, "2026-12-05", [{ content: "   " }, null, null]);

      const res = await getRegistry(tx, testUserId);

      expect((await res.json())[0].badges).toEqual(["empty", "empty", "empty"]);
    });
  });

  it("never shows another user's quizzes", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      const other = await createThrowawayAccount(tx, "other@terramath.test");
      await tx.insert(userProfile).values({ id: other });
      await createQuiz(tx, other, "2026-12-05", [null, null, null]);

      const res = await getRegistry(tx, testUserId);

      expect(await res.json()).toEqual([]);
    });
  });

  it("creates the app-side profile on a new account's first request", async () => {
    await inRolledBackTransaction(async (tx) => {
      const newcomer = await createThrowawayAccount(tx, "newcomer@terramath.test");
      expect(await tx.select().from(userProfile).where(eq(userProfile.id, newcomer))).toHaveLength(0);

      const res = await getRegistry(tx, newcomer);

      expect(res.status).toBe(200);
      expect(await res.json()).toEqual([]);
      expect(await tx.select().from(userProfile).where(eq(userProfile.id, newcomer))).toHaveLength(1);
    });
  });

  it("answers 401 when the Neon Auth account no longer exists (token still valid)", async () => {
    await inRolledBackTransaction(async (tx) => {
      const res = await getRegistry(tx, "00000000-0000-4000-8000-000000000000");

      expect(res.status).toBe(401);
      expect(await res.json()).toEqual({ error: AUTH_ERRORS.unknownAccount });
    });
  });
});
