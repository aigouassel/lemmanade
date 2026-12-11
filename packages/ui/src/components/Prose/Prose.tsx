import type { ReactNode } from "react";
import { cx } from "../../utils/cx.ts";
import styles from "./Prose.module.css";

export type ProseProps = {
  /**
   * - `default`: a statement, an explanation, a correction.
   * - `ink`: the student's own words, in blue ink (answer preview).
   * - `verdict`: the one-sentence verdict, red pen, italic.
   */
  tone?: "default" | "ink" | "verdict";
  children: ReactNode;
  className?: string;
};

/**
 * Serif reading text, 16 / 1.55: everything that is read rather than handled. Holds rendered
 * Markdown, so it styles its paragraphs, lists and code; the app renders the math (KaTeX)
 * inside it, and formulas take the surrounding colour (ink stays ink).
 */
export function Prose({ tone = "default", children, className }: ProseProps) {
  return <div className={cx(styles.prose, styles[tone], className)}>{children}</div>;
}
