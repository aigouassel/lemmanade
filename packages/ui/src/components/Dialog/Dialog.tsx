import { X } from "lucide-react";
import { type MouseEvent, type PointerEvent, type ReactNode, type RefObject, useEffect, useId, useRef, useState } from "react";
import { cx } from "../../utils/cx.ts";
import { IconButton } from "../IconButton/IconButton.tsx";
import styles from "./Dialog.module.css";

export type DialogProps = {
  open: boolean;
  /** Called on Escape, the close button, a click on the backdrop, or a `footer` action. */
  onClose: () => void;
  /** The visible title; it names the dialog for screen readers. */
  title: string;
  /** A sentence under the title, read along with it (aria-describedby). */
  description?: ReactNode;
  children: ReactNode;
  /** Actions at the bottom, right-aligned ("Réinitialiser", "Fermer"). */
  footer?: ReactNode;
  /** `default` (520 px), `wide` (800 px): a dialog laid out in columns. */
  width?: "default" | "wide";
  /** Accessible name of the close button. */
  closeLabel?: string;
  /**
   * Movable by its header, within the window (it never leaves it). On by default; it returns
   * to the centre each time it opens.
   */
  draggable?: boolean;
  className?: string;
};

/**
 * A modal dialog on the native <dialog> element, opened with showModal(): the browser keeps
 * focus inside, makes the page behind inert, closes on Escape, and gives focus back to the
 * element that opened it.
 */
export function Dialog({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  width = "default",
  closeLabel = "Fermer",
  draggable = true,
  className,
}: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();
  const drag = useDrag(ref, open);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // A click on the backdrop lands on the <dialog> itself, outside its padded panel.
  const onClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <dialog
      ref={ref}
      className={cx(styles.dialog, width === "wide" && styles.wide, className)}
      style={{ translate: `${drag.offset.x}px ${drag.offset.y}px` }}
      aria-labelledby={titleId}
      {...(description ? { "aria-describedby": descriptionId } : {})}
      onClose={onClose}
      onClick={onClick}
    >
      <div className={styles.panel}>
        <header
          className={cx(styles.header, draggable && styles.handle)}
          {...(draggable ? drag.handleProps : {})}
          data-dragging={drag.dragging || undefined}
        >
          <div className={styles.heading}>
            <h2 id={titleId} className={styles.title}>
              {title}
            </h2>
            {description && (
              <p id={descriptionId} className={styles.description}>
                {description}
              </p>
            )}
          </div>
          <IconButton
            aria-label={closeLabel}
            icon={<X size={20} strokeWidth={1.75} aria-hidden="true" />}
            onClick={onClose}
            className={styles.close}
          />
        </header>
        <div className={styles.body}>{children}</div>
        {footer && <footer className={styles.footer}>{footer}</footer>}
      </div>
    </dialog>
  );
}

type Offset = { x: number; y: number };

/**
 * Moves the dialog by its header with the pointer (mouse, pen, touch), as a translation from
 * its centred place. Each move is clamped so the whole dialog stays inside the window; a
 * smaller window pushes it back in. Back to the centre on each opening.
 */
function useDrag(ref: RefObject<HTMLDialogElement | null>, open: boolean) {
  const [offset, setOffset] = useState<Offset>({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  // Where the drag started: the pointer, the offset, and the dialog's box at that moment.
  const start = useRef<{ x: number; y: number; offset: Offset; rect: DOMRect } | null>(null);

  useEffect(() => {
    if (open) setOffset({ x: 0, y: 0 });
  }, [open]);

  // The window shrinks: move the dialog back inside it, by as little as needed.
  useEffect(() => {
    if (!open) return;
    const onResize = () => {
      const dialog = ref.current;
      if (!dialog) return;
      const rect = dialog.getBoundingClientRect();
      const dx = clamp(0, -rect.left, window.innerWidth - rect.right);
      const dy = clamp(0, -rect.top, window.innerHeight - rect.bottom);
      if (dx !== 0 || dy !== 0) setOffset((current) => ({ x: current.x + dx, y: current.y + dy }));
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [open, ref]);

  const handleProps = {
    onPointerDown: (event: PointerEvent<HTMLElement>) => {
      const dialog = ref.current;
      // Main button only, and never from a control of the header (the close button).
      if (!dialog || event.button !== 0 || (event.target as Element).closest("button, a, input")) return;
      start.current = { x: event.clientX, y: event.clientY, offset, rect: dialog.getBoundingClientRect() };
      event.currentTarget.setPointerCapture(event.pointerId);
      setDragging(true);
    },
    onPointerMove: (event: PointerEvent<HTMLElement>) => {
      const from = start.current;
      if (!from) return;
      // The move, limited so that no edge of the dialog crosses an edge of the window.
      const dx = clamp(event.clientX - from.x, -from.rect.left, window.innerWidth - from.rect.right);
      const dy = clamp(event.clientY - from.y, -from.rect.top, window.innerHeight - from.rect.bottom);
      setOffset({ x: from.offset.x + dx, y: from.offset.y + dy });
    },
    onPointerUp: () => {
      start.current = null;
      setDragging(false);
    },
    onPointerCancel: () => {
      start.current = null;
      setDragging(false);
    },
  };

  return { offset, dragging, handleProps };
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), Math.max(min, max));
}
