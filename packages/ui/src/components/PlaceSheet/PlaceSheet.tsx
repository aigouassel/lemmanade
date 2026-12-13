import { useState, type CSSProperties, type PointerEventHandler } from "react";
import { cx } from "../../utils/cx.ts";
import { prefersReducedMotion } from "../../utils/motion.ts";
import { VisuallyHidden } from "../../utils/VisuallyHidden.tsx";
import { Link } from "../Link/Link.tsx";
import { Tag } from "../Tag/Tag.tsx";
import styles from "./PlaceSheet.module.css";

export type PlaceSheetLabels = {
  /** The link to the place's page. */
  open: string;
  /** Read after the link: it opens a new tab. */
  newTab: string;
};

export type PlaceSheetProps = {
  /** The place's name: the sheet's title, and its name for screen readers. */
  title: string;
  /** Its level, as a tag ("L1–L2"). */
  level: string;
  /** Its page, opened in a new tab: the map stays where the reader left it. */
  href: string;
  /** One action on the place, beside the link ("Voir ses chemins"): a text button. */
  action?: { label: string; onClick: () => void } | undefined;
  /** The pointer enters or leaves the sheet: lets a hover-shown sheet stay while it is pointed at. */
  onPointerEnter?: PointerEventHandler<HTMLElement> | undefined;
  onPointerLeave?: PointerEventHandler<HTMLElement> | undefined;
  /** Texts: French by default. */
  labels?: Partial<PlaceSheetLabels> | undefined;
  /**
   * Where it unfolds from, as a CSS transform-origin: the point of the place it belongs to (a dot
   * on a map). By default its top left corner.
   */
  origin?: string | undefined;
  /** Forces the reduced-motion opening (a fade); by default, the reader's setting decides. */
  reducedMotion?: boolean | undefined;
  /** Placement only (where the sheet stands): never its look. */
  className?: string | undefined;
};

const DEFAULT_LABELS: PlaceSheetLabels = {
  open: "Ouvrir la page",
  newTab: "(nouvel onglet)",
};

/**
 * The sheet of a place, Terra incognita's "notebook opens": its name, its level, and a
 * link to its page in a new tab, and at most one action on the place. It unfolds from its point like a notebook page. It
 * has no close button: it shows while its place is pointed at (TerraMap), and never takes focus.
 */
export function PlaceSheet({
  title,
  level,
  href,
  action,
  labels,
  origin,
  reducedMotion,
  className,
  onPointerEnter,
  onPointerLeave,
}: PlaceSheetProps) {
  const text = { ...DEFAULT_LABELS, ...labels };
  const [systemReduced] = useState(() => typeof window !== "undefined" && prefersReducedMotion());
  const reduced = reducedMotion ?? systemReduced;
  return (
    <section
      aria-label={title}
      className={cx(styles.sheet, reduced ? styles.fade : styles.unfold, className)}
      style={origin ? ({ transformOrigin: origin } as CSSProperties) : undefined}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
    >
      <div className={styles.heading}>
        <h2 className={styles.title}>{title}</h2>
        <Tag>{level}</Tag>
      </div>
      <div className={styles.actions}>
        <Link href={href} external variant="reference">
          {text.open} <VisuallyHidden>{text.newTab}</VisuallyHidden>
        </Link>
        {action && (
          <button type="button" className={styles.action} onClick={action.onClick}>
            {action.label}
          </button>
        )}
      </div>
    </section>
  );
}
