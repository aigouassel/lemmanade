import { ValueObject } from "@terramath/kernel";
import type {
  AnswerGradingRefusal,
  AnswerState,
  Badge,
  GenerationFailure,
  Grade,
  Grading,
  GradingStatus,
} from "../types.ts";

/** What an answer is made of. */
export type AnswerProperties = {
  content: string;
  updatedAt: Date;
  grading: Grading | null;
  gradingStatus: GradingStatus | null;
  gradingFailure: GenerationFailure | null;
};

/**
 * The user's answer to a question of a quiz, a value: plain text with LaTeX. Its correction
 * belongs to one version of the text: change the text, and the correction goes.
 */
export class Answer extends ValueObject<AnswerProperties, AnswerState> {
  private constructor(props: AnswerProperties) {
    super(props);
  }

  /** A first answer to a question. */
  static first(content: string, now: Date): Answer {
    return new Answer({ content, updatedAt: now, grading: null, gradingStatus: null, gradingFailure: null });
  }

  /** An answer read from storage. */
  static restore({ content, updatedAt, grading, gradingStatus, gradingFailure }: AnswerProperties): Answer {
    return new Answer({ content, updatedAt, grading, gradingStatus, gradingFailure });
  }

  /** A blank or missing answer → "empty"; written but not graded yet → "ungraded". */
  static badgeOf(answer: { content: string | null; grade: Grade | null } | null): Badge {
    if (answer === null || answer.content === null || answer.content.trim() === "") return "empty";
    return answer.grade ?? "ungraded";
  }

  get content(): string {
    return this.props.content;
  }

  get updatedAt(): Date {
    return this.props.updatedAt;
  }

  get grading(): Grading | null {
    return this.props.grading;
  }

  get gradingStatus(): GradingStatus | null {
    return this.props.gradingStatus;
  }

  get gradingFailure(): GenerationFailure | null {
    return this.props.gradingFailure;
  }

  /** The answer as a page shows it: dates as ISO strings. */
  format(): AnswerState {
    const toIso = (d: Date) => d.toISOString();
    const { content, updatedAt, grading, gradingStatus, gradingFailure } = this.props;
    return {
      content,
      updatedAt: toIso(updatedAt),
      grading: grading && { ...grading, gradedAt: toIso(grading.gradedAt) },
      gradingStatus,
      gradingFailure,
    };
  }

  get badge(): Badge {
    return Answer.badgeOf({ content: this.content, grade: this.grading?.grade ?? null });
  }

  /**
   * The answer with this text. The same text keeps everything (correction, status, date); a
   * changed text loses its correction and any correction running or failed on the old text.
   */
  edit(content: string, now: Date): Answer {
    if (content === this.content) return this;
    return Answer.first(content, now);
  }

  /** Why its correction can't start, or `null`: a failed correction can start again. */
  gradingRefusal(): AnswerGradingRefusal | null {
    if (this.grading) return "already_graded";
    if (this.gradingStatus === "grading") return "grading_in_progress";
    return null;
  }
}
