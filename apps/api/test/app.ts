import { randomBytes } from "node:crypto";
import { createApp, type AppDeps } from "../src/app.ts";
import { createKeyring } from "../src/byok/keyring.ts";
import type { Db } from "../src/db/client.ts";
import type { AnswerGrader, QuestionWriter, Tutor } from "@terramath/domain/quiz";
import type { createTestIssuer } from "./jwt.ts";

/** A throwaway master key: tests never touch the real BYOK_MASTER_KEYS. */
export const testKeyring = createKeyring(`1:${randomBytes(32).toString("base64")}`);

/** A question writer that succeeds at once, without Claude. Override any step per test. */
export function fakeWriter(overrides: Partial<QuestionWriter> = {}): QuestionWriter {
  return {
    write: async (slot) => ({ statement: `Statement (${slot.domain})`, solution: "Solution", explanation: "Explanation" }),
    check: async () => ({ agrees: true }),
    findReferences: async () => [
      { title: "Title", url: "https://fr.wikipedia.org/wiki/Lemme", source: "Wikipédia", scope: "topic", note: "Note" },
    ],
    ...overrides,
  };
}

/** A grader that answers at once, without Claude. */
export function fakeGrader(grade: AnswerGrader["grade"] = async () => ({ grade: "partial", verdict: "Verdict", feedback: "Feedback" })): AnswerGrader {
  return { grade };
}

/** A tutor that replies at once, without Claude. */
export function fakeTutor(reply: Tutor["reply"] = async () => ({ offTopic: false, text: "Que sais-tu des séries de Riemann ?" })): Tutor {
  return { reply };
}

/**
 * Background tasks kept instead of being left running: a test starts a generation, checks
 * the in-between state, then awaits `settle()` before its transaction is rolled back.
 */
export function backgroundTasks() {
  const pending: Promise<void>[] = [];
  return {
    runInBackground: (task: () => Promise<void>) => {
      pending.push(task());
    },
    settle: () => Promise.all(pending.splice(0)),
  };
}

/**
 * The real app wired for tests: a transaction as database, locally signed JWTs, a fake
 * Anthropic verifier and fake generation steps (no network, no real key). Background tasks
 * run right away, unawaited. Override any dependency per test.
 */
export function createTestApp(
  tx: Db,
  issuer: Awaited<ReturnType<typeof createTestIssuer>>,
  overrides: Partial<AppDeps> = {},
) {
  return createApp({
    db: tx,
    verifyToken: issuer.verify,
    ping: async () => {},
    keyring: testKeyring,
    verifyAnthropicKey: async () => "valid",
    createWriter: () => fakeWriter(),
    createGrader: () => fakeGrader(),
    createTutor: () => fakeTutor(),
    runInBackground: (task) => void task(),
    ...overrides,
  });
}
