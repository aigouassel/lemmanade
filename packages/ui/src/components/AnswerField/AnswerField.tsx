import { useId, useLayoutEffect, useRef, type ReactNode, type TextareaHTMLAttributes } from "react";
import { cx } from "../../utils/cx.ts";
import { Prose } from "../Prose/Prose.tsx";
import styles from "./AnswerField.module.css";

export type AnswerFieldProps = Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id"> & {
  /** Small capitals above the field: "Où en es-tu ?". */
  label: string;
  /** Right of the label: "Markdown + LaTeX". */
  hint?: string;
  /** The rendered text (the app renders Markdown + KaTeX); empty: the placeholder below. */
  preview?: ReactNode;
  previewLabel?: string;
  previewPlaceholder?: string;
  /** The buttons under the field. */
  actions?: ReactNode;
  /**
   * One frame instead of two blocks, to save room (a conversation panel): the preview sits inside
   * the field's frame, under a dashed rule, and only while there is one to show (no label, no
   * placeholder). The app decides when (a draft with a formula).
   */
  compact?: boolean;
  /** The field starts at `rows` and grows with the text up to `maxRows`, then scrolls. */
  maxRows?: number;
  id?: string;
};

/**
 * Where the student writes: raw text in mono on a recessed field, then the live preview in
 * blue ink under a dashed rule, and the actions. `compact` puts both in one frame.
 */
export function AnswerField({
  label,
  hint,
  preview,
  previewLabel = "Aperçu",
  previewPlaceholder = "L’aperçu s’affiche ici.",
  actions,
  compact = false,
  maxRows,
  id,
  className,
  rows = 5,
  ...textarea
}: AnswerFieldProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const hasPreview = preview !== undefined && preview !== null && preview !== false;
  const ref = useRef<HTMLTextAreaElement>(null);

  // Grows with the text, from `rows` up to `maxRows`: measured again at every change of `value`
  // (a controlled field).
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || maxRows === undefined) return;
    const style = getComputedStyle(el);
    const lineHeight = parseFloat(style.lineHeight);
    if (Number.isNaN(lineHeight)) return;
    const paddings = parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
    const borders = parseFloat(style.borderTopWidth) + parseFloat(style.borderBottomWidth);
    el.style.height = "auto";
    const max = lineHeight * maxRows + paddings + borders;
    const needed = el.scrollHeight + borders;
    el.style.height = `${Math.min(needed, max)}px`;
    el.style.overflowY = needed > max ? "auto" : "hidden";
  }, [textarea.value, maxRows]);

  const field = (
    <textarea
      ref={ref}
      id={fieldId}
      rows={rows}
      className={cx(styles.textarea, compact && styles.bare, maxRows !== undefined && styles.grows)}
      {...textarea}
    />
  );

  return (
    <div className={cx(styles.field, className)}>
      <label htmlFor={fieldId} className={styles.labelRow}>
        <span className={styles.smallCaps}>{label}</span>
        {hint && <span className={styles.hint}>{hint}</span>}
      </label>
      {compact ? (
        <div className={styles.frame}>
          {field}
          {hasPreview && (
            <div className={styles.inlinePreview} aria-label={previewLabel} role="region">
              <Prose tone="ink">{preview}</Prose>
            </div>
          )}
        </div>
      ) : (
        <>
          {field}
          <div className={styles.preview} aria-label={previewLabel} role="region">
            <span className={styles.smallCaps} aria-hidden="true">
              {previewLabel}
            </span>
            {hasPreview ? <Prose tone="ink">{preview}</Prose> : <p className={styles.placeholder}>{previewPlaceholder}</p>}
          </div>
        </>
      )}
      {actions && <div className={styles.actions}>{actions}</div>}
    </div>
  );
}
