CREATE TYPE "public"."verdict_outcome" AS ENUM('verified', 'refused');--> statement-breakpoint
CREATE TABLE "question_verification" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"question_id" uuid NOT NULL,
	"level" "level" NOT NULL,
	"outcome" "verdict_outcome" NOT NULL,
	"reason" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "question_verification_reason_check" CHECK (("question_verification"."reason" is not null) = ("question_verification"."outcome" = 'refused'))
);
--> statement-breakpoint
ALTER TABLE "question_verification" ADD CONSTRAINT "question_verification_question_id_question_id_fk" FOREIGN KEY ("question_id") REFERENCES "public"."question"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "question_verification_question_idx" ON "question_verification" USING btree ("question_id","created_at");--> statement-breakpoint
-- Written by hand: the reasons of the questions refused so far move to the history. Their
-- verdict was not dated, so it takes the date the question was written. Verified questions get
-- no line: part of them were never checked by the workshop (db:seed-bank), and no history is made up.
INSERT INTO "question_verification" ("question_id", "level", "outcome", "reason", "created_at")
SELECT "id", "level", 'refused', "refusal_reason", "created_at"
FROM "question"
WHERE "status" = 'refused' AND "refusal_reason" IS NOT NULL;
