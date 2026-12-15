CREATE TYPE "public"."generation_failure" AS ENUM('key_rejected', 'insufficient_credit', 'unavailable', 'refused', 'unverified', 'interrupted', 'internal');--> statement-breakpoint
CREATE TYPE "public"."quiz_status" AS ENUM('generating', 'ready', 'failed');--> statement-breakpoint
ALTER TABLE "quiz" ADD COLUMN "status" "quiz_status" DEFAULT 'ready' NOT NULL;--> statement-breakpoint
ALTER TABLE "quiz" ADD COLUMN "failure" "generation_failure";--> statement-breakpoint
CREATE UNIQUE INDEX "quiz_one_generating_per_user_idx" ON "quiz" USING btree ("user_id") WHERE "quiz"."status" = 'generating';--> statement-breakpoint
ALTER TABLE "quiz" ADD CONSTRAINT "quiz_failure_check" CHECK (("quiz"."status" = 'failed') = ("quiz"."failure" is not null));