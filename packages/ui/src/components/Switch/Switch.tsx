import { type ReactNode, useId } from "react";
import { cx } from "../../utils/cx.ts";
import styles from "./Switch.module.css";

export type SwitchProps = {
  /** The visible label, which names the switch ("Contraste renforcé"). A click on it toggles. */
  label: string;
  /** A sentence under the label, read with the switch (aria-describedby). */
  hint?: ReactNode;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
};

/**
 * An on/off setting that applies at once: label and hint on the left, the switch on the
 * right. A button with role="switch" and aria-checked; on and off differ by the thumb's
 * position and fill, not by colour alone.
 */
export function Switch({ label, hint, checked, onChange, disabled = false, className }: SwitchProps) {
  const id = useId();
  const hintId = useId();
  return (
    <div className={cx(styles.row, className)}>
      <div className={styles.text}>
        <label htmlFor={id} className={styles.label}>
          {label}
        </label>
        {hint && (
          <span id={hintId} className={styles.hint}>
            {hint}
          </span>
        )}
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        {...(hint ? { "aria-describedby": hintId } : {})}
        disabled={disabled}
        className={styles.switch}
        onClick={() => onChange(!checked)}
      >
        <span className={styles.track} aria-hidden="true">
          <span className={styles.thumb} />
        </span>
      </button>
    </div>
  );
}
