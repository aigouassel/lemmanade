import { NotionDetail, NotionGraph } from "@terramath/sdk";
import { eq } from "drizzle-orm";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createTestApp } from "../../test/app.ts";
import { inRolledBackTransaction } from "../../test/db.ts";
import { createTestIssuer } from "../../test/jwt.ts";
import { sqlClient } from "../db/client.ts";
import { notion, notionLink, questionNotion } from "@terramath/db/schema";
import { addToBank } from "@terramath/db/quiz";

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

describe("GET /api/notions/:slug", () => {
  it("serves a notion with its neighbours and its count of bank questions, without an account", async () => {
    await inRolledBackTransaction(async (tx) => {
      const res = await createTestApp(tx, issuer).request("/api/notions/diagonalization");

      expect(res.status).toBe(200);
      expect(res.headers.get("cache-control")).toBe("public, max-age=300");
      const detail = NotionDetail.parse(await res.json());
      expect(detail.notion.slug).toBe("diagonalization");

      // The same neighbourhood as the whole graph says.
      const graph = NotionGraph.parse(await (await createTestApp(tx, issuer).request("/api/notions")).json());
      const slugs = (list: { slug: string }[]) => list.map((n) => n.slug).sort();
      const prerequisite = graph.links.filter((l) => l.kind === "prerequisite");
      expect(slugs(detail.prerequisites)).toEqual(prerequisite.filter((l) => l.to === "diagonalization").map((l) => l.from).sort());
      expect(slugs(detail.leadsTo)).toEqual(prerequisite.filter((l) => l.from === "diagonalization").map((l) => l.to).sort());
      expect(detail.prerequisites.length).toBeGreaterThan(0);

      const titles = detail.prerequisites.map((n) => n.title);
      expect(titles).toEqual([...titles].sort((a, b) => a.localeCompare(b, "fr")));
    });
  });

  it("lists the verified questions that touch the notion, as exercises, and no other", async () => {
    await inRolledBackTransaction(async (tx) => {
      const [{ id: notionId } = { id: "" }] = await tx.select({ id: notion.id }).from(notion).where(eq(notion.slug, "diagonalization"));
      const base = { domain: "linear-algebra" as const, solution: "S", explanation: "E" };
      const [m1, l3] = await addToBank(
        tx,
        [
          { ...base, level: "M1", statement: "Exercise M1" },
          { ...base, level: "L3", statement: "Exercise L3" },
        ],
        "verified",
      );
      const [pending] = await addToBank(tx, [{ ...base, level: "L3", statement: "Pending" }], "pending");
      const [elsewhere] = await addToBank(tx, [{ ...base, level: "L3", statement: "Elsewhere" }], "verified");
      await tx.insert(questionNotion).values([m1!, l3!, pending!].map((questionId) => ({ questionId, notionId })));

      const detail = NotionDetail.parse(await (await createTestApp(tx, issuer).request("/api/notions/diagonalization")).json());

      const mine = detail.exercises.filter((e) => [m1, l3, pending, elsewhere].includes(e.id));
      // By level: L3 before M1, whatever the order they were written in.
      expect(mine).toEqual([
        { id: l3, domain: "linear-algebra", level: "L3", statement: "Exercise L3" },
        { id: m1, domain: "linear-algebra", level: "M1", statement: "Exercise M1" },
      ]);
    });
  });

  it("answers 404 for an unknown or malformed slug", async () => {
    await inRolledBackTransaction(async (tx) => {
      for (const slug of ["no-such-notion", "Not_A_Slug"]) {
        const res = await createTestApp(tx, issuer).request(`/api/notions/${slug}`);
        expect(res.status).toBe(404);
        expect(await res.json()).toEqual({ error: "notion_not_found" });
      }
    });
  });
});
