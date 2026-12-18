import { DOMAINS, QUIZ_ERRORS, type Domain, type Level, type QuestionStatus } from "@terramath/sdk";
import { eq, inArray } from "drizzle-orm";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { backgroundTasks, createTestApp, fakeWriter, testKeyring } from "../../test/app.ts";
import { createQuiz, createThrowawayAccount, inRolledBackTransaction, TEST_EMAIL, testAccountId, clearHistory, hideBank, quizQuestions, quizReferences } from "../../test/db.ts";
import { createTestIssuer } from "../../test/jwt.ts";
import type { AppDeps } from "../app.ts";
import { AnthropicKey } from "@terramath/domain/account";
import { DrizzleAnthropicKeyRepository } from "@terramath/db/account";
import { sqlClient, type Db } from "../db/client.ts";
import { claudeUsage, question, quiz, student, userProfile } from "@terramath/db/schema";
import { addToBank } from "@terramath/db/quiz";
import type { Slot } from "@terramath/domain/quiz";
import { ClaudeModule } from "@terramath/claude";
import { UsageMeter } from "@terramath/domain/account";
import { DrizzleGenerationRepository } from "@terramath/db/quiz";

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
 * The test account with an empty registry, an empty-looking bank, no level nor favourite domain
 * (a quiz without criteria then draws from everything) and, unless told otherwise, a saved key.
 */
async function resetTestAccount(tx: Db, { withKey = true } = {}) {
  await tx.insert(userProfile).values({ id: testUserId }).onConflictDoNothing();
  await tx
    .insert(student)
    .values({ id: testUserId })
    .onConflictDoUpdate({ target: student.id, set: { level: null, favouriteDomains: [] } });
  await clearHistory(tx, testUserId);
  await hideBank(tx);
  if (withKey) await new DrizzleAnthropicKeyRepository(tx, testKeyring).save(testUserId, AnthropicKey.create(USER_KEY));
}

/**
 * Adds one question to the bank. Dated in the past: inside one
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

async function call(tx: Db, method: string, path: string, overrides: Partial<AppDeps> = {}, body?: unknown) {
  const app = createTestApp(tx, issuer, overrides);
  const token = await issuer.sign(testUserId, { email: TEST_EMAIL });
  const headers = { Authorization: `Bearer ${token}`, ...(body !== undefined && { "Content-Type": "application/json" }) };
  return app.request(`/api${path}`, { method, headers, ...(body !== undefined && { body: JSON.stringify(body) }) });
}

/** A writer that records the slots it is given, each statement unique. */
function recordingWriter(written: Slot[]) {
  return () =>
    fakeWriter({
      write: async (slot) => {
        written.push(slot);
        return { statement: `New ${slot.domain} ${slot.level} ${written.length}`, solution: "S", explanation: "E" };
      },
    });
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
      expect(questions).toHaveLength(3);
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

  it("shows the writer what the bank already holds for its slot, newest first, refused questions left out", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      // Nothing verified, so the three questions are generated; L3 questions wait in two domains.
      for (const domain of ["groups", "series"] as const) {
        const older = await bankQuestion(tx, "L3", domain, `Older ${domain}`, "pending");
        await tx.update(question).set({ createdAt: new Date("2025-01-01T00:00:00Z") }).where(eq(question.id, older));
        await bankQuestion(tx, "L3", domain, `Newer ${domain}`, "pending");
        await bankQuestion(tx, "L3", domain, `Refused ${domain}`, "refused");
      }
      const avoided: { slot: Slot; avoid: readonly string[] }[] = [];
      const background = backgroundTasks();
      const createWriter = () =>
        fakeWriter({
          write: async (slot, avoid) => {
            avoided.push({ slot, avoid });
            return { statement: `New ${slot.domain} ${avoided.length}`, solution: "S", explanation: "E" };
          },
        });

      const criteria = { domains: ["groups", "series", "topology"], levels: ["L3"] };
      await call(tx, "POST", "/quizzes", { createWriter, runInBackground: background.runInBackground }, criteria);
      await background.settle();

      const avoidOf = (domain: Domain) => avoided.find((a) => a.slot.domain === domain)!.avoid;
      expect(avoidOf("groups")).toEqual(["Newer groups", "Older groups"]);
      expect(avoidOf("series")).toEqual(["Newer series", "Older series"]);
      // The bank holds nothing for topology.
      expect(avoidOf("topology")).toEqual([]);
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
      expect(created).toMatchObject({ status: "ready", usage: null, fromBank: 3 });
      expect([...created.domains].sort()).toEqual(["groups", "series", "topology"]);
      expect(createWriter).not.toHaveBeenCalled();
      expect((await quizQuestions(tx, created.id)).map((q) => q.id).sort()).toEqual([...ids].sort());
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

      // Only one verified question: the two others are left to the generation.
      expect(res.status).toBe(202);
      const created = await res.json();
      expect((await quizQuestions(tx, created.id)).map((q) => q.id)).toEqual([verified]);
      await background.settle();
      const served = (await quizQuestions(tx, created.id)).map((q) => q.id);
      expect(served).not.toContain(pending);
      expect(served).not.toContain(refused);
    });
  });

  it("takes what the bank holds first and generates only the rest, in other domains", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      const fromBank = await bankQuestion(tx, "L3", "series");
      const written: Slot[] = [];
      const background = backgroundTasks();

      const res = await call(tx, "POST", "/quizzes", { createWriter: recordingWriter(written), runInBackground: background.runInBackground });
      expect(res.status).toBe(202);
      await background.settle();

      expect(written).toHaveLength(2);
      expect(written.map((s) => s.domain)).not.toContain("series");
      const id = (await res.json()).id;
      const [stored] = await tx.select().from(quiz).where(eq(quiz.id, id));
      expect(stored).toMatchObject({ status: "ready" });
      const questions = await quizQuestions(tx, id);
      expect(questions).toHaveLength(3);
      expect(questions[0]!.id).toBe(fromBank);
      expect(new Set(questions.map((q) => q.domain)).size).toBe(3);
      const [summary] = (await (await call(tx, "GET", "/quizzes")).json()) as { fromBank: number }[];
      expect(summary).toMatchObject({ id, fromBank: 1 });
    });
  });

  it("serves the same questions again: the bank is never used up", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      const ids = [
        await bankQuestion(tx, "L1-L2", "series"),
        await bankQuestion(tx, "L3", "groups"),
        await bankQuestion(tx, "M1", "topology"),
      ];
      const background = backgroundTasks();
      const createWriter = vi.fn(() => fakeWriter());

      const first = await call(tx, "POST", "/quizzes", { createWriter, runInBackground: background.runInBackground });
      const second = await call(tx, "POST", "/quizzes", { createWriter, runInBackground: background.runInBackground });

      expect([first.status, second.status]).toEqual([201, 201]);
      expect(createWriter).not.toHaveBeenCalled();
      const served = async (res: Response) => (await quizQuestions(tx, (await res.json()).id)).map((q) => q.id).sort();
      expect(await served(first)).toEqual([...ids].sort());
      expect(await served(second)).toEqual([...ids].sort());
    });
  });

  it("lets the other questions finish after a failure, keeps them in the bank and serves them to the next quiz", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      const background = backgroundTasks();
      const criteria = { domains: ["groups", "series", "topology"], levels: ["L3"] };
      // Topology is rejected at once; the two other questions only finish afterwards.
      const failingTopology = () =>
        fakeWriter({
          check: async (slot) => {
            if (slot.domain === "topology") return { agrees: false, issue: "Wrong." };
            await new Promise((resolve) => setTimeout(resolve, 5));
            return { agrees: true };
          },
        });

      const failed = await call(tx, "POST", "/quizzes", { createWriter: failingTopology, runInBackground: background.runInBackground }, criteria);
      await background.settle();

      const failedId = (await failed.json()).id;
      const [stored] = await tx.select().from(quiz).where(eq(quiz.id, failedId));
      expect(stored).toMatchObject({ status: "failed", failure: "unverified" });
      expect(await quizQuestions(tx, failedId)).toHaveLength(0);
      const kept = await tx
        .select({ id: question.id, domain: question.domain })
        .from(question)
        .where(inArray(question.statement, DOMAINS.map((d) => `Statement (${d})`)));
      expect(kept.map((q) => q.domain).sort()).toEqual(["groups", "series"]);

      const written: Slot[] = [];
      const next = await call(tx, "POST", "/quizzes", { createWriter: recordingWriter(written), runInBackground: background.runInBackground }, criteria);
      await background.settle();

      expect(written).toEqual([{ domain: "topology", level: "L3" }]);
      const nextIds = (await quizQuestions(tx, (await next.json()).id)).map((q) => q.id);
      expect(nextIds).toEqual(expect.arrayContaining(kept.map((q) => q.id)));
    });
  });
});

describe("a custom quiz", () => {
  it("keeps to the chosen domain and level: a single domain fills the whole quiz", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      await bankQuestion(tx, "L3", "probability");
      await bankQuestion(tx, "M1", "groups");
      const fits = await bankQuestion(tx, "M1", "probability");
      const written: Slot[] = [];
      const background = backgroundTasks();

      const res = await call(
        tx,
        "POST",
        "/quizzes",
        { createWriter: recordingWriter(written), runInBackground: background.runInBackground },
        { domains: ["probability"], levels: ["M1"] },
      );
      expect(res.status).toBe(202);
      await background.settle();

      const questions = await quizQuestions(tx, (await res.json()).id);
      expect(questions.map((q) => [q.domain, q.level])).toEqual(Array(3).fill(["probability", "M1"]));
      expect(questions[0]!.id).toBe(fits);
      expect(written).toEqual(Array(2).fill({ domain: "probability", level: "M1" }));
    });
  });

  it("starts from the student's profile without a body: favourite domains, their level alone", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      await tx
        .update(student)
        .set({ level: "L3", favouriteDomains: ["groups", "series", "topology"] })
        .where(eq(student.id, testUserId));
      // Below and above the student's level: never served.
      await bankQuestion(tx, "L1-L2", "groups");
      await bankQuestion(tx, "M1", "groups");
      const written: Slot[] = [];
      const background = backgroundTasks();

      await call(tx, "POST", "/quizzes", { createWriter: recordingWriter(written), runInBackground: background.runInBackground });
      await background.settle();

      expect(written.map((s) => s.level)).toEqual(["L3", "L3", "L3"]);
      expect(written.map((s) => s.domain).sort()).toEqual(["groups", "series", "topology"]);
    });
  });

  it("refuses criteria without a domain or with an unknown level, and creates nothing", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);

      for (const body of [{ domains: [], levels: ["L3"] }, { domains: ["groups"], levels: ["L4"] }, "not criteria"]) {
        const res = await call(tx, "POST", "/quizzes", {}, body);

        expect(res.status).toBe(400);
        expect(await res.json()).toEqual({ error: QUIZ_ERRORS.invalidCriteria });
      }
      expect(await tx.select().from(quiz).where(eq(quiz.userId, testUserId))).toHaveLength(0);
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
      const id = await createQuiz(tx, testUserId, "2026-12-01");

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
