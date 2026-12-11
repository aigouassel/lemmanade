import type { ReactNode } from "react";
import { cx } from "../../utils/cx.ts";
import styles from "./Tag.module.css";

/**
 * `neutral` for levels (L1–L2, L3, M1); one tone per branch of mathematics for domains.
 * There is deliberately no red tone: red means "incorrect".
 */
export const TAG_TONES = ["neutral", "analysis", "algebra", "arithmetic", "geometry", "probability"] as const;
export type TagTone = (typeof TAG_TONES)[number];

export type TagProps = {
  tone?: TagTone;
  children: ReactNode;
  className?: string;
};

export function Tag({ tone = "neutral", children, className }: TagProps) {
  return <span className={cx(styles.tag, styles[tone], className)}>{children}</span>;
}
