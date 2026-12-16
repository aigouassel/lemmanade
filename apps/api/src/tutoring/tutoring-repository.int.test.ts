import { DrizzleUsageRepository } from "@terramath/db/account";
import { addToBank, DrizzleTutoringRepository } from "@terramath/db/quiz";
import { claudeUsage, tutoringExchange, userProfile } from "@terramath/db/schema";
import type { TutoringExchange, TutoringJob } from "@terramath/domain/quiz";
import { eq } from "drizzle-orm";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { clearHistory, inRolledBackTransaction, testAccountId } from "../../test/db.ts";
import { sqlClient, type Db } from "../db/client.ts";

/*
 * The tutoring sessions against the real database (Neon dev branch): what the tables keep and
 * refuse. Each test runs in a rolled-back transaction.
 */

let userId: string;

beforeAll(async () => {
  userId = await testAccountId();
});

afterAll(async () => {
  await sqlClient.end();
});

const SENT = new Date("2026-12-16T10:00:00Z");
const REPLIED = new Date("2026-12-16T10:01:00Z");

async function setUp(tx: Db) {
  await tx.insert(userProfile).values({ id: userId }).onConflictDoNothing();
  await clearHistory(tx, userId);
  const [questionId] = await addToBank(
    tx,
    [{ domain: "series", level: "L1-L2", statement: "La série harmonique converge-t-elle ?", solution: "Non.", explanation: "Intégrale." }],
    "verified",
  );
  if (!questionId) throw new Error("The test question was not stored");
  return { repo: new DrizzleTutoringRepository(tx), questionId };
}

const message = (position: number, text = `Message ${position}`): TutoringExchange => ({
  position,
  message: text,
  sentAt: SENT,
  reply: { status: "pending" },
});

const jobOf = (sessionId: string, position: number): TutoringJob => ({
  userId,
  sessionId,
  position,
  input: { domain: "series", level: "L1-L2", statement: "s", solution: "s", explanation: "e", turns: [] },
});

describe("DrizzleTutoringRepository", () => {
  it("opens sessions, keeps them all, and reads the most recent with its exercise", async () => {
    await inRolledBackTransaction(async (tx) => {
      const { repo, questionId } = await setUp(tx);
      expect(await repo.latest(userId, questionId)).toBeNull();

      const first = await repo.open(userId, questionId);
      await repo.addExchange(first.id, message(1));
      const second = await repo.open(userId, questionId);

      const latest = await repo.latest(userId, questionId);
      expect(latest?.id).toBe(second.id);
      expect(latest?.format()).toMatchObject({ questionId, exchanges: [] });
      // The exercise comes with the session: the tutor reads its solution.
      const sent = latest?.send("Je bloque.", SENT);
      expect(sent).toMatchObject({ job: { input: { statement: "La série harmonique converge-t-elle ?", solution: "Non." } } });
    });
  });

  it("stores a turn pending, refuses a second one at the same position, then stores the reply", async () => {
    await inRolledBackTransaction(async (tx) => {
      const { repo, questionId } = await setUp(tx);
      const session = await repo.open(userId, questionId);

      expect(await repo.addExchange(session.id, message(1))).toBe(true);
      expect(await repo.addExchange(session.id, message(1, "Racing message"))).toBe(false);
      await repo.saveReply(jobOf(session.id, 1), { offTopic: false, text: "Compare avec une intégrale." }, REPLIED);
      await repo.addExchange(session.id, message(2));
      await repo.saveReply(jobOf(session.id, 2), { offTopic: true }, REPLIED);

      expect((await repo.latest(userId, questionId))?.format().exchanges).toEqual([
        {
          position: 1,
          message: "Message 1",
          sentAt: SENT.toISOString(),
          reply: { status: "ready", offTopic: false, text: "Compare avec une intégrale.", repliedAt: REPLIED.toISOString() },
        },
        { position: 2, message: "Message 2", sentAt: SENT.toISOString(), reply: { status: "ready", offTopic: true, repliedAt: REPLIED.toISOString() } },
      ]);
    });
  });

  it("fails a pending reply, retries only a failed one, and writes a reply only on a pending one", async () => {
    await inRolledBackTransaction(async (tx) => {
      const { repo, questionId } = await setUp(tx);
      const session = await repo.open(userId, questionId);
      await repo.addExchange(session.id, message(1));

      expect(await repo.retry(session.id, 1)).toBe(false);
      await repo.fail(jobOf(session.id, 1), "key_rejected");
      await repo.saveReply(jobOf(session.id, 1), { offTopic: false, text: "Too late" }, REPLIED);
      expect((await repo.latest(userId, questionId))?.format().exchanges[0]?.reply).toEqual({ status: "failed", failure: "key_rejected" });

      expect(await repo.retry(session.id, 1)).toBe(true);
      expect(await repo.retry(session.id, 1)).toBe(false);
      expect((await repo.latest(userId, questionId))?.format().exchanges[0]?.reply).toEqual({ status: "pending" });
    });
  });

  it("marks the pending replies interrupted at startup", async () => {
    await inRolledBackTransaction(async (tx) => {
      const { repo, questionId } = await setUp(tx);
      const session = await repo.open(userId, questionId);
      await repo.addExchange(session.id, message(1));

      expect(await repo.markInterrupted()).toBeGreaterThanOrEqual(1);
      expect((await repo.latest(userId, questionId))?.format().exchanges[0]?.reply).toEqual({ status: "failed", failure: "interrupted" });
    });
  });

  it("refuses a reply without its columns", async () => {
    await inRolledBackTransaction(async (tx) => {
      const { repo, questionId } = await setUp(tx);
      const session = await repo.open(userId, questionId);
      await repo.addExchange(session.id, message(1));

      // Ready and on topic, but without text: `tutoring_exchange_text_check`.
      await expect(
        tx.update(tutoringExchange).set({ replyStatus: "ready", offTopic: false, repliedAt: REPLIED }).where(eq(tutoringExchange.sessionId, session.id)),
      ).rejects.toThrow();
    });
  });

  it("records the cost of a reply on its session", async () => {
    await inRolledBackTransaction(async (tx) => {
      const { repo, questionId } = await setUp(tx);
      const session = await repo.open(userId, questionId);
      const totals = { calls: 1, inputTokens: 10, outputTokens: 20, cacheReadTokens: 0, cacheWriteTokens: 0, webSearches: 0, costMicroUsd: 500 };

      await new DrizzleUsageRepository(tx).record({ userId, tutoringSessionId: session.id, purpose: "tutoring" }, totals);

      const rows = await tx.select().from(claudeUsage).where(eq(claudeUsage.tutoringSessionId, session.id));
      expect(rows).toMatchObject([{ purpose: "tutoring", costMicroUsd: 500, quizId: null, drawId: null }]);
    });
  });
});
