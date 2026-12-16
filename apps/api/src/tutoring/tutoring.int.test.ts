import { DrizzleAnthropicKeyRepository } from "@terramath/db/account";
import { addToBank } from "@terramath/db/quiz";
import { claudeUsage, tutoringSession, userProfile } from "@terramath/db/schema";
import { AnthropicKey, type UsageMeter } from "@terramath/domain/account";
import { GenerationError, type TutoringInput } from "@terramath/domain/quiz";
import { TUTORING_ERRORS, TutoringState, UsageReport } from "@terramath/sdk";
import { eq } from "drizzle-orm";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { backgroundTasks, createTestApp, fakeTutor, testKeyring } from "../../test/app.ts";
import { clearHistory, inRolledBackTransaction, TEST_EMAIL, testAccountId } from "../../test/db.ts";
import { createTestIssuer } from "../../test/jwt.ts";
import type { AppDeps } from "../app.ts";
import { sqlClient, type Db } from "../db/client.ts";

/*
 * Working on an exercise with the tutor through the API, against the real database (Neon dev
 * branch), with a fake tutor: no call to Claude. Each test runs in a rolled-back transaction.
 */

const USER_KEY = "sk-ant-api03-tutoring-test-key-0123456789";
const PRICED_CALL = { inputTokens: 10, outputTokens: 20, cacheReadTokens: 0, cacheWriteTokens: 0, webSearches: 0, costMicroUsd: 500 };

let issuer: Awaited<ReturnType<typeof createTestIssuer>>;
let testUserId: string;

beforeAll(async () => {
  issuer = await createTestIssuer();
  testUserId = await testAccountId();
});

afterAll(async () => {
  await sqlClient.end();
});

/** The test account from scratch, with a saved key unless told otherwise, and an exercise at `status`. */
async function setUp(tx: Db, { withKey = true, status = "verified" }: { withKey?: boolean; status?: "verified" | "pending" } = {}) {
  await tx.insert(userProfile).values({ id: testUserId }).onConflictDoNothing();
  await clearHistory(tx, testUserId);
  if (withKey) await new DrizzleAnthropicKeyRepository(tx, testKeyring).save(testUserId, AnthropicKey.create(USER_KEY));
  const [questionId] = await addToBank(
    tx,
    [{ domain: "series", level: "L1-L2", statement: "La série harmonique converge-t-elle ?", solution: "Non.", explanation: "Intégrale." }],
    status,
  );
  if (!questionId) throw new Error("The test question was not stored");
  return questionId;
}

async function call(tx: Db, method: string, path: string, body?: unknown, overrides: Partial<AppDeps> = {}) {
  const app = createTestApp(tx, issuer, overrides);
  const token = await issuer.sign(testUserId, { email: TEST_EMAIL });
  return app.request(`/api${path}`, {
    method,
    headers: { Authorization: `Bearer ${token}`, ...(body !== undefined && { "Content-Type": "application/json" }) },
    ...(body !== undefined && { body: JSON.stringify(body) }),
  });
}

const stateOf = async (res: Response) => TutoringState.parse(await res.json()).session;

describe("tutoring routes", () => {
  it("has no session before the first message, then replies in the background and records the cost", async () => {
    await inRolledBackTransaction(async (tx) => {
      const id = await setUp(tx);
      const tasks = backgroundTasks();
      const read: TutoringInput[] = [];
      // The reply waits for the test: the session is first seen with its reply pending.
      let release = () => {};
      const gate = new Promise<void>((resolve) => (release = resolve));
      const createTutor = (_key: string, meter: UsageMeter) =>
        fakeTutor(async (input) => {
          await gate;
          read.push(input);
          meter.record(PRICED_CALL);
          return { offTopic: false, text: "Compare avec une intégrale." };
        });

      expect(await stateOf(await call(tx, "GET", `/exercises/${id}/tutoring`))).toBeNull();

      const sent = await call(tx, "POST", `/exercises/${id}/tutoring/messages`, { message: "Je bloque." }, { createTutor, runInBackground: tasks.runInBackground });
      expect(sent.status).toBe(202);
      expect((await stateOf(sent))?.exchanges).toMatchObject([{ position: 1, message: "Je bloque.", reply: { status: "pending" } }]);
      release();
      await tasks.settle();

      const session = await stateOf(await call(tx, "GET", `/exercises/${id}/tutoring`));
      expect(session?.exchanges[0]?.reply).toMatchObject({ status: "ready", offTopic: false, text: "Compare avec une intégrale." });
      expect(read[0]).toMatchObject({ statement: "La série harmonique converge-t-elle ?", solution: "Non.", turns: [{ role: "student", text: "Je bloque." }] });

      const usage = await tx.select().from(claudeUsage).where(eq(claudeUsage.tutoringSessionId, session?.id ?? ""));
      expect(usage).toMatchObject([{ purpose: "tutoring", costMicroUsd: 500 }]);
      const report = UsageReport.parse(await (await call(tx, "GET", "/usage?period=day&tz=Europe/Paris")).json());
      expect(report.total.tutoring.costUsd).toBeCloseTo(0.0005);
    });
  });

  it("refuses a second message while the reply is pending, and an empty one", async () => {
    await inRolledBackTransaction(async (tx) => {
      const id = await setUp(tx);
      // Never run: the first reply stays pending.
      const runInBackground = () => {};

      await call(tx, "POST", `/exercises/${id}/tutoring/messages`, { message: "a" }, { runInBackground });
      const second = await call(tx, "POST", `/exercises/${id}/tutoring/messages`, { message: "b" }, { runInBackground });
      expect(second.status).toBe(409);
      expect(await second.json()).toEqual({ error: TUTORING_ERRORS.replyInProgress });

      const empty = await call(tx, "POST", `/exercises/${id}/tutoring/messages`, { message: "  " });
      expect(empty.status).toBe(400);
      expect(await empty.json()).toEqual({ error: TUTORING_ERRORS.invalidMessage });
    });
  });

  it("stores a failed reply with its reason, refuses a new message, then retries it", async () => {
    await inRolledBackTransaction(async (tx) => {
      const id = await setUp(tx);
      const tasks = backgroundTasks();
      const failing = () =>
        fakeTutor(async () => {
          throw new GenerationError("refused");
        });

      await call(tx, "POST", `/exercises/${id}/tutoring/messages`, { message: "a" }, { createTutor: failing, runInBackground: tasks.runInBackground });
      await tasks.settle();
      expect((await stateOf(await call(tx, "GET", `/exercises/${id}/tutoring`)))?.exchanges[0]?.reply).toEqual({ status: "failed", failure: "refused" });

      const blocked = await call(tx, "POST", `/exercises/${id}/tutoring/messages`, { message: "b" });
      expect(await blocked.json()).toEqual({ error: TUTORING_ERRORS.replyFailed });

      const retried = await call(tx, "POST", `/exercises/${id}/tutoring/retry`, undefined, { runInBackground: tasks.runInBackground });
      expect(retried.status).toBe(202);
      await tasks.settle();
      expect((await stateOf(await call(tx, "GET", `/exercises/${id}/tutoring`)))?.exchanges).toMatchObject([
        { position: 1, message: "a", reply: { status: "ready", offTopic: false } },
      ]);

      const nothing = await call(tx, "POST", `/exercises/${id}/tutoring/retry`);
      expect(await nothing.json()).toEqual({ error: TUTORING_ERRORS.nothingToRetry });
    });
  });

  it("restarts on a new, empty session, and keeps the earlier one", async () => {
    await inRolledBackTransaction(async (tx) => {
      const id = await setUp(tx);
      await call(tx, "POST", `/exercises/${id}/tutoring/messages`, { message: "a" });

      const restarted = await call(tx, "POST", `/exercises/${id}/tutoring/restart`);
      expect(restarted.status).toBe(201);
      expect((await stateOf(restarted))?.exchanges).toEqual([]);
      expect((await stateOf(await call(tx, "GET", `/exercises/${id}/tutoring`)))?.exchanges).toEqual([]);
      expect(await tx.select().from(tutoringSession).where(eq(tutoringSession.userId, testUserId))).toHaveLength(2);
    });
  });

  it("needs a key to ask the tutor, and a verified exercise", async () => {
    await inRolledBackTransaction(async (tx) => {
      const id = await setUp(tx, { withKey: false });
      const noKey = await call(tx, "POST", `/exercises/${id}/tutoring/messages`, { message: "a" });
      expect(noKey.status).toBe(409);
      expect(await noKey.json()).toEqual({ error: TUTORING_ERRORS.keyRequired });
    });
    await inRolledBackTransaction(async (tx) => {
      const id = await setUp(tx, { status: "pending" });
      const pending = await call(tx, "POST", `/exercises/${id}/tutoring/messages`, { message: "a" });
      expect(pending.status).toBe(404);
      expect(await pending.json()).toEqual({ error: TUTORING_ERRORS.notFound });
      expect((await call(tx, "POST", `/exercises/${id}/tutoring/restart`)).status).toBe(404);
    });
  });

  it("needs an account", async () => {
    await inRolledBackTransaction(async (tx) => {
      const id = await setUp(tx);
      const res = await createTestApp(tx, issuer).request(`/api/exercises/${id}/tutoring`);
      expect(res.status).toBe(401);
    });
  });
});
