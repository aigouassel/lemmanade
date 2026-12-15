import {
  Banner,
  IndexCard,
  IndexGrid,
  LemonMark,
  Page,
  PageTitle,
  Spinner,
  Tag,
  Tooltip,
} from '@terramath/ui';
import { DOMAIN_LABELS, LEVEL_LABELS } from '../i18n/labels.ts';
import {
  domainRows,
  indexRows,
  type IndexRow,
} from '../notions/domainProgramme.ts';
import { capitalized } from '../notions/filters.ts';
import { useNotionGraph } from '../notions/useNotionGraph.ts';
import { domainTone } from '../quiz/domainColors.ts';
import { useStudent } from '../student/useStudent.ts';
import styles from './DomainsPage.module.css';

/**
 * The index of the domains, open to everyone at /domaines and the home of a signed-in student
 * at "/" (docs/domain-focus.md): the fifteen domains in a grid, each leading to its programme.
 * In alphabetical order for everyone; a domain a student favours carries the lemon.
 */
export function DomainsPage() {
  const graph = useNotionGraph();
  const { state: student } = useStudent();

  // Who reads decides the marks: until the student is known, no grid is drawn, so none appears late.
  if (graph.kind === 'loading' || student.kind === 'loading') {
    return (
      <div
        className={styles.status}
        role="status"
        aria-label="Chargement des domaines"
      >
        <Spinner size={24} />
      </div>
    );
  }
  if (graph.kind === 'error') {
    return (
      <Page>
        <PageTitle>Domaines</PageTitle>
        <Banner
          variant="critical"
          title="Les domaines n'ont pas pu être chargés."
        >
          {graph.message}
        </Banner>
      </Page>
    );
  }

  // A student whose profile did not load reads the index as a visitor does.
  const reader = student.kind === 'ready' ? student.student : null;
  const rows = indexRows(
    domainRows(graph.graph, (d) => DOMAIN_LABELS[d]),
    reader
  );

  return (
    <Page width="wide">
      <header className={styles.header}>
        <PageTitle size="hero">Domaines</PageTitle>

        <div className={styles.intro}>
          {reader && reader.favouriteDomains.length === 0 && (
            <p className={styles.hint}>
              Tu travailles un domaine en ce moment ? Ajoute-le à tes domaines
              préférés depuis sa page : elle s'ouvrira sur ton niveau, et il
              portera le citron dans cette liste.
            </p>
          )}
        </div>
      </header>
      <IndexGrid>
        {rows.map((row) => (
          <DomainCard key={row.domain} row={row} />
        ))}
      </IndexGrid>
    </Page>
  );
}

/** A domain: its number of notions, its name, and, when the student favours it, the lemon and its level. */
function DomainCard({ row }: { row: IndexRow }) {
  const { domain, total, favourite, level } = row;
  return (
    <IndexCard
      href={`/domaines/${domain}`}
      title={capitalized(DOMAIN_LABELS[domain])}
      tone={domainTone(domain)}
      eyebrow={`${total} notions`}
      mark={
        favourite ? (
          <span className={styles.favourite}>
            {level && <Tag>{LEVEL_LABELS[level]}</Tag>}
            <Tooltip label="Domaine préféré" align="end">
              <LemonMark size={20} />
            </Tooltip>
          </span>
        ) : undefined
      }
    />
  );
}
