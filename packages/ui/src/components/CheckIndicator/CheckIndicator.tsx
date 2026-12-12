import { Check } from "lucide-react";
import styles from "./CheckIndicator.module.css";

export type CheckIndicatorProps = {
  /** Whether the thing it stands for is there. */
  checked: boolean;
  /** What it says, read by screen readers in place of the box: "Fiche de cours : disponible". */
  label: string;
};

/**
 * A box that is ticked or empty, to say whether something is there (a sheet exists) in a
 * table or a list. It is not a form control: nothing happens when it is clicked. The tick,
 * not only a colour, carries the meaning; screen readers read its label.
 */
export function CheckIndicator({ checked, label }: CheckIndicatorProps) {
  return (
    <span className={checked ? `${styles.box} ${styles.checked}` : styles.box} role="img" aria-label={label}>
      {checked && <Check size={12} strokeWidth={3} aria-hidden="true" />}
    </span>
  );
}
