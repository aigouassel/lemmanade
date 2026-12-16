ALTER TABLE "sheet" DROP CONSTRAINT "sheet_owner_id_user_profile_id_fk";
--> statement-breakpoint
DROP INDEX "sheet_owner_idx";--> statement-breakpoint
DROP INDEX "sheet_bank_notion_kind_idx";--> statement-breakpoint
CREATE UNIQUE INDEX "sheet_notion_kind_idx" ON "sheet" USING btree ("notion_id","kind");--> statement-breakpoint
ALTER TABLE "sheet" DROP COLUMN "owner_id";