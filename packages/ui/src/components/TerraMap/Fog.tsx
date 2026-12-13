import type { Ref } from "react";
import { cx } from "../../utils/cx.ts";
import type { Bounds, Point } from "./layout.ts";
import styles from "./TerraMap.module.css";

export type FogHole = Point & { id: string; reach: boolean };

type FogProps = {
  /** Prefix of the ids of the pattern, gradients and mask: unique per map. */
  id: string;
  /** What the fog covers, in world units: the map and the margin the reader can pan to. */
  area: Bounds;
  /** One clearing per explored node, a fainter one per node within reach. */
  holes: ReadonlyArray<FogHole>;
  /** Clearings opening now (a conquered node): they grow from the node, or fade in. */
  opening: ReadonlySet<string>;
  reducedMotion: boolean;
  /** The hatching keeps its size on screen: the map sets its scale on every zoom. */
  hatchRef: Ref<SVGPatternElement>;
};

/**
 * Terra incognita's fog: a pale layer with fine hatching over the whole map, cleared around what
 * the reader explored (sharp clearings) and what is within reach (fainter ones). The clearings
 * widen as the fog lifts (--reveal, set by the map).
 */
export function Fog({ id, area, holes, opening, reducedMotion, hatchRef }: FogProps) {
  const x = area.x0;
  const y = area.y0;
  const width = area.x1 - area.x0;
  const height = area.y1 - area.y0;
  return (
    <>
      <defs>
        <pattern ref={hatchRef} id={`${id}-hatch`} width="7" height="7" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="0" y2="7" className={styles.hatch} />
        </pattern>
        {/* Clear at the centre, fading out at the edge: the fog recedes softly. */}
        <radialGradient id={`${id}-clear`}>
          <stop offset="0" stopColor="#000" />
          <stop offset="0.55" stopColor="#000" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-reach`}>
          <stop offset="0" stopColor="#000" stopOpacity="0.6" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
        {/* Mask: white keeps the fog, black clears it. Colours of a mask, not of the page. */}
        <mask id={`${id}-mask`} maskUnits="userSpaceOnUse" x={x} y={y} width={width} height={height}>
          <rect x={x} y={y} width={width} height={height} fill="#fff" />
          {holes.map((h) => (
            <circle
              key={h.id}
              cx={h.x}
              cy={h.y}
              fill={`url(#${id}-${h.reach ? "reach" : "clear"})`}
              className={cx(
                h.reach ? styles.reachHole : styles.hole,
                opening.has(h.id) && (reducedMotion ? styles.fadeIn : styles.wave),
              )}
            />
          ))}
        </mask>
      </defs>
      <g mask={`url(#${id}-mask)`} className={styles.fog}>
        <rect x={x} y={y} width={width} height={height} className={styles.fogLayer} />
        <rect x={x} y={y} width={width} height={height} fill={`url(#${id}-hatch)`} />
      </g>
    </>
  );
}
