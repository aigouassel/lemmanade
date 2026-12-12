import type { ReactNode } from "react";
import { cx } from "../../utils/cx.ts";
import { Card } from "../Card/Card.tsx";
import styles from "./Statement.module.css";

export type StatementProps = {
  /** The statement, already rendered (Markdown and LaTeX are the app's job): "**Proposition.** …". */
  children: ReactNode;
  /** For placement only (grid, margins): never to restyle the statement. */
  className?: string;
};

/**
 * A statement (definition, proposition, theorem) in a textbook frame: a sunk card, its text in
 * blue ink, formulas included, as written in an exercise book.
 */
export function Statement({ children, className }: StatementProps) {
  return (
    <Card tone="sunk" className={cx(styles.statement, className)}>
      {children}
    </Card>
  );
}
