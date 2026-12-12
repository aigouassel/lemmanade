import { X } from "lucide-react";
import { type MouseEvent, type ReactNode, useEffect, useId, useRef } from "react";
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
  className,
}: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();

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
      aria-labelledby={titleId}
      {...(description ? { "aria-describedby": descriptionId } : {})}
      onClose={onClose}
      onClick={onClick}
    >
      <div className={styles.panel}>
        <header className={styles.header}>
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
