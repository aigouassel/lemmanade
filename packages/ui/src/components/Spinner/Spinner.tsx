import { cx } from "../../utils/cx.ts";
import styles from "./Spinner.module.css";

export type SpinnerProps = {
  /** Diameter in px. */
  size?: number;
  /** `current` follows the text colour; `pen` is the correction's red pen (Claude is grading). */
  tone?: "current" | "pen";
  className?: string;
};

/**
 * A quarter arc turning on a faint ring. Decorative: the state it illustrates must be
 * written next to it ("Quiz en préparation…"), so it is hidden from screen readers.
 * Stops turning under prefers-reduced-motion.
 */
export function Spinner({ size = 16, tone = "current", className }: SpinnerProps) {
  return (
    <svg
      className={cx(styles.spinner, tone === "pen" && styles.pen, className)}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2.5" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
