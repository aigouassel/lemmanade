import { LEVELS, type Level } from "@terramath/shared";
import { SegmentedControl } from "@terramath/ui";
import { LEVEL_LABELS } from "../i18n/labels.ts";

const OPTIONS = LEVELS.map((level) => ({ value: level, label: LEVEL_LABELS[level] }));

type Props = {
  /** The level chosen, `null` when none is: no choice is pressed then. */
  value: Level | null;
  onChange: (level: Level) => void;
  hint: string;
};

/** The level a student identifies with, as a field: the same in the settings and the welcome dialog. */
export function LevelField({ value, onChange, hint }: Props) {
  // "none" is not an option: with it as the value, no choice is pressed.
  return <SegmentedControl<Level | "none"> label="Ton niveau" hint={hint} value={value ?? "none"} onChange={(level) => level !== "none" && onChange(level)} options={OPTIONS} />;
}
