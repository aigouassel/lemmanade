import { LEVELS, type Domain, type Level, type Reference } from "@lemmanade/shared";
import type { Db } from "../db/client.ts";
import { question, questionSeen, quizQuestion, reference } from "../db/schema.ts";

/** The slot of a level in a quiz: L1-L2 → 1, L3 → 2, M1 → 3. */
export function positionOf(level: Level): number {
  return LEVELS.indexOf(level) + 1;
}

/** A question to add to the bank, with its references. */
export type NewQuestion = {
  domain: Domain;
  level: Level;
  statement: string;
  solution: string;
  explanation: string;
  references?: Reference[];
};

/** Adds questions to the shared bank; returns their ids, in the same order. */
export async function addToBank(db: Db, questions: NewQuestion[]): Promise<string[]> {
  if (questions.length === 0) return [];
  const stored = await db
    .insert(question)
    .values(questions.map(({ references: _, ...q }) => q))
    .returning({ id: question.id });
  // `insert … returning` gives the rows back in the order they were sent.
  const ids = stored.map((s) => s.id);
  const references = questions.flatMap((q, i) => (q.references ?? []).map((r) => ({ questionId: ids[i]!, ...r })));
  if (references.length > 0) await db.insert(reference).values(references);
  return ids;
}

/** Puts bank questions in a quiz's slots: `questionIds[i]` goes to `positions[i]`. */
export async function placeInQuiz(db: Db, quizId: string, questionIds: string[], positions: number[]): Promise<void> {
  if (questionIds.length === 0) return;
  await db.insert(quizQuestion).values(questionIds.map((questionId, i) => ({ quizId, position: positions[i]!, questionId })));
}

/** Records that the user has seen these questions: from now on they are never served to them again. */
export async function markSeen(db: Db, userId: string, questionIds: string[]): Promise<void> {
  if (questionIds.length === 0) return;
  await db
    .insert(questionSeen)
    .values(questionIds.map((questionId) => ({ userId, questionId })))
    .onConflictDoNothing();
}

/** Puts bank questions in slots 1, 2, 3 of a ready quiz, seen by the user (seed and tests). */
export async function fillSlots(db: Db, userId: string, quizId: string, questionIds: string[]): Promise<void> {
  await placeInQuiz(
    db,
    quizId,
    questionIds,
    questionIds.map((_, i) => i + 1),
  );
  await markSeen(db, userId, questionIds);
}
