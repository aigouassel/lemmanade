import { useMemo, useState } from "react";
import { MapFilters } from "../MapFilters/MapFilters.tsx";
import { edges, groupsFor, LEVEL_OPTIONS, nodesFiltered, NOTIONS, placeOf } from "./TerraMap.fixtures.ts";
import { TerraMap, type FocusReach, type TerraMapGroup } from "./TerraMap.tsx";

/*
 * The sample map with its filters, wired as an app would: it keeps the choices, works out what is
 * veiled, and hands both to TerraMap and MapFilters. For the stories (Carte/TerraMap,
 * Carte/Filtres); not part of the design system's API.
 */
export function FilteredMap() {
  const [selected, setSelected] = useState<string | null>(null);
  const [levels, setLevels] = useState<string[]>([]);
  const [chosen, setChosen] = useState<string[]>([]);
  const [setAside, setSetAside] = useState<"veiled" | "hidden">("veiled");
  const [focused, setFocused] = useState<string | null>(null);
  const [reach, setReach] = useState<FocusReach>("neighbours");
  const [focusSetAside, setFocusSetAside] = useState<"veiled" | "hidden">("veiled");
  const filtered = levels.length > 0 || chosen.length > 0;
  // Memoized: the map lays itself out again only when its data change.
  const nodes = useMemo(() => nodesFiltered(levels, chosen), [levels, chosen]);
  // The caption is a function of the map's own count: it follows the filters and the focus alike.
  const groups = useMemo<TerraMapGroup[]>(
    () =>
      groupsFor(nodes).map((g) => ({
        ...g,
        caption: ({ kept, total }) => (kept === total ? `${total} notions` : `${kept} / ${total} retenues`),
      })),
    [nodes],
  );
  const focusedLabel = NOTIONS.find((n) => n.id === focused)?.label;
  return (
    <TerraMap
      groups={groups}
      nodes={nodes}
      edges={edges}
      setAside={setAside}
      focused={focused}
      focusSetAside={focusSetAside}
      focusReach={reach}
      onFocus={setFocused}
      framed={chosen}
      selected={selected}
      onSelect={setSelected}
      placeOf={placeOf}
      aria-label="Carte des notions"
      panel={
        <MapFilters
          groups={groups}
          selectedGroups={chosen}
          onGroupsChange={setChosen}
          facets={[{ id: "level", label: "Niveau", options: LEVEL_OPTIONS, selected: levels }]}
          onFacetChange={(_, selected) => setLevels(selected)}
          setAside={setAside}
          onSetAsideChange={setSetAside}
          focus={
            focused && focusedLabel
              ? {
                  label: focusedLabel,
                  reach,
                  onReachChange: setReach,
                  setAside: focusSetAside,
                  onSetAsideChange: setFocusSetAside,
                  onClear: () => setFocused(null),
                }
              : undefined
          }
          onReset={() => {
            setLevels([]);
            setChosen([]);
            setSetAside("veiled");
            setFocused(null);
          }}
          pristine={!filtered && setAside === "veiled" && focused === null}
        />
      }
    />
  );
}
