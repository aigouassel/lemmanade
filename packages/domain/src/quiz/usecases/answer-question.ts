import type { QuizRepository } from "../repositories/quiz-repository.ts";
import type { QuizUnavailable } from "../types.ts";

/*
 * Use cases of a ready quiz: each loads the aggregate, lets it decide, then stores the
 * decision under condition (the stored state is still the one read). Concurrency is handled
 * at the storage, the rules on the entities.
 */

/** Concurrent writes on one answer are rare: after this many, something is wrong. */
const MAX_TRIES = 3;

/** Saves the user's answer to a question of their quiz (see Answer.edit for what it keeps). */
export async function answerQuestion(
  quizzes: QuizRepository,
  userId: string,
  quizId: string,
  position: number,
  content: string,
  now: Date = new Date(),
): Promise<QuizUnavailable | "saved"> {
  for (let tries = 0; tries < MAX_TRIES; tries++) {
    const quiz = await quizzes.findById(userId, quizId);
    if (!quiz) return "not_found";
    const decision = quiz.answer(position, content, now);
    if (typeof decision === "string") return decision;
    if (decision.next === decision.previous) return "saved";
    if (await quizzes.saveAnswer(quiz.id, position, decision)) return "saved";
    // Changed since it was read (another save, a correction landing): decide again on the new state.
  }
  throw new Error(`The answer ${quizId}/${position} kept changing while being saved`);
}
