import { LEVELS, type Domain, type Level } from "@lemmanade/shared";
import { Banner, Breadcrumb, EmptyState, Link, LinkButton, Page, PageTitle, Prose, Section, SegmentedControl, Spinner, Tag } from "@lemmanade/ui";
import { SearchX } from "lucide-react";
import { useParams, useSearchParams } from "react-router";
import { DOMAIN_DESCRIPTIONS, DOMAIN_LABELS, LEVEL_LABELS, SHEET_KIND_LABELS } from "../i18n/labels.ts";
import { domainBreadcrumb } from "../notions/breadcrumb.ts";
import { capitalized, mapViewToParams } from "../notions/filters.ts";
import { chosenLevel, countsByLevel, parseDomain, programmeSteps, type ProgrammeStep } from "../notions/domainProgramme.ts";
import { useLibrary } from "../notions/useLibrary.ts";
import { useNotionGraph } from "../notions/useNotionGraph.ts";
import { domainTone } from "../quiz/domainColors.ts";
import styles from "./DomainPage.module.css";

/**
 * The page of a domain (/domaines/:domain), open to everyone: what it is, and its programme per
 * level. It leads to the map framed on the domain, at the level the programme shows.
 */
export function DomainPage() {
  const domain = parseDomain(useParams().domain ?? "");
  if (!domain) {
    return (
      <EmptyState
        as="h1"
        icon={<SearchX size={32} strokeWidth={1.5} aria-hidden="true" />}
        title="Ce domaine n'existe pas."
        action={<LinkButton href="/domaines">Voir les domaines</LinkButton>}
      >
        Le lien est peut-être incomplet. Les quinze domaines sont dans leur index.
      </EmptyState>
    );
  }
  return <DomainProgramme domain={domain} />;
}

function DomainProgramme({ domain }: { domain: Domain }) {
  const graph = useNotionGraph();
  const library = useLibrary();
  const [params, setParams] = useSearchParams();
  const label = DOMAIN_LABELS[domain];

  const title = (
    <>
      <Breadcrumb items={domainBreadcrumb(domain)} />
      <PageTitle meta={<Tag tone={domainTone(domain)}>Domaine</Tag>}>{capitalized(label)}</PageTitle>
    </>
  );

  if (graph.kind === "loading") {
    return (
      <Page>
        {title}
        <div className={styles.status} role="status" aria-label="Chargement du programme">
          <Spinner size={24} />
        </div>
      </Page>
    );
  }
  if (graph.kind === "error") {
    return (
      <Page>
        {title}
        <Banner variant="critical" title="Le programme n'a pas pu être chargé.">
          {graph.message}
        </Banner>
      </Page>
    );
  }

  const counts = countsByLevel(graph.graph, domain);
  const level = chosenLevel(params.get("niveau"), counts);
  // Without the sheets (still loading, or failed), the programme shows without its sheet links.
  const sheets = library.kind === "ok" ? library.data.sheets : [];
  const steps = programmeSteps(graph.graph, sheets, domain, level);
  const choose = (next: Level) => setParams({ niveau: next }, { replace: true });

  return (
    <Page>
      {title}
      <Prose>
        <p>{DOMAIN_DESCRIPTIONS[domain]}</p>
      </Prose>

      <Section title={`Programme · ${LEVEL_LABELS[level]}`}>
        <SegmentedControl
          aria-label="Niveau"
          options={LEVELS.map((l) => ({ value: l, label: `${LEVEL_LABELS[l]} (${counts[l]})` }))}
          value={level}
          onChange={choose}
        />
        {steps.length > 0 ? (
          <>
            <Prose>
              <p>Les notions dans l'ordre des prérequis : chacune vient après celles qu'elle demande dans ce domaine.</p>
            </Prose>
            <ol className={styles.programme}>
              {steps.map((step) => (
                <ProgrammeItem key={step.notion.slug} step={step} />
              ))}
            </ol>
          </>
        ) : (
          <Prose>
            <p>Pas encore de notion de ce domaine à ce niveau.</p>
          </Prose>
        )}
      </Section>

      <p className={styles.footer}>
        <Link href="/domaines">Tous les domaines</Link>
        <Link href={`/carte?${mapViewToParams({ filters: { levels: [level], domains: [domain] }, setAside: "veiled", focus: null }, [])}`}>
          Voir ce domaine sur la carte
        </Link>
      </p>
    </Page>
  );
}

/** A notion of the programme: its page, then its sheets in the bank (course first). */
function ProgrammeItem({ step }: { step: ProgrammeStep }) {
  const { notion, sheets } = step;
  return (
    <li className={styles.step}>
      <Link href={`/notions/${notion.slug}`} variant="reference">
        {notion.title}
      </Link>
      {(["course", "method"] as const).map(
        (kind) =>
          sheets[kind] && (
            <Link key={kind} href={`/fiches/${sheets[kind]}`} variant="inline" tone="muted">
              {SHEET_KIND_LABELS[kind]}
            </Link>
          ),
      )}
    </li>
  );
}
