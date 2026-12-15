import { DOMAINS, QUIZ_ERRORS, type Domain, type Level, type QuestionStatus } from "@terramath/sdk";
import { and, eq, inArray } from "drizzle-orm";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { backgroundTasks, createTestApp, fakeWriter, testKeyring } from "../../test/app.ts";
import { createQuiz, createThrowawayAccount, inRolledBackTransaction, TEST_EMAIL, testAccountId, clearHistory, hideBank, quizQuestions, quizReferences } from "../../test/db.ts";
import { createTestIssuer } from "../../test/jwt.ts";
import type { AppDeps } from "../app.ts";
import { AnthropicKey } from "@terramath/domain/account";
import { DrizzleAnthropicKeyRepository } from "../infrastructure/account/anthropic-key-repository.ts";
import { sqlClient, type Db } from "../db/client.ts";
import { claudeUsage, question, questionSeen, quiz, userProfile } from "../db/schema.ts";
import { addToBank, fillSlots, markSeen } from "../quiz/bank.ts";
import type { Slot } from "@terramath/domain/quiz";
import { ClaudeModule } from "@terramath/claude";
import { UsageMeter } from "@terramath/domain/account";
import { DrizzleGenerationRepository } from "../infrastructure/quiz/generation-repository.ts";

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

/**
 * The test account with an empty registry, an empty-looking bank and, unless told otherwise,
 * a saved key.
 */
async function resetTestAccount(tx: Db, { withKey = true } = {}) {
  await tx.insert(userProfile).values({ id: testUserId }).onConflictDoNothing();
  await clearHistory(tx, testUserId);
  await hideBank(tx, testUserId);
  if (withKey) await new DrizzleAnthropicKeyRepository(tx, testKeyring).save(testUserId, AnthropicKey.create(USER_KEY));
}

/**
 * Adds one question to the bank, unseen by the test account. Dated in the past: inside one
 * transaction now() never moves, and a bank question is one that existed before its quiz.
 */
async function bankQuestion(
  tx: Db,
  level: Level,
  domain: Domain,
  statement = `Bank ${level} ${domain}`,
  status: QuestionStatus = "verified",
) {
  const [id] = await addToBank(tx, [{ level, domain, statement, solution: "S", explanation: "E" }], status);
  await tx.update(question).set({ createdAt: new Date("2026-01-01T00:00:00Z") }).where(eq(question.id, id!));
  return id!;
}

/** Which of these questions the test account has seen. */
async function seenAmong(tx: Db, ids: string[]) {
  const rows = await tx
    .select({ id: questionSeen.questionId })
    .from(questionSeen)
    .where(and(eq(questionSeen.userId, testUserId), inArray(questionSeen.questionId, ids)));
  return rows.map((r) => r.id).sort();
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
      const createWriter = vi.fn(() => fakeWriter());

      const res = await call(tx, "POST", "/quizzes", { createWriter, runInBackground: background.runInBackground });

      expect(res.status).toBe(202);
      const created = await res.json();
      expect(created).toMatchObject({ status: "generating" });
      // Claude is called with the user's own key, decrypted for the occasion.
      expect(createWriter).toHaveBeenCalledWith(USER_KEY, expect.any(UsageMeter));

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
      // The first generation stays running until the end of the test.
      let release = () => {};
      const released = new Promise<void>((resolve) => (release = resolve));
      const held = () =>
        fakeWriter({
          write: async (slot) => {
            await released;
            return { statement: `Held ${slot.domain}`, solution: "S", explanation: "E" };
          },
        });
      await call(tx, "POST", "/quizzes", { createWriter: held, runInBackground: background.runInBackground });
      // Even a quiz the bank could serve at once must wait.
      await bankQuestion(tx, "L1-L2", "series");
      await bankQuestion(tx, "L3", "groups");
      await bankQuestion(tx, "M1", "topology");

      const res = await call(tx, "POST", "/quizzes", { runInBackground: background.runInBackground });

      expect(res.status).toBe(409);
      expect(await res.json()).toEqual({ error: QUIZ_ERRORS.generationInProgress });
      release();
      await background.settle();
    });
  });

  it("stores the failure reason when the generation fails", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      const background = backgroundTasks();
      const createWriter = () => fakeWriter({ check: async () => ({ agrees: false, issue: "Wrong." }) });

      const res = await call(tx, "POST", "/quizzes", { createWriter, runInBackground: background.runInBackground });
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
          "verified",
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
      const createWriter = () =>
        fakeWriter({
          write: async (slot, avoid) => {
            avoided.set(slot.domain, avoid);
            return { statement: `New ${slot.domain}`, solution: "S", explanation: "E" };
          },
        });

      await call(tx, "POST", "/quizzes", { createWriter, runInBackground: background.runInBackground });
      await background.settle();

      const oldest = DOMAINS.slice(0, 3);
      expect([...avoided.keys()].sort()).toEqual([...oldest].sort());
      // The most recently seen statement comes first (the hidden bank may add older ones after it).
      for (const domain of oldest) expect(avoided.get(domain)?.[0]).toBe(`Old ${domain}`);
    });
  });
});

describe("composing a quiz from the bank", () => {
  it("serves a quiz entirely from the bank: 201, ready at once, without Claude and without cost", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      const ids = [
        await bankQuestion(tx, "L1-L2", "series"),
        await bankQuestion(tx, "L3", "groups"),
        await bankQuestion(tx, "M1", "topology"),
      ];
      const background = backgroundTasks();
      const createWriter = vi.fn(() => fakeWriter());

      const res = await call(tx, "POST", "/quizzes", { createWriter, runInBackground: background.runInBackground });

      expect(res.status).toBe(201);
      const created = await res.json();
      expect(created).toMatchObject({
        status: "ready",
        domains: ["series", "groups", "topology"],
        usage: null,
        fromBank: 3,
      });
      expect(createWriter).not.toHaveBeenCalled();
      expect((await quizQuestions(tx, created.id)).map((q) => q.id)).toEqual(ids);
      expect(await seenAmong(tx, ids)).toEqual([...ids].sort());
      expect(await tx.select().from(claudeUsage).where(eq(claudeUsage.quizId, created.id))).toHaveLength(0);
    });
  });

  it("never serves a question that is not verified: pending and refused ones stay in the bank", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      const verified = await bankQuestion(tx, "L1-L2", "series");
      const pending = await bankQuestion(tx, "L3", "groups", "Pending question", "pending");
      const refused = await bankQuestion(tx, "M1", "topology", "Refused question", "refused");
      const background = backgroundTasks();

      const res = await call(tx, "POST", "/quizzes", {
        createWriter: () => fakeWriter(),
        runInBackground: background.runInBackground,
      });

      // Two levels have nothing verified: they are left to the generation.
      expect(res.status).toBe(202);
      const created = await res.json();
      expect((await quizQuestions(tx, created.id)).map((q) => q.id)).toEqual([verified]);
      await background.settle();
      const served = (await quizQuestions(tx, created.id)).map((q) => q.id);
      expect(served).not.toContain(pending);
      expect(served).not.toContain(refused);
      expect(await seenAmong(tx, [pending, refused])).toEqual([]);
    });
  });

  it("takes what the bank holds and generates only the missing levels, in other domains", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      const fromBank = await bankQuestion(tx, "L3", "series");
      const written: Slot[] = [];
      const background = backgroundTasks();
      const createWriter = () =>
        fakeWriter({
          write: async (slot) => {
            written.push(slot);
            return { statement: `New ${slot.domain}`, solution: "S", explanation: "E" };
          },
        });

      const res = await call(tx, "POST", "/quizzes", { createWriter, runInBackground: background.runInBackground });
      expect(res.status).toBe(202);
      await background.settle();

      expect(written.map((s) => s.level).sort()).toEqual(["L1-L2", "M1"]);
      expect(written.map((s) => s.domain)).not.toContain("series");
      const id = (await res.json()).id;
      const [stored] = await tx.select().from(quiz).where(eq(quiz.id, id));
      expect(stored).toMatchObject({ status: "ready" });
      const questions = await quizQuestions(tx, id);
      expect(questions.map((q) => q.level)).toEqual(["L1-L2", "L3", "M1"]);
      expect(questions[1]!.id).toBe(fromBank);
      expect(new Set(questions.map((q) => q.domain)).size).toBe(3);
      expect(await seenAmong(tx, questions.map((q) => q.id))).toHaveLength(3);
      const [summary] = (await (await call(tx, "GET", "/quizzes")).json()) as { fromBank: number }[];
      expect(summary).toMatchObject({ id, fromBank: 1 });
    });
  });

  it("never serves a question the user has already seen", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      const seen = await bankQuestion(tx, "L1-L2", "series");
      await bankQuestion(tx, "L3", "groups");
      await bankQuestion(tx, "M1", "topology");
      await markSeen(tx, testUserId, [seen]);
      const written: Slot[] = [];
      const background = backgroundTasks();
      const createWriter = () =>
        fakeWriter({
          write: async (slot) => {
            written.push(slot);
            return { statement: `New ${slot.domain}`, solution: "S", explanation: "E" };
          },
        });

      const res = await call(tx, "POST", "/quizzes", { createWriter, runInBackground: background.runInBackground });
      await background.settle();

      expect(res.status).toBe(202);
      expect(written.map((s) => s.level)).toEqual(["L1-L2"]);
      expect((await quizQuestions(tx, (await res.json()).id)).map((q) => q.id)).not.toContain(seen);
    });
  });

  it("never gives the same question twice: the next quiz is generated once the bank is used up", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      await bankQuestion(tx, "L1-L2", "series");
      await bankQuestion(tx, "L3", "groups");
      await bankQuestion(tx, "M1", "topology");
      const background = backgroundTasks();

      const first = await call(tx, "POST", "/quizzes", { runInBackground: background.runInBackground });
      const second = await call(tx, "POST", "/quizzes", { runInBackground: background.runInBackground });
      await background.settle();

      expect([first.status, second.status]).toEqual([201, 202]);
      const firstIds = (await quizQuestions(tx, (await first.json()).id)).map((q) => q.id);
      const secondIds = (await quizQuestions(tx, (await second.json()).id)).map((q) => q.id);
      expect(secondIds).toHaveLength(3);
      expect(secondIds.filter((id) => firstIds.includes(id))).toEqual([]);
    });
  });

  it("lets the other levels finish after a failure, keeps them in the bank and serves them to the next quiz", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      const background = backgroundTasks();
      // M1 is rejected at once; the two other levels only finish afterwards.
      const failingM1 = () =>
        fakeWriter({
          check: async (slot) => {
            if (slot.level === "M1") return { agrees: false, issue: "Wrong." };
            await new Promise((resolve) => setTimeout(resolve, 5));
            return { agrees: true };
          },
        });

      const failed = await call(tx, "POST", "/quizzes", { createWriter: failingM1, runInBackground: background.runInBackground });
      await background.settle();

      const failedId = (await failed.json()).id;
      const [stored] = await tx.select().from(quiz).where(eq(quiz.id, failedId));
      expect(stored).toMatchObject({ status: "failed", failure: "unverified" });
      expect(await quizQuestions(tx, failedId)).toHaveLength(0);
      const kept = await tx
        .select({ id: question.id, level: question.level })
        .from(question)
        .where(inArray(question.statement, DOMAINS.map((d) => `Statement (${d})`)));
      expect(kept.map((q) => q.level).sort()).toEqual(["L1-L2", "L3"]);
      expect(await seenAmong(tx, kept.map((q) => q.id))).toEqual([]);

      const written: Slot[] = [];
      const createWriter = () =>
        fakeWriter({
          write: async (slot) => {
            written.push(slot);
            return { statement: `New ${slot.domain}`, solution: "S", explanation: "E" };
          },
        });
      const next = await call(tx, "POST", "/quizzes", { createWriter, runInBackground: background.runInBackground });
      await background.settle();

      expect(written.map((s) => s.level)).toEqual(["M1"]);
      const nextIds = (await quizQuestions(tx, (await next.json()).id)).map((q) => q.id);
      expect(nextIds).toEqual(expect.arrayContaining(kept.map((q) => q.id)));
    });
  });

  it("leaves the bank questions of a failed quiz unseen, free to be served again", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      const fromBank = await bankQuestion(tx, "L3", "series");
      const background = backgroundTasks();
      const createWriter = () => fakeWriter({ check: async () => ({ agrees: false, issue: "Wrong." }) });

      await call(tx, "POST", "/quizzes", { createWriter, runInBackground: background.runInBackground });
      await background.settle();

      expect(await seenAmong(tx, [fromBank])).toEqual([]);
    });
  });
});

describe("usage of a generation", () => {
  /** Fake steps that report one Opus 5.5 call: 1,000 tokens in, 2,000 out = 44,000 µ$. */
  const billedSteps =
    (overrides: Parameters<typeof fakeWriter>[0] = {}) =>
    (_key: string, meter: UsageMeter) => {
      meter.record(ClaudeModule.priceCall({ model: "claude-opus-5-5", usage: { input_tokens: 1_000, output_tokens: 2_000 } }));
      return fakeWriter(overrides);
    };

  it("is recorded with the quiz, at the prices of the day", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      const background = backgroundTasks();

      const res = await call(tx, "POST", "/quizzes", { createWriter: billedSteps(), runInBackground: background.runInBackground });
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
      const createWriter = billedSteps({ check: async () => ({ agrees: false, issue: "Wrong." }) });

      const res = await call(tx, "POST", "/quizzes", { createWriter, runInBackground: background.runInBackground });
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
      const other = await createThrowawayAccount(tx, "other@terramath.test");
      await tx.insert(userProfile).values({ id: other });
      const id = await insertQuiz(tx, other, "failed");

      expect((await call(tx, "DELETE", `/quizzes/${id}`)).status).toBe(404);
      expect((await call(tx, "DELETE", "/quizzes/not-a-uuid")).status).toBe(404);
      expect(await tx.select().from(quiz).where(eq(quiz.id, id))).toHaveLength(1);
    });
  });
});

describe("GenerationRepository.markInterrupted", () => {
  it("fails the quizzes left generating by a previous process", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      const [left] = await tx
        .insert(quiz)
        .values({ userId: testUserId, date: "2026-12-11", status: "generating" })
        .returning({ id: quiz.id });

      expect(await new DrizzleGenerationRepository(tx).markInterrupted()).toBeGreaterThanOrEqual(1);
      const [stored] = await tx.select().from(quiz).where(eq(quiz.id, left!.id));
      expect(stored).toMatchObject({ status: "failed", failure: "interrupted" });
    });
  });
});
