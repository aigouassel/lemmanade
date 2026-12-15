import { type ReactNode, useId } from "react";
import { cx } from "../../utils/cx.ts";
import { SectionTitle } from "../SectionTitle/SectionTitle.tsx";
import styles from "./Section.module.css";

type CommonProps = {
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

export type SectionProps = CommonProps &
  (
    | {
        /** A section of a sheet (a course, a method, an article): reserved to what is written to be studied. */
        variant: "study";
        subtitle?: never;
      }
    | {
        /** A part of any other page: a larger title, and a subtitle when it needs one. */
        variant: "default";
        /** A sentence under the title that says what the part is for. It describes the section. */
        subtitle?: ReactNode;
      }
  );

/**
 * A section of a page: a SectionTitle, then its blocks one under the other. It names itself
 * after its title (`aria-labelledby`), takes a little room above and below, shows its extent
 * with a rule down the left edge, and leaves a little more under the title than between the blocks.
 * Its title carries an anchor ("#") that links to it and copies its address.
 *
 * `variant` is always said. `study` is the section of a sheet, with Statement and Proof: nothing
 * else uses it. `default` is a part of any other page: its title is one size up, and it may
 * take a subtitle.
 */
export function Section({ title, subtitle, variant, id, as = "h2", className, children }: SectionProps) {
  const generatedId = useId();
  const headingId = id ?? generatedId;
  const subtitleId = `${headingId}-subtitle`;
  return (
    <section aria-labelledby={headingId} aria-describedby={subtitle ? subtitleId : undefined} className={cx(styles.section, className)}>
      <div className={styles.header}>
        <SectionTitle as={as} id={headingId} anchor size={variant === "default" ? "part" : "section"}>
          {title}
        </SectionTitle>
        {subtitle && (
          <p id={subtitleId} className={styles.subtitle}>
            {subtitle}
          </p>
        )}
      </div>
      {children}
    </section>
  );
}
