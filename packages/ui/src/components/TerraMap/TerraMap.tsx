import { select } from "d3-selection";
import "d3-transition";
import { zoom, zoomIdentity, zoomTransform, type ZoomBehavior, type ZoomTransform } from "d3-zoom";
import { LocateFixed, Minus, Plus } from "lucide-react";
import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from "react";
import { cx } from "../../utils/cx.ts";
import { IconButton } from "../IconButton/IconButton.tsx";
import { PlaceSheet } from "../PlaceSheet/PlaceSheet.tsx";
import { prefersReducedMotion } from "../../utils/motion.ts";
import { focusOn, type FocusReach } from "./focus.ts";
import { Fog, type FogHole } from "./Fog.tsx";
import { GroupLabel } from "./GroupLabel.tsx";
import { layoutMap, type Bounds } from "./layout.ts";
import { MapEdge } from "./MapEdge.tsx";
import { MapNode } from "./MapNode.tsx";
import { overviewNodes } from "./overview.ts";
import type { TerraMapEdge, TerraMapGroup, TerraMapNode } from "./types.ts";
import { REVEAL, SHEET_ZOOM, levelAt, revealAt, type MapLevel } from "./zoom.ts";
import styles from "./TerraMap.module.css";

export type { TerraMapEdge, TerraMapGroup, TerraMapNode } from "./types.ts";
export type { FocusReach } from "./focus.ts";

export type TerraMapLabels = {
  zoomIn: string;
  zoomOut: string;
  reset: string;
  /** The place's sheet: its link to the page, and what is read after it. */
  openPlace: string;
  newTab: string;
  /** The sheet's action: focus the map on the place, and leave that focus. */
  focus: string;
  unfocus: string;
  /** How to move around, read with the map when it takes focus. */
  hint: string;
};

export type TerraMapProps = {
  groups: ReadonlyArray<TerraMapGroup>;
  /** Give them in a stable order: the same input always lays out the same map. */
  nodes: ReadonlyArray<TerraMapNode>;
  edges: ReadonlyArray<TerraMapEdge>;
  /**
   * What becomes of the `veiled` nodes. `veiled`: under the fog, ringed with a "?"; every node keeps
   * its place, nothing moves when this changes. `hidden`: not drawn, nor their edges, and the map
   * closes in on what is left: a group with no node left has no cell, a group that lost some shrinks
   * to what it keeps, the cells that remain come closer, and the camera frames them.
   */
  setAside?: "veiled" | "hidden";
  /**
   * The node the map is focused on: only the paths that reach it or leave from it are kept, the
   * other edges are removed and the nodes off those paths set aside. A focus is a mode of its
   * own: `veiled` and `setAside` are suspended meanwhile, so the nodes on its paths are all
   * sharp, wherever they are (a path may cross from one group to another). The Continent level is
   * not offered meanwhile: the map stays at the Région level, however far the reader zooms out.
   */
  focused?: string | null;
  /** How far the kept paths go: the node's own edges (default), or the whole chain. */
  focusReach?: FocusReach;
  /** Lets the reader focus on a node from its sheet, and leave the focus: an id, or `null`. */
  onFocus?: (id: string | null) => void;
  /**
   * Groups to frame: when the list changes, the camera settles on them at the Région level (on the
   * whole map when it empties). Where a filter by group sends the reader.
   */
  framed?: ReadonlyArray<string>;
  /** Controls laid over the map's top left corner (a `MapFilters`). */
  panel?: ReactNode;
  /**
   * How many nodes of each group the Continent shows, at most: its most connected ones. The others
   * appear as the reader zooms in to the Région. 8 by default.
   */
  overviewLimit?: number;
  /**
   * A group to open on, at the Région level, instead of the whole map. Read once, when the map is
   * laid out; the "overview" button still frames the whole map.
   */
  initialFocus?: string;
  /**
   * The level to open on, Continent (`groups`) or Région (`nodes`): the zoom is held within it,
   * however much the framed map fills the screen. By default, the whole map framed opens where it
   * falls, and `initialFocus` opens on Région.
   */
  initialLevel?: Exclude<MapLevel, "sheet">;
  /**
   * A still picture of one level of view: no gesture, key or button moves or zooms the camera;
   * only the map itself does (opening on `initialFocus`, settling beside a chosen node). For
   * documenting a level, as the Storybook stories do.
   */
  frozen?: boolean;
  /** The node whose sheet is open, if any. */
  selected?: string | null;
  /** Makes nodes choosable: called with a node's id, or `null` to close its sheet. */
  onSelect?: (id: string | null) => void;
  /**
   * What the chosen node's sheet shows besides its name: its level and its page (opened in a new
   * tab). No sheet for a node it returns nothing for.
   */
  placeOf?: (id: string) => { level: string; href: string } | undefined;
  /** Names the map for screen readers ("Carte des notions"). */
  "aria-label": string;
  /** Accessibility texts: French by default. */
  labels?: Partial<TerraMapLabels>;
  className?: string;
};

const DEFAULT_LABELS: TerraMapLabels = {
  zoomIn: "Zoomer",
  zoomOut: "Dézoomer",
  reset: "Vue d'ensemble",
  openPlace: "Ouvrir la page",
  newTab: "(nouvel onglet)",
  focus: "Voir ses chemins",
  unfocus: "Quitter le focus",
  hint:
    "Faire glisser pour se déplacer, molette ou pincement pour zoomer. Au clavier : flèches pour se déplacer, + et − pour zoomer, 0 pour revenir à la vue d'ensemble.",
};

const MAX_ZOOM = 3;
/** How long a hover-shown sheet waits before hiding: time to move the pointer onto it (ms). */
const HIDE_DELAY_MS = 250;
/**
 * How far the reader can zoom out, as a share of the zoom that frames the whole map: at 0.5 the
 * map takes half the screen at most, the page around it.
 */
const MIN_ZOOM_SHARE = 0.5;
/** Keyboard pan step, in screen pixels. */
const PAN_STEP = 80;
/** Where the camera sets a chosen node, as a share of the map's size: left of centre, its sheet beside it. */
const DETAIL_FOCUS = { x: 0.3, y: 0.42 };
const NO_GROUPS: ReadonlyArray<string> = [];
/** Nodes of a group drawn at the Continent level, at most. */
const OVERVIEW_LIMIT = 8;
/**
 * How far the reader can zoom out during a focus, which has no Continent level: the labels of two
 * neighbours still read (they just clear each other at REVEAL.from, a little above). A focus that
 * keeps more than fits at this zoom is explored by panning.
 */
const FOCUS_MIN_ZOOM = 0.45;

/** The transform that frames `bounds` in a `width` × `height` viewport, with a margin. */
function fitTransform(bounds: Bounds, width: number, height: number): ZoomTransform {
  const w = Math.max(bounds.x1 - bounds.x0, 1);
  const h = Math.max(bounds.y1 - bounds.y0, 1);
  const k = Math.min(width / w, height / h) * 0.92;
  return zoomIdentity
    .translate(width / 2, height / 2)
    .scale(k)
    .translate(-(bounds.x0 + bounds.x1) / 2, -(bounds.y0 + bounds.y1) / 2);
}

/** `bounds` framed, but never further than `floor` (a focus is read at the Région level, panned beyond it). */
function framing(bounds: Bounds, width: number, height: number, floor: number): ZoomTransform {
  const fit = fitTransform(bounds, width, height);
  if (fit.k >= floor) return fit;
  return zoomIdentity
    .translate(width / 2, height / 2)
    .scale(floor)
    .translate(-(bounds.x0 + bounds.x1) / 2, -(bounds.y0 + bounds.y1) / 2);
}

/** The zoom range of each level the map can open on: the fog fully down, or fully lifted. */
const OPENING_ZOOM: Record<Exclude<MapLevel, "sheet">, [number, number]> = {
  groups: [0, REVEAL.from * 0.95],
  nodes: [REVEAL.to, SHEET_ZOOM * 0.95],
};

/** The transform the map opens on: `bounds` framed, the zoom held within `level` if one is asked. */
function openingTransform(bounds: Bounds, width: number, height: number, level?: Exclude<MapLevel, "sheet">): ZoomTransform {
  const fit = fitTransform(bounds, width, height);
  if (!level) return fit;
  const [min, max] = OPENING_ZOOM[level];
  const k = Math.min(Math.max(fit.k, min), max);
  return zoomIdentity
    .translate(width / 2, height / 2)
    .scale(k)
    .translate(-(bounds.x0 + bounds.x1) / 2, -(bounds.y0 + bounds.y1) / 2);
}

/** `bounds` grown by a share of its larger side on every edge. */
function grow(bounds: Bounds, share: number): Bounds {
  const m = Math.max(bounds.x1 - bounds.x0, bounds.y1 - bounds.y0) * share;
  return { x0: bounds.x0 - m, y0: bounds.y0 - m, x1: bounds.x1 + m, y1: bounds.y1 + m };
}

/**
 * The map of a grouped graph, drawn as Terra incognita: each group a cell of a grid, its nodes
 * inside. A node is sharp, an ink dot in a clearing, or `veiled`: ringed with a "?" under a
 * hatched fog. Every edge is a dashed path, greyed when it reaches a veiled node. The nodes set
 * aside can be hidden instead of veiled (`setAside`), and a focus on a node keeps only the paths
 * through it (`focused`), the rest hidden. Drag to move,
 * wheel or pinch to zoom, or the buttons; on keyboard focus, arrows move and + / − / 0 zoom.
 *
 * Two effects tell the passage from one level to the next: the fog lifts as the reader zooms in,
 * a node's sheet unfolds beside it. Each has its reduced-motion version.
 *
 * Not readable by a screen reader (a drawing): pair it with a text view of the same data.
 */
export function TerraMap({
  groups,
  nodes,
  edges,
  setAside = "veiled",
  focused = null,
  focusReach = "neighbours",
  onFocus,
  framed = NO_GROUPS,
  panel,
  overviewLimit = OVERVIEW_LIMIT,
  initialFocus,
  initialLevel,
  frozen = false,
  selected = null,
  onSelect,
  placeOf,
  "aria-label": label,
  labels,
  className,
}: TerraMapProps) {
  const text = { ...DEFAULT_LABELS, ...labels };
  const uid = useId().replace(/:/g, "");
  // Laid out again only when the graph's shape changes: a node veiled or a caption rewritten
  // (a filter) keeps the layout, and with it the camera where the reader left it.
  const shape = useMemo(
    () => JSON.stringify([groups.map((g) => g.id), nodes.map((n) => [n.id, n.group]), edges.map((e) => [e.from, e.to, e.directed])]),
    [groups, nodes, edges],
  );
  const focus = useMemo(() => (focused ? focusOn(edges, focused, focusReach) : null), [edges, focused, focusReach]);
  // Two modes, never mixed. Without a focus, the app's `veiled` nodes are set aside, in the way
  // `setAside` says. During one, only the nodes off its paths are, and always hidden. `aside` is how a node looks (ringed, under the fog); `gone` those not drawn at all.
  const { aside, gone } = useMemo(() => {
    const aside = new Set(nodes.filter((n) => (focus ? !focus.nodes.has(n.id) : n.veiled)).map((n) => n.id));
    const hides = focus !== null || setAside === "hidden";
    return { aside, gone: hides ? aside : new Set<string>() };
  }, [nodes, focus, setAside]);
  /** Whether a node is drawn at all. */
  const drawn = (id: string) => !gone.has(id);
  const inFocus = focus !== null;
  // The map closes in on the nodes that are drawn: laid out again when that set changes, not when a
  // node is merely veiled (a filter that veils keeps the layout, and the camera where it is).
  const drawnIds = useMemo(() => nodes.filter((n) => !gone.has(n.id)).map((n) => n.id), [nodes, gone]);
  const drawnKey = gone.size === 0 || drawnIds.length === 0 ? "" : drawnIds.join("\n");
  // eslint-disable-next-line react-hooks/exhaustive-deps -- `shape` stands for the three, `drawnKey` for the drawn nodes
  const layout = useMemo(() => layoutMap({ groups, nodes, edges }, drawnKey === "" ? undefined : new Set(drawnIds)), [shape, drawnKey]);
  /** Where the reader can pan to. */
  const area = useMemo(() => grow(layout.bounds, 0.25), [layout]);
  /**
   * What the fog covers: wider than the map seen at the smallest zoom, so its edge never shows.
   * At MIN_ZOOM_SHARE the screen spans about 1 / (0.92 × 0.5) ≈ 2.2 maps: half a map more each side.
   */
  const fogArea = useMemo(() => grow(layout.bounds, 1), [layout]);
  const inOverview = useMemo(() => overviewNodes(nodes, edges, overviewLimit), [nodes, edges, overviewLimit]);
  const reducedMotion = typeof window !== "undefined" && prefersReducedMotion();

  const rootRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const sceneRef = useRef<SVGGElement>(null);
  const hatchRef = useRef<SVGPatternElement>(null);
  const sheetAnchorRef = useRef<HTMLDivElement>(null);
  const behaviorRef = useRef<ZoomBehavior<SVGSVGElement, unknown>>(null);
  const [level, setLevel] = useState<MapLevel>("groups");
  const opened = useRef(false);
  const hintId = useId();

  /** The open sheet follows its node on screen: the anchor moves with every zoom and pan. */
  const selectedPoint = selected ? layout.nodes.get(selected) : undefined;

  // The sheet shows on hover: the node pointed at, or failing that the chosen one. It stays while
  // the pointer moves from the node to the sheet (a short delay before hiding), so its link can be
  // reached.
  const [hovered, setHovered] = useState<string | null>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const keepSheet = () => clearTimeout(hideTimer.current);
  const hover = (id: string) => {
    keepSheet();
    setHovered(id);
  };
  const leave = () => {
    keepSheet();
    hideTimer.current = setTimeout(() => setHovered(null), HIDE_DELAY_MS);
  };
  useEffect(() => keepSheet, []);
  // From the Région level on: on the Continent the nodes are bare marks, not yet places to visit.
  const hoverable = placeOf !== undefined && level !== "groups";
  const pointed = (hoverable ? hovered : null) ?? selected;
  // A node that is not drawn has no sheet either.
  const shown = pointed && drawn(pointed) ? pointed : null;
  // Back on the Continent, the hover is forgotten: zooming in again must not bring a sheet back.
  useEffect(() => {
    if (level === "groups") setHovered(null);
  }, [level]);
  const shownPoint = shown ? layout.nodes.get(shown) : undefined;
  const selectedPointRef = useRef(shownPoint);
  selectedPointRef.current = shownPoint;
  const placeSheet = (transform: ZoomTransform) => {
    const anchor = sheetAnchorRef.current;
    const point = selectedPointRef.current;
    if (!anchor || !point) return;
    const [x, y] = transform.apply([point.x, point.y]);
    anchor.style.left = `${x}px`;
    anchor.style.top = `${y}px`;
  };

  // The zoom is set up once per layout: the map opens on the overview.
  useEffect(() => {
    const svg = svgRef.current;
    const scene = sceneRef.current;
    const root = rootRef.current;
    if (!svg || !scene || !root) return;
    const behavior = zoom<SVGSVGElement, unknown>()
      // Frozen: every gesture refused; the camera still moves when the map itself asks.
      .filter(
        (event: Event & { button?: number; ctrlKey?: boolean }) =>
          !frozen && (!event.ctrlKey || event.type === "wheel") && !event.button,
      )
      .on("zoom", (event: { transform: ZoomTransform }) => {
        // Straight to the DOM: React renders again only when the level changes.
        const { k } = event.transform;
        scene.setAttribute("transform", event.transform.toString());
        root.style.setProperty("--zoom", String(k));
        // A focus has no Continent level: the fog is lifted whatever the zoom.
        root.style.setProperty("--reveal", String(inFocus ? 1 : revealAt(k, prefersReducedMotion())));
        // The hatching keeps its size on screen.
        hatchRef.current?.setAttribute("patternTransform", `rotate(38) scale(${1 / k})`);
        placeSheet(event.transform);
        const at = levelAt(k);
        setLevel(inFocus && at === "groups" ? "nodes" : at);
      });
    behaviorRef.current = behavior;
    const { width, height } = svg.getBoundingClientRect();
    const floor = inFocus ? FOCUS_MIN_ZOOM : 0;
    const fit = fitTransform(layout.bounds, width, height);
    // The first layout opens where the opening props say; the next ones (the map closing in or
    // opening up, a focus coming or going) frame what is left.
    const cell = !opened.current && !inFocus && initialFocus !== undefined ? layout.groups.get(initialFocus) : undefined;
    const opening = opened.current || inFocus
      ? framing(layout.bounds, width, height, floor)
      : cell
      ? openingTransform(
          { x0: cell.x - cell.w / 2, y0: cell.y - cell.h / 2, x1: cell.x + cell.w / 2, y1: cell.y + cell.h / 2 },
          width,
          height,
          initialLevel ?? "nodes",
        )
      : openingTransform(layout.bounds, width, height, initialLevel);
    // The opening zoom stays within reach, even below the usual limit (a small map held at Continent).
    behavior
      .scaleExtent([Math.min(Math.max(fit.k * MIN_ZOOM_SHARE, floor), opening.k), Math.max(MAX_ZOOM, fit.k, opening.k)])
      .translateExtent([
        [area.x0, area.y0],
        [area.x1, area.y1],
      ]);
    const selection = select(svg);
    selection.call(behavior);
    if (!opened.current || prefersReducedMotion()) selection.call(behavior.transform, opening);
    else selection.transition().duration(300).call(behavior.transform, opening);
    opened.current = true;
    return () => {
      selection.on(".zoom", null);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- placeSheet reads refs only
  }, [layout, area, frozen, inFocus]);

  /** Runs a camera move, animated unless the reader asked for reduced motion. */
  const move = (to: (svg: SVGSVGElement, current: ZoomTransform) => ZoomTransform) => {
    const svg = svgRef.current;
    const behavior = behaviorRef.current;
    if (!svg || !behavior) return;
    const target = to(svg, zoomTransform(svg));
    if (prefersReducedMotion()) behavior.transform(select(svg), target);
    else behavior.transform(select(svg).transition().duration(300), target);
  };
  const zoomBy = (factor: number) => {
    const svg = svgRef.current;
    const behavior = behaviorRef.current;
    if (!svg || !behavior) return;
    if (prefersReducedMotion()) behavior.scaleBy(select(svg), factor);
    else behavior.scaleBy(select(svg).transition().duration(300), factor);
  };
  const reset = () =>
    move((svg) => {
      const { width, height } = svg.getBoundingClientRect();
      return framing(layout.bounds, width, height, inFocus ? FOCUS_MIN_ZOOM : 0);
    });
  // A step of the same size on screen whatever the zoom.
  const pan = (dx: number, dy: number) => {
    const svg = svgRef.current;
    const behavior = behaviorRef.current;
    if (svg && behavior) behavior.translateBy(select(svg), dx / zoomTransform(svg).k, dy / zoomTransform(svg).k);
  };

  // "The notebook opens": the camera settles beside the chosen node, close enough for its sheet.
  useEffect(() => {
    if (!selectedPoint) return;
    move((svg, current) => {
      const { width, height } = svg.getBoundingClientRect();
      const k = Math.max(current.k, SHEET_ZOOM);
      return zoomIdentity
        .translate(width * DETAIL_FOCUS.x, height * DETAIL_FOCUS.y)
        .scale(k)
        .translate(-selectedPoint.x, -selectedPoint.y);
    });
    // Only when the choice changes, not on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected]);


  // A filter by group sends the reader there: the camera frames the chosen groups, or the whole
  // map again once none is. Not on mount: the map opens where its opening props say.
  const framedKey = framed.join("\n");
  const firstFrame = useRef(true);
  useEffect(() => {
    if (firstFrame.current) {
      firstFrame.current = false;
      return;
    }
    const cells = framed.flatMap((id) => layout.groups.get(id) ?? []);
    if (cells.length === 0) return reset();
    const bounds: Bounds = {
      x0: Math.min(...cells.map((c) => c.x - c.w / 2)),
      y0: Math.min(...cells.map((c) => c.y - c.h / 2)),
      x1: Math.max(...cells.map((c) => c.x + c.w / 2)),
      y1: Math.max(...cells.map((c) => c.y + c.h / 2)),
    };
    move((svg) => {
      const { width, height } = svg.getBoundingClientRect();
      // One group opens on its notions; several are simply framed together.
      return openingTransform(bounds, width, height, cells.length === 1 ? "nodes" : undefined);
    });
    // Only when the chosen groups change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [framedKey]);

  const close = () => onSelect?.(null);

  const onKeyDown = (event: KeyboardEvent<SVGSVGElement>) => {
    // Frozen: only Escape, to let go of the chosen node.
    const moves: Record<string, () => void> = {
      "+": () => zoomBy(1.5),
      "=": () => zoomBy(1.5),
      "-": () => zoomBy(1 / 1.5),
      "0": reset,
      ArrowLeft: () => pan(PAN_STEP, 0),
      ArrowRight: () => pan(-PAN_STEP, 0),
      ArrowUp: () => pan(0, PAN_STEP),
      ArrowDown: () => pan(0, -PAN_STEP),
    };
    // Escape lets go of the chosen node first, then of the focus.
    const escape = selected ? close : focused && onFocus ? () => onFocus(null) : undefined;
    const actions: Record<string, () => void> = { ...(!frozen && moves), ...(escape && { Escape: escape }) };
    const action = actions[event.key];
    if (!action) return;
    event.preventDefault();
    action();
  };

  // A click on the map, not on a node, closes the sheet (d3-zoom swallows the click ending a drag).
  const onBackgroundClick = (event: ReactMouseEvent<SVGSVGElement>) => {
    if (!selected || (event.target instanceof Element && event.target.closest("[data-node]"))) return;
    onSelect?.(null);
  };

  const holes: FogHole[] = [];
  for (const n of nodes) {
    const p = layout.nodes.get(n.id);
    if (p && drawn(n.id)) holes.push({ id: n.id, x: p.x, y: p.y, faint: aside.has(n.id), detail: !inOverview.has(n.id) });
  }
  const groupState = new Map(
    groups.map((g) => {
      const members = nodes.filter((n) => n.group === g.id);
      const kept = members.filter((n) => !aside.has(n.id)).length;
      return [
        g.id,
        {
          veiled: members.length > 0 && kept === 0,
          caption: typeof g.caption === "function" ? g.caption({ kept, total: members.length }) : g.caption,
        },
      ];
    }),
  );
  const selectedNode = selected ? nodes.find((n) => n.id === selected) : undefined;
  const shownNode = shown ? nodes.find((n) => n.id === shown) : undefined;
  const shownPlace = shownNode ? placeOf?.(shownNode.id) : undefined;

  return (
    <div ref={rootRef} className={cx(styles.root, className)} data-level={level}>
      <p id={hintId} className={styles.hint}>
        {text.hint}
      </p>
      <svg
        ref={svgRef}
        className={cx(styles.svg, frozen && styles.frozen)}
        tabIndex={0}
        role="group"
        aria-roledescription="carte"
        aria-label={label}
        aria-describedby={frozen ? undefined : hintId}
        onKeyDown={onKeyDown}
        onClick={onBackgroundClick}
      >
        <g ref={sceneRef} aria-hidden="true">
          {groups.map((g) => {
            const cell = layout.groups.get(g.id);
            return cell && <rect key={g.id} x={cell.x - cell.w / 2} y={cell.y - cell.h / 2} width={cell.w} height={cell.h} className={styles.cell} />;
          })}
          <Fog id={uid} area={fogArea} holes={holes} hatchRef={hatchRef} />
          <g className={styles.edges}>
            {edges.map((e) => {
              const a = layout.nodes.get(e.from);
              const b = layout.nodes.get(e.to);
              if (!a || !b) return null;
              // A focus removes the edges off its paths; hidden nodes take their edges with them.
              if (focus && !focus.keeps(e)) return null;
              if (!drawn(e.from) || !drawn(e.to)) return null;
              return (
                <MapEdge
                  key={`${e.from}→${e.to}`}
                  from={a}
                  to={b}
                  veiled={aside.has(e.from) || aside.has(e.to)}
                  directed={e.directed}
                />
              );
            })}
          </g>
          {nodes.map((n) => {
            const p = layout.nodes.get(n.id);
            if (!p || !drawn(n.id)) return null;
            return (
              <MapNode
                key={n.id}
                id={n.id}
                at={p}
                label={n.label}
                veiled={aside.has(n.id)}
                detail={!inOverview.has(n.id)}
                selected={n.id === selected}
                focused={n.id === focused}
                shown={n.id === shown && shownPlace !== undefined}
                onSelect={onSelect}
                onHover={hoverable ? hover : undefined}
                onLeave={hoverable ? leave : undefined}
              />
            );
          })}
          {groups.map((g) => {
            const cell = layout.groups.get(g.id);
            const state = groupState.get(g.id);
            return (
              cell &&
              state && <GroupLabel key={g.id} cell={cell} label={g.label} caption={state.caption} veiled={state.veiled} />
            );
          })}
        </g>
      </svg>
      <div className={cx(styles.veil, selectedNode && styles.veiled)} aria-hidden="true" />
      {shownNode && shownPlace && (
        // The anchor follows the node on screen; the sheet stands just right of it and unfolds from it.
        <div
          ref={(element) => {
            sheetAnchorRef.current = element;
            if (element && svgRef.current) placeSheet(zoomTransform(svgRef.current));
          }}
          className={styles.sheetAnchor}
        >
          <PlaceSheet
            key={shownNode.id}
            title={shownNode.label}
            level={shownPlace.level}
            href={shownPlace.href}
            action={
              onFocus &&
              (shownNode.id === focused
                ? { label: text.unfocus, onClick: () => onFocus(null) }
                : { label: text.focus, onClick: () => onFocus(shownNode.id) })
            }
            labels={{ open: text.openPlace, newTab: text.newTab }}
            onPointerEnter={keepSheet}
            onPointerLeave={leave}
            reducedMotion={reducedMotion}
            origin="calc(-1 * var(--sheet-gap)) var(--space-4)"
            className={styles.sheetPlacement}
          />
        </div>
      )}
      {panel && <div className={styles.panel}>{panel}</div>}
      {!frozen && (
        <div className={styles.controls}>
          <IconButton aria-label={text.zoomIn} icon={<Plus size={20} strokeWidth={1.75} aria-hidden="true" />} onClick={() => zoomBy(1.5)} />
          <IconButton aria-label={text.zoomOut} icon={<Minus size={20} strokeWidth={1.75} aria-hidden="true" />} onClick={() => zoomBy(1 / 1.5)} />
          <IconButton aria-label={text.reset} icon={<LocateFixed size={20} strokeWidth={1.75} aria-hidden="true" />} onClick={reset} />
        </div>
      )}
    </div>
  );
}
