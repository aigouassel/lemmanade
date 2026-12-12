import { X } from "lucide-react";
import type { ReactNode } from "react";
import { useLinkComponent } from "../../provider/LinkProvider.tsx";
import { cx } from "../../utils/cx.ts";
import styles from "./Tag.module.css";

/**
 * `neutral` for levels (L1–L2, L3, M1); one tone per branch of mathematics for domains.
 * There is deliberately no red tone: red means "incorrect".
 */
export const TAG_TONES = ["neutral", "analysis", "algebra", "arithmetic", "geometry", "probability"] as const;
export type TagTone = (typeof TAG_TONES)[number];

type CommonProps = {
  tone?: TagTone;
  children: ReactNode;
  className?: string;
};

/** A tag is plain, removable (a chosen filter) or a link (to a domain's page): never two at once. */
export type TagProps = CommonProps &
  (
    | { href?: never; onRemove?: never; removeLabel?: never }
    | {
        /**
         * Makes the tag removable (a chosen filter): a small cross at its end. Its target reaches
         * 44 px around it without changing the tag's size.
         */
        onRemove: () => void;
        /** Names the cross for screen readers: "Retirer algèbre linéaire". */
        removeLabel: string;
        href?: never;
      }
    | {
        /**
         * Makes the whole tag a link, through the app's router (LinkProvider). Its target reaches
         * 44 px high without changing the tag's size; it is underlined on hover and focus.
         * Never inside a row that is already a link.
         */
        href: string;
        onRemove?: never;
        removeLabel?: never;
      }
  );

export function Tag({ tone = "neutral", children, onRemove, removeLabel, href, className }: TagProps) {
  const RouterLink = useLinkComponent();
  if (href !== undefined) {
    return (
      <RouterLink href={href} className={cx(styles.tag, styles[tone], styles.link, className)}>
        {children}
      </RouterLink>
    );
  }
  return (
    <span className={cx(styles.tag, styles[tone], onRemove && styles.removable, className)}>
      {children}
      {onRemove && (
        <button type="button" className={styles.remove} aria-label={removeLabel} onClick={onRemove}>
          <X size={12} strokeWidth={2} aria-hidden="true" />
        </button>
      )}
    </span>
  );
}
