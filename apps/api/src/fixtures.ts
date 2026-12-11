import type { QuizResume } from "@lemmanade/shared";

/** Données factices en attendant la base et la génération par Claude. */
export const quizFactices: QuizResume[] = [
  {
    id: "2026-12-10",
    date: "2026-12-10",
    domaines: ["séries", "groupes", "analyse fonctionnelle"],
    pastilles: ["juste", "partiel", "non-corrigee"],
  },
  {
    id: "2026-12-09",
    date: "2026-12-09",
    domaines: ["arithmétique", "topologie", "probabilités"],
    pastilles: ["juste", "juste", "faux"],
  },
  {
    id: "2026-12-08",
    date: "2026-12-08",
    domaines: ["algèbre linéaire", "analyse complexe", "mesure et intégration"],
    pastilles: ["partiel", "vide", "vide"],
  },
];
