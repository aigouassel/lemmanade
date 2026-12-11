import { ArrowUpRight } from "lucide-react";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { useLinkComponent } from "../../provider/LinkProvider.tsx";
import { cx } from "../../utils/cx.ts";
import styles from "./Link.module.css";

export type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  /**
   * Leaves the app: a plain <a> opening a new tab, with an arrow and rel="noopener".
   * Otherwise the app's router link (see LinkProvider).
   */
  external?: boolean;
  /** `inherit` takes the surrounding colour (banners, sentences); `muted` is quieter. */
  tone?: "default" | "inherit" | "muted";
  children: ReactNode;
};

/** An underlined text link. */
export function Link({ href, external = false, tone = "default", className, children, ...rest }: LinkProps) {
  const RouterLink = useLinkComponent();
  const classes = cx(styles.link, styles[tone], className);
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...rest}>
        {children}
        <ArrowUpRight className={styles.arrow} size={14} strokeWidth={2} aria-hidden="true" />
      </a>
    );
  }
  return (
    <RouterLink href={href} className={classes} {...rest}>
      {children}
    </RouterLink>
  );
}

export type LinkButtonTextProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  tone?: LinkProps["tone"];
  children: ReactNode;
};

/**
 * Looks like a link, acts in place: "tires-en un ici" draws a new quiz without leaving the
 * page, so it is a <button> (keyboard and screen readers expect an action, not a navigation).
 */
export function TextButton({ tone = "default", type = "button", className, children, ...rest }: LinkButtonTextProps) {
  return (
    <button type={type} className={cx(styles.link, styles.asButton, styles[tone], className)} {...rest}>
      {children}
    </button>
  );
}
