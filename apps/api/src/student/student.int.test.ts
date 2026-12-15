import { STUDENT_ERRORS } from "@terramath/sdk";
import { eq } from "drizzle-orm";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createTestApp } from "../../test/app.ts";
import { createThrowawayAccount, inRolledBackTransaction, TEST_EMAIL, testAccountId } from "../../test/db.ts";
import { createTestIssuer } from "../../test/jwt.ts";
import { sqlClient, type Db } from "../db/client.ts";
import { student, studentDomainLevel, userProfile } from "@terramath/db/schema";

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

async function call(tx: Db, method: "GET" | "PUT", body?: unknown, sub = testUserId, path = "/api/student/level") {
  const app = createTestApp(tx, issuer);
  const token = await issuer.sign(sub, { email: TEST_EMAIL });
  return app.request(method === "GET" ? "/api/student" : path, {
    method,
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    ...(body !== undefined && { body: typeof body === "string" ? body : JSON.stringify(body) }),
  });
}

const chooseDomains = (tx: Db, body: unknown, sub = testUserId) => call(tx, "PUT", body, sub, "/api/student/domains");
const setDomainLevel = (tx: Db, domain: string, body: unknown, sub = testUserId) => call(tx, "PUT", body, sub, `/api/student/domains/${domain}/level`);

/** A student's answer: what they declared, nothing by default. */
const studentOf = (level: string | null, favouriteDomains: string[] = [], domainLevels: Record<string, string> = {}) => ({ level, favouriteDomains, domainLevels });

/** Starts the test account as a student who declared nothing. */
async function resetTestAccount(tx: Db) {
  await tx.insert(userProfile).values({ id: testUserId }).onConflictDoNothing();
  await tx.insert(student).values({ id: testUserId }).onConflictDoUpdate({ target: student.id, set: { level: null, favouriteDomains: [] } });
  await tx.delete(studentDomainLevel).where(eq(studentDomainLevel.studentId, testUserId));
}

describe("/api/student", () => {
  it("enrolls a user as a student, without a level, on their first authenticated request", async () => {
    await inRolledBackTransaction(async (tx) => {
      const newcomer = await createThrowawayAccount(tx, "newcomer@terramath.local");

      const res = await call(tx, "GET", undefined, newcomer);

      expect(res.status).toBe(200);
      expect(await res.json()).toEqual(studentOf(null));
      expect(await tx.select({ level: student.level }).from(student).where(eq(student.id, newcomer))).toEqual([{ level: null }]);
    });
  });

  it("declares a level, then changes it", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);

      const declared = await call(tx, "PUT", { level: "L3" });
      expect(declared.status).toBe(200);
      expect(await declared.json()).toEqual(studentOf("L3"));
      expect(await (await call(tx, "GET")).json()).toEqual(studentOf("L3"));

      expect(await (await call(tx, "PUT", { level: "M1" })).json()).toEqual(studentOf("M1"));
      expect(await (await call(tx, "GET")).json()).toEqual(studentOf("M1"));
    });
  });

  it("reads a profile that was never enrolled as a student without a level, and enrolls it on its first declaration", async () => {
    await inRolledBackTransaction(async (tx) => {
      await tx.insert(userProfile).values({ id: testUserId }).onConflictDoNothing();
      await tx.delete(student).where(eq(student.id, testUserId));

      expect(await (await call(tx, "GET")).json()).toEqual(studentOf(null));
      expect(await (await call(tx, "PUT", { level: "L1-L2" })).json()).toEqual(studentOf("L1-L2"));
      expect(await tx.select({ level: student.level }).from(student).where(eq(student.id, testUserId))).toEqual([{ level: "L1-L2" }]);
    });
  });

  it("refuses what is not a level, and to withdraw one", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);

      for (const body of [{ level: "L4" }, { level: "" }, { level: null }, {}, "not json"]) {
        const res = await call(tx, "PUT", body);
        expect(res.status).toBe(400);
        expect(await res.json()).toEqual({ error: STUDENT_ERRORS.invalidLevel });
      }
      expect(await (await call(tx, "GET")).json()).toEqual(studentOf(null));
    });
  });

  it("chooses favourite domains, kept once each in the curriculum's order, then withdraws them", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      await call(tx, "PUT", { level: "L3" });

      const chosen = await chooseDomains(tx, { domains: ["topology", "linear-algebra", "topology"] });
      expect(chosen.status).toBe(200);
      expect(await chosen.json()).toEqual(studentOf("L3", ["linear-algebra", "topology"]));
      expect(await (await call(tx, "GET")).json()).toEqual(studentOf("L3", ["linear-algebra", "topology"]));

      // Declaring a level leaves the domains alone, and an empty choice withdraws them.
      expect(await (await call(tx, "PUT", { level: "M1" })).json()).toEqual(studentOf("M1", ["linear-algebra", "topology"]));
      expect(await (await chooseDomains(tx, { domains: [] })).json()).toEqual(studentOf("M1"));
    });
  });

  it("refuses what is not a list of domains", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);

      for (const body of [{ domains: ["cooking"] }, { domains: "topology" }, { domains: null }, {}, "not json"]) {
        const res = await chooseDomains(tx, body);
        expect(res.status).toBe(400);
        expect(await res.json()).toEqual({ error: STUDENT_ERRORS.invalidDomains });
      }
      expect(await (await call(tx, "GET")).json()).toEqual(studentOf(null));
    });
  });

  it("sets a domain's level apart from the student's own, then lets it follow again", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      await call(tx, "PUT", { level: "L3" });

      const set = await setDomainLevel(tx, "probability", { level: "L1-L2" });
      expect(set.status).toBe(200);
      expect(await set.json()).toEqual(studentOf("L3", [], { probability: "L1-L2" }));

      // The student's own level moves; the domain set on purpose stays.
      expect(await (await call(tx, "PUT", { level: "M1" })).json()).toEqual(studentOf("M1", [], { probability: "L1-L2" }));
      expect(await (await setDomainLevel(tx, "probability", { level: "L3" })).json()).toEqual(studentOf("M1", [], { probability: "L3" }));

      expect(await (await setDomainLevel(tx, "probability", { level: null })).json()).toEqual(studentOf("M1"));
      expect(await (await call(tx, "GET")).json()).toEqual(studentOf("M1"));
    });
  });

  it("keeps a domain's level when the domain leaves the favourites", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      await chooseDomains(tx, { domains: ["probability", "topology"] });
      await setDomainLevel(tx, "probability", { level: "M1" });

      expect(await (await chooseDomains(tx, { domains: ["topology"] })).json()).toEqual(studentOf(null, ["topology"], { probability: "M1" }));
      expect(await (await chooseDomains(tx, { domains: ["probability"] })).json()).toEqual(studentOf(null, ["probability"], { probability: "M1" }));
    });
  });

  it("refuses a domain that does not exist, and what is not a level", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);

      const unknown = await setDomainLevel(tx, "cooking", { level: "L3" });
      expect(unknown.status).toBe(404);
      expect(await unknown.json()).toEqual({ error: STUDENT_ERRORS.domainNotFound });

      for (const body of [{ level: "L4" }, { level: "" }, {}, "not json"]) {
        const res = await setDomainLevel(tx, "probability", body);
        expect(res.status).toBe(400);
        expect(await res.json()).toEqual({ error: STUDENT_ERRORS.invalidLevel });
      }
      expect(await (await call(tx, "GET")).json()).toEqual(studentOf(null));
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
      const other = await createThrowawayAccount(tx, "other-student@terramath.local");

      await call(tx, "PUT", { level: "M1" }, other);

      expect(await (await call(tx, "GET")).json()).toEqual(studentOf(null));
      expect(await (await call(tx, "GET", undefined, other)).json()).toEqual(studentOf("M1"));
    });
  });
});
