import { select } from "d3-selection";
import "d3-transition";
import { zoom, zoomIdentity, zoomTransform, type ZoomBehavior, type ZoomTransform } from "d3-zoom";
import { LocateFixed, Minus, Plus, RotateCcw } from "lucide-react";
import {
  useEffect,
  useLayoutEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { cx } from "../../utils/cx.ts";
import { IconButton } from "../IconButton/IconButton.tsx";
import type { TagTone } from "../Tag/Tag.tsx";
import { detailAt, wrapLabel, type MapDetail } from "./detail.ts";
import { layoutMap, shiftLayout, type Bounds, type GroupOffsets, type Point } from "./layout.ts";
import styles from "./GraphMap.module.css";

export type { GroupOffsets } from "./layout.ts";
export type GraphMapGroup = { id: string; label: string; tone: TagTone };
export type GraphMapNode = { id: string; group: string; label: string };
/** `directed`: a solid line with a head halfway, towards `to` (a dependency); otherwise dotted. */
export type GraphMapEdge = { from: string; to: string; directed: boolean };

export type GraphMapLabels = {
  zoomIn: string;
  zoomOut: string;
  reset: string;
  resetLayout: string;
  /** How to move around, read with the map when it takes focus. */
  hint: string;
};

export type GraphMapProps = {
  groups: ReadonlyArray<GraphMapGroup>;
  /** Give them in a stable order: the same input always lays out the same map. */
  nodes: ReadonlyArray<GraphMapNode>;
  edges: ReadonlyArray<GraphMapEdge>;
  /** Nodes filtered out: drawn faded, at their place (the map keeps its geography). */
  dimmed?: ReadonlySet<string>;
  /**
   * Where the reader moved groups, from the computed layout. With `onGroupOffsetsChange`,
   * each group can be dragged by its name; the map does not store anything itself.
   */
  groupOffsets?: GroupOffsets;
  /** Called when a drag ends, or with `{}` from the "reset layout" button. */
  onGroupOffsetsChange?: (offsets: GroupOffsets) => void;
  /** Names the map for screen readers ("Carte des notions"). */
  "aria-label": string;
  /** Accessibility texts: French by default. */
  labels?: Partial<GraphMapLabels>;
  className?: string;
};

const DEFAULT_LABELS: GraphMapLabels = {
  zoomIn: "Zoomer",
  zoomOut: "Dézoomer",
  reset: "Vue d'ensemble",
  resetLayout: "Rétablir la disposition",
  hint:
    "Faire glisser pour se déplacer, molette ou pincement pour zoomer. Au clavier : flèches pour se déplacer, + et − pour zoomer, 0 pour revenir à la vue d'ensemble.",
};

const MAX_ZOOM = 3;
/** Keyboard pan step, in screen pixels. */
const PAN_STEP = 80;
/** Padding around a group's name in its tag, on screen (px). */
const TAG_PADDING = 12;
const NO_OFFSETS: GroupOffsets = {};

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

function reducedMotion(): boolean {
  return document.documentElement.dataset.motion === "reduce" || matchMedia("(prefers-reduced-motion: reduce)").matches;
}

type Drag = { group: string; pointer: number; start: Point; offset: Point };

/**
 * A map of a grouped graph: one round zone per group, named by a tag on its top edge, its nodes
 * inside as dots with their labels. Drag the background to move, wheel or pinch to zoom, or the
 * buttons; on keyboard focus, arrows move and + / − / 0 zoom. With `onGroupOffsetsChange`,
 * dragging a group's tag moves the group.
 *
 * Semantic zoom: from afar, the zones, their names and dots; closer, each node's label and the
 * edges. Not readable by a screen reader (a drawing): pair it with a text view of the same data.
 */
export function GraphMap({
  groups,
  nodes,
  edges,
  dimmed,
  groupOffsets = NO_OFFSETS,
  onGroupOffsetsChange,
  "aria-label": label,
  labels,
  className,
}: GraphMapProps) {
  const text = { ...DEFAULT_LABELS, ...labels };
  const base = useMemo(() => layoutMap({ groups, nodes, edges }), [groups, nodes, edges]);
  const groupOf = useMemo(() => new Map(nodes.map((n) => [n.id, n.group])), [nodes]);
  // While a group is dragged, its offset lives here; it is handed over when the drag ends.
  const [drag, setDrag] = useState<Drag | null>(null);
  const offsets = useMemo(
    () => (drag ? { ...groupOffsets, [drag.group]: drag.offset } : groupOffsets),
    [groupOffsets, drag],
  );
  const layout = useMemo(() => shiftLayout(base, groupOf, offsets), [base, groupOf, offsets]);

  const svgRef = useRef<SVGSVGElement>(null);
  const sceneRef = useRef<SVGGElement>(null);
  const behaviorRef = useRef<ZoomBehavior<SVGSVGElement, unknown>>(null);
  const [detail, setDetail] = useState<MapDetail>("groups");
  const hintId = useId();
  const draggable = onGroupOffsetsChange !== undefined;

  // The zoom is set up once per layout computed from the data: moving a group does not reset it.
  useEffect(() => {
    const svg = svgRef.current;
    const scene = sceneRef.current;
    if (!svg || !scene) return;
    const behavior = zoom<SVGSVGElement, unknown>()
      // A press on a group's tag drags the group, not the map.
      .filter((event: Event & { button?: number; ctrlKey?: boolean }) => {
        const onTag = event.target instanceof Element && event.target.closest("[data-group-handle]") !== null;
        return !onTag && (!event.ctrlKey || event.type === "wheel") && !event.button;
      })
      .on("zoom", (event: { transform: ZoomTransform }) => {
        // Straight to the DOM: React renders again only when the detail level changes.
        scene.setAttribute("transform", event.transform.toString());
        svg.style.setProperty("--zoom", String(event.transform.k));
        setDetail(detailAt(event.transform.k));
      });
    behaviorRef.current = behavior;
    const { width, height } = svg.getBoundingClientRect();
    const selection = select(svg);
    selection.call(behavior).call(behavior.transform, fitTransform(base.bounds, width, height));
    return () => {
      selection.on(".zoom", null);
    };
  }, [base]);

  // Limits follow the groups where they are now: zooming out frames them, panning stops near them.
  useEffect(() => {
    const svg = svgRef.current;
    const behavior = behaviorRef.current;
    if (!svg || !behavior) return;
    const { width, height } = svg.getBoundingClientRect();
    const { bounds } = layout;
    const margin = Math.max(bounds.x1 - bounds.x0, bounds.y1 - bounds.y0) * 0.25;
    const fit = fitTransform(bounds, width, height);
    behavior.scaleExtent([fit.k * 0.8, Math.max(MAX_ZOOM, fit.k)]).translateExtent([
      [bounds.x0 - margin, bounds.y0 - margin],
      [bounds.x1 + margin, bounds.y1 + margin],
    ]);
  }, [layout]);

  // Each tag fits its name: measured once drawn (the text size follows the reader's settings).
  const tagTextRefs = useRef(new Map<string, SVGTextElement>());
  const [tagWidths, setTagWidths] = useState<ReadonlyMap<string, number>>(new Map());
  useLayoutEffect(() => {
    const widths = new Map<string, number>();
    for (const [id, element] of tagTextRefs.current) widths.set(id, element.getBBox().width + 2 * TAG_PADDING);
    setTagWidths(widths);
  }, [groups]);

  /** Runs a zoom move, animated unless the reader asked for reduced motion. */
  const move = (apply: (behavior: ZoomBehavior<SVGSVGElement, unknown>, svg: SVGSVGElement, animated: boolean) => void) => {
    const svg = svgRef.current;
    const behavior = behaviorRef.current;
    if (svg && behavior) apply(behavior, svg, !reducedMotion());
  };
  const zoomBy = (factor: number) =>
    move((behavior, svg, animated) =>
      animated ? behavior.scaleBy(select(svg).transition().duration(300), factor) : behavior.scaleBy(select(svg), factor),
    );
  const reset = () =>
    move((behavior, svg, animated) => {
      const { width, height } = svg.getBoundingClientRect();
      const fit = fitTransform(layout.bounds, width, height);
      if (animated) behavior.transform(select(svg).transition().duration(300), fit);
      else behavior.transform(select(svg), fit);
    });
  // A step of the same size on screen whatever the zoom.
  const pan = (dx: number, dy: number) =>
    move((behavior, svg) => {
      const k = zoomTransform(svg).k;
      behavior.translateBy(select(svg), dx / k, dy / k);
    });

  const onKeyDown = (event: KeyboardEvent<SVGSVGElement>) => {
    const actions: Record<string, () => void> = {
      "+": () => zoomBy(1.5),
      "=": () => zoomBy(1.5),
      "-": () => zoomBy(1 / 1.5),
      "0": reset,
      ArrowLeft: () => pan(PAN_STEP, 0),
      ArrowRight: () => pan(-PAN_STEP, 0),
      ArrowUp: () => pan(0, PAN_STEP),
      ArrowDown: () => pan(0, -PAN_STEP),
    };
    const action = actions[event.key];
    if (!action) return;
    event.preventDefault();
    action();
  };

  // Dragging a group by its tag: screen movement divided by the zoom gives world movement.
  const startDrag = (group: string) => (event: ReactPointerEvent<SVGGElement>) => {
    if (!draggable || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const offset = groupOffsets[group] ?? { x: 0, y: 0 };
    setDrag({ group, pointer: event.pointerId, start: { x: event.clientX, y: event.clientY }, offset });
  };
  const continueDrag = (event: ReactPointerEvent<SVGGElement>) => {
    if (!drag || event.pointerId !== drag.pointer || !svgRef.current) return;
    const k = zoomTransform(svgRef.current).k;
    const from = groupOffsets[drag.group] ?? { x: 0, y: 0 };
    setDrag({
      ...drag,
      offset: { x: from.x + (event.clientX - drag.start.x) / k, y: from.y + (event.clientY - drag.start.y) / k },
    });
  };
  const endDrag = (event: ReactPointerEvent<SVGGElement>) => {
    if (!drag || event.pointerId !== drag.pointer) return;
    const moved = drag.offset;
    setDrag(null);
    onGroupOffsetsChange?.({ ...groupOffsets, [drag.group]: moved });
  };

  const isDimmed = (id: string) => dimmed?.has(id) ?? false;
  const groupDimmed = new Map(
    groups.map((g) => [g.id, nodes.some((n) => n.group === g.id) && nodes.every((n) => n.group !== g.id || isDimmed(n.id))]),
  );

  return (
    <div className={cx(styles.root, className)} data-detail={detail}>
      <p id={hintId} className={styles.hint}>
        {text.hint}
      </p>
      <svg
        ref={svgRef}
        className={styles.svg}
        tabIndex={0}
        role="group"
        aria-roledescription="carte"
        aria-label={label}
        aria-describedby={hintId}
        onKeyDown={onKeyDown}
      >
        <g ref={sceneRef} aria-hidden="true">
          {groups.map((g) => {
            const region = layout.groups.get(g.id);
            if (!region) return null;
            return (
              <circle
                key={g.id}
                cx={region.x}
                cy={region.y}
                r={region.r}
                className={cx(styles.zone, drag?.group === g.id && styles.moving, groupDimmed.get(g.id) && styles.dimmed)}
              />
            );
          })}
          <g className={styles.edges}>
            {edges.map((e) => {
              const a = layout.nodes.get(e.from);
              const b = layout.nodes.get(e.to);
              if (!a || !b) return null;
              const angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
              return (
                <g key={`${e.from}→${e.to}`} className={cx(styles.edge, (isDimmed(e.from) || isDimmed(e.to)) && styles.dimmed)}>
                  <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} className={cx(styles.line, !e.directed && styles.undirected)} />
                  {e.directed && (
                    // The direction of a dependency: a small head halfway, clear of both dots.
                    <g transform={`translate(${(a.x + b.x) / 2} ${(a.y + b.y) / 2}) rotate(${angle})`}>
                      <path d="M-4,-3.5 L4,0 L-4,3.5 z" className={styles.head} />
                    </g>
                  )}
                </g>
              );
            })}
          </g>
          {nodes.map((n) => {
            const p = layout.nodes.get(n.id);
            if (!p) return null;
            return (
              <g key={n.id} transform={`translate(${p.x} ${p.y})`} className={cx(styles.node, isDimmed(n.id) && styles.dimmed)}>
                <circle r="4" className={styles.dot} />
                <text className={styles.nodeLabel}>
                  {wrapLabel(n.label).map((line, i) => (
                    <tspan key={i} x="0" dy={i === 0 ? "1.7em" : "1.25em"}>
                      {line}
                    </tspan>
                  ))}
                </text>
              </g>
            );
          })}
          {groups.map((g) => {
            const region = layout.groups.get(g.id);
            if (!region) return null;
            const width = tagWidths.get(g.id) ?? 0;
            return (
              <g key={g.id} transform={`translate(${region.x} ${region.y - region.r})`}>
                <g
                  className={cx(styles.tag, draggable && styles.handle, groupDimmed.get(g.id) && styles.dimmed)}
                  {...(draggable && {
                    "data-group-handle": "",
                    onPointerDown: startDrag(g.id),
                    onPointerMove: continueDrag,
                    onPointerUp: endDrag,
                    onPointerCancel: endDrag,
                  })}
                >
                  <rect x={-width / 2} y="-16" width={width} height="32" rx="16" className={styles.tagBox} />
                  <text
                    ref={(element) => {
                      if (element) tagTextRefs.current.set(g.id, element);
                      else tagTextRefs.current.delete(g.id);
                    }}
                    className={styles.tagText}
                  >
                    {g.label}
                  </text>
                </g>
              </g>
            );
          })}
        </g>
      </svg>
      <div className={styles.controls}>
        <IconButton aria-label={text.zoomIn} icon={<Plus size={20} strokeWidth={1.75} aria-hidden="true" />} onClick={() => zoomBy(1.5)} />
        <IconButton aria-label={text.zoomOut} icon={<Minus size={20} strokeWidth={1.75} aria-hidden="true" />} onClick={() => zoomBy(1 / 1.5)} />
        <IconButton aria-label={text.reset} icon={<LocateFixed size={20} strokeWidth={1.75} aria-hidden="true" />} onClick={reset} />
        {draggable && Object.keys(groupOffsets).length > 0 && (
          <IconButton
            aria-label={text.resetLayout}
            icon={<RotateCcw size={20} strokeWidth={1.75} aria-hidden="true" />}
            onClick={() => onGroupOffsetsChange({})}
          />
        )}
      </div>
    </div>
  );
}
