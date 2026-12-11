import type { ReactNode } from "react";
import { cx } from "../../utils/cx.ts";
import { Spinner } from "../Spinner/Spinner.tsx";
import styles from "./ProgressNote.module.css";

export type ProgressNoteProps = {
  /** What is happening, in bold: "Claude corrige…". */
  title: ReactNode;
  /** How long, or what to expect: "Quelques dizaines de secondes." */
  children?: ReactNode;
  /** `pen` when Claude is grading (red pen), `current` otherwise. */
  tone?: "current" | "pen";
  className?: string;
};

/** A recessed line with a spinner, for work that runs in the background. Announced politely. */
export function ProgressNote({ title, children, tone = "current", className }: ProgressNoteProps) {
  return (
    <div role="status" className={cx(styles.note, className)}>
      <Spinner size={18} tone={tone} />
      <span>
        <strong className={styles.title}>{title}</strong> {children && <span className={styles.detail}>{children}</span>}
      </span>
    </div>
  );
}
