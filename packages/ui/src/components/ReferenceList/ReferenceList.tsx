import type { ReactNode } from "react";
import { cx } from "../../utils/cx.ts";
import { Link } from "../Link/Link.tsx";
import { SectionTitle } from "../SectionTitle/SectionTitle.tsx";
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
  /**
   * - `card` (default): under a solution, inside a card; the title is a card title.
   * - `page`: a section of a page, peer of its other sections: the title is a `SectionTitle`
   *   (`headingLevel` 2 or 3), the same size as theirs.
   */
  placement?: "card" | "page";
  className?: string;
};

/** Further reading under a solution: reference links (blue), each opening in a new tab. */
export function ReferenceList({
  title,
  references,
  headingLevel = 3,
  headingId,
  placement = "card",
  className,
}: ReferenceListProps) {
  if (references.length === 0) return null;
  const Heading = `h${headingLevel}` as const;
  return (
    <section
      className={cx(styles.section, placement === "page" && styles.page, className)}
      {...(headingId ? { "aria-labelledby": headingId } : { "aria-label": title })}
    >
      {placement === "page" ? (
        <SectionTitle as={headingLevel === 2 ? "h2" : "h3"} anchor className={styles.pageTitle} {...(headingId ? { id: headingId } : {})}>
          {title}
        </SectionTitle>
      ) : (
        <Heading id={headingId} className={styles.title}>
          {title}
        </Heading>
      )}
      <ul className={styles.list}>
        {references.map((reference) => (
          <li key={reference.url} className={styles.item}>
            <Link variant="reference" href={reference.url} external className={styles.link}>
              {reference.title}
            </Link>
            {reference.note && <span className={styles.note}>{reference.note}</span>}
          </li>
        ))}
      </ul>
    </section>
  );
}
