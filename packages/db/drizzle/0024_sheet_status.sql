CREATE TYPE "public"."sheet_status" AS ENUM('pending', 'verified', 'refused');--> statement-breakpoint
-- Written by hand: every sheet already in the bank was written by hand and reviewed, so the
-- column is added with 'verified' for them. Only then does the default become 'pending', for
-- whatever is written from now on without a status.
ALTER TABLE "sheet" ADD COLUMN "status" "sheet_status" DEFAULT 'verified' NOT NULL;--> statement-breakpoint
ALTER TABLE "sheet" ALTER COLUMN "status" SET DEFAULT 'pending';--> statement-breakpoint
ALTER TABLE "sheet" ADD COLUMN "refusal_reason" text;--> statement-breakpoint
ALTER TABLE "sheet" ADD CONSTRAINT "sheet_refusal_reason_check" CHECK (("sheet"."refusal_reason" is not null) = ("sheet"."status" = 'refused'));
