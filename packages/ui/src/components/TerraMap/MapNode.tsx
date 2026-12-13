import { cx } from "../../utils/cx.ts";
import { wrapLabel } from "./label.ts";
import type { Point } from "./layout.ts";
import type { NodeState } from "./progress.ts";
import styles from "./TerraMap.module.css";

type MapNodeProps = {
  id: string;
  at: Point;
  label: string;
  state: NodeState;
  dimmed: boolean;
  selected: boolean;
  /** Just conquered: its ink spreads in. */
  won: boolean;
  /** Given when nodes can be chosen (the map then opens their sheet). */
  onSelect?: ((id: string) => void) | undefined;
  /** The pointer enters or leaves the node: the map shows its sheet meanwhile. */
  onHover?: ((id: string) => void) | undefined;
  onLeave?: (() => void) | undefined;
};

/**
 * A node: an ink dot when explored; within reach, a dashed ring around a "?" and an italic label;
 * under the fog, the same ring and "?" (for now), and a greyed italic label. Told apart by their shape, never
 * by colour alone.
 */
export function MapNode({ id, at, label, state, dimmed, selected, won, onSelect, onHover, onLeave }: MapNodeProps) {
  const frontier = state === "frontier";
  const fog = state === "fog";
  return (
    <g
      transform={`translate(${at.x} ${at.y})`}
      className={cx(styles.node, onSelect && styles.selectable, selected && styles.selected, dimmed && styles.dimmed)}
      data-node={id}
      onClick={onSelect && (() => onSelect(id))}
      onPointerEnter={onHover && (() => onHover(id))}
      onPointerLeave={onLeave}
    >
      <g className={styles.mark}>
        {/* A comfortable target around the mark (44 px on screen), for the pointer and the finger. */}
        {(onSelect || onHover) && <circle r="22" className={styles.hit} />}
        {/* Within reach or under the fog: the same mark for now; the states stay apart in the code. */}
        {(frontier || fog) && (
          <>
            <circle r="6.5" className={styles.ring} />
            <text className={styles.question}>?</text>
          </>
        )}
        {state === "explored" && <circle r="4.5" className={cx(styles.dot, won && styles.inked)} />}
      </g>
      <text className={cx(styles.nodeLabel, frontier && styles.reachLabel, fog && styles.fogLabel)}>
        {wrapLabel(label).map((line, i) => (
          <tspan key={i} x="0" dy={i === 0 ? "1.7em" : "1.25em"}>
            {line}
          </tspan>
        ))}
      </text>
    </g>
  );
}
