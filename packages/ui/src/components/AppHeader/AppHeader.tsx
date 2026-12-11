import type { ReactNode } from "react";
import { cx } from "../../utils/cx.ts";
import styles from "./AppHeader.module.css";

export type AppHeaderProps = {
  /** Left: the logo (linked home) or a back link ("‹ Registre"). */
  start: ReactNode;
  /** Right: icon buttons (theme, account) or the visitor's "Se connecter / Créer un compte". */
  end?: ReactNode;
  /** Match the page under it: `wide` on a `<Page width="wide">` (landing). */
  width?: "reading" | "wide";
  className?: string;
};

/** The 56 px bar on top of every screen, with a hairline under it. */
export function AppHeader({ start, end, width = "reading", className }: AppHeaderProps) {
  return (
    <header className={cx(styles.header, className)}>
      <div className={cx(styles.inner, width === "wide" && styles.wide)}>
        <div className={styles.start}>{start}</div>
        {end && <div className={styles.end}>{end}</div>}
      </div>
    </header>
  );
}
