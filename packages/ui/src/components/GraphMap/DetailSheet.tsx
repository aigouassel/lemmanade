import { X } from "lucide-react";
import { useEffect, useRef, type KeyboardEvent, type ReactNode, type Ref } from "react";
import { cx } from "../../utils/cx.ts";
import { IconButton } from "../IconButton/IconButton.tsx";
import styles from "./GraphMap.module.css";

type DetailSheetProps = {
  /** The node's label: names the sheet for screen readers. */
  label: string;
  closeLabel: string;
  onClose: () => void;
  reducedMotion: boolean;
  /** The map moves the anchor (left, top) to the node's place on screen, at every zoom. */
  anchorRef: Ref<HTMLDivElement>;
  children: ReactNode;
};

/**
 * "The notebook opens" (Terra incognita, effect 3): a node's sheet, beside it, unfolding from its
 * dot like a notebook page. The content comes from the app; the sheet takes focus on opening and
 * Escape closes it.
 */
export function DetailSheet({ label, closeLabel, onClose, reducedMotion, anchorRef, children }: DetailSheetProps) {
  const sheetRef = useRef<HTMLElement>(null);
  useEffect(() => {
    sheetRef.current?.focus({ preventScroll: true });
  }, [label]);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "Escape") return;
    event.stopPropagation();
    onClose();
  };

  return (
    <div ref={anchorRef} className={styles.sheetAnchor}>
      <section
        ref={sheetRef}
        key={label}
        tabIndex={-1}
        aria-label={label}
        className={cx(styles.sheet, reducedMotion ? styles.sheetFade : styles.sheetUnfold)}
        onKeyDown={onKeyDown}
      >
        <div className={styles.sheetClose}>
          <IconButton aria-label={closeLabel} icon={<X size={18} strokeWidth={1.75} aria-hidden="true" />} onClick={onClose} />
        </div>
        {children}
      </section>
    </div>
  );
}
