import { UsageReport } from "@lemmanade/shared";
import { eq } from "drizzle-orm";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createTestApp } from "../../test/app.ts";
import { createThrowawayAccount, inRolledBackTransaction, TEST_EMAIL, testAccountId } from "../../test/db.ts";
import { createTestIssuer } from "../../test/jwt.ts";
import { sqlClient, type Db } from "../db/client.ts";
import { claudeUsage, userProfile } from "../db/schema.ts";
import { getUsageReport, isValidTimeZone } from "./report.ts";

/*
 * Usage report against the real database (Neon dev branch), in rolled-back transactions.
 * "Now" is fixed to Friday 2026-12-11 15:00 UTC (16:00 in Paris).
 */

const NOW = new Date("2026-12-11T15:00:00Z");
let issuer: Awaited<ReturnType<typeof createTestIssuer>>;
let testUserId: string;

beforeAll(async () => {
  issuer = await createTestIssuer();
  testUserId = await testAccountId();
});

afterAll(async () => {
  await sqlClient.end();
});

async function resetTestAccount(tx: Db) {
  await tx.insert(userProfile).values({ id: testUserId }).onConflictDoNothing();
  await tx.delete(claudeUsage).where(eq(claudeUsage.userId, testUserId));
}

function usageRow(userId: string, purpose: "generation" | "grading", at: string, costMicroUsd: number) {
  return {
    userId,
    purpose,
    calls: 2,
    inputTokens: 100,
    outputTokens: 50,
    cacheReadTokens: 10,
    cacheWriteTokens: 5,
    webSearches: 1,
    costMicroUsd,
    createdAt: new Date(at),
  };
}

/** A known history: two rows today (in Paris), one yesterday, one long ago. */
async function seedHistory(tx: Db) {
  await tx.insert(claudeUsage).values([
    usageRow(testUserId, "generation", "2026-12-10T23:30:00Z", 100_000), // 00:30 on the 11th in Paris
    usageRow(testUserId, "grading", "2026-12-11T10:00:00Z", 20_000),
    usageRow(testUserId, "generation", "2026-12-10T12:00:00Z", 50_000),
    usageRow(testUserId, "generation", "2026-10-01T12:00:00Z", 1_000_000), // older than 30 days
  ]);
}

describe("getUsageReport", () => {
  it("cuts days in the requested time zone and fills empty days", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      await seedHistory(tx);

      const report = await getUsageReport(tx, testUserId, "day", "Europe/Paris", NOW);

      expect(report?.buckets).toHaveLength(30);
      expect(report?.buckets[0]?.start).toBe("2026-11-12");
      const [yesterday, today] = report!.buckets.slice(-2);
      expect(today).toEqual({
        start: "2026-12-11",
        generation: { costUsd: 0.1, inputTokens: 115, outputTokens: 50, webSearches: 1, calls: 2 },
        grading: { costUsd: 0.02, inputTokens: 115, outputTokens: 50, webSearches: 1, calls: 2 },
      });
      expect(yesterday?.start).toBe("2026-12-10");
      expect(yesterday?.generation.costUsd).toBe(0.05);
      expect(yesterday?.grading.calls).toBe(0);
    });
  });

  it("moves a row across midnight when the time zone changes", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      await seedHistory(tx);

      const report = await getUsageReport(tx, testUserId, "day", "UTC", NOW);

      const [yesterday, today] = report!.buckets.slice(-2);
      expect(yesterday?.generation.costUsd).toBeCloseTo(0.15);
      expect(today?.generation.costUsd).toBe(0);
    });
  });

  it("starts weeks on Monday and months on the 1st", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      await seedHistory(tx);

      const weeks = await getUsageReport(tx, testUserId, "week", "Europe/Paris", NOW);
      expect(weeks?.buckets).toHaveLength(12);
      expect(weeks?.buckets.at(-1)?.start).toBe("2026-12-07");
      expect(weeks?.buckets.at(-1)?.generation.costUsd).toBeCloseTo(0.15);

      const months = await getUsageReport(tx, testUserId, "month", "Europe/Paris", NOW);
      expect(months?.buckets).toHaveLength(12);
      expect(months?.buckets[0]?.start).toBe("2026-01-01");
      expect(months?.buckets.find((b) => b.start === "2026-10-01")?.generation.costUsd).toBe(1);
    });
  });

  it("totals everything since the account was created, and only this account", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      await seedHistory(tx);
      const other = await createThrowawayAccount(tx, "usage-other@lemmanade.local");
      await tx.insert(userProfile).values({ id: other });
      await tx.insert(claudeUsage).values(usageRow(other, "grading", "2026-12-11T10:00:00Z", 999_000));

      const report = await getUsageReport(tx, testUserId, "day", "Europe/Paris", NOW);

      expect(report?.total.generation.costUsd).toBe(1.15);
      expect(report?.total.generation.calls).toBe(6);
      expect(report?.total.grading.costUsd).toBe(0.02);
      expect(report?.buckets.at(-1)?.grading.costUsd).toBe(0.02);
      expect(Date.parse(report!.since)).not.toBeNaN();
    });
  });

  it("returns zeros for an account that never called Claude", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);

      const report = await getUsageReport(tx, testUserId, "month", "Europe/Paris", NOW);

      expect(report?.total.generation).toEqual({ costUsd: 0, inputTokens: 0, outputTokens: 0, webSearches: 0, calls: 0 });
      expect(report?.buckets.every((b) => b.generation.calls === 0 && b.grading.calls === 0)).toBe(true);
    });
  });
});

describe("GET /api/usage", () => {
  async function get(tx: Db, query: string) {
    const app = createTestApp(tx, issuer);
    const token = await issuer.sign(testUserId, { email: TEST_EMAIL });
    return app.request(`/api/usage${query}`, { headers: { Authorization: `Bearer ${token}` } });
  }

  it("serves a report matching the shared contract", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      const res = await get(tx, "?period=week&tz=Europe%2FParis");
      expect(res.status).toBe(200);
      const report = UsageReport.parse(await res.json());
      expect(report).toMatchObject({ period: "week", timeZone: "Europe/Paris" });
    });
  });

  it("rejects an unknown period or time zone", async () => {
    await inRolledBackTransaction(async (tx) => {
      await resetTestAccount(tx);
      expect((await get(tx, "?period=year")).status).toBe(400);
      const res = await get(tx, "?period=day&tz=Mars%2FOlympus");
      expect(res.status).toBe(400);
      expect(await res.json()).toEqual({ error: "invalid_time_zone" });
    });
  });

  it("requires a session", async () => {
    await inRolledBackTransaction(async (tx) => {
      const res = await createTestApp(tx, issuer).request("/api/usage");
      expect(res.status).toBe(401);
    });
  });
});

describe("isValidTimeZone", () => {
  it("accepts IANA names and refuses the rest", () => {
    expect(isValidTimeZone("Europe/Paris")).toBe(true);
    expect(isValidTimeZone("UTC")).toBe(true);
    expect(isValidTimeZone("Mars/Olympus")).toBe(false);
    expect(isValidTimeZone("")).toBe(false);
    expect(isValidTimeZone("'; drop table quiz; --")).toBe(false);
  });
});
