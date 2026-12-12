import { Banner, EmptyState, Link, LinkButton, Page, PageTitle, Prose, Section, Spinner, Tag } from "@lemmanade/ui";
import { BookOpen } from "lucide-react";
import { useMemo } from "react";
import { DOMAIN_LABELS, LEVEL_LABELS, SHEET_KIND_LABELS } from "../i18n/labels.ts";
import { capitalized } from "../notions/filters.ts";
import { shelveSheets } from "../notions/library.ts";
import { useLibrary } from "../notions/useLibrary.ts";
import styles from "./LibraryPage.module.css";

/** The library (/bibliotheque), open to everyone: every sheet of the bank, by domain and notion. */
export function LibraryPage() {
  const state = useLibrary();
  const shelves = useMemo(() => (state.kind === "ok" ? shelveSheets(state.data.sheets) : []), [state]);

  if (state.kind === "loading") {
    return (
      <div className={styles.status} role="status" aria-label="Chargement de la bibliothèque">
        <Spinner size={24} />
      </div>
    );
  }
  if (state.kind !== "ok") {
    return (
      <Page>
        <Banner variant="critical" title="La bibliothèque n'a pas pu être chargée.">
          {state.kind === "error" ? state.message : null}
        </Banner>
      </Page>
    );
  }

  const count = state.data.sheets.length;
  if (count === 0) {
    return (
      <EmptyState
        as="h1"
        icon={<BookOpen size={32} strokeWidth={1.5} aria-hidden="true" />}
        title="La bibliothèque est encore vide."
        action={<LinkButton href="/carte">Voir la carte des notions</LinkButton>}
      >
        Les fiches s'ajouteront ici au fil des notions.
      </EmptyState>
    );
  }

  return (
    <Page>
      <PageTitle meta={`${count} fiche${count > 1 ? "s" : ""}`}>La bibliothèque</PageTitle>
      <Prose>
        <p>
          Les fiches de cours et de méthode, une par notion et par type, partagées par tout le monde. Chaque notion a aussi sa
          page, avec ses prérequis et ce à quoi elle mène.
        </p>
      </Prose>
      {shelves.map(({ domain, notions }) => (
        <Section key={domain} title={capitalized(DOMAIN_LABELS[domain])}>
          <ul className={styles.notions}>
            {notions.map(({ notion, sheets }) => (
              <li key={notion.slug} className={styles.notion}>
                <span className={styles.heading}>
                  <Link href={`/notions/${notion.slug}`}>{notion.title}</Link>
                  <Tag>{LEVEL_LABELS[notion.level]}</Tag>
                </span>
                <ul className={styles.sheets} aria-label={`Fiches : ${notion.title}`}>
                  {sheets.map((s) => (
                    <li key={s.id}>
                      <Link href={`/fiches/${s.id}`} variant="reference">
                        {SHEET_KIND_LABELS[s.kind]}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </Section>
      ))}
    </Page>
  );
}
