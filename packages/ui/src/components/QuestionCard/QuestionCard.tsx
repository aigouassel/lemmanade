import { ChevronDown, ChevronUp } from "lucide-react";
import { useId, type ReactNode } from "react";
import { cx } from "../../utils/cx.ts";
import { IconButton } from "../IconButton/IconButton.tsx";
import styles from "./QuestionCard.module.css";

export type QuestionCardProps = {
  /** Top-left row: the grade mark, then the level and domain tags. */
  meta: ReactNode;
  /** The statement, always visible (rendered math inside a Prose). */
  statement: ReactNode;
  /** Shown under the statement while folded: "Pas encore de réponse.", "Claude corrige…". */
  summary?: ReactNode;
  /** Shown under the statement while unfolded: answer, correction, solution, references. */
  children?: ReactNode;
  expanded: boolean;
  onExpandedChange: (expanded: boolean) => void;
  /** Labels of the chevron, for screen readers. */
  expandLabel?: string;
  collapseLabel?: string;
  /** Heading level of the hidden question title, to keep the page outline right. */
  title?: string;
  className?: string;
};

/**
 * One question of a quiz. Folded, it shows its tags, its grade and the statement; unfolded,
 * everything else. The chevron is a 44 px button announcing aria-expanded.
 */
export function QuestionCard({
  meta,
  statement,
  summary,
  children,
  expanded,
  onExpandedChange,
  expandLabel = "Déplier la question",
  collapseLabel = "Replier la question",
  title,
  className,
}: QuestionCardProps) {
  const bodyId = useId();
  return (
    <article className={cx(styles.card, className)} aria-label={title}>
      <div className={styles.header}>
        <div className={styles.meta}>{meta}</div>
        <IconButton
          shape="square"
          muted
          className={styles.toggle}
          aria-label={expanded ? collapseLabel : expandLabel}
          aria-expanded={expanded}
          aria-controls={bodyId}
          icon={
            expanded ? (
              <ChevronUp size={18} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <ChevronDown size={18} strokeWidth={1.75} aria-hidden="true" />
            )
          }
          onClick={() => onExpandedChange(!expanded)}
        />
      </div>
      {statement}
      <div id={bodyId} className={styles.body}>
        {expanded ? children : summary}
      </div>
    </article>
  );
}
