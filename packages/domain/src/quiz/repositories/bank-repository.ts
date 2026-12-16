import type { Question } from "../entities/question.ts";
import type { ExerciseNotion, QuestionStatus } from "../types.ts";

/** A question as the bank holds it: where it stands, and the notions it touches. */
export type BankEntry = { question: Question; status: QuestionStatus; notions: ExerciseNotion[] };

/** The shared bank, read-only: the page of an exercise reads a question from it. */
export interface BankRepository {
  /** A question of the bank, whatever its status, with its notions sorted by title; `null`: no such question. */
  find(questionId: string): Promise<BankEntry | null>;
}
