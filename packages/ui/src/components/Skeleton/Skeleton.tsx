import type { CSSProperties } from "react";
import { cx } from "../../utils/cx.ts";
import styles from "./Skeleton.module.css";

export type SkeletonProps = {
  width?: CSSProperties["width"];
  height?: CSSProperties["height"];
  /** `tag` matches a Tag's radius, `text` a line of text. */
  shape?: "text" | "tag" | "block";
  className?: string;
};

/**
 * A placeholder where content is loading. Decorative: the region that holds it should say
 * it is busy (aria-busy) or carry a visible "Chargement…".
 */
export function Skeleton({ width = "100%", height, shape = "text", className }: SkeletonProps) {
  const defaultHeight = shape === "tag" ? 22 : shape === "text" ? 10 : 48;
  return (
    <span
      aria-hidden="true"
      className={cx(styles.skeleton, styles[shape], className)}
      style={{ width, height: height ?? defaultHeight }}
    />
  );
}
