CREATE TABLE "exercise_draw" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"notion_id" uuid NOT NULL,
	"status" "quiz_status" DEFAULT 'generating' NOT NULL,
	"failure" "generation_failure",
	"question_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "exercise_draw_failure_check" CHECK (("exercise_draw"."status" = 'failed') = ("exercise_draw"."failure" is not null)),
	CONSTRAINT "exercise_draw_ready_check" CHECK ("exercise_draw"."status" <> 'ready' or "exercise_draw"."question_id" is not null)
);
--> statement-breakpoint
ALTER TABLE "claude_usage" ADD COLUMN "draw_id" uuid;--> statement-breakpoint
ALTER TABLE "exercise_draw" ADD CONSTRAINT "exercise_draw_user_id_user_profile_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user_profile"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "exercise_draw" ADD CONSTRAINT "exercise_draw_notion_id_notion_id_fk" FOREIGN KEY ("notion_id") REFERENCES "public"."notion"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "exercise_draw" ADD CONSTRAINT "exercise_draw_question_id_question_id_fk" FOREIGN KEY ("question_id") REFERENCES "public"."question"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "exercise_draw_user_idx" ON "exercise_draw" USING btree ("user_id","created_at" DESC NULLS LAST);--> statement-breakpoint
CREATE INDEX "exercise_draw_question_idx" ON "exercise_draw" USING btree ("question_id");--> statement-breakpoint
CREATE UNIQUE INDEX "exercise_draw_one_generating_per_user_idx" ON "exercise_draw" USING btree ("user_id") WHERE "exercise_draw"."status" = 'generating';--> statement-breakpoint
ALTER TABLE "claude_usage" ADD CONSTRAINT "claude_usage_draw_id_exercise_draw_id_fk" FOREIGN KEY ("draw_id") REFERENCES "public"."exercise_draw"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "claude_usage_draw_idx" ON "claude_usage" USING btree ("draw_id");