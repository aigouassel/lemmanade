import type { CourseSheetContent, MethodSheetContent } from "@lemmanade/shared";
import { Banner, Breadcrumb, EmptyState, Link, LinkButton, Page, PageTitle, Proof, Section, Spinner, Statement, Tag } from "@lemmanade/ui";
import { SearchX } from "lucide-react";
import { useParams } from "react-router";
import { DOMAIN_LABELS, LEVEL_LABELS, SHEET_KIND_LABELS } from "../i18n/labels.ts";
import { Md } from "../math/Md.tsx";
import { domainTone } from "../quiz/domainColors.ts";
import { sheetBreadcrumb } from "../notions/breadcrumb.ts";
import { useSheet } from "../notions/useSheet.ts";
import styles from "./SheetPage.module.css";

/** A sheet of the bank (/fiches/:id), open to everyone: a course or a method for one notion. */
export function SheetPage() {
  const { id = "" } = useParams();
  const state = useSheet(id);

  if (state.kind === "loading") {
    return (
      <div className={styles.status} role="status" aria-label="Chargement de la fiche">
        <Spinner size={24} />
      </div>
    );
  }
  if (state.kind === "missing") {
    return (
      <EmptyState
        as="h1"
        icon={<SearchX size={32} strokeWidth={1.5} aria-hidden="true" />}
        title="Cette fiche n'existe pas."
        action={<LinkButton href="/carte">Voir la carte des notions</LinkButton>}
      >
        Le lien est peut-être incomplet. Les fiches se trouvent sur la page de leur notion.
      </EmptyState>
    );
  }
  if (state.kind === "error") {
    return (
      <Page>
        <Banner variant="critical" title="La fiche n'a pas pu être chargée.">
          {state.message}
        </Banner>
      </Page>
    );
  }

  const sheet = state.data;
  const { notion } = sheet;
  return (
    <Page>
      <Breadcrumb items={sheetBreadcrumb(notion, sheet.kind)} />
      <PageTitle
        meta={
          <span className={styles.meta}>
            {SHEET_KIND_LABELS[sheet.kind]}
            <Tag tone={domainTone(notion.domain)}>{DOMAIN_LABELS[notion.domain]}</Tag>
            <Tag>{LEVEL_LABELS[notion.level]}</Tag>
          </span>
        }
      >
        {notion.title}
      </PageTitle>
      {sheet.kind === "course" ? <Course content={sheet.content} /> : <Method content={sheet.content} />}
      <p>
        <Link href={`/notions/${notion.slug}`}>Retour à la notion : {notion.title}</Link>
      </p>
    </Page>
  );
}

function Course({ content }: { content: CourseSheetContent }) {
  return (
    <>
      <Md>{content.intro}</Md>
      <Section title="Définitions">
        {content.definitions.map((d) => (
          <Statement key={d.term}>
            <Md>{`**${d.term}.** ${d.statement}`}</Md>
          </Statement>
        ))}
      </Section>
      {content.theorems.length > 0 && (
        <Section title="Théorèmes">
          {content.theorems.map((t) => (
            <div key={t.name} className={styles.block}>
              <Statement>
                <Md>{`**${t.name}.** ${t.statement}`}</Md>
              </Statement>
              {t.proofIdea && (
                <Proof title="Idée de la preuve" label={`Idée de la preuve : ${t.name}`}>
                  <Md>{t.proofIdea}</Md>
                </Proof>
              )}
            </div>
          ))}
        </Section>
      )}
      {content.examples.length > 0 && (
        <Section title="Exemples">
          {content.examples.map((e) => (
            <div key={e.statement} className={styles.block}>
              <Md>{`**${e.statement}**`}</Md>
              <Md>{e.explanation}</Md>
            </div>
          ))}
        </Section>
      )}
    </>
  );
}

function Method({ content }: { content: MethodSheetContent }) {
  return (
    <>
      <Md>{content.goal}</Md>
      <Section title="Quand l'utiliser">
        <Md>{content.whenToUse}</Md>
      </Section>
      <Section title="Les étapes">
        <ol className={styles.steps}>
          {content.steps.map((s, i) => (
            <li key={s.title} >
              <Md>{`**${i + 1}. ${s.title}.** ${s.detail}`}</Md>
            </li>
          ))}
        </ol>
      </Section>
      {content.pitfalls.length > 0 && (
        <Section title="Les pièges">
          {content.pitfalls.map((p) => (
            <div key={p.statement} className={styles.block}>
              <Md>{`**${p.statement}**`}</Md>
              {p.counterexample && <Md>{`*Contre-exemple.* ${p.counterexample}`}</Md>}
            </div>
          ))}
        </Section>
      )}
      <Section title="Exemple traité">
        <Statement>
          <Md>{content.workedExample.statement}</Md>
        </Statement>
        <Proof title="Solution" label="Solution de l'exemple traité">
          <Md>{content.workedExample.solution}</Md>
        </Proof>
      </Section>
    </>
  );
}
