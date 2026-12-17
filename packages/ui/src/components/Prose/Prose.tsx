import type { ReactNode } from "react";
import { cx } from "../../utils/cx.ts";
import styles from "./Prose.module.css";

export type ProseProps = {
  /**
   * - `default`: a statement, an explanation, a reply.
   * - `ink`: the student's own words, in blue ink (their messages, a preview).
   */
  tone?: "default" | "ink";
  /**
   * - `body` (default): the reading text, `--text-body`.
   * - `reply`: one step smaller, `--text-reply`: the answering voice of a conversation.
   */
  size?: "body" | "reply";
  children: ReactNode;
  className?: string;
};

/**
 * Serif reading text, 16 / 1.55: everything that is read rather than handled. Holds rendered
 * Markdown, so it styles its paragraphs, lists and code; the app renders the math (KaTeX)
 * inside it, and formulas take the surrounding colour (ink stays ink).
 */
export function Prose({ tone = "default", size = "body", children, className }: ProseProps) {
  return <div className={cx(styles.prose, styles[tone], size === "reply" && styles.reply, className)}>{children}</div>;
}
