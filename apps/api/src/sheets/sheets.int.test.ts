import { NotionDetail, SheetDetail, SheetLibrary } from "@lemmanade/shared";
import { eq, isNull } from "drizzle-orm";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createTestApp } from "../../test/app.ts";
import { inRolledBackTransaction, testAccountId } from "../../test/db.ts";
import { createTestIssuer } from "../../test/jwt.ts";
import type { Db } from "../db/client.ts";
import { sqlClient } from "../db/client.ts";
import { notion, sheet, userProfile } from "../db/schema.ts";
import { TAYLOR_EXPANSIONS_METHOD } from "../db/sheets/taylor-expansions.ts";

/* Bank sheets, public, against the real database (Neon dev branch); each test inserts its own. */

let issuer: Awaited<ReturnType<typeof createTestIssuer>>;

beforeAll(async () => {
  issuer = await createTestIssuer();
});

afterAll(async () => {
  await sqlClient.end();
});

/** A sheet on a notion that no hand-written file uses, so the test owns the slot. */
async function insertSheet(tx: Db, ownerId: string | null) {
  const [target] = await tx.select({ id: notion.id }).from(notion).where(eq(notion.slug, "galois-correspondence"));
  if (!target) throw new Error("notion galois-correspondence missing: run db:seed-notions");
  if (ownerId) await tx.insert(userProfile).values({ id: ownerId }).onConflictDoNothing();
  const [row] = await tx
    .insert(sheet)
    .values({ notionId: target.id, kind: "method", ownerId, content: TAYLOR_EXPANSIONS_METHOD.content })
    .returning({ id: sheet.id });
  return row!.id;
}

describe("GET /api/sheets", () => {
  it("lists every bank sheet with its notion, never a private one, without an account", async () => {
    await inRolledBackTransaction(async (tx) => {
      const shared = await insertSheet(tx, null);
      await tx.delete(sheet).where(eq(sheet.id, shared));
      const privateId = await insertSheet(tx, await testAccountId());
      const bank = await insertSheet(tx, null);

      const res = await createTestApp(tx, issuer).request("/api/sheets");
      expect(res.status).toBe(200);
      expect(res.headers.get("cache-control")).toBe("public, max-age=300");
      const { sheets } = SheetLibrary.parse(await res.json());

      const ids = sheets.map((s) => s.id);
      expect(ids).toContain(bank);
      expect(ids).not.toContain(privateId);
      expect(sheets).toHaveLength(await tx.$count(sheet, isNull(sheet.ownerId)));
      const titles = sheets.map((s) => s.notion.title);
      expect(titles).toEqual([...titles].sort((a, b) => a.localeCompare(b, "fr")));
    });
  });
});

describe("GET /api/sheets/:id", () => {
  it("serves a bank sheet with its notion, without an account", async () => {
    await inRolledBackTransaction(async (tx) => {
      const id = await insertSheet(tx, null);
      const res = await createTestApp(tx, issuer).request(`/api/sheets/${id}`);

      expect(res.status).toBe(200);
      expect(res.headers.get("cache-control")).toBe("public, max-age=300");
      const detail = SheetDetail.parse(await res.json());
      expect(detail).toMatchObject({ id, kind: "method", notion: { slug: "galois-correspondence" } });
      expect(detail.content).toEqual(TAYLOR_EXPANSIONS_METHOD.content);
    });
  });

  it("lists bank sheets on their notion's page, and hides private ones", async () => {
    await inRolledBackTransaction(async (tx) => {
      const bank = await insertSheet(tx, null);
      await tx.delete(sheet).where(eq(sheet.id, bank));
      const privateId = await insertSheet(tx, await testAccountId());
      const app = createTestApp(tx, issuer);

      const detail = NotionDetail.parse(await (await app.request("/api/notions/galois-correspondence")).json());
      expect(detail.sheets).toEqual([]);
      const res = await app.request(`/api/sheets/${privateId}`);
      expect(res.status).toBe(404);
      expect(await res.json()).toEqual({ error: "sheet_not_found" });

      const shared = await insertSheet(tx, null);
      const again = NotionDetail.parse(await (await app.request("/api/notions/galois-correspondence")).json());
      expect(again.sheets).toEqual([{ id: shared, kind: "method" }]);
    });
  });

  it("answers 404 for an unknown or malformed id", async () => {
    await inRolledBackTransaction(async (tx) => {
      for (const id of ["00000000-0000-4000-8000-000000000000", "not-a-uuid"]) {
        const res = await createTestApp(tx, issuer).request(`/api/sheets/${id}`);
        expect(res.status).toBe(404);
      }
    });
  });
});
