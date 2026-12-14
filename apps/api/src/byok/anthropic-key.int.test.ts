import { ANTHROPIC_KEY_ERRORS } from "@terramath/shared";
import { eq } from "drizzle-orm";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { createTestApp, testKeyring } from "../../test/app.ts";
import { createThrowawayAccount, inRolledBackTransaction, TEST_EMAIL, testAccountId } from "../../test/db.ts";
import { createTestIssuer } from "../../test/jwt.ts";
import type { AppDeps } from "../app.ts";
import { sqlClient, type Db } from "../db/client.ts";
import { anthropicKey, userProfile } from "../db/schema.ts";
import { DrizzleAnthropicKeyRepository } from "../infrastructure/account/anthropic-key-repository.ts";

/*
 * /api/anthropic-key against the real database (Neon dev branch), with a fake Anthropic
 * verifier. Each test runs in a rolled-back transaction.
 */

const KEY = "sk-ant-api03-a-perfectly-shaped-test-key-a1b2";

let issuer: Awaited<ReturnType<typeof createTestIssuer>>;
let testUserId: string;

beforeAll(async () => {
  issuer = await createTestIssuer();
  testUserId = await testAccountId();
});

afterAll(async () => {
  await sqlClient.end();
});

async function call(tx: Db, method: string, body?: unknown, overrides: Partial<AppDeps> = {}, sub = testUserId) {
  const app = createTestApp(tx, issuer, overrides);
  const token = await issuer.sign(sub, { email: TEST_EMAIL });
  return app.request("/api/anthropic-key", {
    method,
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    ...(body !== undefined && { body: typeof body === "string" ? body : JSON.stringify(body) }),
  });
}

/** Starts the test account without a saved key (inside the rolled-back transaction). */
async function resetTestAccount(tx: Db) {
  await tx.insert(userProfile).values({ id: testUserId }).onConflictDoNothing();
  await tx.delete(anthropicKey).where(eq(anthropicKey.userId, testUserId));
}

describe("/api/anthropic-key", () => {
  it("reports no key at first", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      const res = await call(tx, "GET");
      expect(res.status).toBe(200);
      expect(await res.json()).toEqual({ present: false });
    });
  });

  it("verifies, encrypts and stores a valid key, and only ever returns a masked hint", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      const verifyAnthropicKey = vi.fn(async () => "valid" as const);

      const put = await call(tx, "PUT", { key: `  ${KEY}  ` }, { verifyAnthropicKey });

      expect(put.status).toBe(200);
      expect(verifyAnthropicKey).toHaveBeenCalledExactlyOnceWith(KEY);
      const status = await put.json();
      expect(status).toMatchObject({ present: true, hint: "sk-ant-…a1b2" });
      expect(JSON.stringify(status)).not.toContain(KEY);

      const get = await call(tx, "GET");
      expect(await get.text()).not.toContain(KEY);

      const [row] = await tx.select().from(anthropicKey).where(eq(anthropicKey.userId, testUserId));
      expect(row!.ciphertext.toString("utf8")).not.toContain("sk-ant");
      expect((await new DrizzleAnthropicKeyRepository(tx, testKeyring).load(testUserId))?.reveal()).toBe(KEY);
    });
  });

  it("replaces the previous key instead of adding a second one", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      await call(tx, "PUT", { key: KEY });
      const replacement = "sk-ant-api03-the-replacement-test-key-zz99";
      const res = await call(tx, "PUT", { key: replacement });

      expect(await res.json()).toMatchObject({ hint: "sk-ant-…zz99" });
      expect(await tx.select().from(anthropicKey).where(eq(anthropicKey.userId, testUserId))).toHaveLength(1);
      expect((await new DrizzleAnthropicKeyRepository(tx, testKeyring).load(testUserId))?.reveal()).toBe(replacement);
    });
  });

  it.each([
    ["not an Anthropic key", { key: "sk-proj-something-else-entirely-1234" }],
    ["too short", { key: "sk-ant-short" }],
    ["missing", {}],
    ["not JSON", "sk-ant-api03-raw-body"],
  ])("refuses a key that is %s, without calling Anthropic", async (_label, body) => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      const verifyAnthropicKey = vi.fn(async () => "valid" as const);

      const res = await call(tx, "PUT", body, { verifyAnthropicKey });

      expect(res.status).toBe(400);
      expect(await res.json()).toEqual({ error: ANTHROPIC_KEY_ERRORS.invalidFormat });
      expect(verifyAnthropicKey).not.toHaveBeenCalled();
    });
  });

  it.each([
    ["rejected", 422, ANTHROPIC_KEY_ERRORS.rejected],
    ["unavailable", 503, ANTHROPIC_KEY_ERRORS.unavailable],
  ] as const)("stores nothing when the key is %s", async (verdict, status, error) => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);

      const res = await call(tx, "PUT", { key: KEY }, { verifyAnthropicKey: async () => verdict });

      expect(res.status).toBe(status);
      expect(await res.json()).toEqual({ error });
      expect(await tx.select().from(anthropicKey).where(eq(anthropicKey.userId, testUserId))).toHaveLength(0);
    });
  });

  it("deletes the key", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      await call(tx, "PUT", { key: KEY });

      expect((await call(tx, "DELETE")).status).toBe(204);
      expect(await (await call(tx, "GET")).json()).toEqual({ present: false });
    });
  });

  it("keeps each user's key to themselves", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      await call(tx, "PUT", { key: KEY });
      const other = await createThrowawayAccount(tx, "other@terramath.test");

      expect(await (await call(tx, "GET", undefined, {}, other)).json()).toEqual({ present: false });
      // Even with database access, Bob's id as AAD cannot open Alice's ciphertext.
      const [row] = await tx.select().from(anthropicKey).where(eq(anthropicKey.userId, testUserId));
      expect(() => testKeyring.open(row!, other)).toThrow();
    });
  });
});
