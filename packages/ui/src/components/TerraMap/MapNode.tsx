import { cx } from "../../utils/cx.ts";
import { wrapLabel } from "./label.ts";
import type { Point } from "./layout.ts";
import styles from "./TerraMap.module.css";

type MapNodeProps = {
  id: string;
  at: Point;
  label: string;
  /** Set back under the fog: a ring and a "?" in place of the ink dot. */
  veiled: boolean;
  /** Not drawn at the Continent level (the group has more connected nodes): it appears as the fog lifts. */
  detail: boolean;
  selected: boolean;
  /** The node the map is focused on: a halo pulses around its mark. */
  focused: boolean;
  /** Its sheet is showing (pointed at, or chosen): the same halo. */
  shown: boolean;
  /** Given when nodes can be chosen (the map then opens their sheet). */
  onSelect?: ((id: string) => void) | undefined;
  /** The pointer enters or leaves the node: the map shows its sheet meanwhile. */
  onHover?: ((id: string) => void) | undefined;
  onLeave?: (() => void) | undefined;
};

/**
 * A node: an ink dot, or when veiled a dashed ring around a "?" and an italic label. Told apart by
 * their shape, never by colour alone.
 */
export function MapNode({ id, at, label, veiled, detail, selected, focused, shown, onSelect, onHover, onLeave }: MapNodeProps) {
  return (
    <g
      transform={`translate(${at.x} ${at.y})`}
      className={cx(styles.node, detail && styles.detail, onSelect && styles.selectable, selected && styles.selected)}
      data-node={id}
      data-veiled={veiled || undefined}
      data-focused={focused || undefined}
      onClick={onSelect && (() => onSelect(id))}
      onPointerEnter={onHover && (() => onHover(id))}
      onPointerLeave={onLeave}
    >
      <g className={styles.mark}>
        {/* A comfortable target around the mark (44 px on screen), for the pointer and the finger. */}
        {(onSelect || onHover) && <circle r="22" className={styles.hit} />}
        {(focused || shown) && <circle r="14" className={styles.halo} />}
        {veiled ? (
          <>
            <circle r="6.5" className={styles.ring} />
            <text className={styles.question}>?</text>
          </>
        ) : (
          <circle r="4.5" className={styles.dot} />
        )}
      </g>
      <text className={cx(styles.nodeLabel, veiled && styles.veiledLabel)}>
        {wrapLabel(label).map((line, i) => (
          <tspan key={i} x="0" dy={i === 0 ? "1.7em" : "1.25em"}>
            {line}
          </tspan>
        ))}
      </text>
    </g>
  );
}
