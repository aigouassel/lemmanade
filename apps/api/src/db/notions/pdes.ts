import { inDomain } from "./define.ts";

export const PDES = inDomain("pdes", [
  { slug: "transport-equation", level: "M2", title: "Équation de transport et méthode des caractéristiques", prerequisites: ["cauchy-lipschitz", "chain-rule"] },
  { slug: "heat-equation", level: "M2", title: "Équation de la chaleur", prerequisites: ["fourier-transform", "convolution"], related: ["fourier-series"] },
  { slug: "wave-equation", level: "M2", title: "Équation des ondes", prerequisites: ["fourier-transform", "distributional-derivatives"] },
  { slug: "harmonic-functions-laplace", level: "M2", title: "Fonctions harmoniques et équation de Laplace", prerequisites: ["second-differential", "distributional-derivatives"] },
  { slug: "pde-fundamental-solutions", level: "M2", title: "Solutions fondamentales des EDP linéaires", prerequisites: ["tempered-distributions", "harmonic-functions-laplace"] },
  { slug: "elliptic-variational-problems", level: "M2", title: "Problèmes elliptiques : formulation variationnelle", prerequisites: ["lax-milgram", "sobolev-spaces", "distributional-derivatives"] },
]);
