-- Question bank: a question gets its own id and lives outside any quiz; quiz_question says
-- which question sits at which slot of a quiz; question_seen remembers what each user saw.
-- Hand-written to keep every existing quiz, question, reference, answer and grading.

-- 1. Questions get their own id (the future primary key) and a creation date.
ALTER TABLE "question" ADD COLUMN "id" uuid DEFAULT gen_random_uuid() NOT NULL;--> statement-breakpoint
ALTER TABLE "question" ADD COLUMN "created_at" timestamp with time zone DEFAULT now() NOT NULL;--> statement-breakpoint
UPDATE "question" SET "created_at" = "quiz"."created_at" FROM "quiz" WHERE "quiz"."id" = "question"."quiz_id";--> statement-breakpoint

-- 2. The slots of each quiz, filled with the quiz's current questions.
CREATE TABLE "quiz_question" (
	"quiz_id" uuid NOT NULL,
	"position" smallint NOT NULL,
	"question_id" uuid NOT NULL,
	CONSTRAINT "quiz_question_quiz_id_position_pk" PRIMARY KEY("quiz_id","position"),
	CONSTRAINT "quiz_question_position_check" CHECK ("quiz_question"."position" between 1 and 3)
);--> statement-breakpoint
INSERT INTO "quiz_question" ("quiz_id", "position", "question_id")
	SELECT "quiz_id", "position", "id" FROM "question";--> statement-breakpoint

-- 3. References point at the question itself.
ALTER TABLE "reference" ADD COLUMN "question_id" uuid;--> statement-breakpoint
UPDATE "reference" SET "question_id" = "question"."id" FROM "question"
	WHERE "question"."quiz_id" = "reference"."quiz_id" AND "question"."position" = "reference"."position";--> statement-breakpoint
ALTER TABLE "reference" ALTER COLUMN "question_id" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "reference" DROP CONSTRAINT "reference_quiz_id_position_question_quiz_id_position_fk";--> statement-breakpoint
DROP INDEX "reference_question_idx";--> statement-breakpoint
ALTER TABLE "reference" DROP COLUMN "quiz_id";--> statement-breakpoint
ALTER TABLE "reference" DROP COLUMN "position";--> statement-breakpoint

-- 4. Answers belong to a slot of the quiz, no longer to a question row.
ALTER TABLE "answer" DROP CONSTRAINT "answer_quiz_id_position_question_quiz_id_position_fk";--> statement-breakpoint
ALTER TABLE "answer" ADD CONSTRAINT "answer_quiz_id_position_quiz_question_quiz_id_position_fk" FOREIGN KEY ("quiz_id","position") REFERENCES "public"."quiz_question"("quiz_id","position") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint

-- 5. Questions leave their quiz: the old key goes, the id becomes the primary key.
ALTER TABLE "question" DROP CONSTRAINT "question_quiz_id_position_pk";--> statement-breakpoint
ALTER TABLE "question" DROP CONSTRAINT "question_quiz_id_quiz_id_fk";--> statement-breakpoint
ALTER TABLE "question" DROP CONSTRAINT "question_position_check";--> statement-breakpoint
ALTER TABLE "question" DROP COLUMN "quiz_id";--> statement-breakpoint
ALTER TABLE "question" DROP COLUMN "position";--> statement-breakpoint
ALTER TABLE "question" ADD CONSTRAINT "question_pkey" PRIMARY KEY ("id");--> statement-breakpoint
ALTER TABLE "quiz_question" ADD CONSTRAINT "quiz_question_quiz_id_quiz_id_fk" FOREIGN KEY ("quiz_id") REFERENCES "public"."quiz"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "quiz_question" ADD CONSTRAINT "quiz_question_question_id_question_id_fk" FOREIGN KEY ("question_id") REFERENCES "public"."question"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "reference" ADD CONSTRAINT "reference_question_id_question_id_fk" FOREIGN KEY ("question_id") REFERENCES "public"."question"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "question_level_domain_idx" ON "question" USING btree ("level","domain");--> statement-breakpoint
CREATE UNIQUE INDEX "quiz_question_quiz_question_idx" ON "quiz_question" USING btree ("quiz_id","question_id");--> statement-breakpoint
CREATE INDEX "quiz_question_question_idx" ON "quiz_question" USING btree ("question_id");--> statement-breakpoint
CREATE INDEX "reference_question_idx" ON "reference" USING btree ("question_id");--> statement-breakpoint

-- 6. What each user has seen: every question of their current quizzes, seen when the quiz was created.
CREATE TABLE "question_seen" (
	"user_id" uuid NOT NULL,
	"question_id" uuid NOT NULL,
	"seen_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "question_seen_user_id_question_id_pk" PRIMARY KEY("user_id","question_id")
);--> statement-breakpoint
ALTER TABLE "question_seen" ADD CONSTRAINT "question_seen_user_id_user_profile_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user_profile"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "question_seen" ADD CONSTRAINT "question_seen_question_id_question_id_fk" FOREIGN KEY ("question_id") REFERENCES "public"."question"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
INSERT INTO "question_seen" ("user_id", "question_id", "seen_at")
	SELECT "quiz"."user_id", "quiz_question"."question_id", "quiz"."created_at"
	FROM "quiz_question" JOIN "quiz" ON "quiz"."id" = "quiz_question"."quiz_id"
	ON CONFLICT DO NOTHING;
