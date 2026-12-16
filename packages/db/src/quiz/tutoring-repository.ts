import {
  TutoringSession,
  type ExchangeReply,
  type GenerationFailure,
  type TutoringExchange,
  type TutoringJob,
  type TutoringRepository,
  type TutorReply,
} from "@terramath/domain/quiz";
import { and, asc, desc, eq, sql } from "drizzle-orm";
import type { Db } from "../client.ts";
import { tutoringExchange, tutoringSession } from "../schema.ts";
import { DrizzleBankRepository } from "./bank-repository.ts";

type ExchangeRow = typeof tutoringExchange.$inferSelect;

/** The tutoring sessions, in Postgres with Drizzle (tables `tutoring_session` and `tutoring_exchange`). */
export class DrizzleTutoringRepository implements TutoringRepository {
  constructor(private readonly db: Db) {}

  async latest(userId: string, questionId: string): Promise<TutoringSession | null> {
    const [found] = await this.db
      .select({ id: tutoringSession.id })
      .from(tutoringSession)
      .where(and(eq(tutoringSession.userId, userId), eq(tutoringSession.questionId, questionId)))
      .orderBy(desc(tutoringSession.createdAt), desc(tutoringSession.id))
      .limit(1);
    return found ? this.load(found.id) : null;
  }

  async open(userId: string, questionId: string): Promise<TutoringSession> {
    // The clock, not `now()` (the start of the transaction): two sessions opened in one
    // transaction still come in order, and the latest is the one opened last.
    const [opened] = await this.db
      .insert(tutoringSession)
      .values({ userId, questionId, createdAt: sql`clock_timestamp()` })
      .returning({ id: tutoringSession.id });
    if (!opened) throw new Error("The tutoring session was not stored");
    return this.load(opened.id);
  }

  async addExchange(sessionId: string, { position, message, sentAt }: TutoringExchange): Promise<boolean> {
    // The primary key (session, position): of two messages that race, one inserts nothing.
    const rows = await this.db
      .insert(tutoringExchange)
      .values({ sessionId, position, message, sentAt, replyStatus: "pending" })
      .onConflictDoNothing()
      .returning({ position: tutoringExchange.position });
    return rows.length > 0;
  }

  async retry(sessionId: string, position: number): Promise<boolean> {
    const rows = await this.db
      .update(tutoringExchange)
      .set({ replyStatus: "pending", replyFailure: null })
      .where(and(this.exchange(sessionId, position), eq(tutoringExchange.replyStatus, "failed")))
      .returning({ position: tutoringExchange.position });
    return rows.length > 0;
  }

  async saveReply({ sessionId, position }: TutoringJob, reply: TutorReply, at: Date): Promise<void> {
    await this.db
      .update(tutoringExchange)
      .set({ replyStatus: "ready", offTopic: reply.offTopic, replyText: reply.offTopic ? null : reply.text, repliedAt: at })
      .where(and(this.exchange(sessionId, position), eq(tutoringExchange.replyStatus, "pending")));
  }

  async fail({ sessionId, position }: TutoringJob, reason: GenerationFailure): Promise<void> {
    await this.db
      .update(tutoringExchange)
      .set({ replyStatus: "failed", replyFailure: reason })
      .where(and(this.exchange(sessionId, position), eq(tutoringExchange.replyStatus, "pending")));
  }

  async markInterrupted(): Promise<number> {
    const rows = await this.db
      .update(tutoringExchange)
      .set({ replyStatus: "failed", replyFailure: "interrupted" })
      .where(eq(tutoringExchange.replyStatus, "pending"))
      .returning({ position: tutoringExchange.position });
    return rows.length;
  }

  private exchange(sessionId: string, position: number) {
    return and(eq(tutoringExchange.sessionId, sessionId), eq(tutoringExchange.position, position));
  }

  /** A session with its exercise and its turns. */
  private async load(sessionId: string): Promise<TutoringSession> {
    const [session] = await this.db.select().from(tutoringSession).where(eq(tutoringSession.id, sessionId));
    if (!session) throw new Error(`No tutoring session ${sessionId}`);
    const [entry, exchanges] = await Promise.all([
      // The foreign key keeps the question while the session exists.
      new DrizzleBankRepository(this.db).find(session.questionId),
      this.db.select().from(tutoringExchange).where(eq(tutoringExchange.sessionId, sessionId)).orderBy(asc(tutoringExchange.position)),
    ]);
    if (!entry) throw new Error(`No question ${session.questionId} for tutoring session ${sessionId}`);
    return TutoringSession.restore({
      id: session.id,
      userId: session.userId,
      createdAt: session.createdAt,
      question: entry.question,
      exchanges: exchanges.map((row) => ({ position: row.position, message: row.message, sentAt: row.sentAt, reply: replyOf(row) })),
    });
  }
}

/** A stored reply; the checks of `tutoring_exchange` guarantee each status has its columns. */
function replyOf(row: ExchangeRow): ExchangeReply {
  if (row.replyStatus === "pending") return { status: "pending" };
  if (row.replyStatus === "failed") return { status: "failed", failure: row.replyFailure ?? "internal" };
  const repliedAt = row.repliedAt ?? row.sentAt;
  return row.offTopic || row.replyText === null
    ? { status: "ready", offTopic: true, repliedAt }
    : { status: "ready", offTopic: false, text: row.replyText, repliedAt };
}
