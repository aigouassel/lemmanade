import { select } from "d3-selection";
import "d3-transition";
import { zoom, zoomIdentity, zoomTransform, type ZoomBehavior, type ZoomTransform } from "d3-zoom";
import { LocateFixed, Minus, Plus } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { cx } from "../../utils/cx.ts";
import { IconButton } from "../IconButton/IconButton.tsx";
import type { TagTone } from "../Tag/Tag.tsx";
import { detailAt, wrapLabel, type MapDetail } from "./detail.ts";
import { layoutMap, type Bounds } from "./layout.ts";
import styles from "./GraphMap.module.css";

export type GraphMapGroup = { id: string; label: string; tone: TagTone };
export type GraphMapNode = { id: string; group: string; label: string };
/** `directed`: drawn with an arrow towards `to` (a dependency); otherwise dashed, no arrow. */
export type GraphMapEdge = { from: string; to: string; directed: boolean };

export type GraphMapProps = {
  groups: ReadonlyArray<GraphMapGroup>;
  /** Give them in a stable order: the same input always lays out the same map. */
  nodes: ReadonlyArray<GraphMapNode>;
  edges: ReadonlyArray<GraphMapEdge>;
  /** Nodes filtered out: drawn faded, at their place (the map keeps its geography). */
  dimmed?: ReadonlySet<string>;
  /** Names the map for screen readers ("Carte des notions"). */
  "aria-label": string;
  /** Accessibility texts: French by default. */
  labels?: Partial<GraphMapLabels>;
  className?: string;
};

export type GraphMapLabels = {
  zoomIn: string;
  zoomOut: string;
  reset: string;
  /** How to move around, read with the map when it takes focus. */
  hint: string;
};

const DEFAULT_LABELS: GraphMapLabels = {
  zoomIn: "Zoomer",
  zoomOut: "Dézoomer",
  reset: "Vue d'ensemble",
  hint:
    "Faire glisser pour se déplacer, molette ou pincement pour zoomer. Au clavier : flèches pour se déplacer, + et − pour zoomer, 0 pour revenir à la vue d'ensemble.",
};

/** Radius of a node's dot, in world units. */
const DOT_RADIUS = 7;
const MAX_ZOOM = 3;
/** Keyboard pan step, in screen pixels. */
const PAN_STEP = 80;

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

/**
 * A map of a grouped graph: one round region per group, its nodes inside, edges between them.
 * Drag to move, wheel or pinch to zoom, or the buttons; on keyboard focus, arrows move and
 * + / − / 0 zoom. The zoom changes what is shown (semantic zoom): the regions and their
 * names first, then each node's label and the edges.
 *
 * Not readable by a screen reader (a drawing): pair it with a text view of the same data.
 * The layout is computed once per input and never moves: see layout.ts.
 */
export function GraphMap({ groups, nodes, edges, dimmed, "aria-label": label, labels, className }: GraphMapProps) {
  const text = { ...DEFAULT_LABELS, ...labels };
  const layout = useMemo(() => layoutMap({ groups, nodes, edges }), [groups, nodes, edges]);
  const svgRef = useRef<SVGSVGElement>(null);
  const sceneRef = useRef<SVGGElement>(null);
  const behaviorRef = useRef<ZoomBehavior<SVGSVGElement, unknown>>(null);
  const fitRef = useRef<ZoomTransform>(zoomIdentity);
  const [detail, setDetail] = useState<MapDetail>("groups");
  const hintId = useId();
  const arrowId = useId();

  useEffect(() => {
    const svg = svgRef.current;
    const scene = sceneRef.current;
    if (!svg || !scene) return;
    const { width, height } = svg.getBoundingClientRect();
    const fit = fitTransform(layout.bounds, width, height);
    fitRef.current = fit;
    const margin = Math.max(layout.bounds.x1 - layout.bounds.x0, layout.bounds.y1 - layout.bounds.y0) * 0.25;
    const behavior = zoom<SVGSVGElement, unknown>()
      .scaleExtent([fit.k * 0.8, Math.max(MAX_ZOOM, fit.k)])
      .translateExtent([
        [layout.bounds.x0 - margin, layout.bounds.y0 - margin],
        [layout.bounds.x1 + margin, layout.bounds.y1 + margin],
      ])
      .on("zoom", (event: { transform: ZoomTransform }) => {
        // Straight to the DOM: React renders again only when the detail level changes.
        scene.setAttribute("transform", event.transform.toString());
        svg.style.setProperty("--zoom", String(event.transform.k));
        setDetail(detailAt(event.transform.k));
      });
    behaviorRef.current = behavior;
    const selection = select(svg);
    selection.call(behavior).call(behavior.transform, fit);
    return () => {
      selection.on(".zoom", null);
    };
  }, [layout]);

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
    move((behavior, svg, animated) =>
      animated
        ? behavior.transform(select(svg).transition().duration(300), fitRef.current)
        : behavior.transform(select(svg), fitRef.current),
    );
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

  const toneOf = new Map(groups.map((g) => [g.id, g.tone]));
  const groupOf = new Map(nodes.map((n) => [n.id, n.group]));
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
        <defs>
          <marker id={arrowId} viewBox="0 0 10 10" refX="10" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse">
            <path d="M0,0 L10,5 L0,10 z" className={styles.arrow} />
          </marker>
        </defs>
        <g ref={sceneRef} aria-hidden="true">
          {groups.map((g) => {
            const region = layout.groups.get(g.id);
            if (!region) return null;
            return (
              <g key={g.id} className={cx(styles.group, styles[g.tone], groupDimmed.get(g.id) && styles.dimmed)}>
                <circle cx={region.x} cy={region.y} r={region.r} className={styles.region} />
                <text x={region.x} y={region.y} className={styles.groupLabel}>
                  {g.label}
                </text>
                <text x={region.x} y={region.y - region.r} className={styles.groupCaption}>
                  {g.label}
                </text>
              </g>
            );
          })}
          <g className={styles.edges}>
            {edges.map((e) => {
              const a = layout.nodes.get(e.from);
              const b = layout.nodes.get(e.to);
              if (!a || !b) return null;
              const d = Math.hypot(b.x - a.x, b.y - a.y) || 1;
              // Stop at the dot's edge, so the arrow head stays visible.
              const end = e.directed ? (d - DOT_RADIUS - 2) / d : 1;
              return (
                <line
                  key={`${e.from}→${e.to}`}
                  x1={a.x}
                  y1={a.y}
                  x2={a.x + (b.x - a.x) * end}
                  y2={a.y + (b.y - a.y) * end}
                  className={cx(
                    styles.edge,
                    !e.directed && styles.undirected,
                    groupOf.get(e.from) !== groupOf.get(e.to) && styles.crossing,
                    (isDimmed(e.from) || isDimmed(e.to)) && styles.dimmed,
                  )}
                  {...(e.directed ? { markerEnd: `url(#${CSS.escape(arrowId)})` } : {})}
                />
              );
            })}
          </g>
          {nodes.map((n) => {
            const p = layout.nodes.get(n.id);
            if (!p) return null;
            return (
              <g
                key={n.id}
                transform={`translate(${p.x} ${p.y})`}
                className={cx(styles.node, styles[toneOf.get(n.group) ?? "neutral"], isDimmed(n.id) && styles.dimmed)}
              >
                <circle r={DOT_RADIUS} className={styles.dot} />
                <text className={styles.nodeLabel}>
                  {wrapLabel(n.label).map((line, i) => (
                    <tspan key={i} x="0" dy={i === 0 ? "1.9em" : "1.25em"}>
                      {line}
                    </tspan>
                  ))}
                </text>
              </g>
            );
          })}
        </g>
      </svg>
      <div className={styles.controls}>
        <IconButton aria-label={text.zoomIn} icon={<Plus size={20} strokeWidth={1.75} aria-hidden="true" />} onClick={() => zoomBy(1.5)} />
        <IconButton aria-label={text.zoomOut} icon={<Minus size={20} strokeWidth={1.75} aria-hidden="true" />} onClick={() => zoomBy(1 / 1.5)} />
        <IconButton
          aria-label={text.reset}
          icon={<LocateFixed size={20} strokeWidth={1.75} aria-hidden="true" />}
          onClick={reset}
        />
      </div>
    </div>
  );
}
