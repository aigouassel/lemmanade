import type { ReactNode } from "react";
import { cx } from "../../utils/cx.ts";
import { Card } from "../Card/Card.tsx";
import styles from "./CardGrid.module.css";

export type CardGridProps = {
  /** CardGridItem, one per card. */
  children: ReactNode;
  className?: string;
};

/** Cards side by side (three per row from 720 px), stacked on a phone: a list. */
export function CardGrid({ children, className }: CardGridProps) {
  return <ul className={cx(styles.grid, className)}>{children}</ul>;
}

export type CardGridItemProps = {
  title: ReactNode;
  /** Heading level in the page outline: `h3` under a section's h2 (default). */
  headingLevel?: 3 | 4;
  /** Above the title: tags (a domain mapped to a Tag tone by the app). */
  tags?: ReactNode;
  /** The card's text, already rendered. */
  children: ReactNode;
};

/** One card of a CardGrid: tags, a card title, its text. Cards of a row share their height. */
export function CardGridItem({ title, headingLevel = 3, tags, children }: CardGridItemProps) {
  const Heading = `h${headingLevel}` as const;
  return (
    <li className={styles.item}>
      <Card className={styles.card}>
        {tags && <div className={styles.tags}>{tags}</div>}
        <Heading className={styles.title}>{title}</Heading>
        {children}
      </Card>
    </li>
  );
}
