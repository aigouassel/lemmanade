import { describe, expect, it, vi } from "vitest";
import { Question } from "../entities/question.ts";
import { Quiz } from "../entities/quiz.ts";
import type { GradingRepository } from "../repositories/grading-repository.ts";
import type { QuizRepository } from "../repositories/quiz-repository.ts";
import { answerQuestion } from "../usecases/answer-question.ts";
import { readQuiz, readQuizBySlug } from "../usecases/read-quiz.ts";
import { removeQuiz } from "../usecases/remove-quiz.ts";
import { startGrading } from "../usecases/start-grading.ts";
import { Answer } from "../value-objects/answer.ts";
import type { AnswerDecision, QuizSlot, QuizStatus, QuizUsage } from "../types.ts";

const T0 = new Date("2026-12-01T10:00:00Z");
const T1 = new Date("2026-12-01T11:00:00Z");

const question = Question.restore({
  id: "q1",
  domain: "series",
  level: "L1-L2",
  statement: "Nature de $\\sum 1/n^2$ ?",
  solution: "Convergente.",
  explanation: "Riemann, $\\alpha = 2 > 1$.",
  references: [],
});

const graded = Answer.restore({
  content: "Converge",
  updatedAt: T0,
  grading: { grade: "correct", verdict: "Oui", feedback: "Bien", gradedAt: T0 },
  gradingStatus: null,
  gradingFailure: null,
});

function quiz(answer: Answer | null, status: QuizStatus = "ready"): Quiz {
  const slots: QuizSlot[] = status === "ready" ? [{ position: 1, question, answer, fromBank: true }] : [];
  return Quiz.restore({ id: "z", userId: "u", title: "Silent Orbit", slug: "silent-orbit", date: "2026-12-01", status, failure: status === "failed" ? "refused" : null, slots });
}

/** A quiz store in memory; `conflicts` makes the next saves fail, as if someone wrote first. */
class InMemoryQuizRepository implements QuizRepository {
  readonly saved: AnswerDecision[] = [];
  removed = false;

  constructor(
    private current: Quiz | null,
    private conflicts = 0,
  ) {}

  async findById(): Promise<Quiz | null> {
    return this.current;
  }

  async findBySlug(slug: string): Promise<Quiz | null> {
    return this.current?.format().slug === slug ? this.current : null;
  }

  async randomReadySlug(): Promise<string | null> {
    return this.current?.isReady ? this.current.format().slug : null;
  }

  async usage(): Promise<QuizUsage | null> {
    return null;
  }

  async saveAnswer(_quizId: string, _position: number, decision: AnswerDecision): Promise<boolean> {
    if (this.conflicts > 0) {
      this.conflicts--;
      return false;
    }
    this.saved.push(decision);
    return true;
  }

  async remove(): Promise<boolean> {
    this.removed = true;
    return true;
  }

  compose = vi.fn();
  listRegistry = vi.fn();
  summary = vi.fn();
}

const gradings = (started: boolean): GradingRepository => ({
  markStarted: async () => started,
  saveResult: vi.fn(),
  fail: vi.fn(),
  markInterrupted: async () => 0,
});

describe("Answer", () => {
  it("keeps everything for the same text, and loses its correction for a new one", () => {
    expect(graded.edit("Converge", T1)).toBe(graded);
    const changed = graded.edit("Diverge", T1);
    expect(changed).toMatchObject({ content: "Diverge", updatedAt: T1, grading: null, gradingStatus: null });
  });

  it("gives its badge", () => {
    expect(graded.badge).toBe("correct");
    expect(Answer.first("  ", T0).badge).toBe("empty");
    expect(Answer.first("Peut-être", T0).badge).toBe("ungraded");
    expect(Answer.badgeOf(null)).toBe("empty");
  });
});

describe("Question.format", () => {
  it("shows the solution with the statement: nothing in the bank is secret", () => {
    expect(question.format()).toMatchObject({ statement: expect.any(String), solution: "Convergente." });
  });
});

describe("Quiz", () => {
  it("refuses answers and corrections unless it is ready and the slot exists", () => {
    expect(quiz(null, "generating").answer(1, "x", T0)).toBe("not_ready");
    expect(quiz(null).answer(2, "x", T0)).toBe("not_found");
    expect(quiz(null).startGrading(1)).toBe("answer_required");
    expect(quiz(graded).startGrading(1)).toBe("already_graded");
    const grading = Answer.restore({ content: "x", updatedAt: T0, grading: null, gradingStatus: "grading", gradingFailure: null });
    expect(quiz(grading).startGrading(1)).toBe("grading_in_progress");
  });

  it("starts the correction of an ungraded answer, with the question and its solution", () => {
    const job = quiz(Answer.first("Converge", T0)).startGrading(1);
    expect(job).toMatchObject({ userId: "u", quizId: "z", position: 1, input: { answer: "Converge", solution: "Convergente." } });
  });

  it("can only be removed once failed", () => {
    expect(quiz(null, "failed").isRemovable).toBe(true);
    expect(quiz(null).isRemovable).toBe(false);
  });
});

describe("answering use cases", () => {
  it("decides again when the answer changed between the read and the write", async () => {
    const quizzes = new InMemoryQuizRepository(quiz(null), 1);

    expect(await answerQuestion(quizzes, "u", "z", 1, "Converge", T1)).toBe("saved");
    expect(quizzes.saved).toHaveLength(1);
  });

  it("writes nothing when the text is the same", async () => {
    const quizzes = new InMemoryQuizRepository(quiz(graded));

    expect(await answerQuestion(quizzes, "u", "z", 1, "Converge", T1)).toBe("saved");
    expect(quizzes.saved).toHaveLength(0);
  });

  it("reports a correction started meanwhile as in progress", async () => {
    const quizzes = new InMemoryQuizRepository(quiz(Answer.first("Converge", T0)));

    expect(await startGrading(quizzes, gradings(false), "u", "z", 1)).toBe("grading_in_progress");
    expect(await startGrading(quizzes, gradings(true), "u", "z", 1)).toMatchObject({ position: 1 });
  });

  it("shows the page with its solutions, and removes only failed quizzes", async () => {
    const page = await readQuiz(new InMemoryQuizRepository(quiz(graded)), "u", "z");
    expect(page).toMatchObject({ fromBank: 1, questions: [{ reveal: { solution: "Convergente." } }] });
    expect(await readQuiz(new InMemoryQuizRepository(null), "u", "z")).toBe("not_found");

    expect(await removeQuiz(new InMemoryQuizRepository(quiz(graded)), "u", "z")).toBe("not_removable");
    expect(await removeQuiz(new InMemoryQuizRepository(quiz(null, "failed")), "u", "z")).toBe("removed");
  });
});

describe("readQuizBySlug", () => {
  it("gives its owner the full page", async () => {
    const page = await readQuizBySlug(new InMemoryQuizRepository(quiz(graded)), "u", "silent-orbit");
    expect(page).toMatchObject({ access: "owner", quiz: { id: "z", title: "Silent Orbit" } });
  });

  it("gives anyone else, signed in or not, the questions and their solutions, never the answers", async () => {
    for (const viewer of ["someone-else", null]) {
      const page = await readQuizBySlug(new InMemoryQuizRepository(quiz(graded)), viewer, "silent-orbit");
      if (typeof page === "string" || page.access !== "public") throw new Error("expected the public page");
      // No `answer` key at all: the owner's answers never leave their own page.
      expect(Object.keys(page.quiz.questions[0]!).sort()).toEqual(["domain", "id", "level", "position", "reveal", "statement"]);
      expect(page.quiz.questions[0]!.reveal.solution).toBe("Convergente.");
    }
  });

  it("finds no quiz under another slug, nor a quiz not ready", async () => {
    expect(await readQuizBySlug(new InMemoryQuizRepository(quiz(null)), "u", "other-slug")).toBe("not_found");
    expect(await readQuizBySlug(new InMemoryQuizRepository(quiz(null, "generating")), "u", "silent-orbit")).toBe("not_ready");
  });
});
