import { Answer } from "./answer.ts";
import type { GradingJob, GradingRefusal } from "./grading.ts";
import type { QuizUnavailable } from "./projections.ts";
import type { Question } from "./question.ts";
import type { GenerationFailure, QuizStatus } from "./vocabulary.ts";

/** One question of a quiz, in its slot (1 to 3, one per level), with the user's answer. */
export type QuizSlot = {
  position: number;
  question: Question;
  answer: Answer | null;
  /** Taken from the bank (free) rather than generated for this quiz. */
  fromBank: boolean;
};

export type QuizProps = {
  id: string;
  userId: string;
  /** Its name, drawn at creation: "Silent Orbit". */
  title: string;
  /** Its title in the URL, unique among all quizzes: "silent-orbit". */
  slug: string;
  /** Its day, `YYYY-MM-DD` in Paris. */
  date: string;
  status: QuizStatus;
  failure: GenerationFailure | null;
  slots: QuizSlot[];
};

/** An answer the quiz decided on: the slot's answer before and after (`next === previous`: nothing changes). */
export type AnswerDecision = { previous: Answer | null; next: Answer };

/**
 * A user's quiz, the aggregate of the quiz context: its questions and the answers to them.
 * Generating, it has only its bank questions; ready, one question per level; failed, it never
 * will, and it is the only kind of quiz that can be removed.
 */
export class Quiz {
  private constructor(
    readonly id: string,
    readonly userId: string,
    readonly title: string,
    readonly slug: string,
    readonly date: string,
    readonly status: QuizStatus,
    readonly failure: GenerationFailure | null,
    readonly slots: readonly QuizSlot[],
  ) {}

  /** A quiz read from storage. */
  static restore({ id, userId, title, slug, date, status, failure, slots }: QuizProps): Quiz {
    return new Quiz(id, userId, title, slug, date, status, failure, [...slots].sort((a, b) => a.position - b.position));
  }

  /** Whose quiz it is: its owner sees their answers and the solutions; anyone else, statements only. */
  isOwnedBy(userId: string | null): boolean {
    return userId === this.userId;
  }

  /** A quiz with questions keeps its history: only a failed one can be removed. */
  get isRemovable(): boolean {
    return this.status === "failed";
  }

  /** The answer this text gives the question at `position`, or why it can't be answered. */
  answer(position: number, content: string, now: Date): QuizUnavailable | AnswerDecision {
    const slot = this.readySlot(position);
    if (typeof slot === "string") return slot;
    const next = slot.answer ? slot.answer.edit(content, now) : Answer.first(content, now);
    return { previous: slot.answer, next };
  }

  /** The correction to start on the answer at `position`, or why it can't start. */
  startGrading(position: number): GradingRefusal | GradingJob {
    const slot = this.readySlot(position);
    if (typeof slot === "string") return slot;
    if (!slot.answer) return "answer_required";
    const refusal = slot.answer.gradingRefusal();
    if (refusal) return refusal;
    return { userId: this.userId, quizId: this.id, position, input: slot.question.gradingInput(slot.answer) };
  }

  private readySlot(position: number): QuizUnavailable | QuizSlot {
    if (this.status !== "ready") return "not_ready";
    return this.slots.find((s) => s.position === position) ?? "not_found";
  }
}
