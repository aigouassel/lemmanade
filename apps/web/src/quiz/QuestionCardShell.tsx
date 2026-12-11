import { ChevronDownIcon, ChevronRightIcon } from "@primer/octicons-react";
import { Heading, Label } from "@primer/react";
import type { Domain, Level } from "@lemmanade/shared";
import { useState, type ReactNode } from "react";
import { DOMAIN_LABELS, LEVEL_LABELS } from "../i18n/labels.ts";
import styles from "../pages/QuizPage.module.css";
import { domainLabelVariant } from "./domainColors.ts";

/**
 * The frame of a question card (quiz page, discovery): a header with the title and tags that
 * folds or unfolds the body. Open by default. A folded body is only hidden, not unmounted, so
 * an answer being written survives folding.
 */
export function QuestionCardShell({
  id,
  position,
  domain,
  level,
  children,
}: {
  /** Unique prefix for the ids of the heading and the body. */
  id: string;
  position: number;
  domain: Domain;
  level: Level;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(true);
  const headingId = `${id}-title`;
  const bodyId = `${id}-body`;
  const Chevron = open ? ChevronDownIcon : ChevronRightIcon;

  return (
    <section className={styles.card} aria-labelledby={headingId}>
      <header className={`${styles.cardHeader} ${open ? "" : styles.cardHeaderFolded}`}>
        <button
          type="button"
          className={styles.cardToggle}
          aria-expanded={open}
          aria-controls={bodyId}
          onClick={() => setOpen((o) => !o)}
        >
          <Chevron size={20} className={styles.cardChevron} />
          <Heading as="h2" id={headingId} className={styles.cardTitle}>
            Question {position}
          </Heading>
        </button>
        <Label variant={domainLabelVariant(domain)}>{DOMAIN_LABELS[domain]}</Label>
        <Label variant="secondary">{LEVEL_LABELS[level]}</Label>
      </header>
      <div id={bodyId} className={styles.cardBody} hidden={!open}>
        {children}
      </div>
    </section>
  );
}
