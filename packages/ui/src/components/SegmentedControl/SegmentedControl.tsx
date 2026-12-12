import { type ReactNode, useId } from "react";
import { cx } from "../../utils/cx.ts";
import styles from "./SegmentedControl.module.css";

export type SegmentedOption<V extends string> = { value: V; label: string };

export type SegmentedControlProps<V extends string> = (
  | {
      /** Names the group for screen readers only ("Période", "Thème"): no visible label. */
      "aria-label": string;
      label?: undefined;
    }
  | {
      /** A visible label above the choices, which also names the group (a settings form). */
      label: string;
      "aria-label"?: undefined;
    }
) & {
  /** A sentence under the label, read with the group (aria-describedby). */
  hint?: ReactNode;
  options: ReadonlyArray<SegmentedOption<V>>;
  value: V;
  onChange: (value: V) => void;
  size?: "md" | "sm";
  className?: string;
};

/**
 * Pick one of a few options in place ("Jour / Semaine / Mois", "Clair / Sombre / Auto").
 * A group of toggle buttons with aria-pressed: each one is a regular Tab stop. With `label`
 * (and `hint`), it becomes a settings field: label and hint above the choices, both read
 * with the group.
 */
export function SegmentedControl<V extends string>({
  options,
  value,
  onChange,
  size = "md",
  label,
  hint,
  className,
  ...rest
}: SegmentedControlProps<V>) {
  const labelId = useId();
  const hintId = useId();
  const group = (
    <div
      role="group"
      {...(label ? { "aria-labelledby": labelId } : { "aria-label": rest["aria-label"] })}
      {...(hint ? { "aria-describedby": hintId } : {})}
      className={cx(styles.group, styles[size], label === undefined && hint === undefined && className)}
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          className={styles.segment}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
  if (label === undefined && hint === undefined) return group;
  return (
    <div className={cx(styles.field, className)}>
      {label && (
        <span id={labelId} className={styles.label}>
          {label}
        </span>
      )}
      {hint && (
        <span id={hintId} className={styles.hint}>
          {hint}
        </span>
      )}
      {group}
    </div>
  );
}
