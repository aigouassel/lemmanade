import { ChevronDown } from "lucide-react";
import { type ReactNode, useId } from "react";
import { cx } from "../../utils/cx.ts";
import { Dropdown, DropdownItem } from "../Dropdown/Dropdown.tsx";
import styles from "./SelectMenu.module.css";

export type SelectMenuOption<T extends string> = {
  value: T;
  label: ReactNode;
  /** A number at the end of the row (how many results the choice gives). */
  count?: number;
};

type Common<T extends string> = {
  /** The visible label above the field ("Domaine"); it names the button with its text. */
  label: string;
  options: ReadonlyArray<SelectMenuOption<T>>;
  className?: string;
};

export type SelectMenuProps<T extends string> = Common<T> &
  (
    | {
        multiple?: false;
        value: T;
        onChange: (value: T) => void;
      }
    | {
        /**
         * Several choices: each row toggles, the panel stays open while choosing. The button
         * shows `placeholder`; show the chosen values outside it (removable tags, for example).
         */
        multiple: true;
        values: readonly T[];
        onChange: (values: T[]) => void;
        placeholder: string;
      }
  );

/**
 * A choice among a list, as a form field: a label, a 44 px button, and a panel of options
 * under it (a Dropdown as wide as the button). Options can hold rich content (a tag) and a
 * count, which a native <select> cannot. One choice by default, several with `multiple`.
 */
export function SelectMenu<T extends string>(props: SelectMenuProps<T>) {
  const { label, options, className } = props;
  const labelId = useId();
  const valueId = useId();
  const isChosen = (value: T) => (props.multiple ? props.values.includes(value) : props.value === value);
  const buttonText = props.multiple ? props.placeholder : options.find((o) => o.value === props.value)?.label;

  const choose = (value: T, close: () => void) => {
    if (props.multiple) {
      props.onChange(isChosen(value) ? props.values.filter((v) => v !== value) : [...props.values, value]);
    } else {
      props.onChange(value);
      close();
    }
  };

  return (
    <div className={cx(styles.field, className)}>
      <span id={labelId} className={styles.label}>
        {label}
      </span>
      <Dropdown
        label={label}
        placement="stretch"
        trigger={(triggerProps) => (
          <button type="button" className={styles.trigger} aria-labelledby={`${labelId} ${valueId}`} {...triggerProps}>
            <span id={valueId} className={cx(styles.value, props.multiple && styles.placeholder)}>
              {buttonText}
            </span>
            <ChevronDown size={18} strokeWidth={1.75} aria-hidden="true" className={styles.chevron} />
          </button>
        )}
      >
        {(close) =>
          options.map((o) => (
            <DropdownItem key={o.value} selected={isChosen(o.value)} onClick={() => choose(o.value, close)}>
              <span className={styles.option}>
                <span>{o.label}</span>
                {o.count !== undefined && <span className={styles.count}>{o.count}</span>}
              </span>
            </DropdownItem>
          ))
        }
      </Dropdown>
    </div>
  );
}
