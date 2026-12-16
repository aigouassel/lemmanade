CREATE TYPE "public"."reply_status" AS ENUM('pending', 'ready', 'failed');--> statement-breakpoint
ALTER TYPE "public"."usage_purpose" ADD VALUE 'tutoring';--> statement-breakpoint
CREATE TABLE "tutoring_exchange" (
	"session_id" uuid NOT NULL,
	"position" smallint NOT NULL,
	"message" text NOT NULL,
	"sent_at" timestamp with time zone DEFAULT now() NOT NULL,
	"reply_status" "reply_status" DEFAULT 'pending' NOT NULL,
	"off_topic" boolean,
	"reply_text" text,
	"reply_failure" "generation_failure",
	"replied_at" timestamp with time zone,
	CONSTRAINT "tutoring_exchange_session_id_position_pk" PRIMARY KEY("session_id","position"),
	CONSTRAINT "tutoring_exchange_position_check" CHECK ("tutoring_exchange"."position" >= 1),
	CONSTRAINT "tutoring_exchange_failure_check" CHECK (("tutoring_exchange"."reply_status" = 'failed') = ("tutoring_exchange"."reply_failure" is not null)),
	CONSTRAINT "tutoring_exchange_ready_check" CHECK (("tutoring_exchange"."reply_status" = 'ready') = ("tutoring_exchange"."replied_at" is not null and "tutoring_exchange"."off_topic" is not null)),
	CONSTRAINT "tutoring_exchange_text_check" CHECK (("tutoring_exchange"."reply_text" is not null) = ("tutoring_exchange"."reply_status" = 'ready' and "tutoring_exchange"."off_topic" is not distinct from false))
);
--> statement-breakpoint
CREATE TABLE "tutoring_session" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"question_id" uuid NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "claude_usage" ADD COLUMN "tutoring_session_id" uuid;--> statement-breakpoint
ALTER TABLE "tutoring_exchange" ADD CONSTRAINT "tutoring_exchange_session_id_tutoring_session_id_fk" FOREIGN KEY ("session_id") REFERENCES "public"."tutoring_session"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "tutoring_session" ADD CONSTRAINT "tutoring_session_user_id_user_profile_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user_profile"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "tutoring_session" ADD CONSTRAINT "tutoring_session_question_id_question_id_fk" FOREIGN KEY ("question_id") REFERENCES "public"."question"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "tutoring_session_user_question_idx" ON "tutoring_session" USING btree ("user_id","question_id","created_at" DESC NULLS LAST);--> statement-breakpoint
ALTER TABLE "claude_usage" ADD CONSTRAINT "claude_usage_tutoring_session_id_tutoring_session_id_fk" FOREIGN KEY ("tutoring_session_id") REFERENCES "public"."tutoring_session"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "claude_usage_tutoring_session_idx" ON "claude_usage" USING btree ("tutoring_session_id");