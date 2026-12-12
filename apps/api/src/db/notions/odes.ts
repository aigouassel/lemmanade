import { inDomain } from "./define.ts";

export const ODES = inDomain("odes", [
  { slug: "first-order-linear-odes", level: "L1-L2", title: "Équations différentielles linéaires du premier ordre", prerequisites: ["usual-functions", "integration-techniques"] },
  { slug: "variation-of-constants", level: "L1-L2", title: "Méthode de variation de la constante", prerequisites: ["first-order-linear-odes"] },
  { slug: "separable-equations", level: "L1-L2", title: "Équations à variables séparables", prerequisites: ["integration-techniques"] },
  { slug: "second-order-constant-coefficients", level: "L1-L2", title: "Équations linéaires du second ordre à coefficients constants", prerequisites: ["first-order-linear-odes", "complex-numbers"] },
  { slug: "functional-equations-to-odes", level: "L1-L2", title: "Équations fonctionnelles ramenées à une équation différentielle", prerequisites: ["second-order-constant-coefficients"] },
  { slug: "euler-method", level: "L1-L2", title: "Méthode d'Euler", prerequisites: ["first-order-linear-odes"] },
  { slug: "gronwall-lemma", level: "L3", title: "Lemme de Grönwall", prerequisites: ["first-order-linear-odes"] },
  { slug: "cauchy-lipschitz", level: "L3", title: "Théorème de Cauchy-Lipschitz", prerequisites: ["banach-fixed-point", "gronwall-lemma"] },
  { slug: "maximal-solutions", level: "L3", title: "Solutions maximales et sortie de tout compact", prerequisites: ["cauchy-lipschitz"] },
  { slug: "linear-differential-systems", level: "L3", title: "Systèmes différentiels linéaires", prerequisites: ["matrix-exponential", "second-order-constant-coefficients"] },
  { slug: "wronskian", level: "L3", title: "Wronskien", prerequisites: ["second-order-constant-coefficients", "determinant"] },
  { slug: "second-order-variable-coefficients", level: "L3", title: "Équations linéaires d'ordre 2 à coefficients variables", prerequisites: ["wronskian", "variation-of-constants"] },
  { slug: "power-series-solutions", level: "L3", title: "Solutions développables en série entière", prerequisites: ["power-series-expansion", "second-order-variable-coefficients"] },
  { slug: "autonomous-systems", level: "L3", title: "Systèmes autonomes et portraits de phase", prerequisites: ["maximal-solutions"] },
  { slug: "peano-theorem", level: "M1", title: "Théorème de Cauchy-Peano : existence sans unicité", prerequisites: ["cauchy-lipschitz", "arzela-ascoli"] },
  { slug: "lyapunov-stability", level: "M1", title: "Stabilité des équilibres (linéarisation, Lyapunov)", prerequisites: ["autonomous-systems", "linear-differential-systems"] },
  { slug: "sturm-liouville", level: "M1", title: "Problèmes aux limites de Sturm-Liouville", prerequisites: ["second-order-variable-coefficients", "hilbert-spaces"] },
]);
