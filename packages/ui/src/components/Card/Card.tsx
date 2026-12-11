import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx.ts";
import styles from "./Card.module.css";

export type CardProps = HTMLAttributes<HTMLElement> & {
  /** `article` for self-contained content (a question), `section` for a part of a page. */
  as?: "div" | "article" | "section";
  /** `surface`: white card. `sunk`: recessed box (textbook frame, locked solution). */
  tone?: "surface" | "sunk";
  children: ReactNode;
};

/** A bordered box on the page, 16 px of padding. */
export function Card({ as: Tag = "div", tone = "surface", className, children, ...rest }: CardProps) {
  return (
    <Tag className={cx(styles.card, styles[tone], className)} {...rest}>
      {children}
    </Tag>
  );
}
