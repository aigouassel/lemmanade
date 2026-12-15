import { DISCOVERY_ERRORS } from "@terramath/sdk";
import { eq, sql } from "drizzle-orm";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createTestApp } from "../../test/app.ts";
import { createQuiz, createThrowawayAccount, inRolledBackTransaction } from "../../test/db.ts";
import { createTestIssuer } from "../../test/jwt.ts";
import { sqlClient, type Db } from "../db/client.ts";
import { quiz, userProfile } from "@terramath/db/schema";
import { addToBank } from "@terramath/db/quiz";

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
  ], "verified");
  return id!;
}

/** Someone's ready quiz, answered: discovery must never show the answers. Its slug. */
async function someonesQuiz(tx: Db): Promise<string> {
  const owner = await createThrowawayAccount(tx, "owner@terramath.test");
  await tx.insert(userProfile).values({ id: owner });
  const id = await createQuiz(tx, owner, "2026-12-11", [{ content: "OWNER-ANSWER", grade: "correct" }, null, null]);
  const [row] = await tx.select({ slug: quiz.slug }).from(quiz).where(eq(quiz.id, id));
  return row!.slug;
}

describe("GET /api/discovery", () => {
  it("draws, without an account, the slug of a ready quiz", async () => {
    await inRolledBackTransaction(async (tx) => {
      await someonesQuiz(tx);
      const res = await call(tx, "GET", "/discovery");

      expect(res.status).toBe(200);
      const { slug } = await res.json();
      const [found] = await tx.select({ status: quiz.status }).from(quiz).where(eq(quiz.slug, slug));
      expect(found?.status).toBe("ready");
    });
  });
});

describe("GET /api/discovery/:slug", () => {
  it("shows the quiz's title, day and statements, never its owner's answers nor the solutions", async () => {
    await inRolledBackTransaction(async (tx) => {
      const slug = await someonesQuiz(tx);
      const res = await call(tx, "GET", `/discovery/${slug}`);

      expect(res.status).toBe(200);
      const body = await res.json();
      expect(body).toMatchObject({ slug, date: "2026-12-11", title: expect.any(String) });
      expect(body.questions.map((q: { position: number }) => q.position)).toEqual([1, 2, 3]);
      for (const q of body.questions) expect(Object.keys(q).sort()).toEqual(["domain", "id", "level", "position", "statement"]);
      expect(JSON.stringify(body)).not.toMatch(/OWNER-ANSWER|Solution|Explanation/);
    });
  });

  it("answers 404 for an unknown or malformed slug", async () => {
    await inRolledBackTransaction(async (tx) => {
      for (const slug of ["no-such-quiz-anywhere", "Not A Slug"]) {
        const res = await call(tx, "GET", `/discovery/${encodeURIComponent(slug)}`);
        expect(res.status).toBe(404);
        expect(await res.json()).toEqual({ error: DISCOVERY_ERRORS.quizNotFound });
      }
    });
  });

  it("stores nothing", async () => {
    await inRolledBackTransaction(async (tx) => {
      const slug = await someonesQuiz(tx);
      const count = async () =>
        (
          await tx.execute<{ n: string }>(
            sql`select (select count(*) from quiz) + (select count(*) from quiz_question) + (select count(*) from question_seen)
                     + (select count(*) from answer) + (select count(*) from claude_usage) + (select count(*) from question) as n`,
          )
        )[0]!.n;
      const before = await count();

      const { questions } = await (await call(tx, "GET", `/discovery/${slug}`)).json();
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
