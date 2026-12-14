import { ArrowUpRight } from "lucide-react";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { useLinkComponent } from "../../provider/LinkProvider.tsx";
import { cx } from "../../utils/cx.ts";
import styles from "./Link.module.css";

type CommonProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  /**
   * Leaves the app: a plain <a> opening a new tab, with the "external" arrow and
   * rel="noopener". Deduced from the address by default (an absolute http(s) URL); set it only
   * to override that.
   */
  external?: boolean;
  children: ReactNode;
};

export type LinkProps = CommonProps &
  (
    | {
        /**
         * - `inline` (default): a link inside a sentence (a banner, a paragraph): underlined.
         * - `nav`: a navigation entry in a bar: bare text, underlined on hover and on the
         *   current page.
         * - `reference`: a standalone link (a list of references): blue, underlined on hover
         *   and focus. Never inside a sentence: blue alone does not tell a link from the text
         *   around it in the dark theme.
         */
        variant?: "inline";
        /** `inherit` takes the surrounding colour (banners); `muted` is quieter. */
        tone?: "default" | "inherit" | "muted";
      }
    | {
        variant: "nav";
        /** A text role, never a pixel size: `sm` = ui, `md` = ui-lg (default), `lg` = lead. */
        size?: "sm" | "md" | "lg";
        /** The page it leads to is the one shown: `aria-current="page"`, kept underlined. */
        current?: boolean;
      }
    | { variant: "reference" }
  );

const NAV_SIZES = { sm: styles.navSm, md: styles.navMd, lg: styles.navLg } as const;

/** An absolute http(s) address leaves the app. */
function isExternal(href: string) {
  return /^https?:\/\//i.test(href);
}

/** All the props, flattened: what a variant does not use is simply absent. */
type FlatProps = CommonProps & {
  variant?: "inline" | "nav" | "reference";
  tone?: "default" | "inherit" | "muted";
  size?: "sm" | "md" | "lg";
  current?: boolean;
};

/** A text link, in one of three roles: inside a sentence, in a navigation bar, or a reference. */
export function Link(props: LinkProps) {
  const RouterLink = useLinkComponent();
  const {
    href,
    external,
    className,
    children,
    variant = "inline",
    tone = "default",
    size = "md",
    current = false,
    ...rest
  } = props as FlatProps;

  const classes =
    variant === "nav"
      ? cx(styles.nav, NAV_SIZES[size], className)
      : variant === "reference"
        ? cx(styles.reference, className)
        : cx(styles.link, styles[tone], className);

  if (external ?? isExternal(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...rest}>
        {children}
        <ArrowUpRight className={styles.arrow} size={14} strokeWidth={2} aria-hidden="true" />
      </a>
    );
  }
  return (
    <RouterLink href={href} className={classes} aria-current={variant === "nav" && current ? "page" : undefined} {...rest}>
      {children}
    </RouterLink>
  );
}

export type LinkButtonTextProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  tone?: "default" | "inherit" | "muted";
  children: ReactNode;
};

/**
 * Looks like an inline link, acts in place: "tires-en un ici" draws a new quiz without leaving
 * the page, so it is a <button> (keyboard and screen readers expect an action, not a navigation).
 * `disabled` when the action would change nothing: quiet, and no longer underlined.
 */
export function TextButton({ tone = "default", type = "button", className, children, ...rest }: LinkButtonTextProps) {
  return (
    <button type={type} className={cx(styles.link, styles.asButton, styles[tone], className)} {...rest}>
      {children}
    </button>
  );
}
