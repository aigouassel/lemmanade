import { type ReactNode, useId } from "react";
import { cx } from "../../utils/cx.ts";
import { SectionTitle } from "../SectionTitle/SectionTitle.tsx";
import styles from "./Section.module.css";

export type SectionProps = {
  /** The heading, shown as a SectionTitle; it names the section for screen readers. */
  title: ReactNode;
  /**
   * The heading's id: the anchor a table of contents points to (a readable slug, "volume").
   * Generated when omitted.
   */
  id?: string;
  /** Heading level: `h2` under the page's <h1> (default), `h3` one level deeper. */
  as?: "h2" | "h3";
  /** For placement only (grid, margins): never to restyle the section. */
  className?: string;
  children: ReactNode;
};

/**
 * A section of a page: a SectionTitle, then its blocks one under the other. It names itself
 * after its title (`aria-labelledby`), takes a little room above and below, shows its extent
 * with a rule down the left edge, and leaves a little more under the title than between the blocks.
 * Its title carries an anchor ("#") that links to it and copies its address.
 */
export function Section({ title, id, as = "h2", className, children }: SectionProps) {
  const generatedId = useId();
  const headingId = id ?? generatedId;
  return (
    <section aria-labelledby={headingId} className={cx(styles.section, className)}>
      <SectionTitle as={as} id={headingId} anchor className={styles.title}>
        {title}
      </SectionTitle>
      {children}
    </section>
  );
}
