-- Quizzes are no longer answered nor graded: their answers, and what grading them cost, go.
DROP TABLE "answer" CASCADE;--> statement-breakpoint
DELETE FROM "claude_usage" WHERE "purpose" = 'grading';--> statement-breakpoint
ALTER TABLE "claude_usage" ALTER COLUMN "purpose" SET DATA TYPE text;--> statement-breakpoint
DROP TYPE "public"."usage_purpose";--> statement-breakpoint
CREATE TYPE "public"."usage_purpose" AS ENUM('generation', 'tutoring');--> statement-breakpoint
ALTER TABLE "claude_usage" ALTER COLUMN "purpose" SET DATA TYPE "public"."usage_purpose" USING "purpose"::"public"."usage_purpose";--> statement-breakpoint
DROP TYPE "public"."grade";--> statement-breakpoint
DROP TYPE "public"."grading_status";