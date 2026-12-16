import {
  DOMAINS,
  GENERATION_FAILURES,
  GRADES,
  GRADING_STATUSES,
  LEVELS,
  NOTION_LINK_KINDS,
  QUESTION_STATUSES,
  QUIZ_STATUSES,
  REPLY_STATUSES,
  SCOPES,
  SHEET_KINDS,
  type SheetBody,
} from "@terramath/sdk";
import { drawQuizTitle } from "./quiz/title.ts";
import { sql } from "drizzle-orm";
import {
  bigint,
  boolean,
  check,
  customType,
  date,
  foreignKey,
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  primaryKey,
  smallint,
  uniqueIndex,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

/*
 * Postgres enums are built from the shared tuples (the same ones behind the Zod schemas): one
 * source of truth. Adding a value to `DOMAINS` in @terramath/sdk ⇒ `drizzle-kit generate`
 * emits the matching `ALTER TYPE … ADD VALUE`.
 */
export const levelEnum = pgEnum("level", LEVELS);
export const domainEnum = pgEnum("domain", DOMAINS);
export const gradeEnum = pgEnum("grade", GRADES);
export const scopeEnum = pgEnum("scope", SCOPES);
export const questionStatusEnum = pgEnum("question_status", QUESTION_STATUSES);
export const quizStatusEnum = pgEnum("quiz_status", QUIZ_STATUSES);
export const generationFailureEnum = pgEnum("generation_failure", GENERATION_FAILURES);
export const gradingStatusEnum = pgEnum("grading_status", GRADING_STATUSES);
/** What a batch of Claude calls was for. */
export const usagePurposeEnum = pgEnum("usage_purpose", ["generation", "grading", "tutoring"]);
export const replyStatusEnum = pgEnum("reply_status", REPLY_STATUSES);
export const notionLinkKindEnum = pgEnum("notion_link_kind", NOTION_LINK_KINDS);
export const sheetKindEnum = pgEnum("sheet_kind", SHEET_KINDS);

const timestampNow = (name: string) => timestamp(name, { withTimezone: true }).notNull().defaultNow();

/*
 * App-side profile of a user. Identity (email, name, sessions) belongs to Neon Auth, in
 * `neon_auth.user`, a schema managed by Neon: it is not declared here so that drizzle-kit
 * never tries to create or alter it.
 * `id` = `neon_auth.user.id` (= the JWT `sub` claim). The foreign key is added by the
 * hand-written migration 0002 (renamed in 0003).
 */
export const userProfile = pgTable("user_profile", {
  id: uuid("id").primaryKey(),
  createdAt: timestampNow("created_at"),
});

/*
 * A user as someone who studies: one row per profile, created with it (and for every earlier
 * profile by migration 0015). `level` is the level they identify with, `null` until they declare
 * one; `favourite_domains` the domains they prefer, none by default.
 */
export const student = pgTable("student", {
  id: uuid("id")
    .primaryKey()
    .references(() => userProfile.id, { onDelete: "cascade" }),
  level: levelEnum("level"),
  favouriteDomains: domainEnum("favourite_domains")
    .array()
    .notNull()
    .default(sql`'{}'::domain[]`),
  createdAt: timestampNow("created_at"),
  updatedAt: timestampNow("updated_at"),
});

/*
 * The level a student set for a domain, apart from the one they identify with. No row: the
 * domain follows `student.level`. A row outlives the domain leaving `favourite_domains`: it is
 * found again when the domain comes back.
 */
export const studentDomainLevel = pgTable(
  "student_domain_level",
  {
    studentId: uuid("student_id")
      .notNull()
      .references(() => student.id, { onDelete: "cascade" }),
    domain: domainEnum("domain").notNull(),
    level: levelEnum("level").notNull(),
    updatedAt: timestampNow("updated_at"),
  },
  (t) => [primaryKey({ columns: [t.studentId, t.domain] })],
);

export const quiz = pgTable(
  "quiz",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => userProfile.id, { onDelete: "cascade" }),
    date: date("date", { mode: "string" }).notNull(),
    // Drawn with faker on every insert (Drizzle calls $defaultFn): tells apart a day's quizzes.
    title: text("title").notNull().$defaultFn(drawQuizTitle),
    // The title in the URL (/quiz/silent-orbit), derived by Postgres so it never drifts from it.
    // Unique: a quiz is found, and shared, by it.
    slug: text("slug")
      .notNull()
      .generatedAlwaysAs(sql`lower(trim(both '-' from regexp_replace(title, '[^a-zA-Z0-9]+', '-', 'g')))`),
    // The default only backfills quizzes created before generation existed: the API always
    // inserts `generating` explicitly.
    status: quizStatusEnum("status").notNull().default("ready"),
    failure: generationFailureEnum("failure"),
    createdAt: timestampNow("created_at"),
  },
  (t) => [
    // The registry lists a user's quizzes from newest to oldest.
    uniqueIndex("quiz_slug_idx").on(t.slug),
    index("quiz_user_date_idx").on(t.userId, t.date.desc(), t.createdAt.desc()),
    // A failure reason exactly when the quiz failed.
    check("quiz_failure_check", sql`(${t.status} = 'failed') = (${t.failure} is not null)`),
    // At most one generation at a time per user: the database refuses a second one, even
    // when two requests race.
    uniqueIndex("quiz_one_generating_per_user_idx").on(t.userId).where(sql`${t.status} = 'generating'`),
  ],
);

/*
 * The question bank, shared by every user: a question lives on its own and can be served in
 * several quizzes, the same user's included. See docs/question-bank.md.
 */
export const question = pgTable(
  "question",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    domain: domainEnum("domain").notNull(),
    level: levelEnum("level").notNull(),
    statement: text("statement").notNull(),
    solution: text("solution").notNull(),
    explanation: text("explanation").notNull(),
    // `pending` by default: a write that forgets the status gives a question nobody is served.
    status: questionStatusEnum("status").notNull().default("pending"),
    /** Why the independent solver refused it. */
    refusalReason: text("refusal_reason"),
    createdAt: timestampNow("created_at"),
  },
  (t) => [
    // Composing a quiz looks for questions of a given level and domain.
    index("question_level_domain_idx").on(t.level, t.domain),
    check("question_refusal_reason_check", sql`${t.refusalReason} is null or ${t.status} = 'refused'`),
  ],
);

/** Which question sits at which slot (1, 2, 3) of a quiz: the quiz's own copy of the bank. */
export const quizQuestion = pgTable(
  "quiz_question",
  {
    quizId: uuid("quiz_id")
      .notNull()
      .references(() => quiz.id, { onDelete: "cascade" }),
    position: smallint("position").notNull(),
    // A question used by a quiz cannot be deleted from the bank.
    questionId: uuid("question_id")
      .notNull()
      .references(() => question.id, { onDelete: "restrict" }),
  },
  (t) => [
    primaryKey({ columns: [t.quizId, t.position] }),
    uniqueIndex("quiz_question_quiz_question_idx").on(t.quizId, t.questionId),
    index("quiz_question_question_idx").on(t.questionId),
    check("quiz_question_position_check", sql`${t.position} between 1 and 3`),
  ],
);

export const reference = pgTable(
  "reference",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    questionId: uuid("question_id")
      .notNull()
      .references(() => question.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    url: text("url").notNull(),
    source: text("source").notNull(),
    scope: scopeEnum("scope").notNull(),
    note: text("note"),
  },
  (t) => [index("reference_question_idx").on(t.questionId)],
);

/*
 * The user's answer to a quiz slot. The user is implicit (the quiz owner).
 * An answer is either ungraded (grade, verdict, feedback, graded_at all NULL) or graded
 * (all four set): the check constraint makes any in-between state impossible.
 */
export const answer = pgTable(
  "answer",
  {
    quizId: uuid("quiz_id").notNull(),
    position: smallint("position").notNull(),
    content: text("content").notNull(),
    grade: gradeEnum("grade"),
    verdict: text("verdict"),
    feedback: text("feedback"),
    gradedAt: timestamp("graded_at", { withTimezone: true }),
    // A correction running in the background, or failed; the result only lands if `content`
    // is still the text that was sent for grading.
    gradingStatus: gradingStatusEnum("grading_status"),
    gradingFailure: generationFailureEnum("grading_failure"),
    updatedAt: timestampNow("updated_at"),
  },
  (t) => [
    primaryKey({ columns: [t.quizId, t.position] }),
    foreignKey({ columns: [t.quizId, t.position], foreignColumns: [quizQuestion.quizId, quizQuestion.position] }).onDelete(
      "cascade",
    ),
    check(
      "answer_grading_complete_check",
      sql`(${t.grade} is null and ${t.verdict} is null and ${t.feedback} is null and ${t.gradedAt} is null)
       or (${t.grade} is not null and ${t.verdict} is not null and ${t.feedback} is not null and ${t.gradedAt} is not null)`,
    ),
    check("answer_grading_failure_check", sql`(${t.gradingStatus} is not distinct from 'failed') = (${t.gradingFailure} is not null)`),
    // A graded answer has nothing running or failed: one correction per version of the answer.
    check("answer_graded_or_grading_check", sql`${t.grade} is null or ${t.gradingStatus} is null`),
  ],
);

/** Raw bytes. Drizzle has no built-in `bytea`; postgres.js reads and writes it as a Buffer. */
const bytea = customType<{ data: Buffer; driverData: Buffer }>({ dataType: () => "bytea" });

/*
 * A user's Anthropic API key (BYOK), encrypted by the API (see src/byok/keyring.ts).
 * Only ciphertext is stored; `last_four` lets the UI show `sk-ant-…abcd` without decrypting.
 * One key per user: the primary key is the user id.
 */
export const anthropicKey = pgTable(
  "anthropic_key",
  {
    userId: uuid("user_id")
      .primaryKey()
      .references(() => userProfile.id, { onDelete: "cascade" }),
    ciphertext: bytea("ciphertext").notNull(),
    iv: bytea("iv").notNull(),
    authTag: bytea("auth_tag").notNull(),
    keyVersion: smallint("key_version").notNull(),
    lastFour: text("last_four").notNull(),
    verifiedAt: timestamp("verified_at", { withTimezone: true }).notNull(),
    createdAt: timestampNow("created_at"),
    updatedAt: timestampNow("updated_at"),
  },
  (t) => [
    check("anthropic_key_iv_length_check", sql`octet_length(${t.iv}) = 12`),
    check("anthropic_key_auth_tag_length_check", sql`octet_length(${t.authTag}) = 16`),
  ],
);

/*
 * Consumption of Claude calls made with a user's key: one row per task (a generation, later a
 * grading), successful or not. Tokens are stored raw, and the cost is frozen at the prices of
 * the day (packages/claude/src/pricing.ts). A row outlives the removal of its failed quiz: `quiz_id` is
 * then set to NULL, and the spending stays on record. The draw of an exercise has no quiz: its row
 * names the draw instead; the reply of a tutoring session names the session.
 */
export const claudeUsage = pgTable(
  "claude_usage",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => userProfile.id, { onDelete: "cascade" }),
    quizId: uuid("quiz_id").references(() => quiz.id, { onDelete: "set null" }),
    drawId: uuid("draw_id").references(() => exerciseDraw.id, { onDelete: "set null" }),
    tutoringSessionId: uuid("tutoring_session_id").references(() => tutoringSession.id, { onDelete: "set null" }),
    purpose: usagePurposeEnum("purpose").notNull(),
    calls: integer("calls").notNull(),
    inputTokens: integer("input_tokens").notNull(),
    outputTokens: integer("output_tokens").notNull(),
    cacheReadTokens: integer("cache_read_tokens").notNull(),
    cacheWriteTokens: integer("cache_write_tokens").notNull(),
    webSearches: integer("web_searches").notNull(),
    /** Integer micro-dollars (1 USD = 1,000,000). */
    costMicroUsd: bigint("cost_micro_usd", { mode: "number" }).notNull(),
    createdAt: timestampNow("created_at"),
  },
  (t) => [
    index("claude_usage_quiz_idx").on(t.quizId),
    index("claude_usage_draw_idx").on(t.drawId),
    index("claude_usage_tutoring_session_idx").on(t.tutoringSessionId),
    index("claude_usage_user_idx").on(t.userId, t.createdAt),
  ],
);

/*
 * Notions, the unit of study, and the graph that links them (docs/notions.md). Shared by every
 * user, like the question bank. Written by hand in src/db/notions/ and synced by
 * `pnpm db:seed-notions`: the files are the source of truth.
 */
export const notion = pgTable(
  "notion",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    /** Stable English identifier, the key used by the source files. */
    slug: text("slug").notNull(),
    /** Home domain: a notion belongs to one domain, even when others use it. */
    domain: domainEnum("domain").notNull(),
    /** The level where the notion is introduced. */
    level: levelEnum("level").notNull(),
    /** User-facing title, in French (content, like a question statement). */
    title: text("title").notNull(),
    createdAt: timestampNow("created_at"),
  },
  (t) => [
    uniqueIndex("notion_slug_idx").on(t.slug),
    index("notion_domain_level_idx").on(t.domain, t.level),
    check("notion_slug_check", sql`${t.slug} ~ '^[a-z0-9]+(-[a-z0-9]+)*$'`),
  ],
);

/*
 * An edge of the notion graph. `prerequisite`: `from` must be known before `to`. `related`:
 * lateral, stored once per pair. At most one link per ordered pair. The absence of cycles among
 * prerequisites cannot be a constraint (a check sees one row): the sync script refuses them.
 */
export const notionLink = pgTable(
  "notion_link",
  {
    fromNotionId: uuid("from_notion_id")
      .notNull()
      .references(() => notion.id, { onDelete: "cascade" }),
    toNotionId: uuid("to_notion_id")
      .notNull()
      .references(() => notion.id, { onDelete: "cascade" }),
    kind: notionLinkKindEnum("kind").notNull(),
  },
  (t) => [
    primaryKey({ columns: [t.fromNotionId, t.toNotionId] }),
    // "What does this notion lead to?" reads the edges backwards.
    index("notion_link_to_idx").on(t.toNotionId),
    check("notion_link_not_self_check", sql`${t.fromNotionId} <> ${t.toNotionId}`),
  ],
);

/** Which notions a bank question works on: a question touches one or more notions. */
export const questionNotion = pgTable(
  "question_notion",
  {
    questionId: uuid("question_id")
      .notNull()
      .references(() => question.id, { onDelete: "cascade" }),
    // A notion still used by a question cannot be removed.
    notionId: uuid("notion_id")
      .notNull()
      .references(() => notion.id, { onDelete: "restrict" }),
  },
  (t) => [primaryKey({ columns: [t.questionId, t.notionId] }), index("question_notion_notion_idx").on(t.notionId)],
);

/*
 * The draw of an exercise (docs/exercises.md): a student has Claude write a new one on a notion.
 * A generation of its own, outside any quiz, with a quiz's three states. `question_id` is the
 * exercise it gave: verified once the draw is ready; for a failed draw, the last draft, kept
 * `pending` when no check agreed with it. A draw goes with its question.
 */
export const exerciseDraw = pgTable(
  "exercise_draw",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => userProfile.id, { onDelete: "cascade" }),
    notionId: uuid("notion_id")
      .notNull()
      .references(() => notion.id, { onDelete: "cascade" }),
    status: quizStatusEnum("status").notNull().default("generating"),
    failure: generationFailureEnum("failure"),
    questionId: uuid("question_id").references(() => question.id, { onDelete: "cascade" }),
    createdAt: timestampNow("created_at"),
  },
  (t) => [
    // A page follows its user's latest draw.
    index("exercise_draw_user_idx").on(t.userId, t.createdAt.desc()),
    index("exercise_draw_question_idx").on(t.questionId),
    // A failure reason exactly when the draw failed, and an exercise whenever it is ready.
    check("exercise_draw_failure_check", sql`(${t.status} = 'failed') = (${t.failure} is not null)`),
    check("exercise_draw_ready_check", sql`${t.status} <> 'ready' or ${t.questionId} is not null`),
    // At most one draw at a time per user: the database refuses a second one, even when two
    // requests race.
    uniqueIndex("exercise_draw_one_generating_per_user_idx").on(t.userId).where(sql`${t.status} = 'generating'`),
  ],
);

/*
 * A student working on an exercise with the tutor (docs/tutoring.md). Every session is kept; the
 * page shows the most recent one of its user on its exercise. A session goes with its question.
 */
export const tutoringSession = pgTable(
  "tutoring_session",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => userProfile.id, { onDelete: "cascade" }),
    questionId: uuid("question_id")
      .notNull()
      .references(() => question.id, { onDelete: "cascade" }),
    createdAt: timestampNow("created_at"),
  },
  // A page reads its user's latest session on its exercise.
  (t) => [index("tutoring_session_user_question_idx").on(t.userId, t.questionId, t.createdAt.desc())],
);

/*
 * One turn of a session: the student's message, and the tutor's reply to it. The reply is
 * pending, ready (a text, or off topic with none: the app shows its own refusal) or failed with
 * its reason; the checks make any other combination impossible. The primary key settles two
 * messages that race: they aim at the same position, only one is stored.
 */
export const tutoringExchange = pgTable(
  "tutoring_exchange",
  {
    sessionId: uuid("session_id")
      .notNull()
      .references(() => tutoringSession.id, { onDelete: "cascade" }),
    position: smallint("position").notNull(),
    message: text("message").notNull(),
    sentAt: timestampNow("sent_at"),
    replyStatus: replyStatusEnum("reply_status").notNull().default("pending"),
    offTopic: boolean("off_topic"),
    replyText: text("reply_text"),
    replyFailure: generationFailureEnum("reply_failure"),
    repliedAt: timestamp("replied_at", { withTimezone: true }),
  },
  (t) => [
    primaryKey({ columns: [t.sessionId, t.position] }),
    check("tutoring_exchange_position_check", sql`${t.position} >= 1`),
    check("tutoring_exchange_failure_check", sql`(${t.replyStatus} = 'failed') = (${t.replyFailure} is not null)`),
    check(
      "tutoring_exchange_ready_check",
      sql`(${t.replyStatus} = 'ready') = (${t.repliedAt} is not null and ${t.offTopic} is not null)`,
    ),
    check(
      "tutoring_exchange_text_check",
      sql`(${t.replyText} is not null) = (${t.replyStatus} = 'ready' and ${t.offTopic} is not distinct from false)`,
    ),
  ],
);

/**
 * Study sheets (docs/study-sheets.md), all in the bank, shared by everyone. The content is checked
 * by the shared SheetBody schema against `kind` on every write: the database only knows it is JSON.
 */
export const sheet = pgTable(
  "sheet",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    // A notion that has sheets cannot be removed.
    notionId: uuid("notion_id")
      .notNull()
      .references(() => notion.id, { onDelete: "restrict" }),
    kind: sheetKindEnum("kind").notNull(),
    content: jsonb("content").$type<SheetBody["content"]>().notNull(),
    createdAt: timestampNow("created_at"),
    updatedAt: timestampNow("updated_at"),
  },
  (t) => [
    index("sheet_notion_idx").on(t.notionId),
    // The bank holds one sheet per notion and kind.
    uniqueIndex("sheet_notion_kind_idx").on(t.notionId, t.kind),
  ],
);
