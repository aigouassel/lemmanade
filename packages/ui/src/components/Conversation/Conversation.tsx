import type { ReactNode } from "react";
import { cx } from "../../utils/cx.ts";
import { Prose } from "../Prose/Prose.tsx";
import styles from "./Conversation.module.css";

export type ConversationProps = {
  /** Names the thread for screen readers: "Conversation avec Claude". */
  label: string;
  /** The messages, in order (`ConversationMessage`), then whatever follows the last one: a ProgressNote, a Banner. */
  children: ReactNode;
  className?: string;
};

/**
 * A written conversation, in the notebook's terms: the student's words in blue ink, the
 * other voice as reading text with a rule in the margin. A log: a screen reader announces
 * what is added at its end, politely.
 */
export function Conversation({ label, children, className }: ConversationProps) {
  return (
    <div role="log" aria-label={label} className={cx(styles.conversation, className)}>
      {children}
    </div>
  );
}

export type ConversationMessageProps = {
  /** `self`: the reader's own message, in blue ink. `other`: the voice that answers them. */
  author: "self" | "other";
  /** Who wrote it, shown above it: the colour never says it alone. "Toi", "Claude". */
  authorLabel: string;
  /** The message, rendered (Markdown + math): the app renders it, the DS frames it. */
  children: ReactNode;
  /** A reply that is not one: a fixed notice in place of the answer (off topic). Muted, italic. */
  notice?: boolean;
  className?: string;
};

/** One message of a `Conversation`. */
export function ConversationMessage({ author, authorLabel, children, notice = false, className }: ConversationMessageProps) {
  return (
    <article className={cx(styles.message, styles[author], notice && styles.notice, className)}>
      <p className={styles.author}>{authorLabel}</p>
      <Prose tone={author === "self" ? "ink" : "default"}>{children}</Prose>
    </article>
  );
}
