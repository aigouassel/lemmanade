import { Entity } from "@terramath/kernel";
import type { Domain, Level } from "../../curriculum.ts";
import type { Answer } from "../value-objects/answer.ts";
import type { GradingInput, Reference, Solution } from "../types.ts";

export type QuestionProperties = {
  id: string;
  domain: Domain;
  level: Level;
  statement: string;
  solution: string;
  explanation: string;
  references: Reference[];
};

/** What a question shows of itself (`Question.format`): never its solution (see `Question.solutionFor`). */
export type QuestionFormat = Omit<QuestionProperties, "solution" | "explanation" | "references">;

/**
 * A question of the shared bank: verified once, then served to anyone, as often as it is drawn.
 * Plain text with LaTeX between `$…$`.
 */
export class Question extends Entity<QuestionProperties, QuestionFormat> {
  private constructor(props: QuestionProperties) {
    super(props);
  }

  get id(): string {
    return this.props.id;
  }

  format(): QuestionFormat {
    const { id, domain, level, statement } = this.props;
    return { id, domain, level, statement };
  }

  /** A question read from the bank, where it was verified when written. */
  static restore({ id, domain, level, statement, solution, explanation, references }: QuestionProperties): Question {
    return new Question({ id, domain, level, statement, solution, explanation, references });
  }

  /**
   * The rule "no solution before an answer": its solution, explanation and references reach
   * the user only once an answer is saved. Enforced by the server, never by hiding.
   */
  solutionFor(answer: Answer | null): Solution | null {
    if (!answer) return null;
    const { solution, explanation, references } = this.props;
    return { solution, explanation, references };
  }

  /** What a grader reads to grade this answer: the question with its solution. */
  gradingInput(answer: Answer): GradingInput {
    const { domain, level, statement, solution, explanation } = this.props;
    return { domain, level, statement, solution, explanation, answer: answer.content };
  }
}
