import type { ReactNode } from "react";
import styles from "./VisuallyHidden.module.css";

/** Text read by screen readers but not drawn: the label of an icon-only element. */
export function VisuallyHidden({ children }: { children: ReactNode }) {
  return <span className={styles.root}>{children}</span>;
}
