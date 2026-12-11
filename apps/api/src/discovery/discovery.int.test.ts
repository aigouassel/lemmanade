import { DISCOVERY_ERRORS, LEVELS } from "@lemmanade/shared";
import { sql } from "drizzle-orm";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createTestApp } from "../../test/app.ts";
import { inRolledBackTransaction } from "../../test/db.ts";
import { createTestIssuer } from "../../test/jwt.ts";
import { sqlClient, type Db } from "../db/client.ts";
import { addToBank } from "../quiz/bank.ts";

/*
 * Discovery mode through the API, against the real database (Neon dev branch): public
 * routes, called without any token. Each test runs in a rolled-back transaction.
 */

let issuer: Awaited<ReturnType<typeof createTestIssuer>>;

beforeAll(async () => {
  issuer = await createTestIssuer();
});

afterAll(async () => {
  await sqlClient.end();
});

/** An anonymous request: no Authorization header. */
function call(tx: Db, method: string, path: string, body?: unknown) {
  const app = createTestApp(tx, issuer);
  return app.request(`/api${path}`, {
    method,
    ...(body !== undefined && { headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }),
  });
}

/** A bank question with a recognisable solution and one reference. */
async function secretQuestion(tx: Db) {
  const [id] = await addToBank(tx, [
    {
      level: "L3",
      domain: "groups",
      statement: "Discovery statement",
      solution: "SECRET-SOLUTION",
      explanation: "SECRET-PROOF",
      references: [{ title: "Lemme", url: "https://fr.wikipedia.org/wiki/Lemme", source: "Wikipédia", scope: "topic", note: "Note" }],
    },
  ]);
  return id!;
}

describe("GET /api/discovery", () => {
  it("draws, without an account, one question per level in three different domains, statements only", async () => {
    await inRolledBackTransaction(async (tx) => {
      await secretQuestion(tx);
      // The dev bank holds questions of every level: three questions to draw.
      const res = await call(tx, "GET", "/discovery");

      expect(res.status).toBe(200);
      const { questions } = await res.json();
      expect(questions.map((q: { level: string }) => q.level)).toEqual([...LEVELS]);
      expect(questions.map((q: { position: number }) => q.position)).toEqual([1, 2, 3]);
      expect(new Set(questions.map((q: { domain: string }) => q.domain)).size).toBe(3);
      for (const q of questions) expect(Object.keys(q).sort()).toEqual(["domain", "id", "level", "position", "statement"]);
    });
  });

  it("stores nothing", async () => {
    await inRolledBackTransaction(async (tx) => {
      const count = async () =>
        (
          await tx.execute<{ n: string }>(
            sql`select (select count(*) from quiz) + (select count(*) from quiz_question) + (select count(*) from question_seen)
                     + (select count(*) from answer) + (select count(*) from claude_usage) + (select count(*) from question) as n`,
          )
        )[0]!.n;
      const before = await count();

      const { questions } = await (await call(tx, "GET", "/discovery")).json();
      await call(tx, "POST", `/discovery/questions/${questions[0].id}/reveal`, { content: "My answer" });

      expect(await count()).toBe(before);
    });
  });
});

describe("POST /api/discovery/questions/:id/reveal", () => {
  it("gives the solution, its explanation and references once an answer is written", async () => {
    await inRolledBackTransaction(async (tx) => {
      const id = await secretQuestion(tx);

      const res = await call(tx, "POST", `/discovery/questions/${id}/reveal`, { content: "Je pense que oui." });

      expect(res.status).toBe(200);
      expect(await res.json()).toEqual({
        solution: "SECRET-SOLUTION",
        explanation: "SECRET-PROOF",
        references: [{ title: "Lemme", url: "https://fr.wikipedia.org/wiki/Lemme", source: "Wikipédia", scope: "topic", note: "Note" }],
      });
    });
  });

  it("refuses without an answer: no solution before the visitor has tried", async () => {
    await inRolledBackTransaction(async (tx) => {
      const id = await secretQuestion(tx);

      for (const body of [{ content: "   " }, {}, undefined]) {
        const res = await call(tx, "POST", `/discovery/questions/${id}/reveal`, body);
        expect(res.status).toBe(400);
        expect(await res.json()).toEqual({ error: DISCOVERY_ERRORS.invalidAnswer });
      }
    });
  });

  it("answers 404 for an unknown question, and for a malformed id", async () => {
    await inRolledBackTransaction(async (tx) => {
      for (const id of ["00000000-0000-4000-8000-000000000000", "not-a-uuid"]) {
        const res = await call(tx, "POST", `/discovery/questions/${id}/reveal`, { content: "x" });
        expect(res.status).toBe(404);
        expect(await res.json()).toEqual({ error: DISCOVERY_ERRORS.notFound });
      }
    });
  });
});
