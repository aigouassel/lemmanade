import { inDomain } from "./define.ts";

export const STOCHASTIC_CALCULUS = inDomain("stochastic-calculus", [
  { slug: "ito-integral", level: "M2", title: "Intégrale stochastique d'Itô", prerequisites: ["brownian-motion", "continuous-time-martingales"] },
  { slug: "ito-formula", level: "M2", title: "Formule d'Itô", prerequisites: ["ito-integral"] },
  { slug: "stochastic-differential-equations", level: "M2", title: "Équations différentielles stochastiques", prerequisites: ["ito-formula", "cauchy-lipschitz"] },
  { slug: "girsanov-theorem", level: "M2", title: "Théorème de Girsanov", prerequisites: ["ito-formula", "radon-nikodym"] },
  { slug: "feynman-kac-formula", level: "M2", title: "Formule de Feynman-Kac", prerequisites: ["stochastic-differential-equations", "heat-equation"] },
]);
