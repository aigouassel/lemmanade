import type { QuizRepository } from "../repositories/quiz-repository.ts";

/** Removes the user's quiz if it can be removed (a failed one). */
export async function removeQuiz(
  quizzes: QuizRepository,
  userId: string,
  quizId: string,
): Promise<"removed" | "not_removable" | "not_found"> {
  const quiz = await quizzes.findById(userId, quizId);
  if (!quiz) return "not_found";
  if (!quiz.isRemovable) return "not_removable";
  // A failed quiz stays failed: the condition on its status only guards against a removal racing this one.
  return (await quizzes.remove(quiz)) ? "removed" : "not_found";
}
