import type { ReactNode } from "react";
import { useLinkComponent } from "../../provider/LinkProvider.tsx";
import { cx } from "../../utils/cx.ts";
import styles from "./SideNav.module.css";

/** A section of the area: a link to its page. */
export type SideNavItem = { label: string; href: string; icon?: ReactNode };

export type SideNavProps = {
  items: SideNavItem[];
  /** The `href` of the section shown: its link is marked as the current page. */
  current: string;
  /** Names the navigation for screen readers ("Paramètres"). */
  "aria-label": string;
  className?: string;
};

/**
 * The sections of an area (settings), one link each: a column beside the content, and a row
 * above it on a narrow screen, which scrolls sideways rather than wrap. Each section is a page
 * of its own: the current one carries aria-current.
 */
export function SideNav({ items, current, "aria-label": ariaLabel, className }: SideNavProps) {
  const RouterLink = useLinkComponent();
  return (
    <nav aria-label={ariaLabel} className={cx(styles.nav, className)}>
      <ul className={styles.list}>
        {items.map((item) => (
          <li key={item.href}>
            <RouterLink href={item.href} className={styles.item} aria-current={item.href === current ? "page" : undefined}>
              {item.icon}
              {item.label}
            </RouterLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
