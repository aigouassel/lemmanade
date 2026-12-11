import { useId, type InputHTMLAttributes, type ReactNode, type Ref } from "react";
import { cx } from "../../utils/cx.ts";
import styles from "./TextField.module.css";

export type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "id"> & {
  label: ReactNode;
  /** Help under the field. */
  hint?: ReactNode;
  /** Error under the field; also sets aria-invalid and is announced with the field. */
  error?: ReactNode;
  /** Monospace text, for codes and keys (`sk-ant-…`). */
  mono?: boolean;
  id?: string;
  ref?: Ref<HTMLInputElement>;
};

/** A labelled 44 px input, with optional help and error tied to it by aria-describedby. */
export function TextField({ label, hint, error, mono = false, id, className, ...rest }: TextFieldProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;
  return (
    <div className={cx(styles.field, className)}>
      <label htmlFor={inputId} className={styles.label}>
        {label}
      </label>
      <input
        id={inputId}
        className={cx(styles.input, mono && styles.mono)}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        {...rest}
      />
      {hint && (
        <p id={hintId} className={styles.hint}>
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
}
