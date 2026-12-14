import type { Solution } from "../types.ts";

/** The shared bank, read-only: discovery reveals a question's solution from it. */
export interface BankRepository {
  /** A question's solution, explanation and references; `null`: no such question. */
  solution(questionId: string): Promise<Solution | null>;
}
