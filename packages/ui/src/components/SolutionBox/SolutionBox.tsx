import { ChevronDown, ChevronUp, Lock } from "lucide-react";
import { useId, type ReactNode } from "react";
import { cx } from "../../utils/cx.ts";
import { IconButton } from "../IconButton/IconButton.tsx";
import styles from "./SolutionBox.module.css";

export type SolutionBoxProps = {
  /** "Solution de référence". */
  title: string;
  /**
   * Names the region for assistive technology when several boxes share a title on one page
   * ("Preuve de l’angle des pointes"); the title by default.
   */
  label?: string;
  /**
   * Locked: the solution has not been sent yet (no answer saved). Only `lockedText` shows;
   * the content itself is not in the page.
   */
  locked?: boolean;
  lockedText?: ReactNode;
  /** Unlocked content: the solution, the explanation. */
  children?: ReactNode;
  /** Foldable when both are given; always open otherwise. */
  expanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  expandLabel?: string;
  collapseLabel?: string;
  className?: string;
};

/** The reference solution as a textbook frame: recessed box, hairline, small-caps title. */
export function SolutionBox({
  title,
  label,
  locked = false,
  lockedText,
  children,
  expanded,
  onExpandedChange,
  expandLabel = "Déplier la solution",
  collapseLabel = "Replier la solution",
  className,
}: SolutionBoxProps) {
  const bodyId = useId();
  if (locked) {
    return (
      <div className={cx(styles.locked, className)}>
        <Lock size={18} strokeWidth={1.75} aria-hidden="true" />
        <span>
          <strong className={styles.lockedTitle}>{title}.</strong> {lockedText}
        </span>
      </div>
    );
  }
  const foldable = expanded !== undefined && onExpandedChange !== undefined;
  const open = !foldable || expanded;
  return (
    <section className={cx(styles.box, className)} aria-label={label ?? title}>
      <div className={styles.header}>
        <span className={styles.title}>{title}</span>
        {foldable && (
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
        )}
      </div>
      <div id={bodyId} className={styles.body} hidden={!open}>
        {children}
      </div>
    </section>
  );
}
