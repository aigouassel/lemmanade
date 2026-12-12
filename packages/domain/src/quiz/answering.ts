import type { GradingJob, GradingRefusal, GradingRepository } from "./grading.ts";
import type { PublicQuizPage, QuizPage, QuizPageBySlug, QuizUnavailable } from "./projections.ts";
import type { Quiz } from "./quiz.ts";
import type { QuizRepository } from "./repositories.ts";

/*
 * Use cases of a ready quiz: each loads the aggregate, lets it decide, then stores the
 * decision under condition (the stored state is still the one read). Concurrency is handled
 * at the storage, the rules on the entities.
 */

/** Concurrent writes on one answer are rare: after this many, something is wrong. */
const MAX_TRIES = 3;

/** The quiz's page for its owner: its questions, their answers, the solutions they unlock. */
export async function readQuiz(quizzes: QuizRepository, userId: string, quizId: string): Promise<QuizPage | QuizUnavailable> {
  const quiz = await quizzes.findById(userId, quizId);
  if (!quiz) return "not_found";
  if (quiz.status !== "ready") return "not_ready";
  return ownerPage(quizzes, quiz);
}

/**
 * A quiz found by its slug (its shared URL), as `viewerId` may see it: the full page for its
 * owner, statements only for anyone else, signed in or not (`null`).
 */
export async function readQuizBySlug(
  quizzes: QuizRepository,
  viewerId: string | null,
  slug: string,
): Promise<QuizPageBySlug | QuizUnavailable> {
  const quiz = await quizzes.findBySlug(slug);
  if (!quiz) return "not_found";
  if (quiz.status !== "ready") return "not_ready";
  return quiz.isOwnedBy(viewerId) ? { access: "owner", quiz: await ownerPage(quizzes, quiz) } : { access: "public", quiz: publicPage(quiz) };
}

/** Statements only: no answer, no solution. */
export function publicPage(quiz: Quiz): PublicQuizPage {
  return {
    title: quiz.title,
    slug: quiz.slug,
    date: quiz.date,
    questions: quiz.slots.map(({ position, question }) => ({
      position,
      domain: question.domain,
      level: question.level,
      statement: question.statement,
    })),
  };
}

async function ownerPage(quizzes: QuizRepository, quiz: Quiz): Promise<QuizPage> {
  const toIso = (d: Date) => d.toISOString();
  return {
    id: quiz.id,
    title: quiz.title,
    slug: quiz.slug,
    date: quiz.date,
    usage: await quizzes.usage(quiz.id),
    fromBank: quiz.slots.filter((s) => s.fromBank).length,
    questions: quiz.slots.map(({ position, question, answer }) => ({
      position,
      domain: question.domain,
      level: question.level,
      statement: question.statement,
      answer: answer && {
        content: answer.content,
        updatedAt: toIso(answer.updatedAt),
        grading: answer.grading && { ...answer.grading, gradedAt: toIso(answer.grading.gradedAt) },
        gradingStatus: answer.gradingStatus,
        gradingFailure: answer.gradingFailure,
      },
      reveal: question.solutionFor(answer),
    })),
  };
}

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
