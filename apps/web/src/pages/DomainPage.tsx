import {
  LEVELS,
  assumedBy,
  programmeOf,
  type Domain,
  type ExerciseSummary,
  type Level,
  type NotionGraph,
} from '@terramath/sdk';
import {
  Banner,
  Breadcrumb,
  Button,
  Card,
  CardGrid,
  CardGridItem,
  DataTable,
  EmptyState,
  Eyebrow,
  Link,
  LinkButton,
  Page,
  PageTitle,
  Prose,
  Section,
  Spinner,
  TextButton,
  type DataTableColumn,
} from '@terramath/ui';
import { SearchX } from 'lucide-react';
import { useEffect, useState, type ReactNode } from 'react';
import { useLocation, useParams, useSearchParams } from 'react-router';
import {
  DOMAIN_DESCRIPTIONS,
  DOMAIN_LABELS,
  DOMAIN_LABELS_WITH_ARTICLE,
  LEVEL_LABELS,
} from '../i18n/labels.ts';
import { searchExercises } from '../exercises/bank.ts';
import { DrawExercise } from '../exercises/DrawExercise.tsx';
import { useExercises } from '../exercises/useExercises.ts';
import { MathText } from '../math/MathText.tsx';
import { domainBreadcrumb } from '../notions/breadcrumb.ts';
import { NO_LIBRARY_FILTERS } from '../notions/library.ts';
import {
  asksFullProgramme,
  countsByLevel,
  domainHref,
  domainView,
  levelAnchor,
  parseDomain,
} from '../notions/domainProgramme.ts';
import { capitalized, mapViewToParams } from '../notions/filters.ts';
import { filtersToParams } from '../notions/library.ts';
import { useNotionGraph } from '../notions/useNotionGraph.ts';
import { useStudent } from '../student/useStudent.ts';
import { useAnthropicKey } from '../byok/useAnthropicKey.ts';
import { customQuizHref } from '../quiz/customQuiz.ts';
import styles from './DomainPage.module.css';

/**
 * The page of a domain (/domaines/:domain), open to everyone. Two presentations
 * (docs/domain-focus.md): the programme at each level, one column per level; and, for a student
 * who favours the domain, one level only, with what it takes to study it.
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

const PROFILE = '/parametres/profil';

function DomainProgramme({ domain }: { domain: Domain }) {
  const graph = useNotionGraph();
  const { state: student, chooseFavouriteDomains } = useStudent();
  const [params] = useSearchParams();
  // A link to one level (a breadcrumb's "L3") lands on its column, once the programme is drawn.
  const { hash } = useLocation();
  const ready = graph.kind === 'ok' && student.kind !== 'loading';
  useEffect(() => {
    if (ready && hash)
      document
        .getElementById(decodeURIComponent(hash.slice(1)))
        ?.scrollIntoView();
  }, [ready, hash]);
  const label = capitalized(DOMAIN_LABELS[domain]);
  const breadcrumb = <Breadcrumb items={domainBreadcrumb(domain)} />;

  // Adding the domain to the favourites, or taking it out, from its own page: the student's
  // cache is updated, so the page changes mode at once.
  const [change, setChange] = useState<'idle' | 'saving' | 'failed'>('idle');
  const favourites = student.kind === 'ready' ? student.student.favouriteDomains : null;
  const setFavourite = async (favourite: boolean) => {
    if (!favourites) return;
    setChange('saving');
    try {
      await chooseFavouriteDomains(
        favourite
          ? [...favourites.filter((d) => d !== domain), domain]
          : favourites.filter((d) => d !== domain)
      );
      setChange('idle');
    } catch {
      setChange('failed');
    }
  };
  const failure = change === 'failed' && (
    <Banner
      variant="critical"
      title="Tes domaines préférés n'ont pas pu être enregistrés."
    >
      Réessaie dans un instant.
    </Banner>
  );

  // Who reads decides the view: until the student is known, nothing of the programme is drawn.
  if (graph.kind === 'loading' || student.kind === 'loading') {
    return (
      <Page width="wide">
        {breadcrumb}
        <PageTitle>{label}</PageTitle>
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
        {breadcrumb}
        <PageTitle>{label}</PageTitle>
        <Banner variant="critical" title="Le programme n'a pas pu être chargé.">
          {graph.message}
        </Banner>
      </Page>
    );
  }

  // A student whose profile did not load reads the page as a visitor does.
  const view = domainView(
    student.kind === 'ready' ? student.student : null,
    domain,
    asksFullProgramme(params, hash)
  );

  if (view.kind === 'focus') {
    return (
      <Page width="wider">
        {breadcrumb}
        <FocusedDomain
          domain={domain}
          level={view.level}
          ownLevel={
            student.kind === 'ready' &&
            student.student.domainLevels[domain] !== undefined
          }
          graph={graph.graph}
          failure={failure}
          removal={
            <TextButton
              disabled={change === 'saving'}
              onClick={() => void setFavourite(false)}
            >
              Retirer des préférés
            </TextButton>
          }
        />
      </Page>
    );
  }
  return (
    <Page width="wider">
      {breadcrumb}
      <FullProgramme
        domain={domain}
        graph={graph.graph}
        notice={
          view.kind === 'normal' ? (
            // Said to a signed-in student only: a visitor has no favourites to add to.
            favourites && (
              <>
                {failure}
                <Card tone="sunk" className={styles.suggestion}>
                  <Prose>
                    <p>
                      <strong>
                        Tu travailles {DOMAIN_LABELS_WITH_ARTICLE[domain]} en ce
                        moment ?
                      </strong>{' '}
                      Ajoute ce domaine à tes préférés : sa page s'ouvrira sur
                      ton niveau, avec de quoi le travailler.
                    </p>
                  </Prose>
                  <Button
                    variant="secondary"
                    loading={change === 'saving'}
                    onClick={() => void setFavourite(true)}
                  >
                    Ajouter à mes domaines préférés
                  </Button>
                </Card>
              </>
            )
          ) : (
            <Banner
              title="Tu vois le programme complet."
              action={
                <Link href={domainHref(domain)} tone="inherit">
                  {view.level
                    ? `Revenir à ton niveau (${LEVEL_LABELS[view.level]})`
                    : 'Revenir à ta page'}
                </Link>
              }
            >
              {label} reste dans tes domaines préférés.
            </Banner>
          )
        }
      />
    </Page>
  );
}

/** The map and the library opened on a domain, at one level when there is one. */
function mapHref(domain: Domain, level: Level | null): string {
  return `/carte?${mapViewToParams({ filters: { levels: level ? [level] : [], domains: [domain] }, setAside: 'veiled', focus: null })}`;
}

function libraryHref(domain: Domain, level: Level): string {
  return `/bibliotheque?${filtersToParams({ query: '', domains: [domain], levels: [level] })}`;
}

/**
 * The header of a domain's page, in both modes: the level the page is set on (focus only), a
 * small label over the domain's name, then what the domain is, as a lead. `aside` sits across
 * from the title (the note on the level) or across from the lead (the way to the map).
 */
function DomainHeader({
  domain,
  eyebrow,
  level,
  aside,
  asideBeside,
}: {
  domain: Domain;
  eyebrow: string;
  level?: Level | null;
  aside?: ReactNode;
  asideBeside?: 'title' | 'lead';
}) {
  return (
    <header className={styles.header}>
      <div className={styles.identity}>
        {level && (
          <Card tone="sunk" className={styles.level}>
            <Eyebrow>Ton niveau</Eyebrow>
            <p className={styles.levelName}>{LEVEL_LABELS[level]}</p>
          </Card>
        )}
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <PageTitle size="hero">{capitalized(DOMAIN_LABELS[domain])}</PageTitle>
        </div>
      </div>
      <p className={styles.lead}>{DOMAIN_DESCRIPTIONS[domain]}</p>
      {aside && (
        <div
          className={
            asideBeside === 'title' ? styles.besideTitle : styles.besideLead
          }
        >
          {aside}
        </div>
      )}
    </header>
  );
}

/**
 * The normal mode: what the domain is, and its programme at each level. `notice` is said under
 * the title to a student who came from their level.
 */
function FullProgramme({
  domain,
  graph,
  notice,
}: {
  domain: Domain;
  graph: NotionGraph;
  notice?: ReactNode;
}) {
  const counts = countsByLevel(graph, domain);
  return (
    <>
      {/* What the domain is, and across from it the way to the map framed on it. */}
      <DomainHeader
        domain={domain}
        eyebrow="Domaine"
        asideBeside="lead"
        aside={
          <LinkButton size="sm" variant="primary" href={mapHref(domain, null)}>
            Voir ce domaine sur la carte
          </LinkButton>
        }
      />
      {notice && <div className={styles.notice}>{notice}</div>}
      <div className={styles.intro}>
        <Prose>
          <p>
            Chaque programme vient dans l'ordre des prérequis : chaque notion
            vient après celles qu'elle demande.
          </p>
        </Prose>
      </div>

      <div className={styles.levels}>
        {LEVELS.map((level) => {
          const notions = programmeOf(
            graph.notions,
            graph.links,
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
                <Programme notions={notions} />
              ) : (
                <Prose>
                  <p>Pas encore de notion à ce niveau.</p>
                </Prose>
              )}
            </Section>
          );
        })}
      </div>
    </>
  );
}

/** Notions in the order to learn them, numbered: the order is the point. */
function Programme({
  notions,
}: {
  notions: { slug: string; title: string }[];
}) {
  return (
    <ol className={styles.programme}>
      {notions.map((notion) => (
        <li key={notion.slug} className={styles.step}>
          <Link href={`/notions/${notion.slug}`} variant="reference">
            {notion.title}
          </Link>
        </li>
      ))}
    </ol>
  );
}

/**
 * The focus mode: the domain at the student's level, read from top to bottom like a study
 * session. It measures nothing: it gathers what exists, framed on one level.
 */
function FocusedDomain({
  domain,
  level,
  ownLevel,
  graph,
  removal,
  failure,
}: {
  domain: Domain;
  level: Level | null;
  graph: NotionGraph;
  /** Whether the level was set for this domain, apart from the student's own. */
  ownLevel: boolean;
  /** Across from the title: the way to take the domain out of the favourites. */
  removal: ReactNode;
  /** Under the header: what is said when that did not work. */
  failure: ReactNode;
}) {
  const label = DOMAIN_LABELS[domain];
  // The header; across from the title, where the level comes from and the way out of the
  // favourites.
  const heading = (
    <>
      <DomainHeader
        domain={domain}
        eyebrow="Domaine préféré"
        level={level}
        asideBeside="title"
        aside={
          <div className={styles.aside}>
            {removal}
            {level && (
              <p className={styles.note}>
                {ownLevel
                  ? 'Ce niveau est celui que tu as réglé pour ce domaine.'
                  : 'Ce niveau est celui de ton profil.'}
                <br />
                <Link href={PROFILE}>Le modifier dans ton profil</Link>
              </p>
            )}
          </div>
        }
      />
      {failure && <div className={styles.notice}>{failure}</div>}
    </>
  );
  const fullProgramme = (
    <Section
      variant="default"
      id="recul"
      title="Pour prendre du recul"
      subtitle="Voir tout le domaine."
    >
      <Prose>
        <p>
          Le programme aux trois niveaux, côte à côte. {capitalized(label)}{' '}
          reste dans tes domaines préférés.
        </p>
      </Prose>
      <div>
        <LinkButton variant="secondary" href={domainHref(domain, 'full')}>
          Voir les 3 niveaux
        </LinkButton>
      </div>
    </Section>
  );

  if (!level) {
    return (
      <>
        {heading}
        <Card className={styles.invitation}>
          <Prose>
            <p>
              Cette page se règle sur ton niveau, et tu n'en as pas encore
              choisi. Choisis-le dans ton profil pour voir ton programme, ou
              regarde le programme complet en attendant.
            </p>
          </Prose>
          <div className={styles.actions}>
            <LinkButton variant="primary" href={PROFILE}>
              Choisir mon niveau
            </LinkButton>
            <LinkButton variant="secondary" href={domainHref(domain, 'full')}>
              Voir les 3 niveaux
            </LinkButton>
          </div>
        </Card>
      </>
    );
  }

  const notions = programmeOf(graph.notions, graph.links, domain, level);
  const assumed = assumedBy(graph.notions, graph.links, domain, level);
  const levelLabel = LEVEL_LABELS[level];
  if (notions.length === 0) {
    return (
      <>
        {heading}
        <Section variant="default" id="programme" title="Ton programme">
          <Prose>
            <p>
              Pas encore de notion au niveau {levelLabel} dans ce domaine. Le
              programme complet montre ce qu'il contient aux autres niveaux.
            </p>
          </Prose>
        </Section>
        {fullProgramme}
      </>
    );
  }

  return (
    <>
      {heading}
      {/* The programme and what it assumes, seen together on a wide screen. */}
      <div className={styles.study}>
        <Section
          variant="default"
          id="programme"
          title="Ton programme"
          subtitle={
            notions.length === 1
              ? `La notion du niveau ${levelLabel}.`
              : `Les ${notions.length} notions du niveau ${levelLabel}, chacune après celles qu'elle demande.`
          }
        >
          <Programme notions={notions} />
        </Section>
        <Section
          variant="default"
          id="prerequis"
          title="Avant de commencer"
          subtitle="Ce que ce programme suppose."
        >
          {assumed.length > 0 ? (
            <>
              <Prose>
                <p>
                  Des notions qui n'y sont pas, et sur lesquelles il s'appuie.
                </p>
              </Prose>
              {assumed.map((group) => (
                <div key={group.domain} className={styles.assumed}>
                  <Eyebrow as="h3">
                    {group.domain === domain
                      ? `${capitalized(label)}, autres niveaux`
                      : capitalized(DOMAIN_LABELS[group.domain])}
                  </Eyebrow>
                  <ul className={styles.assumedList}>
                    {group.notions.map((notion) => (
                      <li key={notion.slug}>
                        <Link
                          href={`/notions/${notion.slug}`}
                          variant="reference"
                        >
                          {notion.title}
                        </Link>{' '}
                        ({LEVEL_LABELS[notion.level]})
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </>
          ) : (
            <Prose>
              <p>
                Ce programme ne suppose aucune notion d'un autre niveau ni d'un
                autre domaine.
              </p>
            </Prose>
          )}
        </Section>
      </div>

      <Section variant="default" id="travailler" title="Pour travailler">
        <CardGrid>
          <CardGridItem title="Lire les fiches">
            <Prose>
              <p>
                Les fiches de cours et de méthode de ce programme, dans la
                bibliothèque.
              </p>
            </Prose>
            <Link href={libraryHref(domain, level)}>Ouvrir la bibliothèque</Link>
          </CardGridItem>
          <CardGridItem title="Se repérer sur la carte">
            <Prose>
              <p>Les notions de ce programme, et ce qui les relie aux autres.</p>
            </Prose>
            <Link href={mapHref(domain, level)}>Ouvrir la carte</Link>
          </CardGridItem>
          <FocusQuiz domain={domain} level={level} />
        </CardGrid>
      </Section>
      <FocusExercises domain={domain} level={level} />
      {fullProgramme}
    </>
  );
}

/**
 * "Vérifier ce que tu as compris": a custom quiz on this domain, at this level only, the page's
 * one main action. It opens the quiz form on those criteria; its cost is said here.
 */
function FocusQuiz({ domain, level }: { domain: Domain; level: Level }) {
  const { state: keyState } = useAnthropicKey();
  // A quiz may need Claude, on the student's own key: without one, say so and where to add it.
  const missingKey = keyState.kind === 'ready' && !keyState.status.present;
  return (
    <CardGridItem title="Vérifier ce que tu as compris">
      <Prose>
        <p>
          Un quiz de trois questions sur ce domaine, en {LEVEL_LABELS[level]}{' '}
          seulement. Celles que la banque a déjà sont gratuites ; les autres,
          Claude les rédige avec ta clé API Anthropic, et le quiz affiche ce
          qu'il a coûté.
        </p>
      </Prose>
      {missingKey ? (
        <Prose>
          <p>
            Il te faut d'abord ta clé.{' '}
            <Link href="/parametres/compte">Ajouter ma clé</Link>
          </p>
        </Prose>
      ) : (
        <LinkButton
          variant="primary"
          href={customQuizHref({ domains: [domain], levels: [level] })}
        >
          Composer le quiz
        </LinkButton>
      )}
    </CardGridItem>
  );
}

const FOCUS_EXERCISE_COLUMNS: DataTableColumn<ExerciseSummary>[] = [
  // The row header: the whole row leads to the exercise's page (DataTable's rowHref).
  {
    key: 'statement',
    header: 'Énoncé',
    rowHeader: true,
    cell: (e) => <MathText>{e.statement}</MathText>,
  },
];

/**
 * The exercises of the programme in focus (the bank's, for this domain at this level), one
 * statement per row, and under them the draw of a new one.
 */
function FocusExercises({ domain, level }: { domain: Domain; level: Level }) {
  const bank = useExercises();
  const exercises =
    bank.kind === 'ok'
      ? searchExercises(bank.data.exercises, {
          ...NO_LIBRARY_FILTERS,
          domains: [domain],
          levels: [level],
        })
      : null;
  return (
    <Section
      variant="default"
      id="exercices"
      title="Exercices"
      subtitle={`Ceux du niveau ${LEVEL_LABELS[level]}.`}
    >
      {bank.kind === 'loading' && (
        <div role="status" aria-label="Chargement des exercices">
          <Spinner size={24} />
        </div>
      )}
      {bank.kind !== 'loading' && !exercises && (
        <Banner
          variant="critical"
          title="Les exercices n'ont pas pu être chargés."
        />
      )}
      {exercises && exercises.length === 0 && (
        <Prose>
          <p>Aucun exercice à ce niveau pour l'instant.</p>
        </Prose>
      )}
      {exercises && exercises.length > 0 && (
        <DataTable
          caption="Exercices du programme"
          summary={`${exercises.length} exercice${exercises.length > 1 ? 's' : ''}`}
          columns={FOCUS_EXERCISE_COLUMNS}
          rows={exercises}
          rowKey={(e) => e.id}
          rowHref={(e) => `/exercice/${e.id}`}
        />
      )}
      <DrawExercise on={{ kind: 'domain', domain, level }} />
    </Section>
  );
}
