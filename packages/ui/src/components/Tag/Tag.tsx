import { X } from "lucide-react";
import type { ReactNode } from "react";
import { cx } from "../../utils/cx.ts";
import styles from "./Tag.module.css";

/**
 * `neutral` for levels (L1–L2, L3, M1); one tone per branch of mathematics for domains.
 * There is deliberately no red tone: red means "incorrect".
 */
export const TAG_TONES = ["neutral", "analysis", "algebra", "arithmetic", "geometry", "probability"] as const;
export type TagTone = (typeof TAG_TONES)[number];

export type TagProps = {
  tone?: TagTone;
  children: ReactNode;
  /**
   * Makes the tag removable (a chosen filter): a small cross at its end. Its target reaches
   * 44 px around it without changing the tag's size.
   */
  onRemove?: () => void;
  /** Names the cross for screen readers: "Retirer algèbre linéaire". Required with `onRemove`. */
  removeLabel?: string;
  className?: string;
};

export function Tag({ tone = "neutral", children, onRemove, removeLabel, className }: TagProps) {
  return (
    <span className={cx(styles.tag, styles[tone], onRemove && styles.removable, className)}>
      {children}
      {onRemove && (
        <button type="button" className={styles.remove} aria-label={removeLabel} onClick={onRemove}>
          <X size={12} strokeWidth={2} aria-hidden="true" />
        </button>
      )}
    </span>
  );
}
