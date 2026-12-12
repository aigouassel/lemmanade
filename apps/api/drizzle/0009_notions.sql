CREATE TYPE "public"."notion_link_kind" AS ENUM('prerequisite', 'related');--> statement-breakpoint
CREATE TABLE "notion" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"slug" text NOT NULL,
	"domain" "domain" NOT NULL,
	"level" "level" NOT NULL,
	"title" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "notion_slug_check" CHECK ("notion"."slug" ~ '^[a-z0-9]+(-[a-z0-9]+)*$')
);
--> statement-breakpoint
CREATE TABLE "notion_link" (
	"from_notion_id" uuid NOT NULL,
	"to_notion_id" uuid NOT NULL,
	"kind" "notion_link_kind" NOT NULL,
	CONSTRAINT "notion_link_from_notion_id_to_notion_id_pk" PRIMARY KEY("from_notion_id","to_notion_id"),
	CONSTRAINT "notion_link_not_self_check" CHECK ("notion_link"."from_notion_id" <> "notion_link"."to_notion_id")
);
--> statement-breakpoint
CREATE TABLE "question_notion" (
	"question_id" uuid NOT NULL,
	"notion_id" uuid NOT NULL,
	CONSTRAINT "question_notion_question_id_notion_id_pk" PRIMARY KEY("question_id","notion_id")
);
--> statement-breakpoint
ALTER TABLE "notion_link" ADD CONSTRAINT "notion_link_from_notion_id_notion_id_fk" FOREIGN KEY ("from_notion_id") REFERENCES "public"."notion"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "notion_link" ADD CONSTRAINT "notion_link_to_notion_id_notion_id_fk" FOREIGN KEY ("to_notion_id") REFERENCES "public"."notion"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "question_notion" ADD CONSTRAINT "question_notion_question_id_question_id_fk" FOREIGN KEY ("question_id") REFERENCES "public"."question"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "question_notion" ADD CONSTRAINT "question_notion_notion_id_notion_id_fk" FOREIGN KEY ("notion_id") REFERENCES "public"."notion"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "notion_slug_idx" ON "notion" USING btree ("slug");--> statement-breakpoint
CREATE INDEX "notion_domain_level_idx" ON "notion" USING btree ("domain","level");--> statement-breakpoint
CREATE INDEX "notion_link_to_idx" ON "notion_link" USING btree ("to_notion_id");--> statement-breakpoint
CREATE INDEX "question_notion_notion_idx" ON "question_notion" USING btree ("notion_id");