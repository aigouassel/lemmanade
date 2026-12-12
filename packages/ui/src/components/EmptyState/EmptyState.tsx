import type { ReactNode } from "react";
import { cx } from "../../utils/cx.ts";
import styles from "./EmptyState.module.css";

export type EmptyStateProps = {
  /** A lucide icon, decorative (`aria-hidden`): the title carries the meaning. */
  icon?: ReactNode;
  title: ReactNode;
  /** Heading level of the title: `h2` by default, `h1` when the state stands for the whole page. */
  as?: "h1" | "h2" | "h3";
  /** One or two sentences of explanation. */
  children?: ReactNode;
  /** What to do instead: a Button or a LinkButton. */
  action?: ReactNode;
  className?: string | undefined;
};

/**
 * What stands in for content that cannot be shown here: nothing yet, or not on this screen.
 * Centred in the space it is given (the parent decides how much).
 */
export function EmptyState({ icon, title, as: Tag = "h2", children, action, className }: EmptyStateProps) {
  return (
    <div className={cx(styles.root, className)}>
      {icon && <span className={styles.icon}>{icon}</span>}
      <Tag className={styles.title}>{title}</Tag>
      {children && <p className={styles.text}>{children}</p>}
      {action && <div className={styles.action}>{action}</div>}
    </div>
  );
}
