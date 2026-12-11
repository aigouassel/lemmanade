import type { ReactNode } from "react";
import { cx } from "../../utils/cx.ts";
import { GradeMark } from "../GradeMark/GradeMark.tsx";
import { Prose } from "../Prose/Prose.tsx";
import styles from "./GradingBlock.module.css";

export type GradingBlockProps = {
  grade: "correct" | "partial" | "incorrect";
  /** The grade in words: "Juste", "Partiel", "Faux". */
  gradeLabel: string;
  /** The one-sentence verdict, written in red pen. */
  verdict: ReactNode;
  /** The detailed correction (rendered Markdown + math). */
  children?: ReactNode;
  /** Names the block for screen readers, before the grade: "Correction : Partiel". */
  title?: string;
  className?: string;
};

/**
 * Claude's correction, as a teacher writes it in the margin: a rule and the grade in the
 * grade's colour, the verdict in red pen, then the detailed correction.
 */
export function GradingBlock({ grade, gradeLabel, verdict, children, title = "Correction", className }: GradingBlockProps) {
  return (
    <section className={cx(styles.block, styles[grade], className)} aria-label={`${title} : ${gradeLabel}`}>
      <GradeMark grade={grade} label={gradeLabel} size="sm" showLabel />
      <Prose tone="verdict">{verdict}</Prose>
      {children && <Prose>{children}</Prose>}
    </section>
  );
}
