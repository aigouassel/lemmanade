import { Prose, type ProseProps } from "@terramath/ui";
import { MathText } from "./MathText.tsx";

export type MdProps = {
  /** Markdown with LaTeX; write a source with backslashes as String.raw`…`. */
  children: string;
  /** The design system's reading tone: `default` (a statement, a solution, a reply), `ink` (the student's own words). */
  tone?: ProseProps["tone"];
  /** For placement only: never to restyle the text. */
  className?: string | undefined;
};

/**
 * Markdown and LaTeX in the design system's reading typography: a Prose around a MathText.
 * The one way to show a statement, a solution, a reply or any text with formulas.
 */
export function Md({ children, tone = "default", className }: MdProps) {
  return (
    <Prose tone={tone} {...(className ? { className } : {})}>
      <MathText>{children}</MathText>
    </Prose>
  );
}
