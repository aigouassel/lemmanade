import type { GradingRepository } from "../repositories/grading-repository.ts";
import type { QuizRepository } from "../repositories/quiz-repository.ts";
import type { GradingJob, GradingRefusal } from "../types.ts";

/** Starts the correction of an answer, if the quiz allows it and nobody started it meanwhile. */
export async function startGrading(
  quizzes: QuizRepository,
  gradings: GradingRepository,
  userId: string,
  quizId: string,
  position: number,
): Promise<GradingJob | GradingRefusal> {
  const quiz = await quizzes.findById(userId, quizId);
  if (!quiz) return "not_found";
  const job = quiz.startGrading(position);
  if (typeof job === "string") return job;
  // Someone got there first between the read and the write: the same answer is being graded.
  return (await gradings.markStarted(job)) ? job : "grading_in_progress";
}
