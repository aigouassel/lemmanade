import type { Domain, NotionDetail, NotionNode } from '@terramath/sdk';
import {
  Banner,
  Breadcrumb,
  Card,
  DataTable,
  EmptyState,
  Eyebrow,
  Link,
  LinkButton,
  Page,
  PageTitle,
  Prose,
  Section,
  SegmentedControl,
  Spinner,
  Tag,
  type DataTableColumn,
} from '@terramath/ui';
import { SearchX } from 'lucide-react';
import { useParams, useSearchParams } from 'react-router';
import {
  DOMAIN_LABELS,
  LEVEL_LABELS,
  SHEET_KIND_LABELS,
} from '../i18n/labels.ts';
import { DrawExercise } from '../exercises/DrawExercise.tsx';
import { MathText } from '../math/MathText.tsx';
import { notionBreadcrumb } from '../notions/breadcrumb.ts';
import { mapViewToParams } from '../notions/filters.ts';
import { SheetContent } from '../notions/SheetContent.tsx';
import { useNotion } from '../notions/useNotion.ts';
import { domainTone } from '../quiz/domainColors.ts';
import styles from './NotionPage.module.css';

/**
 * The page of a notion (/notions/:slug), open to everyone, and the only page about it: its course
 * sheet (the method in a second tab), with its place in the graph in a panel beside it. A notion
 * without a sheet shows that place as the whole page.
 */
export function NotionPage() {
  const { slug = '' } = useParams();
  const state = useNotion(slug);
  const [params, setParams] = useSearchParams();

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

  const { notion, sheets } = state.data;
  // The course sheet by default; ?fiche=methode shows the method. A notion with one sheet shows it.
  const wanted = params.get('fiche') === METHOD_PARAM ? 'method' : 'course';
  const sheet = sheets.find((s) => s.kind === wanted) ?? sheets[0];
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

      {sheet ? (
        // With a sheet: the sheet is the page, and the notion's place in the graph stays beside it.
        <div className={styles.layout}>
          <div className={styles.sheet}>
            {sheets.length > 1 && (
              <SegmentedControl
                aria-label="Fiche"
                options={sheets.map((s) => ({ value: s.kind, label: SHEET_KIND_LABELS[s.kind] }))}
                value={sheet.kind}
                onChange={(kind) => setParams(kind === 'method' ? { fiche: METHOD_PARAM } : {}, { replace: true })}
              />
            )}
            <SheetContent key={sheet.id} id={sheet.id} />
            <Exercises notion={state.data.notion} exercises={state.data.exercises} />
          </div>
          <InTheGraphCard data={state.data} />
        </div>
      ) : (
        // Without one (most notions, for now): its place in the graph is the page.
        <>
          <Prose>
            <p>Pas encore de fiche pour cette notion.</p>
          </Prose>
          <div className={styles.columns}>
            <InTheGraph data={state.data} />
          </div>
          <Exercises notion={state.data.notion} exercises={state.data.exercises} />
        </>
      )}
    </Page>
  );
}

/** The anchor of the exercises, which the panel beside a sheet links to. */
const EXERCISES_ID = 'exercices';

const exerciseCount = (n: number) => `${n} exercice${n > 1 ? 's' : ''}`;

type NotionExercise = NotionDetail['exercises'][number];

const EXERCISE_COLUMNS: DataTableColumn<NotionExercise>[] = [
  // The row header: the whole row leads to the exercise's page (DataTable's rowHref).
  { key: 'statement', header: 'Énoncé', width: '82%', rowHeader: true, cell: (e) => <MathText>{e.statement}</MathText> },
  { key: 'level', header: 'Niveau', cell: (e) => <Tag>{LEVEL_LABELS[e.level]}</Tag> },
];

/**
 * The exercises that touch the notion (verified bank questions), one statement per row; the row
 * leads to the exercise's page, where its solution is. Under them, drawing a new one.
 */
function Exercises({ notion, exercises }: { notion: NotionNode; exercises: NotionExercise[] }) {
  return (
    <Section variant="default" id={EXERCISES_ID} title="Exercices">
      {exercises.length === 0 ? (
        <Prose>
          <p>Aucun exercice ne porte encore sur cette notion.</p>
        </Prose>
      ) : (
        <DataTable
          caption="Exercices de la notion"
          summary={exerciseCount(exercises.length)}
          columns={EXERCISE_COLUMNS}
          rows={exercises}
          rowKey={(e) => e.id}
          rowHref={(e) => `/exercice/${e.id}`}
        />
      )}
      <DrawExercise on={{ kind: "notion", notion }} />
    </Section>
  );
}

/** `?fiche=methode`: the method sheet; without it, the course. */
const METHOD_PARAM = 'methode';

/** The map opened on the notion's domain, with the focus on the notion (its neighbours). */
function onTheMap(notion: NotionNode): URLSearchParams {
  return mapViewToParams(
    {
      filters: { levels: [], domains: [notion.domain] },
      setAside: 'veiled',
      focus: { slug: notion.slug, reach: 'neighbours' },
    }
  );
}

/**
 * Where the notion sits in the graph: what it needs, what it leads to, what is nearby, and how
 * many questions touch it. A column beside a sheet; three columns when it is the whole page.
 */
function InTheGraph({ data }: { data: NotionDetail }) {
  const { notion, prerequisites, leadsTo, related } = data;
  return (
    <>
      <Section variant="default" title="Prérequis">
        <NotionList
          notions={prerequisites}
          home={notion.domain}
          empty="Aucun prérequis : c'est un point de départ."
        />
      </Section>
      <Section variant="default" title="Mène à">
        <NotionList
          notions={leadsTo}
          home={notion.domain}
          empty="Aucune notion de la carte ne s'appuie encore sur elle."
        />
      </Section>
      <Section variant="default" title="À explorer">
        <NotionList
          notions={related}
          home={notion.domain}
          empty="Rien d'autre à explorer autour d'elle pour l'instant."
        />
      </Section>
    </>
  );
}

/**
 * The same, beside a sheet: one compact card. Each group is a small label over plain links; an
 * empty group is left out, and a notion's level or domain shows only when it is not this one's.
 */
function InTheGraphCard({ data }: { data: NotionDetail }) {
  const { notion, prerequisites, leadsTo, related, exercises } = data;
  const groups = [
    { label: 'Prérequis', notions: prerequisites },
    { label: 'Mène à', notions: leadsTo },
    { label: 'À explorer', notions: related },
  ].filter((g) => g.notions.length > 0);
  return (
    <Card as="section" tone="sunk" className={styles.panel} aria-label="La notion dans la carte">
      {groups.map((g) => (
        <div key={g.label} className={styles.group}>
          <Eyebrow as="h2">{g.label}</Eyebrow>
          <ul className={styles.links}>
            {g.notions.map((n) => {
              const aside = [
                n.level !== notion.level && LEVEL_LABELS[n.level],
                n.domain !== notion.domain && DOMAIN_LABELS[n.domain],
              ].filter(Boolean);
              return (
                <li key={n.slug}>
                  <Link href={`/notions/${n.slug}`}>{n.title}</Link>
                  {aside.length > 0 && <span className={styles.aside}> {aside.join(' · ')}</span>}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
      <p className={styles.note}>
        {exercises.length === 0 ? (
          'Aucun exercice pour l\'instant.'
        ) : (
          <Link href={`#${EXERCISES_ID}`}>{exerciseCount(exercises.length)}</Link>
        )}
      </p>
    </Card>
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
