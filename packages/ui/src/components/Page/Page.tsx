import type { ReactNode } from "react";
import { cx } from "../../utils/cx.ts";
import styles from "./Page.module.css";

/**
 * The reading column: 680 px at most, centred, 16 px of margin on a phone, 24 px above.
 * Every screen's <main> is one.
 */
export function Page({ children, className }: { children: ReactNode; className?: string }) {
  return <main className={cx(styles.page, className)}>{children}</main>;
}

export type PageTitleProps = {
  children: ReactNode;
  /** A line of metadata under the title (the registry's totals, a quiz's grades). */
  meta?: ReactNode;
  /** `hero` is the landing page's headline (34 px). */
  size?: "page" | "hero";
};

/** The page's <h1>, in the serif, with its metadata line. */
export function PageTitle({ children, meta, size = "page" }: PageTitleProps) {
  return (
    <div className={styles.titleBlock}>
      <h1 className={cx(styles.title, size === "hero" && styles.hero)}>{children}</h1>
      {meta && <div className={styles.meta}>{meta}</div>}
    </div>
  );
}
