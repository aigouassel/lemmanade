ALTER TABLE "utilisateur" DROP CONSTRAINT "utilisateur_email_unique";--> statement-breakpoint
ALTER TABLE "utilisateur" ALTER COLUMN "id" DROP DEFAULT;--> statement-breakpoint
ALTER TABLE "utilisateur" DROP COLUMN "email";