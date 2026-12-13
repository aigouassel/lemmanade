import { ChevronRight } from "lucide-react";
import { useLinkComponent } from "../../provider/LinkProvider.tsx";
import { cx } from "../../utils/cx.ts";
import styles from "./Breadcrumb.module.css";

/** A step of the path: a link to its page, except the last one, the current page. */
export type BreadcrumbItem = { label: string; href?: string };

export type BreadcrumbProps = {
  /** From the root to the current page. The last item is the current page: never a link. */
  items: BreadcrumbItem[];
  /** Names the navigation for screen readers. */
  "aria-label"?: string;
  className?: string;
};

/**
 * Where the page sits, on one line above its title. On a narrow screen the line never wraps:
 * the earlier steps shrink first, with an ellipsis (their full label stays in the title tooltip
 * and in the accessibility tree), then the current page.
 */
export function Breadcrumb({ items, "aria-label": ariaLabel = "Fil d'Ariane", className }: BreadcrumbProps) {
  const RouterLink = useLinkComponent();
  return (
    <nav aria-label={ariaLabel} className={cx(styles.breadcrumb, className)}>
      <ol className={styles.list}>
        {items.map((item, i) => {
          const current = i === items.length - 1;
          return (
            <li key={`${i}-${item.label}`} className={cx(styles.item, current && styles.currentItem)}>
              {i > 0 && <ChevronRight className={styles.separator} size={14} strokeWidth={2} aria-hidden="true" />}
              {current || item.href === undefined ? (
                <span className={cx(styles.label, current && styles.current)} aria-current={current ? "page" : undefined} title={item.label}>
                  {item.label}
                </span>
              ) : (
                <RouterLink href={item.href} className={cx(styles.label, styles.link)} title={item.label}>
                  {item.label}
                </RouterLink>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
