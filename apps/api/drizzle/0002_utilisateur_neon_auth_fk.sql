-- Rattache le profil applicatif à l'identité Neon Auth.
-- Prérequis : Neon Auth provisionné sur la branche (le schéma neon_auth doit exister).
--
-- Les profils sans compte Neon Auth correspondant (ex. l'ancien utilisateur de seed
-- dev@lemmanade.local) sont supprimés ; la cascade emporte leurs quiz et réponses.
DELETE FROM "utilisateur" u
WHERE NOT EXISTS (SELECT 1 FROM "neon_auth"."user" a WHERE a."id" = u."id");
--> statement-breakpoint
ALTER TABLE "utilisateur"
  ADD CONSTRAINT "utilisateur_id_neon_auth_user_fk"
  FOREIGN KEY ("id") REFERENCES "neon_auth"."user"("id") ON DELETE CASCADE;
