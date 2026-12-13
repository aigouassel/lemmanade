import { STUDENT_ERRORS } from "@lemmanade/shared";
import { eq } from "drizzle-orm";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createTestApp } from "../../test/app.ts";
import { createThrowawayAccount, inRolledBackTransaction, TEST_EMAIL, testAccountId } from "../../test/db.ts";
import { createTestIssuer } from "../../test/jwt.ts";
import { sqlClient, type Db } from "../db/client.ts";
import { student, userProfile } from "../db/schema.ts";

/*
 * /api/student against the real database (Neon dev branch). Each test runs in a rolled-back
 * transaction.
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

async function call(tx: Db, method: "GET" | "PUT", body?: unknown, sub = testUserId) {
  const app = createTestApp(tx, issuer);
  const token = await issuer.sign(sub, { email: TEST_EMAIL });
  return app.request(method === "GET" ? "/api/student" : "/api/student/level", {
    method,
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    ...(body !== undefined && { body: typeof body === "string" ? body : JSON.stringify(body) }),
  });
}

/** Starts the test account as a student who declared nothing. */
async function resetTestAccount(tx: Db) {
  await tx.insert(userProfile).values({ id: testUserId }).onConflictDoNothing();
  await tx.insert(student).values({ id: testUserId }).onConflictDoUpdate({ target: student.id, set: { level: null } });
}

describe("/api/student", () => {
  it("enrolls a user as a student, without a level, on their first authenticated request", async () => {
    await inRolledBackTransaction(async (tx) => {
      const newcomer = await createThrowawayAccount(tx, "newcomer@lemmanade.local");

      const res = await call(tx, "GET", undefined, newcomer);

      expect(res.status).toBe(200);
      expect(await res.json()).toEqual({ level: null });
      expect(await tx.select({ level: student.level }).from(student).where(eq(student.id, newcomer))).toEqual([{ level: null }]);
    });
  });

  it("declares a level, changes it, then withdraws it", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);

      const declared = await call(tx, "PUT", { level: "L3" });
      expect(declared.status).toBe(200);
      expect(await declared.json()).toEqual({ level: "L3" });
      expect(await (await call(tx, "GET")).json()).toEqual({ level: "L3" });

      expect(await (await call(tx, "PUT", { level: "M1" })).json()).toEqual({ level: "M1" });

      expect(await (await call(tx, "PUT", { level: null })).json()).toEqual({ level: null });
      expect(await (await call(tx, "GET")).json()).toEqual({ level: null });
    });
  });

  it("reads a profile that was never enrolled as a student without a level, and enrolls it on its first declaration", async () => {
    await inRolledBackTransaction(async (tx) => {
      await tx.insert(userProfile).values({ id: testUserId }).onConflictDoNothing();
      await tx.delete(student).where(eq(student.id, testUserId));

      expect(await (await call(tx, "GET")).json()).toEqual({ level: null });
      expect(await (await call(tx, "PUT", { level: "L1-L2" })).json()).toEqual({ level: "L1-L2" });
      expect(await tx.select({ level: student.level }).from(student).where(eq(student.id, testUserId))).toEqual([{ level: "L1-L2" }]);
    });
  });

  it("refuses what is not a level", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);

      for (const body of [{ level: "L4" }, { level: "" }, {}, "not json"]) {
        const res = await call(tx, "PUT", body);
        expect(res.status).toBe(400);
        expect(await res.json()).toEqual({ error: STUDENT_ERRORS.invalidLevel });
      }
      expect(await (await call(tx, "GET")).json()).toEqual({ level: null });
    });
  });

  it("requires a token", async () => {
    await inRolledBackTransaction(async (tx) => {
      const res = await createTestApp(tx, issuer).request("/api/student");
      expect(res.status).toBe(401);
    });
  });

  it("keeps each student's level apart", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      const other = await createThrowawayAccount(tx, "other-student@lemmanade.local");

      await call(tx, "PUT", { level: "M1" }, other);

      expect(await (await call(tx, "GET")).json()).toEqual({ level: null });
      expect(await (await call(tx, "GET", undefined, other)).json()).toEqual({ level: "M1" });
    });
  });
});
