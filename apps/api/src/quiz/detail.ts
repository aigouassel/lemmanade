import type { QuestionDetail, QuizDetail, Reference } from "@lemmanade/shared";
import { and, asc, eq, inArray, sql } from "drizzle-orm";
import type { Db } from "../db/client.ts";
import { answer, question, quiz, quizQuestion, reference } from "../db/schema.ts";
import { takenFromBank, toQuizUsage, usageByQuiz } from "./repository.ts";

/** Why a quiz page can't be served: not this user's quiz, or no questions (generating / failed). */
export type QuizUnavailable = "not_found" | "not_ready";

/**
 * A ready quiz with its questions and the user's answers. The solution, explanation and
 * references of a question are only included once the user has answered it.
 */
export async function getQuizDetail(db: Db, userId: string, quizId: string): Promise<QuizDetail | QuizUnavailable> {
  const usage = usageByQuiz(db);
  const [row] = await db
    .select({
      id: quiz.id,
      date: quiz.date,
      status: quiz.status,
      costMicroUsd: usage.costMicroUsd,
      inputTokens: usage.inputTokens,
      outputTokens: usage.outputTokens,
      webSearches: usage.webSearches,
    })
    .from(quiz)
    .leftJoin(usage, eq(usage.quizId, quiz.id))
    .where(and(eq(quiz.id, quizId), eq(quiz.userId, userId)));
  if (!row) return "not_found";
  if (row.status !== "ready") return "not_ready";

  const questions = await db
    .select({ position: quizQuestion.position, fromBank: takenFromBank, question, answer })
    .from(quizQuestion)
    .innerJoin(quiz, eq(quiz.id, quizQuestion.quizId))
    .innerJoin(question, eq(question.id, quizQuestion.questionId))
    .leftJoin(answer, and(eq(answer.quizId, quizQuestion.quizId), eq(answer.position, quizQuestion.position)))
    .where(eq(quizQuestion.quizId, quizId))
    .orderBy(asc(quizQuestion.position));

  const questionIds = questions.map((q) => q.question.id);
  const references =
    questionIds.length === 0
      ? []
      : await db
          .select()
          .from(reference)
          .where(inArray(reference.questionId, questionIds))
          .orderBy(asc(reference.scope), asc(reference.title));

  return {
    id: row.id,
    date: row.date,
    usage: toQuizUsage(row),
    fromBank: questions.filter((q) => q.fromBank).length,
    questions: questions.map(({ position, question: q, answer: a }): QuestionDetail => {
      const own: Reference[] = references
        .filter((r) => r.questionId === q.id)
        .map((r) => ({ title: r.title, url: r.url, source: r.source, scope: r.scope, ...(r.note && { note: r.note }) }));
      return {
        position,
        domain: q.domain,
        level: q.level,
        statement: q.statement,
        answer: a && {
          content: a.content,
          updatedAt: a.updatedAt.toISOString(),
          grading:
            a.grade && a.verdict !== null && a.feedback !== null && a.gradedAt
              ? { grade: a.grade, verdict: a.verdict, feedback: a.feedback, gradedAt: a.gradedAt.toISOString() }
              : null,
          gradingStatus: a.gradingStatus,
          gradingFailure: a.gradingFailure,
        },
        // The rule "no solution before an answer" lives here, on the server.
        reveal: a ? { solution: q.solution, explanation: q.explanation, references: own } : null,
      };
    }),
  };
}

/**
 * Saves the user's answer to a question. A changed answer loses its grading (it graded
 * another text), and any correction running or failed on the old text; saving the same text
 * again keeps all of it, and keeps `updated_at`.
 */
export async function saveAnswer(
  db: Db,
  userId: string,
  quizId: string,
  position: number,
  content: string,
): Promise<QuizUnavailable | "saved"> {
  const [target] = await db
    .select({ status: quiz.status, position: quizQuestion.position })
    .from(quiz)
    .leftJoin(quizQuestion, and(eq(quizQuestion.quizId, quiz.id), eq(quizQuestion.position, position)))
    .where(and(eq(quiz.id, quizId), eq(quiz.userId, userId)));
  if (!target) return "not_found";
  if (target.status !== "ready") return "not_ready";
  if (target.position === null) return "not_found";

  // `excluded` is the row we tried to insert; compared with the stored one in SQL, so the
  // decision and the write happen in one statement.
  const unchanged = sql`${answer.content} = excluded.content`;
  await db
    .insert(answer)
    .values({ quizId, position, content })
    .onConflictDoUpdate({
      target: [answer.quizId, answer.position],
      set: {
        content: sql`excluded.content`,
        grade: sql`case when ${unchanged} then ${answer.grade} end`,
        verdict: sql`case when ${unchanged} then ${answer.verdict} end`,
        feedback: sql`case when ${unchanged} then ${answer.feedback} end`,
        gradedAt: sql`case when ${unchanged} then ${answer.gradedAt} end`,
        gradingStatus: sql`case when ${unchanged} then ${answer.gradingStatus} end`,
        gradingFailure: sql`case when ${unchanged} then ${answer.gradingFailure} end`,
        updatedAt: sql`case when ${unchanged} then ${answer.updatedAt} else now() end`,
      },
    });
  return "saved";
}
