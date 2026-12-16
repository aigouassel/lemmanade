import { Info, KeyRound, TriangleAlert } from "lucide-react";
import type { ReactNode } from "react";
import { cx } from "../../utils/cx.ts";
import styles from "./Banner.module.css";

export type BannerVariant = "warning" | "critical" | "info";

export type BannerProps = {
  variant?: BannerVariant;
  /** The one sentence in bold ("Ajoute ta clé API Anthropic."). */
  title?: ReactNode;
  /** The explanation, after the title. */
  children?: ReactNode;
  /** An underlined link or text button that resolves the situation (`Link`, `TextButton`). */
  action?: ReactNode;
  /** Replaces the variant's icon. */
  icon?: ReactNode;
  className?: string;
};

const ICONS: Record<BannerVariant, ReactNode> = {
  warning: <KeyRound size={16} strokeWidth={2} aria-hidden="true" />,
  critical: <TriangleAlert size={16} strokeWidth={2} aria-hidden="true" />,
  info: <Info size={16} strokeWidth={2} aria-hidden="true" />,
};

/**
 * An icon, a sentence in bold, an action as an underlined link.
 * `critical` is announced at once (role="alert"); the others politely (role="status").
 */
export function Banner({ variant = "info", title, children, action, icon, className }: BannerProps) {
  return (
    <div role={variant === "critical" ? "alert" : "status"} className={cx(styles.banner, styles[variant], className)}>
      <span className={styles.icon}>{icon ?? ICONS[variant]}</span>
      <span>
        {title && <strong className={styles.title}>{title}</strong>} {children} {action}
      </span>
    </div>
  );
}
