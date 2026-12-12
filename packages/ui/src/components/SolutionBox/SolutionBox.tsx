import { ChevronDown, Lock } from "lucide-react";
import { useId, type ReactNode } from "react";
import { cx } from "../../utils/cx.ts";
import styles from "./SolutionBox.module.css";

export type SolutionBoxProps = {
  /** "Solution de référence". */
  title: string;
  /**
   * Names the region (and the toggle) for assistive technology when several boxes share a
   * title on one page ("Preuve de l’angle des pointes"); the title by default. Start it with
   * the title, so the spoken name contains the visible one.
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
  /**
   * Foldable when both are given; always open otherwise. The whole title strip is then the
   * toggle (the whole box while folded), a button announced as expanded or collapsed.
   */
  expanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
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
    <section className={cx(styles.box, foldable && styles.foldable, className)} aria-label={label ?? title}>
      {foldable ? (
        <button
          type="button"
          className={styles.toggle}
          aria-label={label}
          aria-expanded={expanded}
          aria-controls={bodyId}
          onClick={() => onExpandedChange(!expanded)}
        >
          <span className={styles.title}>{title}</span>
          <ChevronDown className={styles.chevron} size={18} strokeWidth={1.75} aria-hidden="true" />
        </button>
      ) : (
        <div className={styles.header}>
          <span className={styles.title}>{title}</span>
        </div>
      )}
      <div id={bodyId} className={styles.body} hidden={!open}>
        {children}
      </div>
    </section>
  );
}
