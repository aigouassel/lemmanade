import type { Domain, NotionNode } from "@lemmanade/shared";
import { Banner, Breadcrumb, EmptyState, Link, LinkButton, Page, PageTitle, Prose, Section, Spinner, Tag } from "@lemmanade/ui";
import { SearchX } from "lucide-react";
import { useParams } from "react-router";
import { DOMAIN_LABELS, LEVEL_LABELS, SHEET_KIND_LABELS } from "../i18n/labels.ts";
import { domainTone } from "../quiz/domainColors.ts";
import { notionBreadcrumb } from "../notions/breadcrumb.ts";
import { useNotion } from "../notions/useNotion.ts";
import styles from "./NotionPage.module.css";

/** The page of a notion (/notions/:slug), open to everyone: where it sits in the graph, and its sheets. */
export function NotionPage() {
  const { slug = "" } = useParams();
  const state = useNotion(slug);

  if (state.kind === "loading") {
    return (
      <div className={styles.status} role="status" aria-label="Chargement de la notion">
        <Spinner size={24} />
      </div>
    );
  }
  if (state.kind === "missing") {
    return (
      <EmptyState
        as="h1"
        icon={<SearchX size={32} strokeWidth={1.5} aria-hidden="true" />}
        title="Cette notion n'existe pas."
        action={<LinkButton href="/carte">Voir la carte des notions</LinkButton>}
      >
        Le lien est peut-être incomplet. Toutes les notions sont sur la carte.
      </EmptyState>
    );
  }
  if (state.kind === "error") {
    return (
      <Page>
        <Banner variant="critical" title="La notion n'a pas pu être chargée.">
          {state.message}
        </Banner>
      </Page>
    );
  }

  const { notion, prerequisites, leadsTo, related, questionCount, sheets } = state.data;
  return (
    <Page>
      <Breadcrumb items={notionBreadcrumb(notion)} />
      <PageTitle
        meta={
          <span className={styles.meta}>
            <Tag tone={domainTone(notion.domain)}>{DOMAIN_LABELS[notion.domain]}</Tag>
            <Tag>{LEVEL_LABELS[notion.level]}</Tag>
          </span>
        }
      >
        {notion.title}
      </PageTitle>

      <Section title="Prérequis">
        {prerequisites.length > 0 ? (
          <NotionList notions={prerequisites} home={notion.domain} />
        ) : (
          <Prose>
            <p>Aucun prérequis dans la carte : c'est un point de départ.</p>
          </Prose>
        )}
      </Section>

      {leadsTo.length > 0 && (
        <Section title="Mène à">
          <NotionList notions={leadsTo} home={notion.domain} />
        </Section>
      )}

      {related.length > 0 && (
        <Section title="À explorer">
          <NotionList notions={related} home={notion.domain} />
        </Section>
      )}

      <Section title="Fiches">
        {sheets.length > 0 ? (
          <ul className={styles.list}>
            {sheets.map((s) => (
              <li key={s.id} className={styles.item}>
                <Link href={`/fiches/${s.id}`} variant="reference">
                  {SHEET_KIND_LABELS[s.kind]}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <Prose>
            <p>Pas encore de fiche pour cette notion.</p>
          </Prose>
        )}
      </Section>

      <Section title="Dans les quiz">
        <Prose>
          <p>
            {questionCount === 0
              ? "Aucune question de la banque ne porte encore sur cette notion."
              : `${questionCount} question${questionCount > 1 ? "s" : ""} de la banque ${questionCount > 1 ? "portent" : "porte"} sur cette notion.`}
          </p>
        </Prose>
      </Section>

      <p>
        <Link href="/carte">Retour à la carte des notions</Link>
      </p>
    </Page>
  );
}

/** Links to other notions, with their level, and their domain when it is not this notion's. */
function NotionList({ notions, home }: { notions: NotionNode[]; home: Domain }) {
  return (
    <ul className={styles.list}>
      {notions.map((n) => (
        <li key={n.slug} className={styles.item}>
          <Link href={`/notions/${n.slug}`} variant="reference">
            {n.title}
          </Link>
          <Tag>{LEVEL_LABELS[n.level]}</Tag>
          {n.domain !== home && <Tag tone={domainTone(n.domain)}>{DOMAIN_LABELS[n.domain]}</Tag>}
        </li>
      ))}
    </ul>
  );
}
