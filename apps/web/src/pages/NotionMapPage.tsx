import { DOMAINS, LEVELS, type Domain, type Level, type NotionGraph } from "@lemmanade/shared";
import {
  Banner,
  EmptyState,
  Link,
  LinkButton,
  MapFilters,
  Page,
  PageTitle,
  Spinner,
  TerraMap,
  VisuallyHidden,
  type TerraMapEdge,
  type TerraMapGroup,
  type TerraMapNode,
} from "@lemmanade/ui";
import { RotateCw } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router";
import { DOMAIN_LABELS, LEVEL_LABELS } from "../i18n/labels.ts";
import {
  capitalized,
  filteredOut,
  isFiltering,
  leavesOpen,
  mapViewFromParams,
  mapViewToParams,
  NO_FILTERS,
  type MapDefaults,
  type MapView,
} from "../notions/filters.ts";
import { useMapPreferences } from "../notions/useMapPreferences.ts";
import { useNotionGraph } from "../notions/useNotionGraph.ts";
import { domainTone } from "../quiz/domainColors.ts";
import { startingLevels } from "../student/level.ts";
import { useStudent } from "../student/useStudent.ts";
import { useMediaQuery } from "../useMediaQuery.ts";
import styles from "./NotionMapPage.module.css";

/**
 * A phone held upright: the map reads sideways only, so the page invites to turn it. A web page
 * cannot lock the orientation (screen.orientation.lock works in full screen, on Android only).
 */
const PORTRAIT_PHONE = "(orientation: portrait) and (width < 720px)";
/** Too low for the open filters panel (a phone held sideways): it starts folded. */
const LOW_SCREEN = "(height < 480px)";

const LEVEL_OPTIONS = LEVELS.map((level) => ({ value: level, label: LEVEL_LABELS[level] }));

/** Domains in French alphabetical order, for the filters. */
const SORTED_DOMAINS = [...DOMAINS].sort((a, b) => DOMAIN_LABELS[a].localeCompare(DOMAIN_LABELS[b], "fr"));

const plural = (n: number) => (n > 1 ? "s" : "");

/**
 * The graph as the design system's map takes it: domains → regions, notions → nodes. What the
 * filters set aside is `veiled`; the map then veils or hides it, and counts what it keeps of each
 * domain (its filters and its focus alike) for the caption.
 */
function toMap(graph: NotionGraph, filtered: ReadonlySet<string>) {
  const present = new Set(graph.notions.map((n) => n.domain));
  // Sorted by key, like the notions by slug: the same graph always lays out the same map.
  const groups: TerraMapGroup[] = [...DOMAINS]
    .sort()
    .filter((d) => present.has(d))
    .map((d) => ({
      id: d,
      label: capitalized(DOMAIN_LABELS[d]),
      tone: domainTone(d),
      caption: ({ kept, total }) => (kept === total ? `${total} notion${plural(total)}` : `${kept} / ${total} notion${plural(total)}`),
    }));
  const nodes: TerraMapNode[] = graph.notions.map((n) => ({
    id: n.slug,
    group: n.domain,
    label: n.title,
    ...(filtered.has(n.slug) && { veiled: true }),
  }));
  const edges: TerraMapEdge[] = graph.links.map((l) => ({ from: l.from, to: l.to, directed: l.kind === "prerequisite" }));
  return { groups, nodes, edges };
}

/**
 * /carte, open to everyone: the notions and their links as a map to explore. It opens on the
 * domains; zooming in shows each notion's title and the links, and pointing at a notion (or
 * choosing it) opens its sheet, with a link to its page and a focus on its paths. The filters
 * (levels, domains) live in a panel on the map and start on the student's level and favourite
 * domains; what they set
 * aside is veiled or hidden. The whole view (filters, focus) is kept in the address. A drawing is not read by a screen reader: the page points to the
 * library, which lists the same notions in text.
 */
export function NotionMapPage() {
  const state = useNotionGraph();
  const { level, favouriteDomains } = useStudent();
  const { preferences } = useMapPreferences();
  // What this reader's map starts from: the student's level and favourite domains (known once
  // loaded), and what they set for the rest in the settings.
  const defaults = useMemo<MapDefaults>(
    () => ({ levels: startingLevels(level), domains: favouriteDomains, ...preferences }),
    [level, favouriteDomains, preferences],
  );
  // The view lives in the address: it can be shared, and survives a reload. What the address
  // does not say takes the reader's default.
  const [params, setParams] = useSearchParams();
  const view = useMemo(() => mapViewFromParams(params, defaults), [params, defaults]);
  // `replace`: ticking a filter does not stack history entries; "back" leaves the map.
  const setView = (next: MapView) => setParams(mapViewToParams(next, defaults), { replace: true });
  // The address is the only source of truth, the same for whoever opens it. One that left
  // something to this reader's defaults gets them written in at once, so that sharing it shares
  // what is on screen. (With the factory defaults, a plain address already says it all.)
  const open = leavesOpen(params, defaults);
  useEffect(() => {
    if (open) setParams(mapViewToParams(mapViewFromParams(params, defaults), defaults), { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once per open address
  }, [open]);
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
    <div className={styles.page}>
      {portraitPhone ? (
        // Not mounted upright: the map frames itself on the size it gets when it mounts.
        <TurnYourPhone />
      ) : (
        <MapView graph={state.graph} view={view} onViewChange={setView} defaults={defaults} />
      )}
    </div>
  );
}

function TurnYourPhone() {
  return (
    <EmptyState
      as="h1"
      className={styles.turn}
      icon={<RotateCw size={32} strokeWidth={1.5} aria-hidden="true" />}
      title="Tourne ton téléphone pour explorer la carte."
      action={
        <LinkButton variant="secondary" href="/bibliotheque">
          Ouvrir la bibliothèque
        </LinkButton>
      }
    >
      La carte se lit à l'horizontale. En attendant, la bibliothèque présente les mêmes notions.
    </EmptyState>
  );
}

function MapView({
  graph,
  view,
  onViewChange,
  defaults,
}: {
  graph: NotionGraph;
  view: MapView;
  onViewChange: (view: MapView) => void;
  defaults: MapDefaults;
}) {
  const { filters, setAside } = view;
  // A filter change veils nodes without laying the map out again: the map keeps its layout while
  // the graph's shape is the same.
  const map = useMemo(() => toMap(graph, filteredOut(graph.notions, filters)), [graph, filters]);
  // The panel lists the domains in French order; the map lays them out by key.
  const panelGroups = useMemo(() => SORTED_DOMAINS.flatMap((d) => map.groups.find((g) => g.id === d) ?? []), [map]);
  // A notion's sheet: its level, and its page. Hovering opens it; choosing (a click, the only
  // way on a touch screen) keeps it open.
  const places = useMemo(
    () => new Map(graph.notions.map((n) => [n.slug, { level: LEVEL_LABELS[n.level], href: `/notions/${n.slug}` }])),
    [graph],
  );
  const [selected, setSelected] = useState<string | null>(null);
  // An address may name a notion that does not exist (any more): then there is no focus.
  const focusedTitle = view.focus ? graph.notions.find((n) => n.slug === view.focus?.slug)?.title : undefined;
  const focus = view.focus && focusedTitle !== undefined ? view.focus : null;
  const setFocus = (next: MapView["focus"]) => onViewChange({ ...view, focus: next });
  // An address that names one domain opens on it; later choices move the camera (`framed`).
  const [openOn] = useState(() => (filters.domains.length === 1 ? filters.domains[0] : undefined));
  const lowScreen = useMediaQuery(LOW_SCREEN);
  return (
    <>
      <VisuallyHidden>
        <h1>Carte des notions</h1>
        <p>
          La carte est un dessin. <Link href="/bibliotheque">La bibliothèque</Link> présente les mêmes notions sous forme de
          texte.
        </p>
      </VisuallyHidden>
      <TerraMap
        {...map}
        setAside={setAside}
        focused={focus?.slug ?? null}
        focusReach={focus?.reach ?? "neighbours"}
        focusSetAside={focus?.setAside ?? "veiled"}
        // A new focus starts as the reader set it: its reach, and what becomes of the rest.
        onFocus={(slug) => setFocus(slug ? { slug, reach: defaults.reach, setAside: defaults.focusSetAside } : null)}
        framed={filters.domains}
        {...(openOn && { initialFocus: openOn })}
        selected={selected}
        onSelect={setSelected}
        placeOf={(slug) => places.get(slug)}
        aria-label={`Carte des notions : ${graph.notions.length} notions en ${map.groups.length} domaines`}
        panel={
          <MapFilters
            groups={panelGroups}
            selectedGroups={filters.domains}
            onGroupsChange={(domains) => onViewChange({ ...view, filters: { ...filters, domains: domains as Domain[] } })}
            facets={[{ id: "level", label: "Niveau", options: LEVEL_OPTIONS, selected: filters.levels }]}
            onFacetChange={(_, levels) => onViewChange({ ...view, filters: { ...filters, levels: levels as Level[] } })}
            setAside={setAside}
            onSetAsideChange={(value) => onViewChange({ ...view, setAside: value })}
            focus={
              focus && focusedTitle !== undefined
                ? {
                    label: focusedTitle,
                    reach: focus.reach,
                    onReachChange: (reach) => setFocus({ ...focus, reach }),
                    setAside: focus.setAside,
                    onSetAsideChange: (value) => setFocus({ ...focus, setAside: value }),
                    onClear: () => setFocus(null),
                  }
                : undefined
            }
            // "Effacer" removes every filter (it does not go back to the reader's favourites); what
            // becomes of the notions set aside is a setting, not a filter: it stays.
            onReset={() => onViewChange({ ...view, filters: NO_FILTERS })}
            pristine={!isFiltering(filters)}
            defaultOpen={!lowScreen}
          />
        }
      />
    </>
  );
}
