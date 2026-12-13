import type { Domain, NotionNode } from '@lemmanade/shared';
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
  Tag,
} from '@lemmanade/ui';
import { SearchX } from 'lucide-react';
import { useParams } from 'react-router';
import {
  DOMAIN_LABELS,
  LEVEL_LABELS,
  SHEET_KIND_LABELS,
} from '../i18n/labels.ts';
import { notionBreadcrumb } from '../notions/breadcrumb.ts';
import { mapViewToParams } from '../notions/filters.ts';
import { useNotion } from '../notions/useNotion.ts';
import { domainTone } from '../quiz/domainColors.ts';
import styles from './NotionPage.module.css';

/** The page of a notion (/notions/:slug), open to everyone: where it sits in the graph, and its sheets. */
export function NotionPage() {
  const { slug = '' } = useParams();
  const state = useNotion(slug);

  if (state.kind === 'loading') {
    return (
      <div
        className={styles.status}
        role="status"
        aria-label="Chargement de la notion"
      >
        <Spinner size={24} />
      </div>
    );
  }
  if (state.kind === 'missing') {
    return (
      <EmptyState
        as="h1"
        icon={<SearchX size={32} strokeWidth={1.5} aria-hidden="true" />}
        title="Cette notion n'existe pas."
        action={
          <LinkButton href="/carte">Voir la carte des notions</LinkButton>
        }
      >
        Le lien est peut-être incomplet. Toutes les notions sont sur la carte.
      </EmptyState>
    );
  }
  if (state.kind === 'error') {
    return (
      <Page width="wider">
        <Banner variant="critical" title="La notion n'a pas pu être chargée.">
          {state.message}
        </Banner>
      </Page>
    );
  }

  const { notion, prerequisites, leadsTo, related, questionCount, sheets } =
    state.data;
  return (
    <Page width="wider">
      <Breadcrumb items={notionBreadcrumb(notion)} />
      {/* Like a domain's header: the title, its tags right after it, and across from them the way to the map. */}
      <div className={styles.heading}>
        <div className={styles.title}>
          <PageTitle>{notion.title}</PageTitle>
          <Tag tone={domainTone(notion.domain)}>
            {DOMAIN_LABELS[notion.domain]}
          </Tag>
          <Tag>{LEVEL_LABELS[notion.level]}</Tag>
        </div>
        <LinkButton
          size="sm"
          variant="primary"
          href={`/carte?${onTheMap(notion)}`}
        >
          Voir cette notion sur la carte
        </LinkButton>
      </div>

      <Section title="Étudier">
        {sheets.length > 0 ? (
          <div className={styles.sheets}>
            {sheets.map((s) => (
              <LinkButton key={s.id} href={`/fiches/${s.id}`}>
                {SHEET_KIND_LABELS[s.kind]}
              </LinkButton>
            ))}
          </div>
        ) : (
          <Prose>
            <p>Pas encore de fiche pour cette notion.</p>
          </Prose>
        )}
      </Section>

      {/* Its place in the graph, side by side: where it comes from, where it leads, what is nearby. */}
      <div className={styles.graph}>
        <Section title="Prérequis">
          <NotionList
            notions={prerequisites}
            home={notion.domain}
            empty="Aucun prérequis : c'est un point de départ."
          />
        </Section>
        <Section title="Mène à">
          <NotionList
            notions={leadsTo}
            home={notion.domain}
            empty="Aucune notion de la carte ne s'appuie encore sur elle."
          />
        </Section>
        <Section title="À explorer">
          <NotionList
            notions={related}
            home={notion.domain}
            empty="Rien d'autre à explorer autour d'elle pour l'instant."
          />
        </Section>
      </div>

      <p className={styles.note}>
        {questionCount === 0
          ? 'Aucune question de la banque ne porte encore sur cette notion.'
          : `${questionCount} question${questionCount > 1 ? 's' : ''} de la banque ${questionCount > 1 ? 'portent' : 'porte'} sur cette notion.`}
      </p>
    </Page>
  );
}

/** The map opened on the notion's domain, with the focus on the notion (its neighbours). */
function onTheMap(notion: NotionNode): URLSearchParams {
  return mapViewToParams(
    {
      filters: { levels: [], domains: [notion.domain] },
      setAside: 'veiled',
      focus: { slug: notion.slug, reach: 'neighbours', setAside: 'veiled' },
    },
    []
  );
}

/** Links to other notions, with their level, and their domain when it is not this notion's; a sentence when there is none. */
function NotionList({
  notions,
  home,
  empty,
}: {
  notions: NotionNode[];
  home: Domain;
  empty: string;
}) {
  if (notions.length === 0) {
    return (
      <Prose>
        <p>{empty}</p>
      </Prose>
    );
  }
  return (
    <ul className={styles.list}>
      {notions.map((n) => (
        <li key={n.slug} className={styles.item}>
          <Link href={`/notions/${n.slug}`} variant="reference">
            {n.title}
          </Link>
          <Tag>{LEVEL_LABELS[n.level]}</Tag>
          {n.domain !== home && (
            <Tag tone={domainTone(n.domain)}>{DOMAIN_LABELS[n.domain]}</Tag>
          )}
        </li>
      ))}
    </ul>
  );
}
