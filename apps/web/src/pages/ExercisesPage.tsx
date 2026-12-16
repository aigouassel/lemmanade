import {
  DOMAINS,
  LEVELS,
  type Domain,
  type ExerciseSummary,
} from '@terramath/sdk';
import {
  Banner,
  Button,
  Checkbox,
  CheckboxGroup,
  DataTable,
  LinkButton,
  Page,
  PageTitle,
  Prose,
  SegmentedControl,
  SelectMenu,
  Spinner,
  Tag,
  TextButton,
  TextField,
  type DataTableColumn,
  type SelectMenuOption,
} from '@terramath/ui';
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router';
import { signInPath } from '../auth/returnPath.ts';
import { useCurrentUser } from '../auth/useCurrentUser.ts';
import { exerciseFacetCounts, searchExercises } from '../exercises/bank.ts';
import { useExercises } from '../exercises/useExercises.ts';
import { DOMAIN_LABELS, LEVEL_LABELS } from '../i18n/labels.ts';
import { MathText } from '../math/MathText.tsx';
import {
  filtersFromParams,
  filtersToParams,
  hasLibraryDefaults,
  libraryLeavesOpen,
  matchesDefaults,
  NO_LIBRARY_FILTERS,
  withDefaults,
  type LibraryDefaults,
  type LibraryFacet,
  type LibraryFilters,
} from '../notions/library.ts';
import { domainTone } from '../quiz/domainColors.ts';
import { startingLevels } from '../student/level.ts';
import { useStudent } from '../student/useStudent.ts';
import styles from './ExercisesPage.module.css';
import { QuizRegistry } from './RegistryPage.tsx';

/** The two parts of the page, each at its own address. */
export type ExercisesTab = 'bank' | 'quizzes';

const TAB_PATHS: Record<ExercisesTab, string> = {
  bank: '/exercices',
  quizzes: '/quiz',
};

/**
 * The exercises page, open to everyone, in two tabs: every exercise of the bank (/exercices),
 * filtered by level and domain, and one's quizzes (/quiz), which need an account.
 */
export function ExercisesPage({ tab }: { tab: ExercisesTab }) {
  const navigate = useNavigate();
  return (
    <Page width={tab === 'bank' ? 'wider' : 'reading'}>
      <PageTitle>Exercices</PageTitle>
      <SegmentedControl
        aria-label="Partie de la page"
        options={[
          { value: 'bank', label: 'Tous les exercices' },
          { value: 'quizzes', label: 'Quiz' },
        ]}
        value={tab}
        onChange={(next) => navigate(TAB_PATHS[next])}
      />
      {tab === 'bank' ? <Bank /> : <Quizzes />}
    </Page>
  );
}

/** One's quizzes; a visitor is told what a quiz is, and how to try one. */
function Quizzes() {
  const { current } = useCurrentUser();
  const { pathname, search } = useLocation();
  if (current.kind === 'loading') {
    return (
      <div className={styles.status} role="status" aria-label="Chargement">
        <Spinner size={24} />
      </div>
    );
  }
  if (current.kind === 'signedIn') return <QuizRegistry />;
  return (
    <>
      <Prose>
        <p>
          Un quiz, c'est trois exercices dans les domaines et aux niveaux de ton
          choix, tirés de la banque : tu y réponds, et Claude corrige tes réponses. Il te faut un compte pour
          garder les tiens.
        </p>
      </Prose>
      <div className={styles.actions}>
        <LinkButton
          variant="primary"
          href={signInPath(pathname + search, { signUp: true })}
        >
          Créer un compte
        </LinkButton>
        <LinkButton href="/decouverte">Essayer en mode découverte</LinkButton>
      </div>
    </>
  );
}

/** How many rows the table shows at first, and adds each time: every statement renders its formulas. */
const PAGE_SIZE = 30;

const plural = (n: number) => (n > 1 ? 's' : '');

const COLUMNS: DataTableColumn<ExerciseSummary>[] = [
  // The row header: the whole row leads to the exercise's page (DataTable's rowHref).
  {
    key: 'statement',
    header: 'Énoncé',
    width: '62%',
    rowHeader: true,
    cell: (e) => <MathText>{e.statement}</MathText>,
  },
  {
    key: 'domain',
    header: 'Domaine',
    width: '24%',
    cell: (e) => (
      <Tag tone={domainTone(e.domain)}>{DOMAIN_LABELS[e.domain]}</Tag>
    ),
  },
  {
    key: 'level',
    header: 'Niveau',
    cell: (e) => <Tag>{LEVEL_LABELS[e.level]}</Tag>,
  },
];

/** Domains in the order of their French name, as everywhere else in the app. */
const DOMAIN_OPTIONS: Domain[] = [...DOMAINS].sort((a, b) =>
  DOMAIN_LABELS[a].localeCompare(DOMAIN_LABELS[b], 'fr')
);

/**
 * Every exercise of the bank, one statement per row; the row leads to the exercise's page. The
 * filters work as in the library: they live in the address, and what it does not say starts from
 * the reader's level and favourite domains, which a button brings back.
 */
function Bank() {
  const state = useExercises();
  const student = useStudent();
  const { level, favouriteDomains } = student;
  const defaults = useMemo<LibraryDefaults>(
    () => ({ levels: startingLevels(level), domains: favouriteDomains }),
    [level, favouriteDomains]
  );
  // Until the reader is known, their defaults are not: the page waits, rather than show every
  // exercise and then narrow them.
  const readerKnown = student.state.kind !== 'loading';
  const [params, setParams] = useSearchParams();
  const filters = useMemo(
    () => filtersFromParams(params, defaults),
    [params, defaults]
  );
  const [shown, setShown] = useState(PAGE_SIZE);
  // `replace`: typing or ticking does not stack history entries. New filters start from the top.
  const update = (next: LibraryFilters) => {
    setShown(PAGE_SIZE);
    setParams(filtersToParams(next, defaults), { replace: true });
  };
  // An address that left a list to this reader's defaults gets them written in at once, so that
  // sharing it shares what is on screen.
  const open = readerKnown && libraryLeavesOpen(params, defaults);
  useEffect(() => {
    if (open)
      setParams(
        filtersToParams(filtersFromParams(params, defaults), defaults),
        { replace: true }
      );
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once per open address
  }, [open]);

  const exercises = state.kind === 'ok' ? state.data.exercises : null;
  const results = useMemo(
    () => (exercises ? searchExercises(exercises, filters) : []),
    [exercises, filters]
  );
  const counts = useMemo(
    () => ({
      domains: exerciseFacetCounts(exercises ?? [], filters, 'domains'),
      levels: exerciseFacetCounts(exercises ?? [], filters, 'levels'),
    }),
    [exercises, filters]
  );

  if (state.kind === 'loading' || !readerKnown) {
    return (
      <div
        className={styles.status}
        role="status"
        aria-label="Chargement des exercices"
      >
        <Spinner size={24} />
      </div>
    );
  }
  if (state.kind !== 'ok' || !exercises) {
    return (
      <Banner
        variant="critical"
        title="Les exercices n'ont pas pu être chargés."
      >
        {state.kind === 'error' ? state.message : null}
      </Banner>
    );
  }

  const filtered =
    filters.query.trim() !== '' ||
    filters.domains.length + filters.levels.length > 0;

  /** A checkbox for each option of a facet, with what ticking it would give. */
  function options<T extends string>(
    facet: LibraryFacet,
    values: readonly T[],
    label: (value: T) => ReactNode
  ) {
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
          onChange={(on) =>
            update({
              ...filters,
              [facet]: on
                ? [...chosen, value]
                : chosen.filter((v) => v !== value),
            })
          }
        />
      );
    });
  }

  const domainOptions: SelectMenuOption<Domain>[] = DOMAIN_OPTIONS.map((d) => ({
    value: d,
    label: <Tag tone={domainTone(d)}>{DOMAIN_LABELS[d]}</Tag>,
    count: counts.domains.get(d) ?? 0,
  }));
  const setDomains = (domains: Domain[]) => update({ ...filters, domains });
  const rows = results.slice(0, shown);
  const left = results.length - rows.length;

  return (
    <div className={styles.layout}>
      <search
        className={styles.filters}
        role="search"
        aria-label="Rechercher et filtrer les exercices"
      >
        <TextField
          type="search"
          label="Rechercher dans les énoncés"
          value={filters.query}
          onChange={(event) =>
            update({ ...filters, query: event.target.value })
          }
          autoComplete="off"
        />
        <CheckboxGroup legend="Niveau" density="compact">
          {options('levels', LEVELS, (l) => LEVEL_LABELS[l])}
        </CheckboxGroup>
        <div className={styles.domains}>
          <SelectMenu
            multiple
            label="Domaine"
            placeholder={
              filters.domains.length === 0
                ? 'Tous les domaines'
                : 'Ajouter un domaine'
            }
            values={filters.domains}
            options={domainOptions}
            onChange={setDomains}
          />
          {filters.domains.length > 0 && (
            <ul className={styles.chosen} aria-label="Domaines choisis">
              {filters.domains.map((d) => (
                <li key={d}>
                  <Tag
                    tone={domainTone(d)}
                    onRemove={() =>
                      setDomains(filters.domains.filter((x) => x !== d))
                    }
                    removeLabel={`Retirer ${DOMAIN_LABELS[d]}`}
                  >
                    {DOMAIN_LABELS[d]}
                  </Tag>
                </li>
              ))}
            </ul>
          )}
        </div>
        {filtered && (
          <TextButton onClick={() => update(NO_LIBRARY_FILTERS)}>
            Effacer les filtres
          </TextButton>
        )}
        {/* For a student who set a level or favourite domains: back to them, the search kept. */}
        {hasLibraryDefaults(defaults) && (
          <TextButton
            disabled={matchesDefaults(filters, defaults)}
            onClick={() => update(withDefaults(filters, defaults))}
          >
            Revenir à mes filtres
          </TextButton>
        )}
      </search>
      <div className={styles.results}>
        <DataTable
          caption="Exercices de la banque"
          columns={COLUMNS}
          rows={rows}
          rowKey={(e) => e.id}
          rowHref={(e) => `/exercice/${e.id}`}
          empty={
            exercises.length === 0
              ? 'La banque ne contient encore aucun exercice.'
              : 'Aucun exercice ne correspond à cette recherche.'
          }
          summary={
            filtered
              ? `${results.length} exercice${plural(results.length)} sur ${exercises.length}`
              : `${exercises.length} exercice${plural(exercises.length)}`
          }
        />
        {left > 0 && (
          <Button onClick={() => setShown(shown + PAGE_SIZE)}>
            Afficher {Math.min(left, PAGE_SIZE)} exercice
            {plural(Math.min(left, PAGE_SIZE))} de plus
          </Button>
        )}
      </div>
    </div>
  );
}
