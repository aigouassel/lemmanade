import type { ReactNode } from "react";
import { cx } from "../../utils/cx.ts";
import styles from "./Divider.module.css";

/** A hairline; with children, the text sits in the middle ("ou"). */
export function Divider({ children, className }: { children?: ReactNode; className?: string }) {
  if (!children) return <hr className={cx(styles.rule, className)} />;
  return (
    <div role="separator" className={cx(styles.labelled, className)}>
      <span className={styles.line} />
      {children}
      <span className={styles.line} />
    </div>
  );
}
