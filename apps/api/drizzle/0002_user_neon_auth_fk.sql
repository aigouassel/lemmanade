-- Link the app-side profile to the Neon Auth identity.
-- Prerequisite: Neon Auth provisioned on the branch (the neon_auth schema must exist).
--
-- Profiles without a matching Neon Auth account (e.g. the former seed user
-- dev@lemmanade.local) are deleted; the cascade removes their quizzes and answers.
DELETE FROM "utilisateur" u
WHERE NOT EXISTS (SELECT 1 FROM "neon_auth"."user" a WHERE a."id" = u."id");
--> statement-breakpoint
ALTER TABLE "utilisateur"
  ADD CONSTRAINT "utilisateur_id_neon_auth_user_fk"
  FOREIGN KEY ("id") REFERENCES "neon_auth"."user"("id") ON DELETE CASCADE;
