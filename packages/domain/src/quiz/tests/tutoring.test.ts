import { describe, expect, it, vi } from "vitest";
import { UsageMeter } from "../../account/entities/usage-meter.ts";
import type { UsageRepository } from "../../account/repositories/usage-repository.ts";
import { GenerationError } from "../entities/generation-error.ts";
import { Question } from "../entities/question.ts";
import { TutoringSession } from "../entities/tutoring-session.ts";
import type { BankRepository } from "../repositories/bank-repository.ts";
import type { TutoringRepository } from "../repositories/tutoring-repository.ts";
import type { QuestionStatus, Tutor, TutoringExchange } from "../types.ts";
import { readTutoring, restartTutoring, retryTutoringReply, runTutoringReply, sendTutoringMessage } from "../usecases/tutoring.ts";

/* Tutoring sessions, with in-memory repositories: the rules of a session, and what is stored in which order. */

const NOW = new Date("2026-12-16T10:00:00Z");
const LATER = new Date("2026-12-16T10:01:00Z");
const PRICED_CALL = { inputTokens: 10, outputTokens: 20, cacheReadTokens: 0, cacheWriteTokens: 0, webSearches: 0, costMicroUsd: 500 };
const classify = (e: unknown) => (e instanceof GenerationError ? e.failure : "internal");

const question = Question.restore({
  id: "q",
  domain: "series",
  level: "L1-L2",
  statement: "La série harmonique converge-t-elle ?",
  solution: "Non.",
  explanation: "Par comparaison avec une intégrale.",
  references: [],
});
const EXERCISE = { domain: "series", level: "L1-L2", statement: question.format().statement, solution: "Non.", explanation: "Par comparaison avec une intégrale." } as const;

const replied = (position: number, message: string, text: string): TutoringExchange => ({
  position,
  message,
  sentAt: NOW,
  reply: { status: "ready", offTopic: false, text, repliedAt: NOW },
});

const session = (exchanges: TutoringExchange[] = [], id = "s1") =>
  TutoringSession.restore({ id, userId: "u1", question, createdAt: NOW, exchanges });

const bankWith = (status: QuestionStatus): BankRepository => ({
  find: async (id) => (id === "q" ? { question, status, notions: [] } : null),
  list: async () => [],
});

/** Sessions in memory, kept as their turns; every write lands in `log`, in order. */
function memory(initial: TutoringExchange[][] = []) {
  const log: string[] = [];
  const sessions = initial.map((exchanges, i) => ({ id: `s${i + 1}`, exchanges: [...exchanges] }));
  const find = (id: string) => {
    const found = sessions.find((s) => s.id === id);
    if (!found) throw new Error(`No session ${id}`);
    return found;
  };
  const exchangeOf = (id: string, position: number) => {
    const found = find(id).exchanges.find((x) => x.position === position);
    if (!found) throw new Error(`No turn ${position} in ${id}`);
    return found;
  };
  const tutoring: TutoringRepository = {
    latest: async () => {
      const last = sessions.at(-1);
      return last ? session(last.exchanges, last.id) : null;
    },
    open: vi.fn(async () => {
      sessions.push({ id: `s${sessions.length + 1}`, exchanges: [] });
      log.push(`open:s${sessions.length}`);
      return session([], `s${sessions.length}`);
    }),
    addExchange: vi.fn(async (id, exchange) => {
      const s = find(id);
      if (s.exchanges.some((e) => e.position === exchange.position)) return false;
      s.exchanges.push(exchange);
      log.push(`add:${id}:${exchange.position}`);
      return true;
    }),
    retry: vi.fn(async (id, position) => {
      const e = find(id).exchanges.find((x) => x.position === position);
      if (e?.reply.status !== "failed") return false;
      e.reply = { status: "pending" };
      log.push(`retry:${id}:${position}`);
      return true;
    }),
    saveReply: vi.fn(async (job, reply, at) => {
      const e = exchangeOf(job.sessionId, job.position);
      e.reply = reply.offTopic ? { status: "ready", offTopic: true, repliedAt: at } : { status: "ready", offTopic: false, text: reply.text, repliedAt: at };
      log.push(`reply:${job.sessionId}:${job.position}`);
    }),
    fail: vi.fn(async (job, reason) => {
      exchangeOf(job.sessionId, job.position).reply = { status: "failed", failure: reason };
      log.push(`fail:${job.sessionId}:${job.position}:${reason}`);
    }),
    markInterrupted: async () => 0,
  };
  const usage: UsageRepository = {
    record: vi.fn(async (task, totals) => {
      log.push(`usage:${"tutoringSessionId" in task ? task.tutoringSessionId : "?"}:${task.purpose}:${totals.costMicroUsd}`);
    }),
    report: async () => null,
  };
  return { log, tutoring, usage, sessions };
}

const deps = (tutoring: TutoringRepository, status: QuestionStatus = "verified") => ({ bank: bankWith(status), tutoring });

describe("TutoringSession", () => {
  it("opens a turn on a message, and hands the tutor the exercise and every earlier turn", () => {
    const decision = session([
      replied(1, "Je bloque.", "Compare avec une intégrale."),
      { position: 2, message: "Il fait beau ?", sentAt: NOW, reply: { status: "ready", offTopic: true, repliedAt: NOW } },
    ]).send("$\\int_1^\\infty 1/x$ diverge.", LATER);

    expect(decision).toEqual({
      exchange: { position: 3, message: "$\\int_1^\\infty 1/x$ diverge.", sentAt: LATER, reply: { status: "pending" } },
      job: {
        userId: "u1",
        sessionId: "s1",
        position: 3,
        input: {
          ...EXERCISE,
          turns: [
            { role: "student", text: "Je bloque." },
            { role: "tutor", offTopic: false, text: "Compare avec une intégrale." },
            { role: "student", text: "Il fait beau ?" },
            { role: "tutor", offTopic: true },
            { role: "student", text: "$\\int_1^\\infty 1/x$ diverge." },
          ],
        },
      },
    });
  });

  it("refuses an empty message, and a message while the last reply is pending or failed", () => {
    expect(session().send("  \n", NOW)).toBe("empty_message");
    expect(session([{ position: 1, message: "a", sentAt: NOW, reply: { status: "pending" } }]).send("b", NOW)).toBe("reply_in_progress");
    expect(session([{ position: 1, message: "a", sentAt: NOW, reply: { status: "failed", failure: "unavailable" } }]).send("b", NOW)).toBe("reply_failed");
  });

  it("retries only a failed last reply, with the same message", () => {
    const failed = session([replied(1, "a", "b"), { position: 2, message: "c", sentAt: NOW, reply: { status: "failed", failure: "unavailable" } }]);
    const job = failed.retry();

    expect(job).toMatchObject({ position: 2 });
    expect(typeof job !== "string" && job.input.turns.at(-1)).toEqual({ role: "student", text: "c" });
    expect(session([replied(1, "a", "b")]).retry()).toBe("nothing_to_retry");
    expect(session().retry()).toBe("nothing_to_retry");
  });

  it("shows its turns, not its owner nor the solution", () => {
    const shown = session([replied(1, "a", "b")]).format();

    expect(shown).toEqual({
      id: "s1",
      questionId: "q",
      createdAt: NOW.toISOString(),
      exchanges: [{ position: 1, message: "a", sentAt: NOW.toISOString(), reply: { status: "ready", offTopic: false, text: "b", repliedAt: NOW.toISOString() } }],
    });
    expect(JSON.stringify(shown)).not.toContain("u1");
    expect(JSON.stringify(shown)).not.toContain("intégrale");
  });
});

describe("sendTutoringMessage", () => {
  it("opens a session on the first message, then adds to it", async () => {
    const { tutoring, log } = memory();

    expect(await sendTutoringMessage(deps(tutoring), "u1", "q", "Je bloque.", NOW)).toMatchObject({ sessionId: "s1", position: 1 });
    expect(log).toEqual(["open:s1", "add:s1:1"]);
  });

  it("works only on a verified exercise, and opens nothing for an empty message", async () => {
    const { tutoring } = memory();

    expect(await sendTutoringMessage(deps(tutoring, "pending"), "u1", "q", "a", NOW)).toBe("exercise_not_found");
    expect(await sendTutoringMessage(deps(tutoring), "u1", "unknown", "a", NOW)).toBe("exercise_not_found");
    expect(await sendTutoringMessage(deps(tutoring), "u1", "q", " ", NOW)).toBe("empty_message");
    expect(tutoring.open).not.toHaveBeenCalled();
  });

  it("refuses a message that loses the race for its position", async () => {
    const { tutoring } = memory([[replied(1, "a", "b")]]);
    vi.mocked(tutoring.addExchange).mockResolvedValueOnce(false);

    expect(await sendTutoringMessage(deps(tutoring), "u1", "q", "c", NOW)).toBe("reply_in_progress");
  });
});

describe("retryTutoringReply", () => {
  it("puts the failed reply back to pending and hands its job", async () => {
    const { tutoring, log } = memory([[{ position: 1, message: "a", sentAt: NOW, reply: { status: "failed", failure: "unavailable" } }]]);

    expect(await retryTutoringReply(tutoring, "u1", "q")).toMatchObject({ sessionId: "s1", position: 1 });
    expect(log).toEqual(["retry:s1:1"]);
  });

  it("has nothing to retry without a session, or when another retry got there first", async () => {
    expect(await retryTutoringReply(memory().tutoring, "u1", "q")).toBe("nothing_to_retry");
    const { tutoring } = memory([[{ position: 1, message: "a", sentAt: NOW, reply: { status: "failed", failure: "unavailable" } }]]);
    vi.mocked(tutoring.retry).mockResolvedValueOnce(false);
    expect(await retryTutoringReply(tutoring, "u1", "q")).toBe("nothing_to_retry");
  });
});

describe("restartTutoring and readTutoring", () => {
  it("opens a new, empty session, which the page then shows; the earlier one is kept", async () => {
    const { tutoring, sessions } = memory([[replied(1, "a", "b")]]);

    expect(await restartTutoring(deps(tutoring), "u1", "q")).toMatchObject({ id: "s2", exchanges: [] });
    expect(await readTutoring(tutoring, "u1", "q")).toMatchObject({ id: "s2" });
    expect(sessions).toHaveLength(2);
  });

  it("restarts only on a verified exercise, and reads nothing before a first session", async () => {
    expect(await restartTutoring(deps(memory().tutoring, "refused"), "u1", "q")).toBe("exercise_not_found");
    expect(await readTutoring(memory().tutoring, "u1", "q")).toBeNull();
  });
});

describe("runTutoringReply", () => {
  const job = { userId: "u1", sessionId: "s1", position: 1, input: { ...EXERCISE, turns: [{ role: "student" as const, text: "a" }] } };
  const pending = () => memory([[{ position: 1, message: "a", sentAt: NOW, reply: { status: "pending" } }]]);
  const tutor = (reply: Tutor["reply"]): Tutor => ({ reply });

  it("records the cost, then stores the reply", async () => {
    const { tutoring, usage, log } = pending();
    const meter = new UsageMeter();
    await runTutoringReply(
      { tutor: tutor(async () => (meter.record(PRICED_CALL), { offTopic: false, text: "b" })), tutoring, usage, meter, classify, now: () => LATER },
      job,
    );
    expect(log).toEqual(["usage:s1:tutoring:500", "reply:s1:1"]);
    expect(tutoring.saveReply).toHaveBeenCalledWith(job, { offTopic: false, text: "b" }, LATER);
  });

  it("records the cost, then stores the failure with its reason, without throwing", async () => {
    const { tutoring, usage, log } = pending();
    const meter = new UsageMeter();

    await runTutoringReply(
      {
        tutor: tutor(async () => {
          meter.record(PRICED_CALL);
          throw new GenerationError("refused");
        }),
        tutoring,
        usage,
        meter,
        classify,
      },
      job,
    );
    expect(log).toEqual(["usage:s1:tutoring:500", "fail:s1:1:refused"]);
  });
});
