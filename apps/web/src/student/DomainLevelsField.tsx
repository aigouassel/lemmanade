import { LEVELS, type Domain, type Level } from "@terramath/sdk";
import { SegmentedControl } from "@terramath/ui";
import { DOMAIN_LABELS, LEVEL_LABELS } from "../i18n/labels.ts";
import { capitalized } from "../notions/filters.ts";
import styles from "./DomainLevelsField.module.css";

/** "own": the domain follows the level the student identifies with. */
type Choice = Level | "own";

type Props = {
  /** The favourite domains: only they have a level to set here. */
  domains: ReadonlyArray<Domain>;
  /** The level the student identifies with, `null` when none: what "own" stands for. */
  level: Level | null;
  /** The levels set per domain; a domain that is not in it follows the student's own. */
  value: Partial<Record<Domain, Level>>;
  /** `null` lets the domain follow the student's own level again. */
  onChange: (domain: Domain, level: Level | null) => void;
};

/**
 * The level of each favourite domain, as a field: one line per domain, in the order of their
 * French names, with four choices. The first one follows the student's own level, and says it.
 *
 * Not shown at the moment: the profile only sets the student's own level, and the app reads no
 * other (docs/domain-focus.md). The field, its route and its table stay for when it comes back.
 */
export function DomainLevelsField({ domains, level, value, onChange }: Props) {
  const options: { value: Choice; label: string }[] = [
    { value: "own", label: level ? `Mon niveau (${LEVEL_LABELS[level]})` : "Mon niveau" },
    ...LEVELS.map((l) => ({ value: l, label: LEVEL_LABELS[l] })),
  ];
  const sorted = [...domains].sort((a, b) => DOMAIN_LABELS[a].localeCompare(DOMAIN_LABELS[b], "fr"));
  return (
    <div className={styles.list}>
      {sorted.map((domain) => (
        <SegmentedControl<Choice>
          key={domain}
          size="sm"
          label={capitalized(DOMAIN_LABELS[domain])}
          value={value[domain] ?? "own"}
          onChange={(choice) => onChange(domain, choice === "own" ? null : choice)}
          options={options}
        />
      ))}
    </div>
  );
}
