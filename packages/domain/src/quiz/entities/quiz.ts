import { Aggregate } from "@terramath/kernel";
import type { GenerationFailure, QuizSlot, QuizSlotFormat, QuizStatus } from "../types.ts";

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
 * A user's quiz, the aggregate of the quiz context: three questions to read with their solutions.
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
      slots: slots.map(({ position, fromBank, question }) => ({ position, fromBank, question: question.format() })),
    };
  }

  /** Whether its questions are written and can be read. */
  get isReady(): boolean {
    return this.props.status === "ready";
  }

  /** A quiz read from storage. */
  static restore({ id, userId, title, slug, date, status, failure, slots }: QuizProperties): Quiz {
    return new Quiz({ id, userId, title, slug, date, status, failure, slots: [...slots].sort((a, b) => a.position - b.position) });
  }

  /** Whose quiz it is: its owner also sees what it cost; anyone else, the questions and their solutions only. */
  isOwnedBy(userId: string | null): boolean {
    return userId === this.props.userId;
  }

  /** A quiz with questions keeps its history: only a failed one can be removed. */
  get isRemovable(): boolean {
    return this.props.status === "failed";
  }
}
