import { randomBytes } from "node:crypto";
import { createApp, type AppDeps } from "../src/app.ts";
import { createKeyring } from "../src/byok/keyring.ts";
import type { Db } from "../src/db/client.ts";
import type { GenerationSteps } from "../src/generation/steps.ts";
import type { Grader } from "../src/grading/grader.ts";
import type { createTestIssuer } from "./jwt.ts";

/** A throwaway master key: tests never touch the real BYOK_MASTER_KEYS. */
export const testKeyring = createKeyring(`1:${randomBytes(32).toString("base64")}`);

/** Generation steps that succeed at once, without Claude. Override any step per test. */
export function fakeSteps(overrides: Partial<GenerationSteps> = {}): GenerationSteps {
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
export function fakeGrader(grade: Grader["grade"] = async () => ({ grade: "partial", verdict: "Verdict", feedback: "Feedback" })): Grader {
  return { grade };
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
    createSteps: () => fakeSteps(),
    createGrader: () => fakeGrader(),
    runInBackground: (task) => void task(),
    ...overrides,
  });
}
