import { type ReactNode, useLayoutEffect, useRef } from "react";
import { cx } from "../../utils/cx.ts";
import { Prose } from "../Prose/Prose.tsx";
import styles from "./Conversation.module.css";

export type ConversationProps = {
  /** Names the thread for screen readers: "Conversation avec Claude". */
  label: string;
  /** The messages, in order (`ConversationMessage`), then whatever follows the last one: a ProgressNote, a Banner. */
  children: ReactNode;
  /**
   * The thread fills the height its container gives it and scrolls on its own (a panel beside the
   * page). It opens on the latest message and follows the new ones, unless the reader has scrolled
   * up to read back. Without it, the thread is as tall as its messages and the page scrolls.
   */
  scroll?: boolean;
  className?: string;
};

/** How close to the end, in pixels, still counts as reading the latest message. */
const END_SLACK = 48;

/**
 * A written conversation, in the notebook's terms: the student's words in blue ink, the
 * other voice as reading text with a rule in the margin. A log: a screen reader announces
 * what is added at its end, politely.
 */
export function Conversation({ label, children, scroll = false, className }: ConversationProps) {
  const ref = useRef<HTMLDivElement>(null);
  const atEnd = useRef(true);

  // After every render: what was added at the end stays in view, if the reader was there.
  useLayoutEffect(() => {
    const el = ref.current;
    if (scroll && el && atEnd.current) el.scrollTop = el.scrollHeight;
  });

  return (
    <div
      ref={ref}
      role="log"
      aria-label={label}
      // A region that scrolls must be reachable with the keyboard.
      tabIndex={scroll ? 0 : undefined}
      onScroll={
        scroll
          ? (e) => {
              const el = e.currentTarget;
              atEnd.current = el.scrollHeight - el.scrollTop - el.clientHeight <= END_SLACK;
            }
          : undefined
      }
      className={cx(styles.conversation, scroll && styles.scroll, className)}
    >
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
      {/* The answering voice reads one step smaller than the reader's own words. */}
      <Prose tone={author === "self" ? "ink" : "default"} size={author === "other" ? "reply" : "body"}>
        {children}
      </Prose>
    </article>
  );
}
