import { createDb, type Db } from "@terramath/db";
import { DrizzleWorkshopRepository } from "@terramath/db/quiz";
import { notion, question, questionNotion, reference, sheet } from "@terramath/db/schema";
import { DrizzleSheetWorkshopRepository } from "@terramath/db/study";
import type { SheetKind } from "@terramath/sdk";
import { eq, TransactionRollbackError } from "drizzle-orm";
import { afterAll, describe, expect, it } from "vitest";
import { createBankApp } from "./app.ts";
import { hmacTickets } from "./tickets.ts";

const { db, sqlClient } = createDb(process.env.DATABASE_URL!, { max: 1 });
afterAll(() => sqlClient.end());

/** Runs `fn` in a transaction that is always rolled back: the `dev` bank keeps no trace of it. */
async function inRolledBackTransaction(fn: (tx: Db) => Promise<void>): Promise<void> {
  try {
    await db.transaction(async (tx) => {
      await fn(tx);
      tx.rollback();
    });
  } catch (e) {
    if (!(e instanceof TransactionRollbackError)) throw e;
  }
}

/** The function on the real database, with test keys and every URL loading. */
function bank(tx: Db) {
  const app = createBankApp({
    workshop: new DrizzleWorkshopRepository(tx),
    sheets: new DrizzleSheetWorkshopRepository(tx),
    keys: { writer: "writer-key", verifier: "verifier-key" },
    checkUrl: async () => true,
    tickets: hmacTickets("ticket-secret"),
  });
  return (method: string, path: string, key: string, body?: unknown) =>
    app.request(path, {
      method,
      headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
      ...(body !== undefined && { body: JSON.stringify(body) }),
    });
}

describe("the bank function against the database", () => {
  it("takes a question from the writer to the verifier: pending, then verified, with its notion and reference", async () => {
    await inRolledBackTransaction(async (tx) => {
      const call = bank(tx);
      const [someNotion] = await tx.select().from(notion).limit(1);
      const submitted = {
        level: someNotion!.level,
        domain: someNotion!.domain,
        statement: "Workshop test statement, never in the bank",
        solution: "42",
        explanation: "Because.",
        references: [{ title: "Lemme", url: "https://fr.wikipedia.org/wiki/Lemme", source: "Wikipédia", scope: "topic" }],
        notions: [someNotion!.slug],
      };

      const brief = await (await call("GET", "/brief", "writer-key")).json();
      expect(brief.thinnest.length).toBeGreaterThan(0);

      const { results } = await (await call("POST", "/questions", "writer-key", { questions: [submitted, submitted] })).json();
      expect(results[0].accepted).toBe(true);
      expect(results[1]).toEqual({ accepted: false, reason: "duplicate" });
      const id: string = results[0].id;

      const [stored] = await tx.select().from(question).where(eq(question.id, id));
      expect(stored).toMatchObject({ status: "pending", refusalReason: null });
      expect(await tx.select().from(reference).where(eq(reference.questionId, id))).toHaveLength(1);
      expect(await tx.select().from(questionNotion).where(eq(questionNotion.questionId, id))).toEqual([
        { questionId: id, notionId: someNotion!.id },
      ]);

      const pending = await (await call("GET", "/pending", "verifier-key")).json();
      expect(pending.questions).toContainEqual({ id, level: submitted.level, domain: submitted.domain, statement: submitted.statement });

      const opened = await (await call("POST", `/pending/${id}/answer`, "verifier-key", { answer: "42" })).json();
      expect(opened).toMatchObject({ solution: "42", explanation: "Because." });
      const verdict = await call("POST", `/pending/${id}/verdict`, "verifier-key", { agrees: true, ticket: opened.ticket });
      expect(await verdict.json()).toEqual({ status: "verified" });

      const [settled] = await tx.select().from(question).where(eq(question.id, id));
      expect(settled!.status).toBe("verified");
      // Settled once: it is no longer pending.
      expect((await call("POST", `/pending/${id}/answer`, "verifier-key", { answer: "42" })).status).toBe(404);
    });
  });

  it("keeps the reason of a refusal, and rejects a notion that does not exist", async () => {
    await inRolledBackTransaction(async (tx) => {
      const call = bank(tx);
      const [someNotion] = await tx.select().from(notion).limit(1);
      const base = {
        level: someNotion!.level,
        domain: someNotion!.domain,
        solution: "S",
        explanation: "E",
        references: [{ title: "Lemme", url: "https://fr.wikipedia.org/wiki/Lemme", source: "Wikipédia", scope: "topic" }],
      };

      const { results } = await (
        await call("POST", "/questions", "writer-key", {
          questions: [
            { ...base, statement: "Workshop test, unknown notion", notions: ["no-such-notion-in-the-graph"] },
            { ...base, statement: "Workshop test, to refuse", notions: [someNotion!.slug] },
          ],
        })
      ).json();
      expect(results[0]).toEqual({ accepted: false, reason: "unknown_notion", detail: "no-such-notion-in-the-graph" });
      const id: string = results[1].id;

      const opened = await (await call("POST", `/pending/${id}/answer`, "verifier-key", { answer: "T" })).json();
      await call("POST", `/pending/${id}/verdict`, "verifier-key", { agrees: false, ticket: opened.ticket, reason: "I find T, not S" });

      const [refused] = await tx.select().from(question).where(eq(question.id, id));
      expect(refused).toMatchObject({ status: "refused", refusalReason: "I find T, not S" });
    });
  });
});

/** A sound sheet of this kind for this notion. */
const sheetOf = (notion: string, kind: SheetKind, intro = "Workshop test sheet, never in the bank.") =>
  kind === "course"
    ? { notion, kind, content: { intro, definitions: [{ term: "T", statement: "$x$" }], theorems: [], examples: [] } }
    : {
        notion,
        kind,
        content: {
          goal: intro,
          whenToUse: "Quand",
          steps: [
            { title: "Un", detail: "D" },
            { title: "Deux", detail: "D" },
          ],
          pitfalls: [],
          workedExample: { statement: "E", solution: "S" },
        },
      };

describe("the sheet workshop against the database", () => {
  it("takes a sheet from the brief to the verifier: refused with its reason, written again, then verified", async () => {
    await inRolledBackTransaction(async (tx) => {
      const call = bank(tx);

      const brief = await (await call("GET", "/sheets/brief", "writer-key")).json();
      expect(brief.domain).not.toBeNull();
      const target = brief.notions[0];
      expect(target.domain).toBe(brief.domain);
      const kind: SheetKind = target.missing[0];

      const first = await (await call("POST", "/sheets", "writer-key", { sheets: [sheetOf(target.slug, kind)] })).json();
      expect(first.results[0].accepted).toBe(true);
      const id: string = first.results[0].id;
      const [stored] = await tx.select().from(sheet).where(eq(sheet.id, id));
      expect(stored).toMatchObject({ kind, status: "pending", refusalReason: null });

      const pending = await (await call("GET", "/sheets/pending", "verifier-key")).json();
      expect(pending.sheets).toContainEqual(
        expect.objectContaining({ id, kind, notion: expect.objectContaining({ slug: target.slug }), prerequisites: target.prerequisites }),
      );
      // Pending: the kind is taken, and leaves the brief.
      const again = await (await call("POST", "/sheets", "writer-key", { sheets: [sheetOf(target.slug, kind)] })).json();
      expect(again.results).toEqual([{ accepted: false, reason: "already_written" }]);

      const refused = await call("POST", `/sheets/pending/${id}/verdict`, "verifier-key", { agrees: false, reason: "Le théorème est faux." });
      expect(await refused.json()).toEqual({ status: "refused" });
      const afterRefusal = await (await call("GET", "/sheets/brief", "writer-key")).json();
      expect(afterRefusal.notions.find((n: { slug: string }) => n.slug === target.slug).refusals).toEqual([
        { kind, reason: "Le théorème est faux." },
      ]);

      const rewritten = await (await call("POST", "/sheets", "writer-key", { sheets: [sheetOf(target.slug, kind, "Mieux.")] })).json();
      expect(rewritten.results).toEqual([{ accepted: true, id }]);
      const [replaced] = await tx.select().from(sheet).where(eq(sheet.id, id));
      expect(replaced).toMatchObject({ status: "pending", refusalReason: null });

      const verified = await call("POST", `/sheets/pending/${id}/verdict`, "verifier-key", { agrees: true });
      expect(await verified.json()).toEqual({ status: "verified" });
      const [settled] = await tx.select().from(sheet).where(eq(sheet.id, id));
      expect(settled!.status).toBe("verified");
      // Settled once: it is no longer pending.
      expect((await call("POST", `/sheets/pending/${id}/verdict`, "verifier-key", { agrees: true })).status).toBe(404);
    });
  });

  it("refuses an unknown notion, and a kind a hand-written sheet already holds", async () => {
    await inRolledBackTransaction(async (tx) => {
      const call = bank(tx);
      const [written] = await tx
        .select({ slug: notion.slug, kind: sheet.kind })
        .from(sheet)
        .innerJoin(notion, eq(notion.id, sheet.notionId))
        .where(eq(sheet.status, "verified"))
        .limit(1);

      const { results } = await (
        await call("POST", "/sheets", "writer-key", {
          sheets: [sheetOf("no-such-notion-in-the-graph", "course"), sheetOf(written!.slug, written!.kind)],
        })
      ).json();

      expect(results).toEqual([
        { accepted: false, reason: "unknown_notion", detail: "no-such-notion-in-the-graph" },
        { accepted: false, reason: "already_written" },
      ]);
    });
  });
});
