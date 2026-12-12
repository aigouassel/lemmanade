import type { ReactNode } from "react";
import { cx } from "../../utils/cx.ts";
import styles from "./SectionTitle.module.css";

export type SectionTitleProps = {
  children: ReactNode;
  /** Heading level: `h2` under the page's <h1> (default), `h3` one level deeper. */
  as?: "h2" | "h3";
  /** To name a <section> with `aria-labelledby`. */
  id?: string;
  className?: string | undefined;
};

/** A heading inside a page, in the serif: one per section of a screen (settings, usage history…). */
export function SectionTitle({ children, as: Tag = "h2", id, className }: SectionTitleProps) {
  return (
    <Tag id={id} className={cx(styles.title, className)}>
      {children}
    </Tag>
  );
}
