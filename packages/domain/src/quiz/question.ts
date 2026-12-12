import type { Domain, Level } from "../curriculum.ts";
import type { Answer } from "./answer.ts";
import type { Reference } from "./generation.ts";
import type { GradingInput } from "./grading.ts";

/** What a bank question's solution unlocks. */
export type Solution = { solution: string; explanation: string; references: Reference[] };

export type QuestionProps = {
  id: string;
  domain: Domain;
  level: Level;
  statement: string;
  solution: string;
  explanation: string;
  references: Reference[];
};

/**
 * A question of the shared bank: verified once, then served to anyone who has never seen it.
 * Plain text with LaTeX between `$…$`.
 */
export class Question {
  private constructor(
    readonly id: string,
    readonly domain: Domain,
    readonly level: Level,
    readonly statement: string,
    private readonly solution: string,
    private readonly explanation: string,
    private readonly references: Reference[],
  ) {}

  /** A question read from the bank, where it was verified when written. */
  static restore({ id, domain, level, statement, solution, explanation, references }: QuestionProps): Question {
    return new Question(id, domain, level, statement, solution, explanation, references);
  }

  /**
   * The rule "no solution before an answer": its solution, explanation and references reach
   * the user only once an answer is saved. Enforced by the server, never by hiding.
   */
  solutionFor(answer: Answer | null): Solution | null {
    return answer ? { solution: this.solution, explanation: this.explanation, references: this.references } : null;
  }

  /** What a grader reads to grade this answer: the question with its solution. */
  gradingInput(answer: Answer): GradingInput {
    const { domain, level, statement, solution, explanation } = this;
    return { domain, level, statement, solution, explanation, answer: answer.content };
  }
}
