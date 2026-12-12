import type { ButtonHTMLAttributes, ReactNode, Ref } from "react";
import { useLinkComponent } from "../../provider/LinkProvider.tsx";
import { cx } from "../../utils/cx.ts";
import { Spinner } from "../Spinner/Spinner.tsx";
import styles from "./Button.module.css";

export type ButtonVariant = "primary" | "secondary" | "invisible" | "text";

type CommonProps = {
  /**
   * - `primary`: the one main action of a screen, in the ink of the text (never a hue).
   * - `secondary`: bordered.
   * - `invisible`: text only, for "Annuler"-like actions; a surface on hover.
   * - `text`: bare text, no padding, no surface, ever: underlined on hover (and always when
   *   `current`). A navigation entry in a bar ("Le citron").
   */
  variant?: ButtonVariant;
  /** `true`: always full width. `"narrow"`: full width below 544 px only. */
  block?: boolean | "narrow";
  /** An icon before the label (a Lucide icon at 18 px). */
  leadingIcon?: ReactNode;
  children: ReactNode;
};

function classes(variant: ButtonVariant, block: CommonProps["block"], className?: string) {
  return cx(
    styles.button,
    styles[variant],
    block === true && styles.block,
    block === "narrow" && styles.blockNarrow,
    className,
  );
}

export type ButtonProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
    /** Disables the button and swaps the icon for a spinner; the label says what is happening. */
    loading?: boolean;
    ref?: Ref<HTMLButtonElement>;
  };

export function Button({
  variant = "secondary",
  block = false,
  leadingIcon,
  loading = false,
  disabled,
  type = "button",
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={classes(variant, block, className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? <Spinner /> : leadingIcon}
      {children}
    </button>
  );
}

export type LinkButtonProps = CommonProps & {
  href: string;
  /** The page it leads to is the one shown: `aria-current="page"` (a `text` link stays underlined). */
  current?: boolean;
  className?: string;
};

/** A link that looks like a button ("Créer un compte"): navigates, so it is an <a>. */
export function LinkButton({
  variant = "secondary",
  block = false,
  leadingIcon,
  href,
  current = false,
  className,
  children,
}: LinkButtonProps) {
  const Link = useLinkComponent();
  return (
    <Link href={href} className={classes(variant, block, className)} aria-current={current ? "page" : undefined}>
      {leadingIcon}
      {children}
    </Link>
  );
}
