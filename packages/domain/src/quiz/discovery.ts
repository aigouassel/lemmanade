import type { Domain, Level } from "../curriculum.ts";
import type { Solution } from "./question.ts";
import type { QuizRepository } from "./repositories.ts";

/*
 * Discovery mode, for visitors without an account: read-only. It shows an existing quiz,
 * someone's, drawn at random: its statements only, never its owner's answers. No answer or
 * "seen" question is ever stored, and Claude is never called. Product rules:
 * docs/discovery-mode.md.
 */

/** A quiz question as a visitor sees it, before revealing its solution. */
export type DiscoveryQuestion = { id: string; position: number; domain: Domain; level: Level; statement: string };

/** A quiz as discovery shows it: its title, its day and its statements. */
export type DiscoveryQuiz = { title: string; slug: string; date: string; questions: DiscoveryQuestion[] };

/** The shared bank, read-only: discovery reveals a question's solution from it. */
export interface BankRepository {
  /** A question's solution, explanation and references; `null`: no such question. */
  solution(questionId: string): Promise<Solution | null>;
}

/** The ready quiz with this slug, for discovery; `null`: no such ready quiz. */
export async function discoveryQuiz(quizzes: QuizRepository, slug: string): Promise<DiscoveryQuiz | null> {
  const quiz = await quizzes.findBySlug(slug);
  if (!quiz || quiz.status !== "ready") return null;
  return {
    title: quiz.title,
    slug: quiz.slug,
    date: quiz.date,
    questions: quiz.slots.map(({ position, question }) => ({
      id: question.id,
      position,
      domain: question.domain,
      level: question.level,
      statement: question.statement,
    })),
  };
}
