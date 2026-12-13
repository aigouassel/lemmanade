import { cx } from "../../utils/cx.ts";
import type { Region } from "./layout.ts";
import styles from "./TerraMap.module.css";

type GroupLabelProps = {
  cell: Region;
  label: string;
  caption?: string | undefined;
  /** Every node of the group under the fog: "terra incognita", its name greyed. */
  fogged: boolean;
  dimmed: boolean;
};

/**
 * A group's name, twice. In the overview, centred in its cell in small capitals, its progress
 * under it; as the fog lifts (--reveal) it fades and the same name settles in the cell's top left
 * corner, out of the nodes' way. Both keep their size on screen at every zoom.
 */
export function GroupLabel({ cell, label, caption, fogged, dimmed }: GroupLabelProps) {
  // Capitals in the script rather than in CSS: SVG text-transform is not supported everywhere.
  const name = label.toLocaleUpperCase("fr");
  return (
    <g className={cx(styles.group, fogged && styles.fogged, dimmed && styles.dimmed)}>
      <g transform={`translate(${cell.x} ${cell.y})`}>
        <g className={styles.overviewLabel}>
          <text className={styles.groupName}>{name}</text>
          {caption && (
            <text className={styles.caption} dy="1.6em">
              {caption}
            </text>
          )}
        </g>
      </g>
      <g transform={`translate(${cell.x - cell.w / 2} ${cell.y - cell.h / 2})`}>
        <g className={styles.cornerLabel}>
          <text className={styles.groupName} x="16" y="28" textAnchor="start">
            {name}
          </text>
        </g>
      </g>
    </g>
  );
}
