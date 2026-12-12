import { type ReactNode, useState } from "react";
import { SolutionBox } from "../SolutionBox/SolutionBox.tsx";

export type ProofProps = {
  /** The visible title: "Preuve". */
  title: string;
  /**
   * Names the box for assistive technology, since every proof on a page shares its title:
   * "Preuve de l’angle des pointes". Start it with the title (the spoken name then contains the
   * visible one).
   */
  label: string;
  /** Open on first render. Folded by default: the reader may look for the proof first. */
  defaultExpanded?: boolean;
  /** The proof, already rendered (Markdown and LaTeX are the app's job). */
  children: ReactNode;
  className?: string;
};

/**
 * A proof under a statement, folded: a SolutionBox that keeps its own open state. The whole
 * title strip opens it; open, the strip closes it and the text stays selectable.
 */
export function Proof({ title, label, defaultExpanded = false, children, className }: ProofProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  return (
    <SolutionBox
      title={title}
      label={label}
      expanded={expanded}
      onExpandedChange={setExpanded}
      {...(className ? { className } : {})}
    >
      {children}
    </SolutionBox>
  );
}
