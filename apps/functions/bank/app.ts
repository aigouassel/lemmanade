import {
  openSolution,
  settleQuestion,
  submitQuestions,
  writeBrief,
  type CheckUrl,
  type VerdictTicket,
  type WorkshopRepository,
} from "@terramath/domain/quiz";
import { settleSheet, submitSheets, writeSheetBrief, type SheetWorkshopRepository } from "@terramath/domain/study";
import { BlindAnswer, SheetSubmission, SheetVerdictBody, Submission, VerdictBody, WORKSHOP_ERRORS } from "@terramath/sdk";
import { Hono, type MiddlewareHandler } from "hono";
import { z } from "zod";
import { sameText } from "./tickets.ts";

/** Who calls: the task that writes (questions or sheets), or the one that checks them. One key each. */
export type Role = "writer" | "verifier";

export type BankDeps = {
  workshop: WorkshopRepository;
  /** The sheets of the bank, for the sheet workshop. */
  sheets: SheetWorkshopRepository;
  /** The key of each role. A role cannot do the other's work. */
  keys: Record<Role, string>;
  checkUrl: CheckUrl;
  tickets: VerdictTicket;
};

const QuestionId = z.uuid();
const SheetId = z.uuid();

/**
 * The bank's door for the scheduled Claude tasks. It writes nothing itself and never calls
 * Claude: it applies the workshop's rules (@terramath/domain) and stores what passes them.
 */
export function createBankApp({ workshop, sheets, keys, checkUrl, tickets }: BankDeps) {
  const app = new Hono();

  /** Lets a request through only with the key of this role. */
  const only = (role: Role): MiddlewareHandler => async (c, next) => {
    const key = /^Bearer (.+)$/.exec(c.req.header("authorization") ?? "")?.[1];
    const caller = key && (Object.keys(keys) as Role[]).find((r) => sameText(key, keys[r]));
    if (!caller) return c.json({ error: WORKSHOP_ERRORS.unauthorized }, 401);
    if (caller !== role) return c.json({ error: WORKSHOP_ERRORS.wrongRole }, 403);
    return next();
  };

  app.get("/brief", only("writer"), async (c) => c.json(await writeBrief(workshop)));

  app.post("/questions", only("writer"), async (c) => {
    const body = Submission.safeParse(await c.req.json().catch(() => null));
    if (!body.success) return c.json({ error: WORKSHOP_ERRORS.invalidBody, issues: z.treeifyError(body.error) }, 400);
    const results = await submitQuestions(workshop, checkUrl, body.data.questions);
    console.log(`submission: ${results.filter((r) => r.accepted).length} accepted of ${results.length}`);
    return c.json({ results });
  });

  app.get("/pending", only("verifier"), async (c) => c.json({ questions: await workshop.pending() }));

  app.post("/pending/:id/answer", only("verifier"), async (c) => {
    const id = QuestionId.safeParse(c.req.param("id"));
    const body = BlindAnswer.safeParse(await c.req.json().catch(() => null));
    if (!id.success) return c.json({ error: WORKSHOP_ERRORS.notPending }, 404);
    if (!body.success) return c.json({ error: WORKSHOP_ERRORS.invalidBody }, 400);
    const opened = await openSolution(workshop, tickets, id.data, body.data.answer);
    if (opened === "blank_answer") return c.json({ error: WORKSHOP_ERRORS.invalidBody }, 400);
    if (opened === "not_pending") return c.json({ error: WORKSHOP_ERRORS.notPending }, 404);
    return c.json(opened);
  });

  app.post("/pending/:id/verdict", only("verifier"), async (c) => {
    const id = QuestionId.safeParse(c.req.param("id"));
    const body = VerdictBody.safeParse(await c.req.json().catch(() => null));
    if (!id.success) return c.json({ error: WORKSHOP_ERRORS.notPending }, 404);
    if (!body.success) return c.json({ error: WORKSHOP_ERRORS.invalidBody }, 400);
    const { ticket, ...verdict } = body.data;
    const settlement = await settleQuestion(workshop, tickets, id.data, ticket, verdict);
    if (settlement === "invalid_ticket") return c.json({ error: WORKSHOP_ERRORS.invalidTicket }, 403);
    if (settlement === "reason_required") return c.json({ error: WORKSHOP_ERRORS.invalidBody }, 400);
    if (settlement === "not_pending") return c.json({ error: WORKSHOP_ERRORS.notPending }, 404);
    console.log(`verdict: ${id.data} ${verdict.agrees ? "verified" : "refused"}`);
    return c.json({ status: verdict.agrees ? "verified" : "refused" });
  });

  // The sheet workshop (docs/sheet-workshop.md): the same two roles, on sheets.

  app.get("/sheets/brief", only("writer"), async (c) => c.json(await writeSheetBrief(sheets)));

  app.post("/sheets", only("writer"), async (c) => {
    const body = SheetSubmission.safeParse(await c.req.json().catch(() => null));
    if (!body.success) return c.json({ error: WORKSHOP_ERRORS.invalidBody, issues: z.treeifyError(body.error) }, 400);
    const results = await submitSheets(sheets, body.data.sheets);
    console.log(`sheet submission: ${results.filter((r) => r.accepted).length} accepted of ${results.length}`);
    return c.json({ results });
  });

  app.get("/sheets/pending", only("verifier"), async (c) => c.json({ sheets: await sheets.pending() }));

  app.post("/sheets/pending/:id/verdict", only("verifier"), async (c) => {
    const id = SheetId.safeParse(c.req.param("id"));
    const body = SheetVerdictBody.safeParse(await c.req.json().catch(() => null));
    if (!id.success) return c.json({ error: WORKSHOP_ERRORS.sheetNotPending }, 404);
    if (!body.success) return c.json({ error: WORKSHOP_ERRORS.invalidBody }, 400);
    const settlement = await settleSheet(sheets, id.data, body.data);
    if (settlement === "reason_required") return c.json({ error: WORKSHOP_ERRORS.invalidBody }, 400);
    if (settlement === "not_pending") return c.json({ error: WORKSHOP_ERRORS.sheetNotPending }, 404);
    console.log(`sheet verdict: ${id.data} ${body.data.agrees ? "verified" : "refused"}`);
    return c.json({ status: body.data.agrees ? "verified" : "refused" });
  });

  return app;
}
