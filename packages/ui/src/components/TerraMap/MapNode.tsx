import { cx } from "../../utils/cx.ts";
import { wrapLabel } from "./label.ts";
import type { Point } from "./layout.ts";
import styles from "./TerraMap.module.css";

type MapNodeProps = {
  id: string;
  at: Point;
  label: string;
  state: "explored" | "frontier";
  dimmed: boolean;
  selected: boolean;
  /** Just conquered: its ink spreads in. */
  won: boolean;
  /** Given when nodes can be chosen (the map then opens their sheet). */
  onSelect?: ((id: string) => void) | undefined;
};

/**
 * A node: an ink dot when explored; within reach, a dashed ring around a "?" and an italic label.
 * Fog nodes are not drawn at all.
 */
export function MapNode({ id, at, label, state, dimmed, selected, won, onSelect }: MapNodeProps) {
  const frontier = state === "frontier";
  return (
    <g
      transform={`translate(${at.x} ${at.y})`}
      className={cx(styles.node, onSelect && styles.selectable, selected && styles.selected, dimmed && styles.dimmed)}
      data-node={id}
      onClick={onSelect && (() => onSelect(id))}
    >
      <g className={styles.mark}>
        {frontier ? (
          <>
            <circle r="6.5" className={styles.ring} />
            <text className={styles.unknown}>?</text>
          </>
        ) : (
          <circle r="4.5" className={cx(styles.dot, won && styles.inked)} />
        )}
      </g>
      <text className={cx(styles.nodeLabel, frontier && styles.reachLabel)}>
        {wrapLabel(label).map((line, i) => (
          <tspan key={i} x="0" dy={i === 0 ? "1.7em" : "1.25em"}>
            {line}
          </tspan>
        ))}
      </text>
    </g>
  );
}
