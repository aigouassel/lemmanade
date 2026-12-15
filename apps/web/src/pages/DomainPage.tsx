import { LEVELS, programmeOf, type Domain } from '@terramath/sdk';
import {
  Banner,
  Breadcrumb,
  EmptyState,
  Link,
  LinkButton,
  Page,
  PageTitle,
  Prose,
  Section,
  Spinner,
} from '@terramath/ui';
import { SearchX } from 'lucide-react';
import { useEffect } from 'react';
import { useLocation, useParams } from 'react-router';
import {
  DOMAIN_DESCRIPTIONS,
  DOMAIN_LABELS,
  LEVEL_LABELS,
} from '../i18n/labels.ts';
import { domainBreadcrumb } from '../notions/breadcrumb.ts';
import {
  countsByLevel,
  levelAnchor,
  parseDomain,
} from '../notions/domainProgramme.ts';
import { capitalized, mapViewToParams } from '../notions/filters.ts';
import { useNotionGraph } from '../notions/useNotionGraph.ts';
import styles from './DomainPage.module.css';

/**
 * The page of a domain (/domaines/:domain), open to everyone: what it is, and its programme at
 * each level, one column per level. It leads to the map framed on the domain.
 */
export function DomainPage() {
  const domain = parseDomain(useParams().domain ?? '');
  if (!domain) {
    return (
      <EmptyState
        as="h1"
        icon={<SearchX size={32} strokeWidth={1.5} aria-hidden="true" />}
        title="Ce domaine n'existe pas."
        action={<LinkButton href="/domaines">Voir les domaines</LinkButton>}
      >
        Le lien est peut-être incomplet. Les quinze domaines sont dans leur
        index.
      </EmptyState>
    );
  }
  return <DomainProgramme domain={domain} />;
}

function DomainProgramme({ domain }: { domain: Domain }) {
  const graph = useNotionGraph();
  // A link to one level (a breadcrumb's "L3") lands on its column, once the programme is drawn.
  const { hash } = useLocation();
  const ready = graph.kind === 'ok';
  useEffect(() => {
    if (ready && hash)
      document
        .getElementById(decodeURIComponent(hash.slice(1)))
        ?.scrollIntoView();
  }, [ready, hash]);
  const label = DOMAIN_LABELS[domain];

  const title = (
    <>
      <Breadcrumb items={domainBreadcrumb(domain)} />
      {/* The title, and across from it the way to the map framed on the domain. */}
      <div className={styles.heading}>
        <PageTitle>{capitalized(label)}</PageTitle>
        <LinkButton
          size="sm"
          variant="primary"
          href={`/carte?${mapViewToParams({ filters: { levels: [], domains: [domain] }, setAside: 'veiled', focus: null })}`}
        >
          Voir ce domaine sur la carte
        </LinkButton>
      </div>
    </>
  );

  if (graph.kind === 'loading') {
    return (
      <Page width="wide">
        {title}
        <div
          className={styles.status}
          role="status"
          aria-label="Chargement du programme"
        >
          <Spinner size={24} />
        </div>
      </Page>
    );
  }
  if (graph.kind === 'error') {
    return (
      <Page width="wide">
        {title}
        <Banner variant="critical" title="Le programme n'a pas pu être chargé.">
          {graph.message}
        </Banner>
      </Page>
    );
  }

  const counts = countsByLevel(graph.graph, domain);

  return (
    <Page width="wider">
      {title}
      <div className={styles.intro}>
        <Prose>
          <p>{DOMAIN_DESCRIPTIONS[domain]}</p>
          <p>
            Chaque programme vient dans l'ordre des prérequis : chaque notion
            vient après celles qu'elle demande.
          </p>
        </Prose>
      </div>

      <div className={styles.levels}>
        {LEVELS.map((level) => {
          const notions = programmeOf(
            graph.graph.notions,
            graph.graph.links,
            domain,
            level
          );
          return (
            <Section
              variant="default"
              key={level}
              id={levelAnchor(level)}
              title={`${LEVEL_LABELS[level]} (${counts[level]})`}
            >
              {notions.length > 0 ? (
                <ol className={styles.programme}>
                  {notions.map((notion) => (
                    <li key={notion.slug} className={styles.step}>
                      <Link
                        href={`/notions/${notion.slug}`}
                        variant="reference"
                      >
                        {notion.title}
                      </Link>
                    </li>
                  ))}
                </ol>
              ) : (
                <Prose>
                  <p>Pas encore de notion à ce niveau.</p>
                </Prose>
              )}
            </Section>
          );
        })}
      </div>
    </Page>
  );
}
