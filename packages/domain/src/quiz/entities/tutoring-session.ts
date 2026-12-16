import { Aggregate } from "@terramath/kernel";
import type { ExchangeReply, TutoringExchange, TutoringJob, TutoringRefusal, TutoringTurn } from "../types.ts";
import type { Question } from "./question.ts";

export type TutoringSessionProperties = {
  id: string;
  userId: string;
  /** The exercise worked on, with its checked solution: the tutor reads it at every turn. */
  question: Question;
  createdAt: Date;
  exchanges: readonly TutoringExchange[];
};

/** A reply as a session shows it: dates as ISO strings. */
export type ExchangeReplyFormat =
  | { status: "pending" }
  | { status: "ready"; offTopic: false; text: string; repliedAt: string }
  | { status: "ready"; offTopic: true; repliedAt: string }
  | Extract<ExchangeReply, { status: "failed" }>;

/** What a session shows of itself (`TutoringSession.format`): its turns, not its owner nor the solution. */
export type TutoringSessionFormat = {
  id: string;
  questionId: string;
  createdAt: string;
  exchanges: { position: number; message: string; sentAt: string; reply: ExchangeReplyFormat }[];
};

/**
 * A student working on an exercise with the tutor, the aggregate of a conversation: its turns,
 * in order. One turn at a time: a message waits for its reply before the next one, and a reply
 * that failed is retried before anything else is sent. No limit on the number of turns.
 */
export class TutoringSession extends Aggregate<TutoringSessionProperties, TutoringSessionFormat> {
  private constructor(props: TutoringSessionProperties) {
    super(props);
  }

  get id(): string {
    return this.props.id;
  }

  /** A session read from storage. */
  static restore({ id, userId, question, createdAt, exchanges }: TutoringSessionProperties): TutoringSession {
    return new TutoringSession({ id, userId, question, createdAt, exchanges: [...exchanges].sort((a, b) => a.position - b.position) });
  }

  /** Why this text can't be a message, before any session is opened for it. */
  static messageRefusal(text: string): TutoringRefusal | null {
    return text.trim() === "" ? "empty_message" : null;
  }

  format(): TutoringSessionFormat {
    const { id, question, createdAt, exchanges } = this.props;
    return {
      id,
      questionId: question.id,
      createdAt: createdAt.toISOString(),
      exchanges: exchanges.map(({ position, message, sentAt, reply }) => ({
        position,
        message,
        sentAt: sentAt.toISOString(),
        reply: formatReply(reply),
      })),
    };
  }

  /** The turn this message opens, with the reply to run, or why it can't be sent. */
  send(text: string, now: Date): TutoringRefusal | { exchange: TutoringExchange; job: TutoringJob } {
    const refusal = TutoringSession.messageRefusal(text) ?? this.lastReplyRefusal();
    if (refusal) return refusal;
    const exchange: TutoringExchange = { position: this.props.exchanges.length + 1, message: text, sentAt: now, reply: { status: "pending" } };
    return { exchange, job: this.job(this.props.exchanges, exchange) };
  }

  /** The reply to run again for the last message, if its reply failed. */
  retry(): "nothing_to_retry" | TutoringJob {
    const last = this.props.exchanges.at(-1);
    if (last?.reply.status !== "failed") return "nothing_to_retry";
    return this.job(this.props.exchanges.slice(0, -1), last);
  }

  private lastReplyRefusal(): TutoringRefusal | null {
    const status = this.props.exchanges.at(-1)?.reply.status;
    if (status === "pending") return "reply_in_progress";
    if (status === "failed") return "reply_failed";
    return null;
  }

  /** What the tutor reads to reply to `last`: the earlier turns, every one replied, then its message. */
  private job(earlier: readonly TutoringExchange[], last: TutoringExchange): TutoringJob {
    const { domain, level, statement, solution, explanation } = this.props.question.format();
    const turns: TutoringTurn[] = [
      ...earlier.flatMap(({ message, reply }): TutoringTurn[] => [{ role: "student", text: message }, ...pastReply(reply)]),
      { role: "student", text: last.message },
    ];
    return {
      userId: this.props.userId,
      sessionId: this.id,
      position: last.position,
      input: { domain, level, statement, solution, explanation, turns },
    };
  }
}

/** A written reply, as the tutor reads it back; nothing for the reply being written. */
function pastReply(reply: ExchangeReply): TutoringTurn[] {
  if (reply.status !== "ready") return [];
  return [reply.offTopic ? { role: "tutor", offTopic: true } : { role: "tutor", offTopic: false, text: reply.text }];
}

function formatReply(reply: ExchangeReply): ExchangeReplyFormat {
  if (reply.status !== "ready") return reply;
  return reply.offTopic
    ? { status: "ready", offTopic: true, repliedAt: reply.repliedAt.toISOString() }
    : { status: "ready", offTopic: false, text: reply.text, repliedAt: reply.repliedAt.toISOString() };
}
