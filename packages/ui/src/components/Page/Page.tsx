import type { ReactNode } from "react";
import { cx } from "../../utils/cx.ts";
import styles from "./Page.module.css";

export type PageProps = {
  children: ReactNode;
  /**
   * `reading`: `--measure` (840 px), every screen. `narrow`: `--measure-narrow` (496 px), a
   * short form (sign-in). `wide`: `--measure-wide` (960 px), a presentation page (landing).
   * `wider`: `--measure-wider` (1200 px), a working screen (a search with filters and a table).
   */
  width?: "reading" | "narrow" | "wide" | "wider";
  className?: string;
};

/**
 * The reading column: centred, 16 px of margin on a phone, 24 px above.
 * Every screen's <main> is one.
 */
export function Page({ children, width = "reading", className }: PageProps) {
  return <main className={cx(styles.page, width !== "reading" && styles[width], className)}>{children}</main>;
}

export type PageTitleProps = {
  children: ReactNode;
  /** A line of metadata under the title (the registry's totals, a quiz's grades). */
  meta?: ReactNode;
  /**
   * `hero` is a headline (`--text-display`, 32 to 40 px with the width): the landing page's, or
   * the name of a page that introduces itself (a domain).
   */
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
