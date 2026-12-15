import { type MouseEvent, type ReactNode, useEffect, useState } from "react";
import { cx } from "../../utils/cx.ts";
import { goToHeading } from "../../utils/goToHeading.ts";
import styles from "./SectionTitle.module.css";

export type SectionTitleProps = {
  children: ReactNode;
  /** Heading level: `h2` under the page's <h1> (default), `h3` one level deeper. */
  as?: "h2" | "h3";
  /**
   * `section` (default): a heading inside a page, or a section of a sheet. `part`: one size up,
   * the heading of a part of a page (a Section outside a sheet).
   */
  size?: "section" | "part";
  /** To name a <section> with `aria-labelledby`, and the target of the anchor. */
  id?: string;
  /**
   * Shows a "#" after the title (on hover, keyboard focus, always on a touch screen): a link to
   * the heading that also copies its address. Needs an `id`.
   */
  anchor?: boolean;
  /** Accessible name of the anchor, completed by the title it points to. */
  anchorLabel?: string;
  /** Said and shown once the address is copied. */
  copiedLabel?: string;
  className?: string | undefined;
};

/** How long "Lien copié" stays. */
const COPIED_MS = 2000;

/** A heading inside a page, in the serif: one per section of a screen (settings, usage history…). */
export function SectionTitle({
  children,
  as: Tag = "h2",
  size = "section",
  id,
  anchor = false,
  anchorLabel = "Copier le lien vers cette section",
  copiedLabel = "Lien copié",
  className,
}: SectionTitleProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), COPIED_MS);
    return () => window.clearTimeout(timer);
  }, [copied]);

  if (!anchor || id === undefined) {
    return (
      <Tag id={id} className={cx(styles.title, styles[size], className)}>
        {children}
      </Tag>
    );
  }

  // The anchor sits beside the heading, not inside it: the heading's name (and the section's,
  // through aria-labelledby) stays the title alone, without "#" or the link's label.
  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!goToHeading(id, { focus: false })) return;
    event.preventDefault();
    const url = new URL(`#${id}`, window.location.href).href;
    // The clipboard is only there on a secure page (https, localhost): otherwise the address
    // bar holds the link, which is enough.
    navigator.clipboard?.writeText(url).then(
      () => setCopied(true),
      () => {},
    );
  };

  return (
    <div className={cx(styles.heading, styles[size], className)}>
      <Tag id={id} className={styles.title}>
        {children}
      </Tag>
      <a href={`#${id}`} className={styles.anchor} aria-label={anchorLabel} aria-describedby={id} onClick={onClick}>
        <span aria-hidden="true">#</span>
      </a>
      <span role="status" className={styles.copied}>
        {copied ? copiedLabel : ""}
      </span>
    </div>
  );
}
