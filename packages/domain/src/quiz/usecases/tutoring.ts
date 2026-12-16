import type { UsageMeter } from "../../account/entities/usage-meter.ts";
import type { UsageRepository } from "../../account/repositories/usage-repository.ts";
import { TutoringSession, type TutoringSessionFormat } from "../entities/tutoring-session.ts";
import type { BankRepository } from "../repositories/bank-repository.ts";
import type { TutoringRepository } from "../repositories/tutoring-repository.ts";
import type { ClassifyFailure, Tutor, TutoringJob, TutoringRefusal, TutorReply } from "../types.ts";

/*
 * Working on an exercise with the tutor: a student sends a message, the tutor replies in the
 * background. Only a verified exercise can be worked on. The page shows the most recent
 * session; restarting opens a new one and keeps the others.
 */

/** The user's most recent session on an exercise; `null`: none yet. */
export async function readTutoring(tutoring: TutoringRepository, userId: string, questionId: string): Promise<TutoringSessionFormat | null> {
  return (await tutoring.latest(userId, questionId))?.format() ?? null;
}

/** Sends a message in the most recent session (opened if there is none): the reply to run, or why it can't be sent. */
export async function sendTutoringMessage(
  deps: { bank: BankRepository; tutoring: TutoringRepository },
  userId: string,
  questionId: string,
  text: string,
  now: Date,
): Promise<TutoringJob | TutoringRefusal> {
  if (!(await isWorkable(deps.bank, questionId))) return "exercise_not_found";
  const refusal = TutoringSession.messageRefusal(text);
  if (refusal) return refusal;
  const session = (await deps.tutoring.latest(userId, questionId)) ?? (await deps.tutoring.open(userId, questionId));
  const decision = session.send(text, now);
  if (typeof decision === "string") return decision;
  return (await deps.tutoring.addExchange(session.id, decision.exchange)) ? decision.job : "reply_in_progress";
}

/** Runs again the reply that failed in the most recent session. */
export async function retryTutoringReply(tutoring: TutoringRepository, userId: string, questionId: string): Promise<TutoringJob | TutoringRefusal> {
  const session = await tutoring.latest(userId, questionId);
  if (!session) return "nothing_to_retry";
  const job = session.retry();
  if (typeof job === "string") return job;
  return (await tutoring.retry(job.sessionId, job.position)) ? job : "nothing_to_retry";
}

/** Opens a new, empty session on the exercise; the earlier ones are kept, no longer shown. */
export async function restartTutoring(
  deps: { bank: BankRepository; tutoring: TutoringRepository },
  userId: string,
  questionId: string,
): Promise<TutoringSessionFormat | "exercise_not_found"> {
  if (!(await isWorkable(deps.bank, questionId))) return "exercise_not_found";
  return (await deps.tutoring.open(userId, questionId)).format();
}

/**
 * Runs the tutor's reply (in the background) and stores its outcome. Its cost is recorded first,
 * whatever happens, so a written reply never shows without it. Never throws.
 */
export async function runTutoringReply(
  deps: { tutor: Tutor; tutoring: TutoringRepository; usage: UsageRepository; meter: UsageMeter; classify: ClassifyFailure; now?: () => Date },
  job: TutoringJob,
): Promise<void> {
  let failure: unknown;
  let reply: TutorReply | undefined;
  try {
    reply = await deps.tutor.reply(job.input);
  } catch (e) {
    failure = e;
  }
  await deps.usage.record({ userId: job.userId, tutoringSessionId: job.sessionId, purpose: "tutoring" }, deps.meter.totals);

  if (reply) return deps.tutoring.saveReply(job, reply, (deps.now ?? (() => new Date()))());
  const reason = deps.classify(failure);
  if (reason === "internal") console.error(`[tutoring] session ${job.sessionId} turn ${job.position} failed:`, failure);
  await deps.tutoring.fail(job, reason);
}

/** Only a verified exercise is worked on, like only a verified one is shown. */
async function isWorkable(bank: BankRepository, questionId: string): Promise<boolean> {
  return (await bank.find(questionId))?.status === "verified";
}
