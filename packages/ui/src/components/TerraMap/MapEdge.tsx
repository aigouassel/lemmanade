import { cx } from "../../utils/cx.ts";
import type { Point } from "./layout.ts";
import styles from "./TerraMap.module.css";

type MapEdgeProps = {
  from: Point;
  to: Point;
  /** One of its ends is veiled: the same dashes, greyed. */
  veiled: boolean;
  directed: boolean;
  dimmed: boolean;
};

/**
 * An edge: a dashed path, dark between two sharp nodes, greyed as soon as one end is veiled. A
 * dependency has a small head halfway.
 */
export function MapEdge({ from: a, to: b, veiled, directed, dimmed }: MapEdgeProps) {
  const angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
  return (
    <g className={cx(styles.edge, veiled && styles.veiledEdge, dimmed && styles.dimmed)}>
      <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} className={styles.line} />
      {directed && (
        <g transform={`translate(${(a.x + b.x) / 2} ${(a.y + b.y) / 2}) rotate(${angle})`}>
          <path d="M-4.5,-3.4 L4.5,0 L-4.5,3.4 z" className={styles.head} />
        </g>
      )}
    </g>
  );
}
