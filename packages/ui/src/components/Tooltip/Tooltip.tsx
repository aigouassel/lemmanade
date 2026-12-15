import { useEffect, useRef, useState, type ReactNode } from "react";
import { cx } from "../../utils/cx.ts";
import styles from "./Tooltip.module.css";

export type TooltipProps = {
  /** What the bubble says, in a few words: "Domaine préféré". Always read by screen readers. */
  label: string;
  /** What the bubble is about: a symbol, an icon, a short mark. */
  children: ReactNode;
  /** Above the target (default) or below it. */
  placement?: "top" | "bottom";
  /** Which edge of the target the bubble lines up with: `end` near the right edge of a page. */
  align?: "start" | "center" | "end";
};

/**
 * A few words about a symbol, shown beside it on hover, on keyboard focus within, or on a tap;
 * Escape or a press elsewhere puts them away. The words are always in the page for screen
 * readers, so the symbol needs no other label. Not for an action's name (an IconButton has its
 * own `label`), nor for anything the reader must not miss.
 */
export function Tooltip({ label, children, placement = "top", align = "center" }: TooltipProps) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onPress = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPress);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPress);
    };
  }, [open]);

  return (
    <span
      ref={root}
      className={styles.root}
      // A finger has no hover: its tap opens the bubble (onClick), and a press elsewhere closes it.
      onPointerEnter={(event) => event.pointerType !== "touch" && setOpen(true)}
      onPointerLeave={(event) => event.pointerType !== "touch" && setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      onClick={() => setOpen(true)}
    >
      {children}
      <span role="tooltip" className={cx(styles.bubble, styles[placement], styles[align], open && styles.open)}>
        {label}
      </span>
    </span>
  );
}
