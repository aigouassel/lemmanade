import {
  ANTHROPIC_KEY_ERRORS,
  DISCOVERY_ERRORS,
  Domain,
  DiscoveryQuestion,
  AnthropicKeyInput,
  type AnthropicKeyStatus,
  maskAnthropicKey,
  AnswerInput,
  NOTION_ERRORS,
  NotionSlug,
  QUIZ_ERRORS,
  SHEET_ERRORS,
  SheetId,
  QuizId,
  type DiscoveryDraw,
  type DiscoveryQuiz,
  QuizSlug,
  type QuizBySlug,
  type QuizSummary,
  type NotionDetail,
  type NotionGraph as NotionGraphOut,
  type NotionNode,
  type SheetDetail,
  type SheetLibrary,
  STUDENT_ERRORS,
  StudentDomainLevelInput,
  StudentDomainsInput,
  StudentLevelInput,
  type StudentOut,
  USAGE_ERRORS,
  UsagePeriod,
} from "@terramath/sdk";
import { ClaudeModule } from "@terramath/claude";
import { AnthropicKey, isValidTimeZone, replaceKey, UsageMeter, type KeyStatus, type KeyVerifier } from "@terramath/domain/account";
import {
  answerQuestion,
  composeQuiz,
  discoveryQuiz,
  readQuiz,
  readQuizBySlug,
  removeQuiz,
  runGeneration,
  runGrading,
  startGrading,
  type AnswerGrader,
  type QuestionWriter,
  type QuizUnavailable,
} from "@terramath/domain/quiz";
import { listLibrary, NotionSlug as NotionSlugValue, readSheet, type Notion, type NotionGraph, type NotionNeighbourhood, type Sheet, type SheetSummary } from "@terramath/domain/study";
import { Hono, type Context } from "hono";
import { bodyLimit } from "hono/body-limit";
import { slugOf } from "./quiz/title.ts";
import { authenticate, identify, type AuthEnv, type VerifyToken } from "./auth.ts";
import type { Keyring } from "./byok/keyring.ts";
import type { Db } from "./db/client.ts";
import { DrizzleAnthropicKeyRepository } from "./infrastructure/account/anthropic-key-repository.ts";
import { DrizzleProfileRepository } from "./infrastructure/account/profile-repository.ts";
import { DrizzleUsageRepository } from "./infrastructure/account/usage-repository.ts";
import { DrizzleBankRepository } from "./infrastructure/quiz/bank-repository.ts";
import { DrizzleGenerationRepository } from "./infrastructure/quiz/generation-repository.ts";
import { DrizzleGradingRepository } from "./infrastructure/quiz/grading-repository.ts";
import { DrizzleQuizRepository } from "./infrastructure/quiz/quiz-repository.ts";
import { DrizzleNotionRepository } from "./infrastructure/study/notion-repository.ts";
import { DrizzleSheetRepository } from "./infrastructure/study/sheet-repository.ts";
import { DrizzleStudentRepository } from "./infrastructure/study/student-repository.ts";

export type AppDeps = {
  db: Db;
  verifyToken: VerifyToken;
  ping: () => Promise<unknown>;
  keyring: Keyring;
  verifyAnthropicKey: KeyVerifier;
  /** Writes questions on the user's own key (Claude in production), pricing each call on `meter`. */
  createWriter: (apiKey: string, meter: UsageMeter) => QuestionWriter;
  /** The same, for grading answers. */
  createGrader: (apiKey: string, meter: UsageMeter) => AnswerGrader;
  /** Starts a task the response does not wait for (a generation takes minutes). */
  runInBackground: (task: () => Promise<void>) => void;
};

/**
 * Builds the app without side effects (no port, no connection opened here):
 * dependencies are injected, so it can be tested with `app.request(...)`.
 */
export function createApp(deps: AppDeps) {
  const app = new Hono<AuthEnv>().basePath("/api");
  // The study context's repositories, on the app's database.
  const notions = new DrizzleNotionRepository(deps.db);
  const sheets = new DrizzleSheetRepository(deps.db);
  const students = new DrizzleStudentRepository(deps.db);
  // The quiz context's.
  const quizzes = new DrizzleQuizRepository(deps.db);
  const bank = new DrizzleBankRepository(deps.db);
  const generations = new DrizzleGenerationRepository(deps.db);
  const gradings = new DrizzleGradingRepository(deps.db);
  // The account context's.
  const usage = new DrizzleUsageRepository(deps.db);
  const keys = new DrizzleAnthropicKeyRepository(deps.db, deps.keyring);
  const profiles = new DrizzleProfileRepository(deps.db);

  app.get("/health", async (c) => {
    await deps.ping();
    return c.json({ ok: true, db: true });
  });

  // Discovery mode, public (no account): someone's ready quiz, drawn at random, then read by
  // its slug (the page puts it in its URL). Statements only, never the owner's answers.
  app.get("/discovery", async (c) => {
    const slug = await quizzes.randomReadySlug();
    return slug ? c.json({ slug } satisfies DiscoveryDraw) : c.json({ error: DISCOVERY_ERRORS.quizNotFound }, 404);
  });

  app.get("/discovery/:slug", async (c) => {
    const slug = QuizSlug.safeParse(c.req.param("slug"));
    const quiz = slug.success ? await discoveryQuiz(quizzes, slug.data) : null;
    return quiz ? c.json(quiz satisfies DiscoveryQuiz) : c.json({ error: DISCOVERY_ERRORS.quizNotFound }, 404);
  });

  // The solution of a bank question, once the visitor has written an answer (never stored):
  // the same "no solution before an answer" contract as for signed-in users, without grading.
  app.post(
    "/discovery/questions/:id/reveal",
    bodyLimit({ maxSize: 128 * 1024, onError: (c) => c.json({ error: DISCOVERY_ERRORS.invalidAnswer }, 413) }),
    async (c) => {
      const id = DiscoveryQuestion.shape.id.safeParse(c.req.param("id"));
      if (!id.success) return c.json({ error: DISCOVERY_ERRORS.notFound }, 404);
      const input = AnswerInput.safeParse(await c.req.json().catch(() => null));
      if (!input.success) return c.json({ error: DISCOVERY_ERRORS.invalidAnswer }, 400);
      const reveal = await bank.solution(id.data);
      return reveal ? c.json(reveal) : c.json({ error: DISCOVERY_ERRORS.notFound }, 404);
    },
  );

  // The notion graph, public (the map at /carte). It changes only when the graph is synced: a
  // browser may keep it a few minutes.
  app.get("/notions", async (c) => {
    c.header("Cache-Control", "public, max-age=300");
    return c.json(graphOut(await notions.graph()));
  });

  app.get("/notions/:slug", async (c) => {
    const slug = NotionSlug.safeParse(c.req.param("slug"));
    const detail = slug.success ? await notions.neighbourhood(NotionSlugValue.restore(slug.data)) : null;
    if (!detail) return c.json({ error: NOTION_ERRORS.notFound }, 404);
    c.header("Cache-Control", "public, max-age=300");
    return c.json(neighbourhoodOut(detail));
  });

  // The library: every bank sheet, without content.
  app.get("/sheets", async (c) => {
    c.header("Cache-Control", "public, max-age=300");
    return c.json({ sheets: libraryOut(await listLibrary(sheets)) } satisfies SheetLibrary);
  });

  // Public for now: bank sheets only. Private sheets will need the reader's account.
  app.get("/sheets/:id", async (c) => {
    const id = SheetId.safeParse(c.req.param("id"));
    const found = id.success ? await readSheet(sheets, id.data, null) : null;
    if (!found) return c.json({ error: SHEET_ERRORS.notFound }, 404);
    c.header("Cache-Control", "public, max-age=300");
    return c.json(sheetOut(found));
  });

  // A user's first authenticated request creates their profile, and enrolls them as a student.
  const authenticated = authenticate(deps.verifyToken, async (id) => {
    if (await profiles.ensure(id)) await students.enroll(id);
  });

  app.get("/quizzes", authenticated, async (c) => c.json(await quizzes.listRegistry(c.get("identity").userId)));

  // A new quiz: taken from the bank when it holds questions the user has never seen (201, ready
  // at once), the rest generated by Claude (202, `generating`: the registry shows it `ready`
  // or `failed` when the background generation is over).
  app.post("/quizzes", authenticated, async (c) => {
    const { userId } = c.get("identity");
    const apiKey = await keys.load(userId);
    if (!apiKey) return c.json({ error: QUIZ_ERRORS.keyRequired }, 409);

    const composed = await composeQuiz(quizzes, userId);
    if (!composed) return c.json({ error: QUIZ_ERRORS.generationInProgress }, 409);

    // Entirely from the bank: ready at once, nothing to pay.
    if (composed.missing.length === 0) return c.json(await quizzes.summary(userId, composed.id), 201);

    const meter = new UsageMeter();
    const writer = deps.createWriter(apiKey.reveal(), meter);
    const job = { quizId: composed.id, userId, missing: composed.missing };
    deps.runInBackground(() => runGeneration({ writer, generations, usage, meter, classify: ClaudeModule.classifyFailure }, job));
    return c.json({ id: composed.id, date: composed.date, title: composed.title, slug: slugOf(composed.title), status: "generating" } satisfies QuizSummary, 202);
  });

  const unavailable = { not_found: [QUIZ_ERRORS.notFound, 404], not_ready: [QUIZ_ERRORS.notReady, 409] } as const;
  const refuse = (c: Context<AuthEnv>, reason: QuizUnavailable) =>
    c.json({ error: unavailable[reason][0] }, unavailable[reason][1]);

  // A ready quiz by its slug, its shared URL: public. Its owner gets the full page (answers,
  // solutions they unlocked), anyone else, signed in or not, the statements only.
  app.get("/quizzes/by-slug/:slug", identify(deps.verifyToken), async (c) => {
    const slug = QuizSlug.safeParse(c.req.param("slug"));
    if (!slug.success) return c.json({ error: QUIZ_ERRORS.notFound }, 404);
    const page = await readQuizBySlug(quizzes, c.get("viewerId"), slug.data);
    if (page === "not_found") return c.json({ error: QUIZ_ERRORS.notFound }, 404);
    if (page === "not_ready") return c.json({ error: QUIZ_ERRORS.notReady }, 409);
    return c.json(page satisfies QuizBySlug);
  });

  // A ready quiz for its page. Solutions are withheld until the question is answered.
  app.get("/quizzes/:id", authenticated, async (c) => {
    const id = QuizId.safeParse(c.req.param("id"));
    if (!id.success) return refuse(c, "not_found");
    const detail = await readQuiz(quizzes, c.get("identity").userId, id.data);
    return typeof detail === "string" ? refuse(c, detail) : c.json(detail);
  });

  // Saves the answer to one question; answers with the whole quiz, now revealing its solution.
  app.put(
    "/quizzes/:id/answers/:position",
    authenticated,
    bodyLimit({ maxSize: 128 * 1024, onError: (c) => c.json({ error: QUIZ_ERRORS.invalidAnswer }, 413) }),
    async (c) => {
      const { userId } = c.get("identity");
      const id = QuizId.safeParse(c.req.param("id"));
      const position = Number(c.req.param("position"));
      if (!id.success || !Number.isInteger(position)) return refuse(c, "not_found");

      const input = AnswerInput.safeParse(await c.req.json().catch(() => null));
      if (!input.success) return c.json({ error: QUIZ_ERRORS.invalidAnswer }, 400);

      const saved = await answerQuestion(quizzes, userId, id.data, position, input.data.content);
      if (saved !== "saved") return refuse(c, saved);
      const detail = await readQuiz(quizzes, userId, id.data);
      return typeof detail === "string" ? refuse(c, detail) : c.json(detail);
    },
  );

  const gradingRefusals = {
    answer_required: [QUIZ_ERRORS.answerRequired, 409],
    already_graded: [QUIZ_ERRORS.alreadyGraded, 409],
    grading_in_progress: [QUIZ_ERRORS.gradingInProgress, 409],
  } as const;

  // Asks Claude to grade a saved answer, in the background: answers at once with the quiz,
  // the answer marked as being graded. The page polls until the correction lands.
  app.post("/quizzes/:id/answers/:position/grading", authenticated, async (c) => {
    const { userId } = c.get("identity");
    const id = QuizId.safeParse(c.req.param("id"));
    const position = Number(c.req.param("position"));
    if (!id.success || !Number.isInteger(position)) return refuse(c, "not_found");

    const apiKey = await keys.load(userId);
    if (!apiKey) return c.json({ error: QUIZ_ERRORS.keyRequired }, 409);

    const job = await startGrading(quizzes, gradings, userId, id.data, position);
    if (typeof job === "string") {
      if (job === "not_found" || job === "not_ready") return refuse(c, job);
      const [error, status] = gradingRefusals[job];
      return c.json({ error }, status);
    }
    const meter = new UsageMeter();
    const grader = deps.createGrader(apiKey.reveal(), meter);
    deps.runInBackground(() => runGrading({ grader, gradings, usage, meter, classify: ClaudeModule.classifyFailure }, job));

    const detail = await readQuiz(quizzes, userId, id.data);
    return typeof detail === "string" ? refuse(c, detail) : c.json(detail, 202);
  });

  // Removes a failed quiz from the registry. A quiz with questions keeps its history.
  app.delete("/quizzes/:id", authenticated, async (c) => {
    const { userId } = c.get("identity");
    const id = QuizId.safeParse(c.req.param("id"));
    if (!id.success) return c.json({ error: QUIZ_ERRORS.notFound }, 404);

    const removed = await removeQuiz(quizzes, userId, id.data);
    if (removed === "removed") return c.body(null, 204);
    return removed === "not_removable" ? c.json({ error: QUIZ_ERRORS.notRemovable }, 409) : c.json({ error: QUIZ_ERRORS.notFound }, 404);
  });

  // BYOK: the key is never sent back, only its status and a masked hint.
  app.get("/anthropic-key", authenticated, async (c) => c.json(keyStatusOut(await keys.status(c.get("identity").userId))));

  app.put(
    "/anthropic-key",
    authenticated,
    // An API key is ~100 bytes: refuse anything big before parsing it.
    bodyLimit({ maxSize: 4 * 1024, onError: (c) => c.json({ error: ANTHROPIC_KEY_ERRORS.invalidFormat }, 413) }),
    async (c) => {
      const parsed = AnthropicKeyInput.safeParse(await c.req.json().catch(() => null));
      if (!parsed.success) return c.json({ error: ANTHROPIC_KEY_ERRORS.invalidFormat }, 400);

      // Verified before saving: an unverified key is never stored.
      const key = AnthropicKey.create(parsed.data.key);
      const result = await replaceKey(keys, deps.verifyAnthropicKey, c.get("identity").userId, key);
      if (result === "rejected") return c.json({ error: ANTHROPIC_KEY_ERRORS.rejected }, 422);
      if (result === "unavailable") return c.json({ error: ANTHROPIC_KEY_ERRORS.unavailable }, 503);
      return c.json(keyStatusOut(result));
    },
  );

  app.delete("/anthropic-key", authenticated, async (c) => {
    await keys.remove(c.get("identity").userId);
    return c.body(null, 204);
  });

  // The student: the level the user identifies with, `null` until they declare one (once
  // declared it can be changed, not withdrawn), and the domains they prefer, none by default.
  app.get("/student", authenticated, async (c) => c.json(await students.find(c.get("identity").userId) satisfies StudentOut));

  app.put("/student/level", authenticated, async (c) => {
    const parsed = StudentLevelInput.safeParse(await c.req.json().catch(() => null));
    if (!parsed.success) return c.json({ error: STUDENT_ERRORS.invalidLevel }, 400);
    return c.json((await students.declareLevel(c.get("identity").userId, parsed.data.level)) satisfies StudentOut);
  });

  app.put("/student/domains", authenticated, async (c) => {
    const parsed = StudentDomainsInput.safeParse(await c.req.json().catch(() => null));
    if (!parsed.success) return c.json({ error: STUDENT_ERRORS.invalidDomains }, 400);
    return c.json((await students.chooseFavouriteDomains(c.get("identity").userId, parsed.data.domains)) satisfies StudentOut);
  });

  // The level of one domain, apart from the student's own; `null` lets it follow theirs again.
  app.put("/student/domains/:domain/level", authenticated, async (c) => {
    const domain = Domain.safeParse(c.req.param("domain"));
    if (!domain.success) return c.json({ error: STUDENT_ERRORS.domainNotFound }, 404);
    const parsed = StudentDomainLevelInput.safeParse(await c.req.json().catch(() => null));
    if (!parsed.success) return c.json({ error: STUDENT_ERRORS.invalidLevel }, 400);
    return c.json((await students.setDomainLevel(c.get("identity").userId, domain.data, parsed.data.level)) satisfies StudentOut);
  });

  // Claude usage, per day / week / month in the caller's time zone, plus the all-time total.
  app.get("/usage", authenticated, async (c) => {
    const period = UsagePeriod.safeParse(c.req.query("period") ?? "day");
    if (!period.success) return c.json({ error: USAGE_ERRORS.invalidPeriod }, 400);
    const timeZone = c.req.query("tz") ?? "UTC";
    if (!isValidTimeZone(timeZone)) return c.json({ error: USAGE_ERRORS.invalidTimeZone }, 400);

    // The profile exists: `authenticated` creates it before any route runs.
    const report = await usage.report(c.get("identity").userId, period.data, timeZone);
    if (!report) throw new Error("Profile missing after authentication");
    return c.json(report);
  });

  return app;
}

/** The key's status as the API shows it: a masked hint, never the key. */
function keyStatusOut(status: KeyStatus): AnthropicKeyStatus {
  if (!status.present) return { present: false };
  return { present: true, hint: maskAnthropicKey(status.lastFour), verifiedAt: status.verifiedAt.toISOString() };
}

/*
 * Entities keep their state to themselves: what leaves is their `format()`, checked here against
 * the contract of @terramath/sdk (a route never serialises an entity as it is).
 */

/** A notion as the API shows it. */
function notionOut(notion: Notion): NotionNode {
  return notion.format();
}

/** The whole notion graph as the API shows it. */
function graphOut(graph: NotionGraph): NotionGraphOut {
  return { notions: graph.notions.map(notionOut), links: graph.links };
}

/** A notion and its neighbours as the API shows them. */
function neighbourhoodOut(detail: NotionNeighbourhood): NotionDetail {
  return {
    notion: notionOut(detail.notion),
    prerequisites: detail.prerequisites.map(notionOut),
    leadsTo: detail.leadsTo.map(notionOut),
    related: detail.related.map(notionOut),
    questionCount: detail.questionCount,
    sheets: detail.sheets,
  };
}

/** The library as the API shows it: each sheet's kind and notion, not its content. */
function libraryOut(summaries: SheetSummary[]): SheetLibrary["sheets"] {
  return summaries.map(({ id, kind, notion }) => ({ id, kind, notion: notionOut(notion) }));
}

/** A sheet as the API shows it: its notion and its content. The owner stays inside the domain. */
function sheetOut(sheet: Sheet): SheetDetail {
  return sheet.format();
}
