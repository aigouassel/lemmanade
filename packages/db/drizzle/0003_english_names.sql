-- Rename the whole schema from French to English (codebase convention).
-- Pure renames: no data is copied or lost, and existing rows keep their values
-- (enum labels are renamed in place).

-- Enums
ALTER TYPE "niveau" RENAME TO "level";--> statement-breakpoint
ALTER TYPE "portee" RENAME TO "scope";--> statement-breakpoint
ALTER TYPE "scope" RENAME VALUE 'sujet' TO 'topic';--> statement-breakpoint
ALTER TYPE "statut" RENAME TO "grade";--> statement-breakpoint
ALTER TYPE "grade" RENAME VALUE 'juste' TO 'correct';--> statement-breakpoint
ALTER TYPE "grade" RENAME VALUE 'partiel' TO 'partial';--> statement-breakpoint
ALTER TYPE "grade" RENAME VALUE 'faux' TO 'incorrect';--> statement-breakpoint
ALTER TYPE "domaine" RENAME TO "domain";--> statement-breakpoint
ALTER TYPE "domain" RENAME VALUE 'analyse réelle' TO 'real-analysis';--> statement-breakpoint
ALTER TYPE "domain" RENAME VALUE 'algèbre linéaire' TO 'linear-algebra';--> statement-breakpoint
ALTER TYPE "domain" RENAME VALUE 'groupes' TO 'groups';--> statement-breakpoint
ALTER TYPE "domain" RENAME VALUE 'anneaux et corps' TO 'rings-and-fields';--> statement-breakpoint
ALTER TYPE "domain" RENAME VALUE 'arithmétique' TO 'number-theory';--> statement-breakpoint
ALTER TYPE "domain" RENAME VALUE 'topologie' TO 'topology';--> statement-breakpoint
ALTER TYPE "domain" RENAME VALUE 'calcul différentiel' TO 'differential-calculus';--> statement-breakpoint
ALTER TYPE "domain" RENAME VALUE 'analyse complexe' TO 'complex-analysis';--> statement-breakpoint
ALTER TYPE "domain" RENAME VALUE 'mesure et intégration' TO 'measure-and-integration';--> statement-breakpoint
ALTER TYPE "domain" RENAME VALUE 'analyse fonctionnelle' TO 'functional-analysis';--> statement-breakpoint
ALTER TYPE "domain" RENAME VALUE 'probabilités' TO 'probability';--> statement-breakpoint
ALTER TYPE "domain" RENAME VALUE 'combinatoire' TO 'combinatorics';--> statement-breakpoint
ALTER TYPE "domain" RENAME VALUE 'géométrie' TO 'geometry';--> statement-breakpoint
ALTER TYPE "domain" RENAME VALUE 'EDO' TO 'odes';--> statement-breakpoint
ALTER TYPE "domain" RENAME VALUE 'séries' TO 'series';--> statement-breakpoint

-- user_profile (was utilisateur)
ALTER TABLE "utilisateur" RENAME TO "user_profile";--> statement-breakpoint
ALTER TABLE "user_profile" RENAME COLUMN "cree_le" TO "created_at";--> statement-breakpoint
ALTER TABLE "user_profile" RENAME CONSTRAINT "utilisateur_pkey" TO "user_profile_pkey";--> statement-breakpoint
ALTER TABLE "user_profile" RENAME CONSTRAINT "utilisateur_id_neon_auth_user_fk" TO "user_profile_id_neon_auth_user_fk";--> statement-breakpoint

-- quiz
ALTER TABLE "quiz" RENAME COLUMN "utilisateur_id" TO "user_id";--> statement-breakpoint
ALTER TABLE "quiz" RENAME COLUMN "cree_le" TO "created_at";--> statement-breakpoint
ALTER TABLE "quiz" RENAME CONSTRAINT "quiz_utilisateur_id_utilisateur_id_fk" TO "quiz_user_id_user_profile_id_fk";--> statement-breakpoint
ALTER INDEX "quiz_utilisateur_date_idx" RENAME TO "quiz_user_date_idx";--> statement-breakpoint

-- question
ALTER TABLE "question" RENAME COLUMN "numero" TO "position";--> statement-breakpoint
ALTER TABLE "question" RENAME COLUMN "domaine" TO "domain";--> statement-breakpoint
ALTER TABLE "question" RENAME COLUMN "niveau" TO "level";--> statement-breakpoint
ALTER TABLE "question" RENAME COLUMN "enonce" TO "statement";--> statement-breakpoint
ALTER TABLE "question" RENAME COLUMN "reponse" TO "solution";--> statement-breakpoint
ALTER TABLE "question" RENAME COLUMN "explication" TO "explanation";--> statement-breakpoint
ALTER TABLE "question" RENAME CONSTRAINT "question_quiz_id_numero_pk" TO "question_quiz_id_position_pk";--> statement-breakpoint
ALTER TABLE "question" RENAME CONSTRAINT "question_numero_check" TO "question_position_check";--> statement-breakpoint

-- reference
ALTER TABLE "reference" RENAME COLUMN "numero" TO "position";--> statement-breakpoint
ALTER TABLE "reference" RENAME COLUMN "titre" TO "title";--> statement-breakpoint
ALTER TABLE "reference" RENAME COLUMN "portee" TO "scope";--> statement-breakpoint
ALTER TABLE "reference" RENAME CONSTRAINT "reference_quiz_id_numero_question_quiz_id_numero_fk" TO "reference_quiz_id_position_question_quiz_id_position_fk";--> statement-breakpoint

-- answer (was reponse)
ALTER TABLE "reponse" RENAME TO "answer";--> statement-breakpoint
ALTER TABLE "answer" RENAME COLUMN "numero" TO "position";--> statement-breakpoint
ALTER TABLE "answer" RENAME COLUMN "texte" TO "content";--> statement-breakpoint
ALTER TABLE "answer" RENAME COLUMN "statut" TO "grade";--> statement-breakpoint
ALTER TABLE "answer" RENAME COLUMN "correction" TO "feedback";--> statement-breakpoint
ALTER TABLE "answer" RENAME COLUMN "corrige_le" TO "graded_at";--> statement-breakpoint
ALTER TABLE "answer" RENAME COLUMN "mis_a_jour" TO "updated_at";--> statement-breakpoint
ALTER TABLE "answer" RENAME CONSTRAINT "reponse_quiz_id_numero_pk" TO "answer_quiz_id_position_pk";--> statement-breakpoint
ALTER TABLE "answer" RENAME CONSTRAINT "reponse_quiz_id_numero_question_quiz_id_numero_fk" TO "answer_quiz_id_position_question_quiz_id_position_fk";--> statement-breakpoint
-- A check constraint's body follows column renames automatically; only its name changes.
ALTER TABLE "answer" RENAME CONSTRAINT "reponse_correction_complete_check" TO "answer_grading_complete_check";
