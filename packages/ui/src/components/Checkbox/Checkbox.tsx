import { type ReactNode, useId } from "react";
import { cx } from "../../utils/cx.ts";
import styles from "./Checkbox.module.css";

export type CheckboxProps = {
  /** The visible label; a click on it toggles. */
  label: ReactNode;
  checked: boolean;
  onChange: (checked: boolean) => void;
  /** A number after the label (how many results the option would give), read with it. */
  count?: number;
  disabled?: boolean;
  className?: string;
};

/**
 * A native checkbox on a 44 px row: one option among several that can be combined (a filter).
 * The box is the browser's, tinted with the action colour: checked and unchecked differ by
 * the tick, not by colour alone.
 */
export function Checkbox({ label, checked, onChange, count, disabled = false, className }: CheckboxProps) {
  const id = useId();
  return (
    <div className={cx(styles.row, disabled && styles.disabled, className)}>
      <input
        id={id}
        type="checkbox"
        className={styles.box}
        checked={checked}
        disabled={disabled}
        onChange={(event) => onChange(event.target.checked)}
      />
      <label htmlFor={id} className={styles.label}>
        <span>{label}</span>
        {count !== undefined && <span className={styles.count}>{count}</span>}
      </label>
    </div>
  );
}

export type CheckboxGroupProps = {
  /** Names the group (a <legend>): "Domaine". */
  legend: ReactNode;
  children: ReactNode;
  /**
   * `compact`: 32 px rows with a mouse, to keep a long list of options short. A touch screen
   * keeps 44 px targets whatever the density.
   */
  density?: "comfortable" | "compact";
  /** The options side by side, wrapping, instead of one per line: for a few short ones ("L1–L2", "L3"). */
  inline?: boolean;
  /**
   * A long list in two or three columns, filled from top to bottom (an alphabetical list reads
   * down each column). One column on a phone.
   */
  columns?: 2 | 3;
  className?: string;
};

/** Checkboxes under a title, as one <fieldset>: a screen reader announces the title with each option. */
export function CheckboxGroup({ legend, children, density = "comfortable", inline = false, columns, className }: CheckboxGroupProps) {
  return (
    <fieldset
      className={cx(
        styles.group,
        density === "compact" && styles.compact,
        inline && styles.inline,
        columns === 2 && styles.twoColumns,
        columns === 3 && styles.threeColumns,
        className,
      )}
    >
      <legend className={styles.legend}>{legend}</legend>
      <div className={styles.options}>{children}</div>
    </fieldset>
  );
}
