import { ArrowLeft, ChevronDown, Route, SlidersHorizontal } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { cx } from "../../utils/cx.ts";
import { TextButton } from "../Link/Link.tsx";
import { Checkbox, CheckboxGroup } from "../Checkbox/Checkbox.tsx";
import { SegmentedControl } from "../SegmentedControl/SegmentedControl.tsx";
import { SelectMenu } from "../SelectMenu/SelectMenu.tsx";
import { Tag, type TagTone } from "../Tag/Tag.tsx";
import type { FocusReach } from "../TerraMap/focus.ts";
import styles from "./MapFilters.module.css";

/** A way to sort the nodes that the map itself knows nothing of ("Niveau"): options to tick. */
export type MapFilterFacet = {
  id: string;
  label: string;
  options: ReadonlyArray<{ value: string; label: string }>;
  selected: ReadonlyArray<string>;
};

export type MapFiltersLabels = {
  title: string;
  groups: string;
  groupsPlaceholder: string;
  /** The groups field once some are chosen: how many. */
  groupsChosen: (count: number) => string;
  /** The back face's title. */
  focusTitle: string;
  setAside: string;
  veiled: string;
  hidden: string;
  focus: (label: string) => string;
  reach: string;
  neighbours: string;
  chain: string;
  focusSetAside: string;
  clearFocus: string;
  reset: string;
};

export type MapFiltersProps = {
  /** The map's groups, to choose from; none chosen means all of them. */
  groups: ReadonlyArray<{ id: string; label: string; tone?: TagTone }>;
  selectedGroups: ReadonlyArray<string>;
  onGroupsChange: (ids: string[]) => void;
  facets?: ReadonlyArray<MapFilterFacet>;
  onFacetChange?: (id: string, selected: string[]) => void;
  /** What becomes of what the filters set aside: under the fog, or off the map. */
  setAside: "veiled" | "hidden";
  onSetAsideChange: (value: "veiled" | "hidden") => void;
  /**
   * The node the map is focused on, if any. The panel then turns over to its back face, the
   * focus's own controls: how far its paths go, what becomes of the nodes off them, and the way
   * back, which leaves the focus. The filters are out of reach meanwhile.
   */
  focus?:
    | {
        label: string;
        reach: FocusReach;
        onReachChange: (reach: FocusReach) => void;
        setAside: "veiled" | "hidden";
        onSetAsideChange: (value: "veiled" | "hidden") => void;
        onClear: () => void;
      }
    | undefined;
  /** Back to no filter at all. The button shows only when given, and is disabled when `pristine`. */
  onReset?: () => void;
  pristine?: boolean;
  /** Folded or not when it first shows. Open by default. */
  defaultOpen?: boolean;
  /** Texts: French by default. */
  labels?: Partial<MapFiltersLabels>;
  className?: string;
};

const DEFAULT_LABELS: MapFiltersLabels = {
  title: "Filtres",
  groups: "Domaines",
  groupsPlaceholder: "Tous les domaines",
  groupsChosen: (count) => `${count} domaine${count > 1 ? "s" : ""}`,
  setAside: "Ce qui est écarté",
  veiled: "Voilé",
  hidden: "Masqué",
  focusTitle: "Focus",
  focus: (label) => `Chemins de « ${label} »`,
  reach: "Portée",
  neighbours: "Voisins",
  chain: "Chaîne",
  focusSetAside: "Hors de ses chemins",
  clearFocus: "Quitter le focus",
  reset: "Réinitialiser",
};

/**
 * The filters of a map, as a card laid over it (TerraMap's `panel`), with two faces. Front, the
 * filters: the app's own facets, which groups, whether what is set aside is veiled or hidden.
 * Back, the focus on a node: the card turns over when a focus starts, and back when the reader
 * leaves it. One height for both faces; it folds to its title. It filters nothing itself: it
 * shows choices and reports them; the app works out what the map veils.
 */
export function MapFilters({
  groups,
  selectedGroups,
  onGroupsChange,
  facets = [],
  onFacetChange,
  setAside,
  onSetAsideChange,
  focus,
  onReset,
  pristine = false,
  defaultOpen = true,
  labels,
  className,
}: MapFiltersProps) {
  const text = { ...DEFAULT_LABELS, ...labels };
  const [open, setOpen] = useState(defaultOpen);
  const frontId = useId();
  const backId = useId();
  const flipped = focus !== undefined;
  // The back face keeps showing the last focus while the card turns back.
  const lastFocus = useRef(focus);
  if (focus) lastFocus.current = focus;
  const shownFocus = focus ?? lastFocus.current;

  // Keyboard focus follows the turn when it was in the panel: the face it stood on goes inert.
  const rootRef = useRef<HTMLElement>(null);
  const frontTitleRef = useRef<HTMLButtonElement>(null);
  const backTitleRef = useRef<HTMLButtonElement>(null);
  const wasInside = useRef(false);
  wasInside.current = typeof document !== "undefined" && !!rootRef.current?.contains(document.activeElement);
  const firstTurn = useRef(true);
  useEffect(() => {
    if (firstTurn.current) {
      firstTurn.current = false;
      return;
    }
    if (wasInside.current) (flipped ? backTitleRef : frontTitleRef).current?.focus();
  }, [flipped]);

  // A focus that starts opens the panel when it was folded: its controls are what the reader needs
  // next. It stays open afterwards; folding it again is the reader's choice.
  const focusedLabel = focus?.label;
  useEffect(() => {
    if (focusedLabel !== undefined) setOpen(true);
  }, [focusedLabel]);

  const fold = (ref: typeof frontTitleRef, controls: string, icon: typeof Route, title: string) => {
    const Icon = icon;
    return (
      <button ref={ref} type="button" className={styles.header} aria-expanded={open} aria-controls={controls} onClick={() => setOpen(!open)}>
        <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
        <span className={styles.title}>{title}</span>
        <ChevronDown size={18} strokeWidth={1.75} aria-hidden="true" className={cx(styles.chevron, open && styles.chevronOpen)} />
      </button>
    );
  };

  return (
    <section ref={rootRef} className={cx(styles.panel, open && styles.open, className)} aria-label={text.title}>
      <div className={cx(styles.card, flipped && styles.flipped)}>
        <div className={styles.face} inert={flipped} aria-hidden={flipped}>
          {fold(frontTitleRef, frontId, SlidersHorizontal, text.title)}
          <div id={frontId} className={styles.body} hidden={!open}>
            {facets.map((facet) => (
              <CheckboxGroup key={facet.id} legend={facet.label} density="compact" inline>
                {facet.options.map((option) => (
                  <Checkbox
                    key={option.value}
                    label={option.label}
                    checked={facet.selected.includes(option.value)}
                    onChange={(checked) =>
                      onFacetChange?.(
                        facet.id,
                        // In the options' order, whatever the order they were ticked in.
                        facet.options.map((o) => o.value).filter((v) => (v === option.value ? checked : facet.selected.includes(v))),
                      )
                    }
                  />
                ))}
              </CheckboxGroup>
            ))}
            <SelectMenu
              multiple
              label={text.groups}
              // The field says how many are chosen: the card keeps its height whatever the choice.
              placeholder={selectedGroups.length > 0 ? text.groupsChosen(selectedGroups.length) : text.groupsPlaceholder}
              values={selectedGroups}
              onChange={onGroupsChange}
              options={groups.map((g) => ({ value: g.id, label: g.tone ? <Tag tone={g.tone}>{g.label}</Tag> : g.label }))}
            />
            <SegmentedControl
              label={text.setAside}
              size="sm"
              value={setAside}
              onChange={onSetAsideChange}
              options={[
                { value: "veiled", label: text.veiled },
                { value: "hidden", label: text.hidden },
              ]}
            />
            {onReset && (
              <TextButton onClick={onReset} disabled={pristine}>
                {text.reset}
              </TextButton>
            )}
          </div>
        </div>
        <div className={cx(styles.face, styles.back)} inert={!flipped} aria-hidden={!flipped}>
          {fold(backTitleRef, backId, Route, text.focusTitle)}
          <div id={backId} className={styles.body} hidden={!open}>
            {shownFocus && (
              <>
                <p className={styles.focusName}>{text.focus(shownFocus.label)}</p>
                <SegmentedControl
                  label={text.reach}
                  size="sm"
                  value={shownFocus.reach}
                  onChange={shownFocus.onReachChange}
                  options={[
                    { value: "neighbours", label: text.neighbours },
                    { value: "chain", label: text.chain },
                  ]}
                />
                <SegmentedControl
                  label={text.focusSetAside}
                  size="sm"
                  value={shownFocus.setAside}
                  onChange={shownFocus.onSetAsideChange}
                  options={[
                    { value: "veiled", label: text.veiled },
                    { value: "hidden", label: text.hidden },
                  ]}
                />
                <button type="button" className={styles.backButton} onClick={shownFocus.onClear}>
                  <ArrowLeft size={18} strokeWidth={1.75} aria-hidden="true" />
                  {text.clearFocus}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
