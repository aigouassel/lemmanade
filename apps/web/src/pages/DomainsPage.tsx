import { LEVELS } from "@lemmanade/shared";
import { Banner, Link, Page, PageTitle, Prose, Spinner, Tag } from "@lemmanade/ui";
import { DOMAIN_LABELS, LEVEL_LABELS } from "../i18n/labels.ts";
import { capitalized } from "../notions/filters.ts";
import { domainRows, type DomainRow } from "../notions/domainProgramme.ts";
import { useNotionGraph } from "../notions/useNotionGraph.ts";
import { domainTone } from "../quiz/domainColors.ts";
import styles from "./DomainsPage.module.css";

/** The index of the domains (/domaines), open to everyone: a list in two columns, each leading to its programme. */
export function DomainsPage() {
  const state = useNotionGraph();

  if (state.kind === "loading") {
    return (
      <div className={styles.status} role="status" aria-label="Chargement des domaines">
        <Spinner size={24} />
      </div>
    );
  }
  if (state.kind === "error") {
    return (
      <Page>
        <PageTitle>Les domaines</PageTitle>
        <Banner variant="critical" title="Les domaines n'ont pas pu être chargés.">
          {state.message}
        </Banner>
      </Page>
    );
  }

  return (
    <Page>
      <PageTitle>Les domaines</PageTitle>
      <Prose>
        <p>Les quinze domaines, de la licence au M1 : chacun mène à son programme par niveau.</p>
      </Prose>
      <ul className={styles.list}>
        {domainRows(state.graph, (d) => DOMAIN_LABELS[d]).map((row) => (
          <DomainItem key={row.domain} row={row} />
        ))}
      </ul>
    </Page>
  );
}

/** A domain: its colour, its name as a link, then its notions per level ("L1–L2 22 · L3 10"). */
function DomainItem({ row }: { row: DomainRow }) {
  const { domain, counts } = row;
  const levels = LEVELS.filter((l) => counts[l] > 0)
    .map((l) => `${LEVEL_LABELS[l]} ${counts[l]}`)
    .join(" · ");
  return (
    <li className={styles.item}>
      <Tag tone={domainTone(domain)}>{row.total}</Tag>
      <span className={styles.text}>
        <Link href={`/domaines/${domain}`} variant="reference">
          {capitalized(DOMAIN_LABELS[domain])}
        </Link>
        <span className={styles.levels}>{levels}</span>
      </span>
    </li>
  );
}
