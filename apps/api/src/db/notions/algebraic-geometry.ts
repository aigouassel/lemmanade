import { inDomain } from "./define.ts";

export const ALGEBRAIC_GEOMETRY = inDomain("algebraic-geometry", [
  { slug: "affine-varieties-zariski", level: "M2", title: "Variétés affines et topologie de Zariski", prerequisites: ["noetherian-rings", "topological-spaces"] },
  { slug: "hilbert-nullstellensatz", level: "M2", title: "Nullstellensatz de Hilbert", prerequisites: ["affine-varieties-zariski", "algebraic-elements"] },
  { slug: "projective-varieties", level: "M2", title: "Variétés projectives", prerequisites: ["affine-varieties-zariski", "projective-spaces"] },
  { slug: "plane-curves-bezout", level: "M2", title: "Courbes algébriques planes et théorème de Bézout", prerequisites: ["projective-varieties", "symmetric-polynomials"] },
  { slug: "elliptic-curves-group-law", level: "M2", title: "Courbes elliptiques et loi de groupe", prerequisites: ["plane-curves-bezout"] },
]);
