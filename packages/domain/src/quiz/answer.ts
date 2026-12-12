import type { Badge, GenerationFailure, Grade, GradingStatus } from "./vocabulary.ts";

/** Claude's correction of one version of an answer. */
export type Grading = { grade: Grade; verdict: string; feedback: string; gradedAt: Date };

export type AnswerProps = {
  content: string;
  updatedAt: Date;
  grading: Grading | null;
  gradingStatus: GradingStatus | null;
  gradingFailure: GenerationFailure | null;
};

/** Why a correction can't start on an answer that exists. */
export type AnswerGradingRefusal = "already_graded" | "grading_in_progress";

/**
 * The user's answer to a question of a quiz: plain text with LaTeX. Its correction belongs to
 * one version of the text: change the text, and the correction goes.
 */
export class Answer {
  private constructor(
    readonly content: string,
    readonly updatedAt: Date,
    readonly grading: Grading | null,
    readonly gradingStatus: GradingStatus | null,
    readonly gradingFailure: GenerationFailure | null,
  ) {}

  /** A first answer to a question. */
  static first(content: string, now: Date): Answer {
    return new Answer(content, now, null, null, null);
  }

  /** An answer read from storage. */
  static restore({ content, updatedAt, grading, gradingStatus, gradingFailure }: AnswerProps): Answer {
    return new Answer(content, updatedAt, grading, gradingStatus, gradingFailure);
  }

  /** A blank or missing answer → "empty"; written but not graded yet → "ungraded". */
  static badgeOf(answer: { content: string | null; grade: Grade | null } | null): Badge {
    if (answer === null || answer.content === null || answer.content.trim() === "") return "empty";
    return answer.grade ?? "ungraded";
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
