import { ApiError } from "../api.ts";
import {
  ANTHROPIC_KEY_ERRORS,
  DISCOVERY_ERRORS,
  NOTION_ERRORS,
  QUIZ_ERRORS,
  type Badge,
  type Domain,
  type GenerationFailure,
  type Level,
  type SheetKind,
} from "@lemmanade/shared";

/*
 * French display labels for the stable English keys of the data contract.
 * The only place where domain values become user-facing text.
 */

export const DOMAIN_LABELS: Record<Domain, string> = {
  "real-analysis": "analyse réelle",
  "linear-algebra": "algèbre linéaire",
  groups: "groupes",
  "rings-and-fields": "anneaux et corps",
  "number-theory": "arithmétique",
  topology: "topologie",
  "differential-calculus": "calcul différentiel",
  "complex-analysis": "analyse complexe",
  "measure-and-integration": "mesure et intégration",
  "functional-analysis": "analyse fonctionnelle",
  probability: "probabilités",
  combinatorics: "combinatoire",
  geometry: "géométrie",
  odes: "EDO",
  series: "séries",
};

export const LEVEL_LABELS: Record<Level, string> = { "L1-L2": "L1–L2", L3: "L3", M1: "M1" };

export const SHEET_KIND_LABELS: Record<SheetKind, string> = { course: "Fiche de cours", method: "Fiche méthode" };

export const BADGE_LABELS: Record<Badge, string> = {
  correct: "juste",
  partial: "partiel",
  incorrect: "faux",
  ungraded: "non corrigée",
  empty: "pas de réponse",
};

/** Why Claude could not prepare a quiz, shown on the failed row of the registry. */
export const GENERATION_FAILURE_LABELS: Record<GenerationFailure, string> = {
  key_rejected: "Anthropic a refusé ta clé API : remplace-la dans les paramètres.",
  insufficient_credit:
    "Ta clé est valide, mais ton compte API Anthropic n'a pas de crédit. L'API se paie à part de l'abonnement Claude (Pro, Max).",
  unavailable: "Anthropic était indisponible ou saturé. Réessaie dans un moment.",
  refused: "Claude a refusé de générer ce quiz.",
  unverified: "Aucune question n'a passé la vérification indépendante, même après plusieurs essais.",
  interrupted: "La génération a été interrompue (redémarrage du serveur).",
  internal: "Erreur inattendue pendant la génération.",
};

/** Why a correction failed: the same reasons as a generation, said for a correction. */
export const GRADING_FAILURE_LABELS: Record<GenerationFailure, string> = {
  ...GENERATION_FAILURE_LABELS,
  refused: "Claude a refusé de corriger cette réponse.",
  unverified: "La correction n'a pas pu aboutir.",
  interrupted: "La correction a été interrompue (redémarrage du serveur).",
  internal: "Erreur inattendue pendant la correction.",
};

/** French message for an API error code (AUTH_ERRORS in apps/api/src/auth.ts, the others in shared). */
export function apiErrorMessage(code: string | undefined, status: number): string {
  switch (code) {
    case ANTHROPIC_KEY_ERRORS.invalidFormat:
      return "Ce n'est pas une clé API Anthropic : elle commence par « sk-ant- ».";
    case ANTHROPIC_KEY_ERRORS.rejected:
      return "Anthropic a refusé cette clé : vérifie qu'elle est active et complète.";
    case ANTHROPIC_KEY_ERRORS.unavailable:
      return "Impossible de vérifier la clé auprès d'Anthropic pour l'instant. Rien n'a été enregistré : réessaie dans un moment.";
    case QUIZ_ERRORS.keyRequired:
      return "Ajoute d'abord ta clé API Anthropic dans les paramètres.";
    case QUIZ_ERRORS.generationInProgress:
      return "Claude prépare déjà un quiz : attends qu'il soit prêt.";
    case QUIZ_ERRORS.notFound:
      return "Ce quiz n'existe plus.";
    case DISCOVERY_ERRORS.notFound:
      return "Cette question n'existe plus.";
    case NOTION_ERRORS.notFound:
      return "Cette notion n'existe pas.";
    case QUIZ_ERRORS.notReady:
      return "Ce quiz n'a pas (encore) de questions.";
    case QUIZ_ERRORS.invalidAnswer:
      return "Ta réponse est vide, ou trop longue (20 000 caractères au plus).";
    case QUIZ_ERRORS.answerRequired:
      return "Enregistre d'abord ta réponse.";
    case QUIZ_ERRORS.alreadyGraded:
      return "Cette réponse est déjà corrigée : modifie-la pour une nouvelle correction.";
    case QUIZ_ERRORS.gradingInProgress:
      return "Claude corrige déjà cette réponse.";
    case QUIZ_ERRORS.notRemovable:
      return "Seul un quiz en échec peut être retiré.";
    case "authentication_required":
    case "invalid_token":
      return "Ta session a expiré : reconnecte-toi.";
    case "unknown_account":
      return "Ce compte n'existe plus.";
    default:
      return `Erreur inattendue (HTTP ${status}).`;
  }
}

/** French message for any failure of an API call: its error code when the API sent one. */
export function errorMessage(err: unknown): string {
  return err instanceof ApiError ? apiErrorMessage(err.code, err.status) : "Réponse inattendue du serveur.";
}
