import { DOMAINS, LEVELS, SHEET_KINDS, type SheetListItem } from "@lemmanade/shared";
import {
  Banner,
  Checkbox,
  CheckboxGroup,
  DataTable,
  EmptyState,
  Link,
  LinkButton,
  Page,
  PageTitle,
  Spinner,
  Tag,
  TextButton,
  TextField,
  type DataTableColumn,
} from "@lemmanade/ui";
import { BookOpen } from "lucide-react";
import { type ReactNode, useMemo } from "react";
import { useSearchParams } from "react-router";
import { DOMAIN_LABELS, LEVEL_LABELS, SHEET_KIND_LABELS } from "../i18n/labels.ts";
import { domainTone } from "../quiz/domainColors.ts";
import {
  facetCounts,
  filtersFromParams,
  filtersToParams,
  searchSheets,
  type LibraryFacet,
  type LibraryFilters,
} from "../notions/library.ts";
import { useLibrary } from "../notions/useLibrary.ts";
import styles from "./LibraryPage.module.css";

const plural = (n: number) => (n > 1 ? "s" : "");

const COLUMNS: DataTableColumn<SheetListItem>[] = [
  {
    key: "notion",
    header: "Notion",
    width: "42%",
    rowHeader: true,
    cell: (s) => (
      <Link href={`/fiches/${s.id}`} variant="reference">
        {s.notion.title}
      </Link>
    ),
  },
  { key: "kind", header: "Type", width: "20%", cell: (s) => SHEET_KIND_LABELS[s.kind] },
  { key: "domain", header: "Domaine", width: "24%", cell: (s) => <Tag tone={domainTone(s.notion.domain)}>{DOMAIN_LABELS[s.notion.domain]}</Tag> },
  { key: "level", header: "Niveau", cell: (s) => <Tag>{LEVEL_LABELS[s.notion.level]}</Tag> },
];

/** Domains in the order of their French name, as everywhere else in the app. */
const DOMAIN_OPTIONS = [...DOMAINS].sort((a, b) => DOMAIN_LABELS[a].localeCompare(DOMAIN_LABELS[b], "fr"));

/**
 * The library (/bibliotheque), open to everyone: every sheet of the bank, one per row, with a
 * title search and filters by type, level and domain. The filters live in the address.
 */
export function LibraryPage() {
  const state = useLibrary();
  const [params, setParams] = useSearchParams();
  const filters = useMemo(() => filtersFromParams(params), [params]);
  // `replace`: typing or ticking does not stack history entries; "back" leaves the library.
  const update = (next: LibraryFilters) => setParams(filtersToParams(next), { replace: true });

  const sheets = state.kind === "ok" ? state.data.sheets : [];
  const results = useMemo(() => searchSheets(sheets, filters), [sheets, filters]);
  const counts = useMemo(
    () => ({
      domains: facetCounts(sheets, filters, "domains"),
      kinds: facetCounts(sheets, filters, "kinds"),
      levels: facetCounts(sheets, filters, "levels"),
    }),
    [sheets, filters],
  );

  if (state.kind === "loading") {
    return (
      <div className={styles.status} role="status" aria-label="Chargement de la bibliothèque">
        <Spinner size={24} />
      </div>
    );
  }
  if (state.kind !== "ok") {
    return (
      <Page>
        <Banner variant="critical" title="La bibliothèque n'a pas pu être chargée.">
          {state.kind === "error" ? state.message : null}
        </Banner>
      </Page>
    );
  }
  if (sheets.length === 0) {
    return (
      <EmptyState
        as="h1"
        icon={<BookOpen size={32} strokeWidth={1.5} aria-hidden="true" />}
        title="La bibliothèque est encore vide."
        action={<LinkButton href="/carte">Voir la carte des notions</LinkButton>}
      >
        Les fiches s'ajouteront ici au fil des notions.
      </EmptyState>
    );
  }

  const filtered = filters.query.trim() !== "" || filters.domains.length + filters.kinds.length + filters.levels.length > 0;

  /** A checkbox for each option of a facet, with what ticking it would give. */
  function options<T extends string>(facet: LibraryFacet, values: readonly T[], label: (value: T) => ReactNode) {
    const chosen: readonly string[] = filters[facet];
    return values.map((value) => {
      const count = counts[facet].get(value) ?? 0;
      const checked = chosen.includes(value);
      return (
        <Checkbox
          key={value}
          label={label(value)}
          count={count}
          checked={checked}
          // An option that would give nothing stays listed but cannot be ticked; once ticked, it can always be unticked.
          disabled={count === 0 && !checked}
          onChange={(on) => update({ ...filters, [facet]: on ? [...chosen, value] : chosen.filter((v) => v !== value) })}
        />
      );
    });
  }

  return (
    <Page width="wider">
      <PageTitle
        meta={
          <span aria-live="polite">
            {filtered
              ? `${results.length} fiche${plural(results.length)} sur ${sheets.length}`
              : `${sheets.length} fiche${plural(sheets.length)}`}
          </span>
        }
      >
        La bibliothèque
      </PageTitle>
      <div className={styles.layout}>
        <search className={styles.filters} role="search" aria-label="Rechercher et filtrer les fiches">
          <TextField
            type="search"
            label="Rechercher un titre"
            value={filters.query}
            onChange={(event) => update({ ...filters, query: event.target.value })}
            autoComplete="off"
          />
          <CheckboxGroup legend="Type" density="compact">{options("kinds", SHEET_KINDS, (k) => SHEET_KIND_LABELS[k])}</CheckboxGroup>
          <CheckboxGroup legend="Niveau" density="compact">{options("levels", LEVELS, (l) => LEVEL_LABELS[l])}</CheckboxGroup>
          <CheckboxGroup legend="Domaine" density="compact">
            {options("domains", DOMAIN_OPTIONS, (d) => <Tag tone={domainTone(d)}>{DOMAIN_LABELS[d]}</Tag>)}
          </CheckboxGroup>
          {filtered && <TextButton onClick={() => update({ query: "", domains: [], kinds: [], levels: [] })}>Effacer les filtres</TextButton>}
        </search>
        <DataTable
          className={styles.results}
          caption="Fiches de la bibliothèque"
          columns={COLUMNS}
          rows={results}
          rowKey={(s) => s.id}
          density="compact"
          empty="Aucune fiche ne correspond à cette recherche."
        />
      </div>
    </Page>
  );
}
