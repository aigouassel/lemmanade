import { Check, X } from "lucide-react";
import { cx } from "../../utils/cx.ts";
import { VisuallyHidden } from "../../utils/VisuallyHidden.tsx";
import styles from "./GradeMark.module.css";

export const GRADES = ["correct", "partial", "incorrect", "ungraded", "empty"] as const;
export type Grade = (typeof GRADES)[number];

export type GradeMarkProps = {
  grade: Grade;
  /** The grade in words ("Juste"). Read by screen readers; drawn too when `showLabel`. */
  label: string;
  /** `md` (22 px) in lists, `sm` (20 px) beside a label or in a quiz header. */
  size?: "md" | "sm";
  /** Draws the label after the mark, in the grade's colour (correction block). */
  showLabel?: boolean;
  className?: string;
};

function Symbol({ grade, size }: { grade: Grade; size: "md" | "sm" }) {
  const icon = size === "md" ? 14 : 13;
  switch (grade) {
    case "correct":
      return <Check size={icon} strokeWidth={2.4} aria-hidden="true" />;
    case "incorrect":
      return <X size={icon} strokeWidth={2.4} aria-hidden="true" />;
    case "partial":
      return <span aria-hidden="true">≈</span>;
    case "ungraded":
      return <span aria-hidden="true">?</span>;
    case "empty":
      return null;
  }
}

/**
 * The grade of one answer. Colour never carries the meaning alone: each grade has its
 * own symbol (✓ ≈ ✗ ?, a dashed box when there is no answer), for colour-blind readers.
 */
export function GradeMark({ grade, label, size = "md", showLabel = false, className }: GradeMarkProps) {
  const mark = (
    <span className={cx(styles.mark, styles[size], styles[grade], !showLabel && className)}>
      <Symbol grade={grade} size={size} />
      {!showLabel && <VisuallyHidden>{label}</VisuallyHidden>}
    </span>
  );
  if (!showLabel) return mark;
  return (
    <span className={cx(styles.labelled, styles[grade], className)}>
      {mark}
      {label}
    </span>
  );
}
