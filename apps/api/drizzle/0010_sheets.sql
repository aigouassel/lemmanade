CREATE TYPE "public"."sheet_kind" AS ENUM('course', 'method');--> statement-breakpoint
CREATE TABLE "sheet" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"notion_id" uuid NOT NULL,
	"kind" "sheet_kind" NOT NULL,
	"owner_id" uuid,
	"content" jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "sheet" ADD CONSTRAINT "sheet_notion_id_notion_id_fk" FOREIGN KEY ("notion_id") REFERENCES "public"."notion"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "sheet" ADD CONSTRAINT "sheet_owner_id_user_profile_id_fk" FOREIGN KEY ("owner_id") REFERENCES "public"."user_profile"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "sheet_notion_idx" ON "sheet" USING btree ("notion_id");--> statement-breakpoint
CREATE INDEX "sheet_owner_idx" ON "sheet" USING btree ("owner_id");--> statement-breakpoint
CREATE UNIQUE INDEX "sheet_bank_notion_kind_idx" ON "sheet" USING btree ("notion_id","kind") WHERE "sheet"."owner_id" is null;