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

/** From this many links, a star gets a halo. */
const BRIGHT_STAR = 6;

/** A star's radius on screen (px), growing with its links: 2.5 px alone, up to ~6.5 px. */
function starRadius(links: number): number {
  return 2.5 + Math.min(links, 12) * 0.35;
}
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
 * A map of a grouped graph, drawn as constellations: each group is a constellation named in
 * light capitals, its nodes are stars (brighter with more edges), its inner edges the lines
 * between them.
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

  const groupOf = new Map(nodes.map((n) => [n.id, n.group]));
  const isDimmed = (id: string) => dimmed?.has(id) ?? false;
  const groupDimmed = new Map(
    groups.map((g) => [g.id, nodes.some((n) => n.group === g.id) && nodes.every((n) => n.group !== g.id || isDimmed(n.id))]),
  );
  // A notion with many links shines brighter: its star is bigger.
  const degree = new Map<string, number>();
  for (const e of edges) {
    degree.set(e.from, (degree.get(e.from) ?? 0) + 1);
    degree.set(e.to, (degree.get(e.to) ?? 0) + 1);
  }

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
              <g key={g.id} className={cx(styles.group, styles[g.tone], groupDimmed.get(g.id) && styles.dimmed)}>
                <text x={region.x} y={region.y} className={styles.groupLabel}>
                  {g.label}
                </text>
                <text x={region.x} y={region.y - region.r} className={styles.groupCaption}>
                  {g.label}
                </text>
              </g>
            );
          })}
          <g>
            {edges.map((e) => {
              const a = layout.nodes.get(e.from);
              const b = layout.nodes.get(e.to);
              if (!a || !b) return null;
              const crossing = groupOf.get(e.from) !== groupOf.get(e.to);
              const faded = isDimmed(e.from) || isDimmed(e.to);
              // The direction of a prerequisite: a small head halfway, clear of both stars.
              const angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
              return (
                <g key={`${e.from}→${e.to}`} className={cx(styles.edge, crossing && styles.crossing, faded && styles.dimmed)}>
                  <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} className={cx(styles.line, !e.directed && styles.undirected)} />
                  {e.directed && (
                    <g transform={`translate(${(a.x + b.x) / 2} ${(a.y + b.y) / 2}) rotate(${angle})`}>
                      <path d="M-4,-3 L4,0 L-4,3 z" className={styles.head} />
                    </g>
                  )}
                </g>
              );
            })}
          </g>
          {nodes.map((n) => {
            const p = layout.nodes.get(n.id);
            if (!p) return null;
            const links = degree.get(n.id) ?? 0;
            return (
              <g key={n.id} transform={`translate(${p.x} ${p.y})`} className={cx(styles.node, isDimmed(n.id) && styles.dimmed)}>
                {links >= BRIGHT_STAR && <circle r={starRadius(links) * 2.4} className={styles.halo} />}
                <circle r={starRadius(links)} className={styles.star} />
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
