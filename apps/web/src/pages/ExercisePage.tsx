import type { Exercise } from '@terramath/sdk';
import {
  Banner,
  Breadcrumb,
  EmptyState,
  Link,
  LinkButton,
  Page,
  PageTitle,
  Section,
  Spinner,
  Tag,
} from '@terramath/ui';
import { SearchX } from 'lucide-react';
import { useParams } from 'react-router';
import { Tutoring } from '../exercises/Tutoring.tsx';
import { useExercise } from '../exercises/useExercise.ts';
import { DOMAIN_LABELS, LEVEL_LABELS } from '../i18n/labels.ts';
import { Md } from '../math/Md.tsx';
import { capitalized } from '../notions/filters.ts';
import { domainTone } from '../quiz/domainColors.ts';
import { References, Solution } from '../quiz/Solution.tsx';
import styles from './ExercisePage.module.css';

/**
 * The page of an exercise (/exercice/:questionId), open to everyone: a verified question of the
 * bank, the notions it touches in a discreet line, its statement, working on it with Claude (for a
 * signed-in student), its solution (folded), then its readings.
 */
export function ExercisePage() {
  const { questionId = '' } = useParams();
  const state = useExercise(questionId);

  if (state.kind === 'loading') {
    return (
      <div
        className={styles.status}
        role="status"
        aria-label="Chargement de l'exercice"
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
        title="Cet exercice n'existe pas."
        action={<LinkButton href="/domaines">Voir les domaines</LinkButton>}
      >
        Le lien est peut-être incomplet, ou l'exercice a été retiré de la
        banque.
      </EmptyState>
    );
  }
  if (state.kind === 'error') {
    return (
      <Page>
        <Banner variant="critical" title="L'exercice n'a pas pu être chargé.">
          {state.message}
        </Banner>
      </Page>
    );
  }

  const exercise = state.data;
  return (
    <Page>
      <Breadcrumb
        items={[
          { label: 'Domaines', href: '/domaines' },
          {
            label: capitalized(DOMAIN_LABELS[exercise.domain]),
            href: `/domaines/${exercise.domain}`,
          },
          { label: 'Exercice' },
        ]}
      />
      <div className={styles.title}>
        <PageTitle>Exercice</PageTitle>
        <Tag tone={domainTone(exercise.domain)}>
          {DOMAIN_LABELS[exercise.domain]}
        </Tag>
        <Tag>{LEVEL_LABELS[exercise.level]}</Tag>
      </div>
      {exercise.notions.length > 0 && <NotionLine exercise={exercise} />}

      <Section variant="default" title="Énoncé">
        <Md>{exercise.statement}</Md>
      </Section>

      <Section variant="default" title="Corrigé">
        <Solution reveal={exercise} withReferences={false} />
      </Section>

      <Section variant="default" title="Travailler avec Claude">
        <Tutoring questionId={exercise.id} />
      </Section>

      {/* Visible whether the solution is folded or not: readings on the topic. */}
      <References reveal={exercise} placement="page" />
    </Page>
  );
}

/**
 * The notions the exercise touches, in one discreet line above the statement; a notion of another
 * level or domain says which, in plain text.
 */
function NotionLine({ exercise }: { exercise: Exercise }) {
  return (
    <p className={styles.notions}>
      {exercise.notions.length > 1 ? 'Notions : ' : 'Notion : '}
      {exercise.notions.map((n, i) => {
        const other = [
          n.level !== exercise.level ? LEVEL_LABELS[n.level] : null,
          n.domain !== exercise.domain ? DOMAIN_LABELS[n.domain] : null,
        ].filter((x) => x !== null);
        return (
          <span key={n.slug}>
            {i > 0 && ', '}
            <Link href={`/notions/${n.slug}`} tone="inherit">
              {n.title}
            </Link>
            {other.length > 0 && ` (${other.join(', ')})`}
          </span>
        );
      })}
    </p>
  );
}
