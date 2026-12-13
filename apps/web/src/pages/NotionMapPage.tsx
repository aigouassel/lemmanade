import { DOMAINS, LEVELS, type Domain, type Level, type NotionGraph } from "@lemmanade/shared";
import {
  Banner,
  Button,
  Card,
  cx,
  Dropdown,
  DropdownItem,
  EmptyState,
  TerraMap,
  Link,
  Page,
  PageTitle,
  Section,
  SegmentedControl,
  Spinner,
  Tag,
  VisuallyHidden,
  type TerraMapEdge,
  type TerraMapGroup,
  type TerraMapNode,
} from "@lemmanade/ui";
import { RotateCw } from "lucide-react";
import { useMemo, useState } from "react";
import { DOMAIN_LABELS, LEVEL_LABELS } from "../i18n/labels.ts";
import { capitalized, filteredOut, listNotions, NO_FILTERS, type NotionFilters } from "../notions/filters.ts";
import { useNotionGraph } from "../notions/useNotionGraph.ts";
import { domainTone } from "../quiz/domainColors.ts";
import { outsideLevel } from "../student/level.ts";
import { useStudent } from "../student/useStudent.ts";
import { useMediaQuery } from "../useMediaQuery.ts";
import styles from "./NotionMapPage.module.css";

type View = "map" | "list";

/**
 * A phone held upright: the map reads sideways only, so the page invites to turn it. A web page
 * cannot lock the orientation (screen.orientation.lock works in full screen, on Android only).
 */
const PORTRAIT_PHONE = "(orientation: portrait) and (width < 720px)";

const VIEW_OPTIONS = [
  { value: "map", label: "Carte" },
  { value: "list", label: "Liste" },
] as const;

const LEVEL_OPTIONS = [
  { value: "all", label: "Tous" },
  ...LEVELS.map((level) => ({ value: level, label: LEVEL_LABELS[level] })),
] as const satisfies ReadonlyArray<{ value: Level | "all"; label: string }>;

/** Domains in French alphabetical order, for the filter. */
const SORTED_DOMAINS = [...DOMAINS].sort((a, b) => DOMAIN_LABELS[a].localeCompare(DOMAIN_LABELS[b], "fr"));

/**
 * The graph as the design system's map takes it: domains → regions, notions → nodes. With the
 * student's level, the notions of the other levels are veiled; without one, nothing is. What the
 * page's filters set aside (`filtered`) is veiled too.
 */
function toMap(graph: NotionGraph, level: Level | null, filtered: ReadonlySet<string>) {
  const outside = outsideLevel(graph.notions, level);
  const veiled = new Set([...outside, ...filtered]);
  const present = new Set(graph.notions.map((n) => n.domain));
  // Sorted by key, like the notions by slug: the same graph always lays out the same map.
  const groups: TerraMapGroup[] = [...DOMAINS]
    .sort()
    .filter((d) => present.has(d))
    .map((d) => {
      const members = graph.notions.filter((n) => n.domain === d);
      const count = members.length;
      const own = members.filter((n) => !outside.has(n.slug)).length;
      const caption = level ? `${own} / ${count} à ton niveau` : `${count} notion${count > 1 ? "s" : ""}`;
      return { id: d, label: capitalized(DOMAIN_LABELS[d]), tone: domainTone(d), caption };
    });
  const nodes: TerraMapNode[] = graph.notions.map((n) => ({
    id: n.slug,
    group: n.domain,
    label: n.title,
    ...(veiled.has(n.slug) && { veiled: true }),
  }));
  const edges: TerraMapEdge[] = graph.links.map((l) => ({ from: l.from, to: l.to, directed: l.kind === "prerequisite" }));
  return { groups, nodes, edges };
}

/**
 * /carte, open to everyone: the notions and their links as a map to explore. It opens on the
 * domains; zooming in shows each notion's title and the links, and pointing at a notion (or
 * choosing it) opens its sheet, with a link to its page. Filters by level and domain fade
 * what they set aside. The list view says the same in text, for keyboards and screen readers.
 */
export function NotionMapPage() {
  const state = useNotionGraph();
  const [view, setView] = useState<View>("map");
  const [filters, setFilters] = useState<NotionFilters>(NO_FILTERS);
  const portraitPhone = useMediaQuery(PORTRAIT_PHONE);

  if (state.kind === "loading") {
    return (
      <div className={styles.status} role="status" aria-label="Chargement de la carte">
        <Spinner size={24} />
      </div>
    );
  }
  if (state.kind === "error") {
    return (
      <Page>
        <PageTitle>Carte des notions</PageTitle>
        <Banner variant="critical" title="Impossible de charger la carte.">{state.message}</Banner>
      </Page>
    );
  }

  return (
    <div className={styles.page} data-view={view}>
      <Card className={styles.toolbar} as="section" aria-label="Affichage de la carte">
        <SegmentedControl aria-label="Vue" size="sm" value={view} onChange={setView} options={VIEW_OPTIONS} />
        <SegmentedControl
          aria-label="Niveau"
          size="sm"
          value={filters.level}
          onChange={(level) => setFilters({ ...filters, level })}
          options={LEVEL_OPTIONS}
        />
        <DomainFilter value={filters.domain} onChange={(domain) => setFilters({ ...filters, domain })} />
        {view === "map" && !portraitPhone && <Legend />}
        <Link href={filters.domain === "all" ? "/domaines" : `/domaines/${filters.domain}`}>
          {filters.domain === "all" ? "Les domaines" : `Programme : ${DOMAIN_LABELS[filters.domain]}`}
        </Link>
      </Card>
      {view === "list" ? (
        <ListView graph={state.graph} filters={filters} />
      ) : portraitPhone ? (
        // Not mounted upright: the map frames itself on the size it gets when it mounts.
        <TurnYourPhone onShowList={() => setView("list")} />
      ) : (
        <MapView graph={state.graph} filters={filters} />
      )}
    </div>
  );
}

function DomainFilter({ value, onChange }: { value: Domain | "all"; onChange: (value: Domain | "all") => void }) {
  const current = value === "all" ? "tous" : DOMAIN_LABELS[value];
  return (
    <Dropdown
      label="Domaine"
      trigger={(props) => (
        <Button variant="secondary" {...props}>
          Domaine : {current}
        </Button>
      )}
    >
      {(close) => (
        <>
          <DropdownItem
            selected={value === "all"}
            onClick={() => {
              onChange("all");
              close();
            }}
          >
            Tous les domaines
          </DropdownItem>
          {SORTED_DOMAINS.map((domain) => (
            <DropdownItem
              key={domain}
              selected={value === domain}
              onClick={() => {
                onChange(domain);
                close();
              }}
            >
              {capitalized(DOMAIN_LABELS[domain])}
            </DropdownItem>
          ))}
        </>
      )}
    </Dropdown>
  );
}

/** What the two kinds of line mean: told by their shape, not their colour. */
function Legend() {
  return (
    <ul className={styles.legend}>
      <li>
        <svg className={styles.legendLine} viewBox="0 0 24 8" aria-hidden="true">
          <line x1="0" y1="4" x2="24" y2="4" className={styles.legendStroke} />
          <path d="M8,1 L15,4 L8,7 z" className={styles.legendArrow} />
        </svg>
        prérequis
      </li>
      <li>
        <svg className={styles.legendLine} viewBox="0 0 24 8" aria-hidden="true">
          <line x1="0" y1="4" x2="24" y2="4" className={cx(styles.legendStroke, styles.legendDashed)} />
        </svg>
        à explorer
      </li>
    </ul>
  );
}

function TurnYourPhone({ onShowList }: { onShowList: () => void }) {
  return (
    <EmptyState
      as="h1"
      className={styles.turn}
      icon={<RotateCw size={32} strokeWidth={1.5} aria-hidden="true" />}
      title="Tourne ton téléphone pour explorer la carte."
      action={
        <Button variant="secondary" onClick={onShowList}>
          Voir la liste
        </Button>
      }
    >
      La carte se lit à l'horizontale. En attendant, la liste présente les mêmes notions.
    </EmptyState>
  );
}

function MapView({ graph, filters }: { graph: NotionGraph; filters: NotionFilters }) {
  const { level } = useStudent();
  // A filter change veils nodes without laying the map out again: the map keeps its layout while
  // the graph's shape is the same.
  const map = useMemo(() => toMap(graph, level, filteredOut(graph.notions, filters)), [graph, level, filters]);
  // A notion's sheet: its level, and its page. Hovering opens it; choosing (a click, the only
  // way on a touch screen) keeps it open.
  const places = useMemo(
    () => new Map(graph.notions.map((n) => [n.slug, { level: LEVEL_LABELS[n.level], href: `/notions/${n.slug}` }])),
    [graph],
  );
  const [selected, setSelected] = useState<string | null>(null);
  return (
    <>
      <VisuallyHidden>
        <h1>Carte des notions</h1>
        <p>La vue Liste présente les mêmes notions et leurs liens sous forme de texte.</p>
      </VisuallyHidden>
      <TerraMap
        {...map}
        selected={selected}
        onSelect={setSelected}
        placeOf={(slug) => places.get(slug)}
        aria-label={`Carte des notions : ${graph.notions.length} notions en ${map.groups.length} domaines`} />
    </>
  );
}

function ListView({ graph, filters }: { graph: NotionGraph; filters: NotionFilters }) {
  const domains = useMemo(() => listNotions(graph, filters), [graph, filters]);
  const total = domains.reduce((sum, d) => sum + d.notions.length, 0);
  return (
    <div className={styles.listScroll}>
      <Page>
        <PageTitle meta={`${total} notion${total > 1 ? "s" : ""}`}>Carte des notions</PageTitle>
        {domains.length === 0 && <p className={styles.empty}>Aucune notion pour ces filtres.</p>}
        {domains.map(({ domain, notions }) => (
          <Section key={domain} title={capitalized(DOMAIN_LABELS[domain])}>
            <ul className={styles.notions}>
              {notions.map((n) => (
                <li key={n.slug} className={styles.notion}>
                  <span className={styles.notionTitle}>
                    <Link href={`/notions/${n.slug}`} variant="reference">
                      {n.title}
                    </Link>{" "}
                    <Tag>{LEVEL_LABELS[n.level]}</Tag>
                  </span>
                  {n.prerequisites.length > 0 && (
                    <span className={styles.links}>Prérequis : {n.prerequisites.join(" · ")}</span>
                  )}
                  {n.related.length > 0 && <span className={styles.links}>À explorer : {n.related.join(" · ")}</span>}
                </li>
              ))}
            </ul>
          </Section>
        ))}
      </Page>
    </div>
  );
}
