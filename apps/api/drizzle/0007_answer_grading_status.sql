CREATE TYPE "public"."grading_status" AS ENUM('grading', 'failed');--> statement-breakpoint
ALTER TYPE "public"."usage_purpose" ADD VALUE 'grading';--> statement-breakpoint
ALTER TABLE "answer" ADD COLUMN "grading_status" "grading_status";--> statement-breakpoint
ALTER TABLE "answer" ADD COLUMN "grading_failure" "generation_failure";--> statement-breakpoint
ALTER TABLE "answer" ADD CONSTRAINT "answer_grading_failure_check" CHECK (("answer"."grading_status" is not distinct from 'failed') = ("answer"."grading_failure" is not null));--> statement-breakpoint
ALTER TABLE "answer" ADD CONSTRAINT "answer_graded_or_grading_check" CHECK ("answer"."grade" is null or "answer"."grading_status" is null);