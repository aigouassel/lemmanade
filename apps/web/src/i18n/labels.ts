import type { Badge, Domain } from "@lemmanade/shared";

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

export const BADGE_LABELS: Record<Badge, string> = {
  correct: "juste",
  partial: "partiel",
  incorrect: "faux",
  ungraded: "non corrigée",
  empty: "pas de réponse",
};

/** French message for an API error code (see AUTH_ERRORS in apps/api/src/auth.ts). */
export function apiErrorMessage(code: string | undefined, status: number): string {
  switch (code) {
    case "authentication_required":
    case "invalid_token":
      return "Ta session a expiré : reconnecte-toi.";
    case "unknown_account":
      return "Ce compte n'existe plus.";
    default:
      return `Erreur inattendue (HTTP ${status}).`;
  }
}
