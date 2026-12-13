import type { CSSProperties } from "react";
import { cx } from "../../utils/cx.ts";
import type { Bounds, Point } from "./layout.ts";
import type { EdgeKind } from "./progress.ts";
import styles from "./GraphMap.module.css";

type MapEdgeProps = {
  from: Point;
  to: Point;
  kind: Exclude<EdgeKind, "hidden">;
  directed: boolean;
  dimmed: boolean;
  /**
   * A path a conquest just opened: traced from `from` to `to`, `index`-th in line. `maskId` names
   * its mask, `area` bounds it.
   */
  trace?: { index: number; maskId: string; area: Bounds } | undefined;
};

/**
 * An edge: a thin line between two explored nodes, a dashed path towards a node within reach.
 * Meaning carried by the stroke, never by colour; a dependency has a small head halfway.
 */
export function MapEdge({ from: a, to: b, kind, directed, dimmed, trace }: MapEdgeProps) {
  const angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
  return (
    <g
      className={cx(styles.edge, kind === "path" ? styles.path : styles.known, dimmed && styles.dimmed)}
      mask={trace ? `url(#${trace.maskId})` : undefined}
    >
      {trace && (
        // The tracing: a mask stroke that unrolls along the edge (pathLength 1: from 0 to the whole).
        <mask
          id={trace.maskId}
          maskUnits="userSpaceOnUse"
          x={trace.area.x0}
          y={trace.area.y0}
          width={trace.area.x1 - trace.area.x0}
          height={trace.area.y1 - trace.area.y0}
        >
          <line
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            pathLength={1}
            className={styles.traceStroke}
            style={{ "--trace-index": trace.index } as CSSProperties}
          />
        </mask>
      )}
      <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} className={styles.line} />
      {directed && (
        <g transform={`translate(${(a.x + b.x) / 2} ${(a.y + b.y) / 2}) rotate(${angle})`}>
          <path d="M-4.5,-3.4 L4.5,0 L-4.5,3.4 z" className={styles.head} />
        </g>
      )}
    </g>
  );
}
