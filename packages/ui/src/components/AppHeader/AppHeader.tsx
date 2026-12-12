import type { ReactNode } from "react";
import { cx } from "../../utils/cx.ts";
import styles from "./AppHeader.module.css";

export type AppHeaderProps = {
  /** Left: the logo (linked home) or a back link ("‹ Registre"). */
  start: ReactNode;
  /**
   * Centre: navigation links, centred on the bar whatever the widths of the sides. Pass the
   * router's link: the current page is marked by `aria-current="page"` (React Router's NavLink
   * sets it).
   */
  center?: ReactNode;
  /** Right: icon buttons (theme, account) or the visitor's "Se connecter / Créer un compte". */
  end?: ReactNode;
  className?: string;
};

/**
 * The 56 px bar on top of every screen, with a hairline under it. Its width and spacing never
 * change from one page to another (the widest column, `--measure-wide`), whatever the column
 * of the page under it: the logo and the buttons stay put while navigating.
 */
export function AppHeader({ start, center, end, className }: AppHeaderProps) {
  return (
    <header className={cx(styles.header, className)}>
      <div className={cx(styles.inner, center !== undefined && styles.withCenter)}>
        <div className={styles.start}>{start}</div>
        {center !== undefined && (
          <nav aria-label="Navigation principale" className={styles.center}>
            {center}
          </nav>
        )}
        {end && <div className={styles.end}>{end}</div>}
      </div>
    </header>
  );
}
