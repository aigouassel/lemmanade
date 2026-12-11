import { LEVELS, type DiscoveryQuiz, type Reveal } from "@lemmanade/shared";
import { asc, eq, inArray, sql } from "drizzle-orm";
import type { Db } from "../db/client.ts";
import { question, reference } from "../db/schema.ts";
import { positionOf } from "../quiz/bank.ts";
import { chooseBankSlots } from "../quiz/compose.ts";

/*
 * Discovery mode, for visitors without an account: read-only. No quiz, answer or "seen"
 * question is ever stored (there is nobody to attach them to), and Claude is never called.
 * Product rules and implementation choices: docs/discovery-mode.md.
 */

/**
 * A quiz drawn at random from the whole bank: one question per level, three different
 * domains, as for a signed-in user but without any memory of what was already seen.
 * Fewer than three questions when the bank has no question for a level.
 *
 * @param random injectable for tests (returns a number in [0, 1))
 */
export async function drawDiscoveryQuiz(db: Db, random: () => number = Math.random): Promise<DiscoveryQuiz> {
  // One random question per (level, domain): enough to choose the best assignment.
  const candidates = await db
    .selectDistinctOn([question.level, question.domain], { id: question.id, level: question.level, domain: question.domain })
    .from(question)
    .orderBy(question.level, question.domain, sql`random()`);
  const picks = [...chooseBankSlots(candidates, random).values()];
  if (picks.length === 0) return { questions: [] };

  const rows = await db
    .select({ id: question.id, domain: question.domain, level: question.level, statement: question.statement })
    .from(question)
    .where(
      inArray(
        question.id,
        picks.map((p) => p.id),
      ),
    );
  const questions = rows
    .map((q) => ({ ...q, position: positionOf(q.level) }))
    .sort((a, b) => LEVELS.indexOf(a.level) - LEVELS.indexOf(b.level));
  return { questions };
}

/** The solution of a bank question, its explanation and references; `null`: no such question. */
export async function revealQuestion(db: Db, questionId: string): Promise<Reveal | null> {
  const [found] = await db
    .select({ solution: question.solution, explanation: question.explanation })
    .from(question)
    .where(eq(question.id, questionId));
  if (!found) return null;
  const references = await db
    .select({ title: reference.title, url: reference.url, source: reference.source, scope: reference.scope, note: reference.note })
    .from(reference)
    .where(eq(reference.questionId, questionId))
    .orderBy(asc(reference.scope), asc(reference.title));
  return {
    ...found,
    references: references.map(({ note, ...r }) => ({ ...r, ...(note && { note }) })),
  };
}
