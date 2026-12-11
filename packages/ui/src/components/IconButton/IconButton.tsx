import type { ButtonHTMLAttributes, ReactNode, Ref } from "react";
import { cx } from "../../utils/cx.ts";
import styles from "./IconButton.module.css";

export type IconButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "aria-label"> & {
  /** What the button does, read by screen readers: the icon alone says nothing to them. */
  "aria-label": string;
  icon: ReactNode;
  /** `round` in the header (theme, account), `square` inside a card (fold / unfold). */
  shape?: "round" | "square";
  /** Muted icon colour, for secondary controls such as a card's chevron. */
  muted?: boolean;
  ref?: Ref<HTMLButtonElement>;
};

/** A 44 × 44 px target around a single icon. */
export function IconButton({ icon, shape = "round", muted = false, type = "button", className, ...rest }: IconButtonProps) {
  return (
    <button
      type={type}
      className={cx(styles.button, shape === "round" && styles.round, muted && styles.muted, className)}
      {...rest}
    >
      {icon}
    </button>
  );
}
