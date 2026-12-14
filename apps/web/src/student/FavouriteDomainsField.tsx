import { DOMAINS, type Domain } from "@terramath/shared";
import { Checkbox, CheckboxGroup, VisuallyHidden } from "@terramath/ui";
import { DOMAIN_LABELS } from "../i18n/labels.ts";
import { capitalized } from "../notions/filters.ts";

/** The fifteen domains, in the order of their French names. */
const SORTED = [...DOMAINS].sort((a, b) => DOMAIN_LABELS[a].localeCompare(DOMAIN_LABELS[b], "fr"));

type Props = {
  value: ReadonlyArray<Domain>;
  onChange: (domains: Domain[]) => void;
};

/** The domains a student prefers, as a field: every domain a checkbox, none ticked by default. */
export function FavouriteDomainsField({ value, onChange }: Props) {
  return (
    <CheckboxGroup legend={<VisuallyHidden>Tes domaines préférés</VisuallyHidden>} density="compact" columns={3}>
      {SORTED.map((domain) => (
        <Checkbox
          key={domain}
          label={capitalized(DOMAIN_LABELS[domain])}
          checked={value.includes(domain)}
          onChange={(checked) => onChange(checked ? [...value, domain] : value.filter((d) => d !== domain))}
        />
      ))}
    </CheckboxGroup>
  );
}
