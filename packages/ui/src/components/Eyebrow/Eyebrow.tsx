import type { ReactNode } from "react";
import { cx } from "../../utils/cx.ts";
import styles from "./Eyebrow.module.css";

export type EyebrowProps = {
  children: ReactNode;
  /** A heading when it names what follows (a group in a card), a paragraph otherwise. */
  as?: "h2" | "h3" | "h4" | "p";
  /** To name a group with `aria-labelledby`. */
  id?: string;
  /** For placement only. */
  className?: string;
};

/**
 * A small label in capitals over a group inside a card or a panel ("PRÉREQUIS"), where a
 * SectionTitle would be too loud. A page's own headings stay SectionTitles.
 */
export function Eyebrow({ children, as: Tag = "p", id, className }: EyebrowProps) {
  return (
    <Tag id={id} className={cx(styles.eyebrow, className)}>
      {children}
    </Tag>
  );
}
