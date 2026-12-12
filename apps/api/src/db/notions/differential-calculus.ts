import { inDomain } from "./define.ts";

export const DIFFERENTIAL_CALCULUS = inDomain("differential-calculus", [
  { slug: "multivariable-continuity", level: "L1-L2", title: "Fonctions de plusieurs variables : limites et continuité", prerequisites: ["normed-spaces", "real-continuity"] },
  { slug: "polar-coordinates", level: "L1-L2", title: "Coordonnées polaires", prerequisites: ["multivariable-continuity"] },
  { slug: "partial-derivatives", level: "L1-L2", title: "Dérivées partielles", prerequisites: ["multivariable-continuity", "differentiability"] },
  { slug: "schwarz-theorem", level: "L1-L2", title: "Théorème de Schwarz", prerequisites: ["partial-derivatives"] },
  { slug: "gradient", level: "L1-L2", title: "Gradient", prerequisites: ["partial-derivatives"] },
  { slug: "critical-points", level: "L1-L2", title: "Points critiques et extrema", prerequisites: ["gradient"] },
  { slug: "hessian", level: "L1-L2", title: "Matrice hessienne et conditions du second ordre", prerequisites: ["critical-points", "taylor-formulas", "schwarz-theorem"] },
  { slug: "differential-of-a-map", level: "L3", title: "Différentielle", prerequisites: ["partial-derivatives", "matrix-of-linear-map"] },
  { slug: "chain-rule", level: "L3", title: "Différentielle d'une composée", prerequisites: ["differential-of-a-map"] },
  { slug: "c1-functions", level: "L3", title: "Fonctions de classe C¹", prerequisites: ["differential-of-a-map"] },
  { slug: "differentials-of-matrix-maps", level: "L3", title: "Différentielles d'applications matricielles (carré, inverse, déterminant)", prerequisites: ["chain-rule", "determinant", "trace"] },
  { slug: "mean-value-inequality", level: "L3", title: "Inégalité des accroissements finis", prerequisites: ["differential-of-a-map", "rolle-mean-value"] },
  { slug: "second-differential", level: "L3", title: "Différentielle seconde et formule de Taylor", prerequisites: ["c1-functions", "taylor-formulas"], related: ["hessian"] },
  { slug: "inverse-function-theorem", level: "L3", title: "Théorème d'inversion locale", prerequisites: ["c1-functions", "banach-fixed-point"] },
  { slug: "implicit-function-theorem", level: "L3", title: "Théorème des fonctions implicites", prerequisites: ["inverse-function-theorem"] },
  { slug: "lagrange-multipliers", level: "L3", title: "Extrema liés et multiplicateurs de Lagrange", prerequisites: ["implicit-function-theorem", "critical-points"] },
  { slug: "convex-optimization", level: "L3", title: "Convexité et optimisation", prerequisites: ["hessian", "convex-functions"] },
  { slug: "submanifolds", level: "M1", title: "Sous-variétés de ℝⁿ", prerequisites: ["implicit-function-theorem"] },
  { slug: "differential-forms", level: "M1", title: "Formes différentielles et formule de Stokes", prerequisites: ["differential-of-a-map", "change-of-variables"] },
]);
