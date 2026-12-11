import { z } from "zod";

/**
 * Contrat de données partagé entre l'API et le front.
 * Les noms de champs suivent le modèle de docs/petit-lemme.md.
 * Les champs texte sont du texte brut avec du LaTeX entre `$…$`.
 */

export const NIVEAUX = ["L1-L2", "L3", "M1"] as const;
export const Niveau = z.enum(NIVEAUX);
export type Niveau = z.infer<typeof Niveau>;

export const DOMAINES = [
  "analyse réelle",
  "algèbre linéaire",
  "groupes",
  "anneaux et corps",
  "arithmétique",
  "topologie",
  "calcul différentiel",
  "analyse complexe",
  "mesure et intégration",
  "analyse fonctionnelle",
  "probabilités",
  "combinatoire",
  "géométrie",
  "EDO",
  "séries",
] as const;
export const Domaine = z.enum(DOMAINES);
export type Domaine = z.infer<typeof Domaine>;

export const PORTEES = ["sujet", "question"] as const;

export const Reference = z.object({
  titre: z.string(),
  url: z.url(),
  source: z.string(),
  portee: z.enum(PORTEES),
  note: z.string().optional(),
});
export type Reference = z.infer<typeof Reference>;

export const Question = z.object({
  domaine: Domaine,
  niveau: Niveau,
  enonce: z.string(),
  reponse: z.string(),
  explication: z.string(),
  references: z.array(Reference),
});
export type Question = z.infer<typeof Question>;

/**
 * UUID. Petit Lemme utilisait `AAAA-MM-JJ`, mais la création à la demande et le multi-utilisateur
 * rendent les collisions probables : la date vit dans son propre champ.
 */
export const QuizId = z.uuid();

export const Quiz = z.object({
  id: QuizId,
  date: z.iso.date(),
  creeLe: z.iso.datetime(),
  questions: z.array(Question).length(3),
});
export type Quiz = z.infer<typeof Quiz>;

/** Statut d'une réponse côté carnet : corrigée (3 verdicts), en attente, ou absente. */
export const STATUTS = ["juste", "partiel", "faux"] as const;
export const Statut = z.enum(STATUTS);
export type Statut = z.infer<typeof Statut>;
export type Pastille = Statut | "non-corrigee" | "vide";

/** Vue résumée d'un quiz pour la liste de la page d'accueil. */
export const QuizResume = z.object({
  id: QuizId,
  date: z.iso.date(),
  domaines: z.array(Domaine).length(3),
  pastilles: z.array(z.enum(["juste", "partiel", "faux", "non-corrigee", "vide"])).length(3),
});
export type QuizResume = z.infer<typeof QuizResume>;

const POIDS: Record<Pastille, number> = {
  juste: 1,
  partiel: 0.5,
  faux: 0,
  "non-corrigee": 0,
  vide: 0,
};

/** Score sur 3 (partiel = 0,5), comme défini dans le registre. */
export function score(pastilles: readonly Pastille[]): number {
  return pastilles.reduce((total, p) => total + POIDS[p], 0);
}
