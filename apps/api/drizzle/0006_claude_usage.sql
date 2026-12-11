CREATE TYPE "public"."usage_purpose" AS ENUM('generation');--> statement-breakpoint
CREATE TABLE "claude_usage" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"quiz_id" uuid,
	"purpose" "usage_purpose" NOT NULL,
	"calls" integer NOT NULL,
	"input_tokens" integer NOT NULL,
	"output_tokens" integer NOT NULL,
	"cache_read_tokens" integer NOT NULL,
	"cache_write_tokens" integer NOT NULL,
	"web_searches" integer NOT NULL,
	"cost_micro_usd" bigint NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "claude_usage" ADD CONSTRAINT "claude_usage_user_id_user_profile_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user_profile"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "claude_usage" ADD CONSTRAINT "claude_usage_quiz_id_quiz_id_fk" FOREIGN KEY ("quiz_id") REFERENCES "public"."quiz"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "claude_usage_quiz_idx" ON "claude_usage" USING btree ("quiz_id");--> statement-breakpoint
CREATE INDEX "claude_usage_user_idx" ON "claude_usage" USING btree ("user_id","created_at");