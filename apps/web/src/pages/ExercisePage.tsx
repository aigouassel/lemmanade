import { Banner, Breadcrumb, EmptyState, Link, LinkButton, Page, PageTitle, Section, Spinner, Tag } from "@terramath/ui";
import type { Exercise } from "@terramath/sdk";
import { SearchX } from "lucide-react";
import { useParams } from "react-router";
import { useExercise } from "../exercises/useExercise.ts";
import { DOMAIN_LABELS, LEVEL_LABELS } from "../i18n/labels.ts";
import { Md } from "../math/Md.tsx";
import { capitalized } from "../notions/filters.ts";
import { domainTone } from "../quiz/domainColors.ts";
import { Solution } from "../quiz/Solution.tsx";
import styles from "./ExercisePage.module.css";

/**
 * The page of an exercise (/exercice/:questionId), open to everyone: a verified question of the
 * bank, its statement then its solution, and the notions it touches. Nothing is answered here.
 */
export function ExercisePage() {
  const { questionId = "" } = useParams();
  const state = useExercise(questionId);

  if (state.kind === "loading") {
    return (
      <div className={styles.status} role="status" aria-label="Chargement de l'exercice">
        <Spinner size={24} />
      </div>
    );
  }
  if (state.kind === "missing") {
    return (
      <EmptyState
        as="h1"
        icon={<SearchX size={32} strokeWidth={1.5} aria-hidden="true" />}
        title="Cet exercice n'existe pas."
        action={<LinkButton href="/domaines">Voir les domaines</LinkButton>}
      >
        Le lien est peut-être incomplet, ou l'exercice a été retiré de la banque.
      </EmptyState>
    );
  }
  if (state.kind === "error") {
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
          { label: "Domaines", href: "/domaines" },
          { label: capitalized(DOMAIN_LABELS[exercise.domain]), href: `/domaines/${exercise.domain}` },
          { label: "Exercice" },
        ]}
      />
      <div className={styles.title}>
        <PageTitle>Exercice</PageTitle>
        <Tag tone={domainTone(exercise.domain)}>{DOMAIN_LABELS[exercise.domain]}</Tag>
        <Tag>{LEVEL_LABELS[exercise.level]}</Tag>
      </div>

      <Section variant="default" title="Énoncé">
        <Md>{exercise.statement}</Md>
      </Section>

      <Section variant="default" title="Corrigé">
        <Solution reveal={exercise} open />
      </Section>

      {exercise.notions.length > 0 && (
        <Section variant="default" title="Notions">
          <NotionLinks exercise={exercise} />
        </Section>
      )}
    </Page>
  );
}

/** The notions the exercise touches; a notion of another domain or level says which. */
function NotionLinks({ exercise }: { exercise: Exercise }) {
  return (
    <ul className={styles.list}>
      {exercise.notions.map((n) => (
        <li key={n.slug} className={styles.item}>
          <Link href={`/notions/${n.slug}`} variant="reference">
            {n.title}
          </Link>
          {n.level !== exercise.level && <Tag>{LEVEL_LABELS[n.level]}</Tag>}
          {n.domain !== exercise.domain && <Tag tone={domainTone(n.domain)}>{DOMAIN_LABELS[n.domain]}</Tag>}
        </li>
      ))}
    </ul>
  );
}
