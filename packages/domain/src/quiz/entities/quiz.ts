import { Aggregate } from "@terramath/kernel";
import { Answer } from "../value-objects/answer.ts";
import type {
  AnswerDecision,
  GenerationFailure,
  GradingJob,
  GradingRefusal,
  QuizSlot,
  QuizSlotFormat,
  QuizStatus,
  QuizUnavailable,
  Solution,
} from "../types.ts";

export type QuizProperties = {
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
  slots: readonly QuizSlot[];
};

/** What a quiz shows of itself (`Quiz.format`): its slots, not its owner. */
export type QuizFormat = Omit<QuizProperties, "userId" | "slots"> & { slots: QuizSlotFormat[] };

/**
 * A user's quiz, the aggregate of the quiz context: its questions and the answers to them.
 * Generating, it has only its bank questions; ready, one question per level; failed, it never
 * will, and it is the only kind of quiz that can be removed.
 */
export class Quiz extends Aggregate<QuizProperties, QuizFormat> {
  private constructor(props: QuizProperties) {
    super(props);
  }

  get id(): string {
    return this.props.id;
  }

  /** The owner's id, for the repository that stores the quiz under it. */
  get userId(): string {
    return this.props.userId;
  }

  format(): QuizFormat {
    const { userId: _owner, slots, ...rest } = this.props;
    return {
      ...rest,
      slots: slots.map(({ position, fromBank, question, answer }) => ({
        position,
        fromBank,
        question: question.format(),
        answer: answer?.format() ?? null,
      })),
    };
  }

  /** Whether its questions are written and can be read, answered, graded. */
  get isReady(): boolean {
    return this.props.status === "ready";
  }

  /** What the answer at `position` unlocks, or `null`: no such slot, or no answer yet. */
  solutionAt(position: number): Solution | null {
    const slot = this.props.slots.find((s) => s.position === position);
    return slot ? slot.question.solutionFor(slot.answer) : null;
  }

  /** A quiz read from storage. */
  static restore({ id, userId, title, slug, date, status, failure, slots }: QuizProperties): Quiz {
    return new Quiz({ id, userId, title, slug, date, status, failure, slots: [...slots].sort((a, b) => a.position - b.position) });
  }

  /** Whose quiz it is: its owner sees their answers and the solutions; anyone else, statements only. */
  isOwnedBy(userId: string | null): boolean {
    return userId === this.props.userId;
  }

  /** A quiz with questions keeps its history: only a failed one can be removed. */
  get isRemovable(): boolean {
    return this.props.status === "failed";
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
    return { userId: this.props.userId, quizId: this.id, position, input: slot.question.gradingInput(slot.answer) };
  }

  private readySlot(position: number): QuizUnavailable | QuizSlot {
    if (!this.isReady) return "not_ready";
    return this.props.slots.find((s) => s.position === position) ?? "not_found";
  }
}
