import type { Domain, QuizSummary } from "@lemmanade/shared";
import { and, desc, eq, inArray, max } from "drizzle-orm";
import type { Db } from "../db/client.ts";
import { claudeUsage, question, quiz, reference } from "../db/schema.ts";
import type { UsageMeter } from "../usage/meter.ts";
import { pickSlots } from "./domains.ts";
import { classifyFailure } from "./failure.ts";
import { generateQuestions } from "./pipeline.ts";
import type { GeneratedQuestion, GenerationSteps } from "./steps.ts";

/*
 * The storage side of a generation: create the quiz, run the pipeline in the background,
 * store its questions or its failure. Claude is reached only through `GenerationSteps`.
 */

/** Statements shown to the writer per domain, so it doesn't ask the same question twice. */
const AVOID_PER_DOMAIN = 20;

/** Today in Paris, `YYYY-MM-DD` (the `en-CA` locale formats dates that way). */
export function todayInParis(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Paris" }).format(now);
}

/**
 * Inserts a quiz in the `generating` state. `null` when the user already has one generating:
 * the partial unique index `quiz_one_generating_per_user_idx` refuses it, even under a race.
 */
export async function createGeneratingQuiz(db: Db, userId: string): Promise<QuizSummary | null> {
  const [created] = await db
    .insert(quiz)
    .values({ userId, date: todayInParis(), status: "generating" })
    .onConflictDoNothing()
    .returning({ id: quiz.id, date: quiz.date });
  return created ? { ...created, status: "generating" } : null;
}

/**
 * Runs the whole generation of a quiz. Never throws: a failure is stored on the quiz.
 * `meter` is the one the steps report to: its totals are recorded whatever the outcome, and
 * before the quiz leaves `generating`, so the registry never shows a finished quiz without
 * its cost.
 */
export async function runGeneration(
  db: Db,
  steps: GenerationSteps,
  meter: UsageMeter,
  quizId: string,
  userId: string,
): Promise<void> {
  let questions: GeneratedQuestion[] | undefined;
  let failure: unknown;
  try {
    const lastUsed = await domainsLastUsed(db, userId);
    const slots = pickSlots(lastUsed);
    const avoid = await statementsAlreadyAsked(
      db,
      userId,
      slots.map((s) => s.domain),
    );
    questions = await generateQuestions(steps, slots, avoid);
  } catch (e) {
    failure = e;
  }

  await recordUsage(db, meter, userId, quizId);

  try {
    if (questions) return await saveQuestions(db, quizId, questions);
  } catch (e) {
    failure = e;
  }
  const reason = classifyFailure(failure);
  if (reason === "internal") console.error(`[generation] quiz ${quizId} failed:`, failure);
  await db
    .update(quiz)
    .set({ status: "failed", failure: reason })
    .where(and(eq(quiz.id, quizId), eq(quiz.status, "generating")));
}

/** Stores what the generation cost. Losing this row must not lose the quiz: errors are logged. */
async function recordUsage(db: Db, meter: UsageMeter, userId: string, quizId: string): Promise<void> {
  const { calls, ...totals } = meter.totals;
  if (calls === 0) return;
  try {
    await db.insert(claudeUsage).values({ userId, quizId, purpose: "generation", calls, ...totals });
  } catch (e) {
    console.error(`[usage] could not record the usage of quiz ${quizId}:`, e);
  }
}

/**
 * At startup: a quiz still `generating` belongs to a process that is gone (restart, crash),
 * and nothing will ever finish it. Returns how many were marked as interrupted.
 */
export async function markInterruptedGenerations(db: Db): Promise<number> {
  const rows = await db
    .update(quiz)
    .set({ status: "failed", failure: "interrupted" })
    .where(eq(quiz.status, "generating"))
    .returning({ id: quiz.id });
  return rows.length;
}

async function domainsLastUsed(db: Db, userId: string): Promise<Map<Domain, Date>> {
  const rows = await db
    .select({ domain: question.domain, last: max(quiz.createdAt) })
    .from(question)
    .innerJoin(quiz, eq(quiz.id, question.quizId))
    .where(eq(quiz.userId, userId))
    .groupBy(question.domain);
  return new Map(rows.flatMap((r) => (r.last ? [[r.domain, r.last] as const] : [])));
}

async function statementsAlreadyAsked(db: Db, userId: string, domains: Domain[]): Promise<Map<Domain, string[]>> {
  const rows = await db
    .select({ domain: question.domain, statement: question.statement })
    .from(question)
    .innerJoin(quiz, eq(quiz.id, question.quizId))
    .where(and(eq(quiz.userId, userId), inArray(question.domain, domains)))
    .orderBy(desc(quiz.createdAt));

  const byDomain = new Map<Domain, string[]>();
  for (const { domain, statement } of rows) {
    const list = byDomain.get(domain) ?? [];
    if (list.length < AVOID_PER_DOMAIN) list.push(statement);
    byDomain.set(domain, list);
  }
  return byDomain;
}

/** Stores the questions and their references, and marks the quiz ready, all or nothing. */
async function saveQuestions(db: Db, quizId: string, questions: GeneratedQuestion[]): Promise<void> {
  await db.transaction(async (tx) => {
    await tx.insert(question).values(
      questions.map((q, i) => ({
        quizId,
        position: i + 1,
        domain: q.domain,
        level: q.level,
        statement: q.statement,
        solution: q.solution,
        explanation: q.explanation,
      })),
    );
    const references = questions.flatMap((q, i) => q.references.map((r) => ({ quizId, position: i + 1, ...r })));
    if (references.length > 0) await tx.insert(reference).values(references);
    await tx.update(quiz).set({ status: "ready" }).where(eq(quiz.id, quizId));
  });
}
