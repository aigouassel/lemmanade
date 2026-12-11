import { DOMAINES, NIVEAUX, PORTEES, STATUTS } from "@lemmanade/shared";
import { sql } from "drizzle-orm";
import {
  check,
  date,
  foreignKey,
  index,
  pgEnum,
  pgTable,
  primaryKey,
  smallint,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

/*
 * Les enums Postgres sont dérivés des tuples partagés (les mêmes qui construisent les schémas Zod) : une seule source de vérité.
 * Ajouter une valeur à `DOMAINES` dans @lemmanade/shared ⇒ `drizzle-kit generate` produit
 * le `ALTER TYPE … ADD VALUE` correspondant.
 */
export const niveauEnum = pgEnum("niveau", NIVEAUX);
export const domaineEnum = pgEnum("domaine", DOMAINES);
export const statutEnum = pgEnum("statut", STATUTS);
export const porteeEnum = pgEnum("portee", PORTEES);

const horodatage = (nom: string) => timestamp(nom, { withTimezone: true }).notNull().defaultNow();

/*
 * Profil applicatif d'un utilisateur. L'identité (email, nom, sessions) appartient à
 * Neon Auth, dans `neon_auth.user`, schéma géré par Neon : on ne le déclare pas ici pour que
 * drizzle-kit ne tente jamais de le créer ou de le modifier.
 * `id` = `neon_auth.user.id` (= claim `sub` du JWT). La clé étrangère est posée par la
 * migration SQL manuelle 0002_utilisateur_neon_auth_fk.sql.
 */
export const utilisateur = pgTable("utilisateur", {
  id: uuid("id").primaryKey(),
  creeLe: horodatage("cree_le"),
});

export const quiz = pgTable(
  "quiz",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    utilisateurId: uuid("utilisateur_id")
      .notNull()
      .references(() => utilisateur.id, { onDelete: "cascade" }),
    date: date("date", { mode: "string" }).notNull(),
    creeLe: horodatage("cree_le"),
  },
  // Le registre liste les quiz d'un utilisateur du plus récent au plus ancien.
  (t) => [index("quiz_utilisateur_date_idx").on(t.utilisateurId, t.date.desc(), t.creeLe.desc())],
);

export const question = pgTable(
  "question",
  {
    quizId: uuid("quiz_id")
      .notNull()
      .references(() => quiz.id, { onDelete: "cascade" }),
    numero: smallint("numero").notNull(),
    domaine: domaineEnum("domaine").notNull(),
    niveau: niveauEnum("niveau").notNull(),
    enonce: text("enonce").notNull(),
    reponse: text("reponse").notNull(),
    explication: text("explication").notNull(),
  },
  (t) => [
    primaryKey({ columns: [t.quizId, t.numero] }),
    check("question_numero_check", sql`${t.numero} between 1 and 3`),
  ],
);

export const reference = pgTable(
  "reference",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    quizId: uuid("quiz_id").notNull(),
    numero: smallint("numero").notNull(),
    titre: text("titre").notNull(),
    url: text("url").notNull(),
    source: text("source").notNull(),
    portee: porteeEnum("portee").notNull(),
    note: text("note"),
  },
  (t) => [
    foreignKey({ columns: [t.quizId, t.numero], foreignColumns: [question.quizId, question.numero] }).onDelete("cascade"),
    index("reference_question_idx").on(t.quizId, t.numero),
  ],
);

/*
 * Réponse de l'utilisateur à une question. L'utilisateur est implicite (celui du quiz).
 * Une réponse est soit non corrigée (statut, verdict, correction, corrige_le tous NULL),
 * soit corrigée (les quatre renseignés) : la contrainte rend tout état intermédiaire impossible.
 */
export const reponse = pgTable(
  "reponse",
  {
    quizId: uuid("quiz_id").notNull(),
    numero: smallint("numero").notNull(),
    texte: text("texte").notNull(),
    statut: statutEnum("statut"),
    verdict: text("verdict"),
    correction: text("correction"),
    corrigeLe: timestamp("corrige_le", { withTimezone: true }),
    misAJour: horodatage("mis_a_jour"),
  },
  (t) => [
    primaryKey({ columns: [t.quizId, t.numero] }),
    foreignKey({ columns: [t.quizId, t.numero], foreignColumns: [question.quizId, question.numero] }).onDelete("cascade"),
    check(
      "reponse_correction_complete_check",
      sql`(${t.statut} is null and ${t.verdict} is null and ${t.correction} is null and ${t.corrigeLe} is null)
       or (${t.statut} is not null and ${t.verdict} is not null and ${t.correction} is not null and ${t.corrigeLe} is not null)`,
    ),
  ],
);
