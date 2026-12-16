import type { ReactNode } from "react";
import { cx } from "../../utils/cx.ts";
import { Spinner } from "../Spinner/Spinner.tsx";
import styles from "./ProgressNote.module.css";

export type ProgressNoteProps = {
  /** What is happening, in bold: "Claude réfléchit…". */
  title: ReactNode;
  /** How long, or what to expect: "Quelques secondes, parfois une minute." */
  children?: ReactNode;
  className?: string;
};

/** A recessed line with a spinner, for work that runs in the background. Announced politely. */
export function ProgressNote({ title, children, className }: ProgressNoteProps) {
  return (
    <div role="status" className={cx(styles.note, className)}>
      <Spinner size={18} />
      <span>
        <strong className={styles.title}>{title}</strong> {children && <span className={styles.detail}>{children}</span>}
      </span>
    </div>
  );
}
