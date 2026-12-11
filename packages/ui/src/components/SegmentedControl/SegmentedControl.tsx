import { cx } from "../../utils/cx.ts";
import styles from "./SegmentedControl.module.css";

export type SegmentedOption<V extends string> = { value: V; label: string };

export type SegmentedControlProps<V extends string> = {
  /** Names the group for screen readers ("Période", "Thème"). */
  "aria-label": string;
  options: ReadonlyArray<SegmentedOption<V>>;
  value: V;
  onChange: (value: V) => void;
  size?: "md" | "sm";
  className?: string;
};

/**
 * Pick one of a few options in place ("Jour / Semaine / Mois", "Clair / Sombre / Auto").
 * A group of toggle buttons with aria-pressed: each one is a regular Tab stop.
 */
export function SegmentedControl<V extends string>({
  options,
  value,
  onChange,
  size = "md",
  className,
  ...rest
}: SegmentedControlProps<V>) {
  return (
    <div role="group" aria-label={rest["aria-label"]} className={cx(styles.group, styles[size], className)}>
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
}
