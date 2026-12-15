CREATE TYPE "public"."question_status" AS ENUM('pending', 'verified', 'refused');--> statement-breakpoint
-- Written by hand: every question already in the bank was checked (the blind verifier, or
-- written by hand), so the column is added with 'verified' for them. Only then does the default
-- become 'pending', for whatever is written from now on without a status.
ALTER TABLE "question" ADD COLUMN "status" "question_status" DEFAULT 'verified' NOT NULL;--> statement-breakpoint
ALTER TABLE "question" ALTER COLUMN "status" SET DEFAULT 'pending';--> statement-breakpoint
ALTER TABLE "question" ADD COLUMN "refusal_reason" text;--> statement-breakpoint
ALTER TABLE "question" ADD CONSTRAINT "question_refusal_reason_check" CHECK ("question"."refusal_reason" is null or "question"."status" = 'refused');
