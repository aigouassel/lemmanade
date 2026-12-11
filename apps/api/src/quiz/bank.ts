import type { Domain, Level, Reference } from "@lemmanade/shared";
import type { Db } from "../db/client.ts";
import { question, questionSeen, quizQuestion, reference } from "../db/schema.ts";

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

/**
 * Puts bank questions in a quiz's slots (`slots[i]` goes to `positions[i]`, by default 1, 2, 3)
 * and records that the user has seen them: from now on they are never served to them again.
 */
export async function fillSlots(
  db: Db,
  userId: string,
  quizId: string,
  questionIds: string[],
  positions: number[] = questionIds.map((_, i) => i + 1),
): Promise<void> {
  if (questionIds.length === 0) return;
  await db.insert(quizQuestion).values(questionIds.map((questionId, i) => ({ quizId, position: positions[i]!, questionId })));
  await db
    .insert(questionSeen)
    .values(questionIds.map((questionId) => ({ userId, questionId })))
    .onConflictDoNothing();
}
