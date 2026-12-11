CREATE TYPE "public"."domaine" AS ENUM('analyse réelle', 'algèbre linéaire', 'groupes', 'anneaux et corps', 'arithmétique', 'topologie', 'calcul différentiel', 'analyse complexe', 'mesure et intégration', 'analyse fonctionnelle', 'probabilités', 'combinatoire', 'géométrie', 'EDO', 'séries');--> statement-breakpoint
CREATE TYPE "public"."niveau" AS ENUM('L1-L2', 'L3', 'M1');--> statement-breakpoint
CREATE TYPE "public"."portee" AS ENUM('sujet', 'question');--> statement-breakpoint
CREATE TYPE "public"."statut" AS ENUM('juste', 'partiel', 'faux');--> statement-breakpoint
CREATE TABLE "question" (
	"quiz_id" uuid NOT NULL,
	"numero" smallint NOT NULL,
	"domaine" "domaine" NOT NULL,
	"niveau" "niveau" NOT NULL,
	"enonce" text NOT NULL,
	"reponse" text NOT NULL,
	"explication" text NOT NULL,
	CONSTRAINT "question_quiz_id_numero_pk" PRIMARY KEY("quiz_id","numero"),
	CONSTRAINT "question_numero_check" CHECK ("question"."numero" between 1 and 3)
);
--> statement-breakpoint
CREATE TABLE "quiz" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"utilisateur_id" uuid NOT NULL,
	"date" date NOT NULL,
	"cree_le" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "reference" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"quiz_id" uuid NOT NULL,
	"numero" smallint NOT NULL,
	"titre" text NOT NULL,
	"url" text NOT NULL,
	"source" text NOT NULL,
	"portee" "portee" NOT NULL,
	"note" text
);
--> statement-breakpoint
CREATE TABLE "reponse" (
	"quiz_id" uuid NOT NULL,
	"numero" smallint NOT NULL,
	"texte" text NOT NULL,
	"statut" "statut",
	"verdict" text,
	"correction" text,
	"corrige_le" timestamp with time zone,
	"mis_a_jour" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "reponse_quiz_id_numero_pk" PRIMARY KEY("quiz_id","numero"),
	CONSTRAINT "reponse_correction_complete_check" CHECK (("reponse"."statut" is null and "reponse"."verdict" is null and "reponse"."correction" is null and "reponse"."corrige_le" is null)
       or ("reponse"."statut" is not null and "reponse"."verdict" is not null and "reponse"."correction" is not null and "reponse"."corrige_le" is not null))
);
--> statement-breakpoint
CREATE TABLE "utilisateur" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"email" text NOT NULL,
	"cree_le" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "utilisateur_email_unique" UNIQUE("email")
);
--> statement-breakpoint
ALTER TABLE "question" ADD CONSTRAINT "question_quiz_id_quiz_id_fk" FOREIGN KEY ("quiz_id") REFERENCES "public"."quiz"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "quiz" ADD CONSTRAINT "quiz_utilisateur_id_utilisateur_id_fk" FOREIGN KEY ("utilisateur_id") REFERENCES "public"."utilisateur"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "reference" ADD CONSTRAINT "reference_quiz_id_numero_question_quiz_id_numero_fk" FOREIGN KEY ("quiz_id","numero") REFERENCES "public"."question"("quiz_id","numero") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "reponse" ADD CONSTRAINT "reponse_quiz_id_numero_question_quiz_id_numero_fk" FOREIGN KEY ("quiz_id","numero") REFERENCES "public"."question"("quiz_id","numero") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "quiz_utilisateur_date_idx" ON "quiz" USING btree ("utilisateur_id","date" DESC NULLS LAST,"cree_le" DESC NULLS LAST);--> statement-breakpoint
CREATE INDEX "reference_question_idx" ON "reference" USING btree ("quiz_id","numero");