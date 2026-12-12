import { NotionGraph } from "@lemmanade/shared";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createTestApp } from "../../test/app.ts";
import { inRolledBackTransaction } from "../../test/db.ts";
import { createTestIssuer } from "../../test/jwt.ts";
import { sqlClient } from "../db/client.ts";
import { notion, notionLink } from "../db/schema.ts";

/* The public notion graph, against the real database (Neon dev branch, synced by db:seed-notions). */

let issuer: Awaited<ReturnType<typeof createTestIssuer>>;

beforeAll(async () => {
  issuer = await createTestIssuer();
});

afterAll(async () => {
  await sqlClient.end();
});

describe("GET /api/notions", () => {
  it("serves the whole graph without an account, in a stable order", async () => {
    await inRolledBackTransaction(async (tx) => {
      const res = await createTestApp(tx, issuer).request("/api/notions");

      expect(res.status).toBe(200);
      expect(res.headers.get("cache-control")).toBe("public, max-age=300");
      const graph = NotionGraph.parse(await res.json());

      const [notionCount, linkCount] = await Promise.all([tx.$count(notion), tx.$count(notionLink)]);
      expect(graph.notions).toHaveLength(notionCount);
      expect(graph.links).toHaveLength(linkCount);

      const slugs = graph.notions.map((n) => n.slug);
      expect(slugs).toEqual([...slugs].sort());
      const known = new Set(slugs);
      expect(graph.links.every((l) => known.has(l.from) && known.has(l.to))).toBe(true);
    });
  });
});
