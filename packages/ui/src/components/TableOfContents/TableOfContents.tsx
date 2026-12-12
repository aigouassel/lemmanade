import { type MouseEvent, useEffect, useState } from "react";
import { cx } from "../../utils/cx.ts";
import styles from "./TableOfContents.module.css";

export type TableOfContentsItem = {
  /** The id of the heading to reach (the heading itself, not its section: focus lands on it). */
  id: string;
  label: string;
  /** `3` indents the entry under the previous one. */
  level?: 2 | 3;
};

export type TableOfContentsProps = {
  items: ReadonlyArray<TableOfContentsItem>;
  /** Names the navigation and heads the panel: "Sommaire". */
  title?: string;
  /** Forces the highlighted entry (stories); by default it follows the scroll. */
  activeId?: string;
  className?: string;
};

/**
 * A table of contents floating on the right of a long page, as in Notion: a rail of dashes,
 * one per heading, that opens into the list on hover or keyboard focus. The current heading
 * follows the scroll. Only shown where the page leaves room beside the reading column.
 */
export function TableOfContents({ items, title = "Sommaire", activeId, className }: TableOfContentsProps) {
  const scrolled = useActiveHeading(items.map(({ id }) => id));
  const current = activeId ?? scrolled;

  return (
    <nav aria-label={title} className={cx(styles.toc, className)}>
      <div className={styles.rail} aria-hidden="true">
        {items.map(({ id, level = 2 }) => (
          <span key={id} className={cx(styles.dash, level === 3 && styles.sub, id === current && styles.current)} />
        ))}
      </div>
      <div className={styles.panel}>
        {/* The navigation already carries the name: shown, not read twice. */}
        <p className={styles.title} aria-hidden="true">
          {title}
        </p>
        <ol className={styles.list}>
          {items.map(({ id, label, level = 2 }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={cx(styles.link, level === 3 && styles.sub)}
                aria-current={id === current ? "location" : undefined}
                onClick={(event) => goTo(event, id)}
              >
                {label}
              </a>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}

/**
 * Scrolls to the heading (smoothly, unless the user asked for reduced motion), puts its id
 * in the address bar without a new history entry, and moves focus to it, so the next Tab
 * continues in that section, as a native anchor would.
 */
function goTo(event: MouseEvent<HTMLAnchorElement>, id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  event.preventDefault();
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  // Keep history.state: a router may store its own key there.
  window.history.replaceState(window.history.state, "", `#${id}`);
  if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
  target.focus({ preventScroll: true });
}

/**
 * The heading being read: the last one above the first quarter of the window, or the last
 * one of all once the page is scrolled to the bottom (a short last section never reaches
 * that line).
 */
function useActiveHeading(ids: ReadonlyArray<string>): string | undefined {
  const key = ids.join("\n");
  const [active, setActive] = useState<string | undefined>(ids[0]);

  useEffect(() => {
    const list = key ? key.split("\n") : [];
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight / 4;
      let current = list[0];
      for (const id of list) {
        const heading = document.getElementById(id);
        if (heading && heading.getBoundingClientRect().top <= line) current = id;
      }
      const root = document.documentElement;
      if (window.innerHeight + window.scrollY >= root.scrollHeight - 2) current = list.at(-1);
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [key]);

  return active;
}
