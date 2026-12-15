CREATE TABLE "student" (
	"id" uuid PRIMARY KEY NOT NULL,
	"level" "level",
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "student" ADD CONSTRAINT "student_id_user_profile_id_fk" FOREIGN KEY ("id") REFERENCES "public"."user_profile"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
-- Every profile is a student: those created before this table are enrolled here, without a level.
INSERT INTO "student" ("id") SELECT "id" FROM "user_profile" ON CONFLICT DO NOTHING;
