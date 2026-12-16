import { useId, type ReactNode, type TextareaHTMLAttributes } from "react";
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
  id?: string;
};

/**
 * Where the student writes: raw text in mono on a recessed field, then the live preview in
 * blue ink under a dashed rule, and the actions.
 */
export function AnswerField({
  label,
  hint,
  preview,
  previewLabel = "Aperçu",
  previewPlaceholder = "L’aperçu s’affiche ici.",
  actions,
  id,
  className,
  rows = 5,
  ...textarea
}: AnswerFieldProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const hasPreview = preview !== undefined && preview !== null && preview !== false;
  return (
    <div className={cx(styles.field, className)}>
      <label htmlFor={fieldId} className={styles.labelRow}>
        <span className={styles.smallCaps}>{label}</span>
        {hint && <span className={styles.hint}>{hint}</span>}
      </label>
      <textarea id={fieldId} rows={rows} className={styles.textarea} {...textarea} />
      <div className={styles.preview} aria-label={previewLabel} role="region">
        <span className={styles.smallCaps} aria-hidden="true">
          {previewLabel}
        </span>
        {hasPreview ? (
          <Prose tone="ink">{preview}</Prose>
        ) : (
          <p className={styles.placeholder}>{previewPlaceholder}</p>
        )}
      </div>
      {actions && <div className={styles.actions}>{actions}</div>}
    </div>
  );
}

