import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { cx } from "../../utils/cx.ts";
import styles from "./ReferenceList.module.css";

export type Reference = {
  title: string;
  url: string;
  /** Source and what to read there: "Xavier Gourdon, Ellipses — Changements de variable…". */
  note?: ReactNode;
};

export type ReferenceListProps = {
  /** "Pour aller plus loin". */
  title: string;
  references: ReadonlyArray<Reference>;
  /** Level of the title in the page outline (a question card's sections are h3). */
  headingLevel?: 2 | 3 | 4;
  /** An id for the title: the anchor a table of contents points to. */
  headingId?: string;
  className?: string;
};

/** Further reading under a solution: external links, each opening in a new tab. */
export function ReferenceList({ title, references, headingLevel = 3, headingId, className }: ReferenceListProps) {
  if (references.length === 0) return null;
  const Heading = `h${headingLevel}` as const;
  return (
    <section
      className={cx(styles.section, className)}
      {...(headingId ? { "aria-labelledby": headingId } : { "aria-label": title })}
    >
      <Heading id={headingId} className={styles.title}>
        {title}
      </Heading>
      <ul className={styles.list}>
        {references.map((reference) => (
          <li key={reference.url} className={styles.item}>
            <a href={reference.url} target="_blank" rel="noopener noreferrer" className={styles.link}>
              {reference.title}
              <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </a>
            {reference.note && <span className={styles.note}>{reference.note}</span>}
          </li>
        ))}
      </ul>
    </section>
  );
}
