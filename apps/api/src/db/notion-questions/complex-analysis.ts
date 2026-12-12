import { wp } from "../references.ts";
import type { NotionQuestion } from "./define.ts";

const r = String.raw;

export const COMPLEX_ANALYSIS_QUESTIONS: NotionQuestion[] = [
  // ── cauchy-integral-formula ──
  {
    notions: ["cauchy-integral-formula"],
    level: "L3",
    domain: "complex-analysis",
    statement: r`Calculer $\displaystyle\int_{|z| = 1} \frac{e^{2z}}{z^4}\,dz$, le cercle étant parcouru une fois dans le sens direct.`,
    solution: r`$\dfrac{8i\pi}{3}$`,
    explanation: r`Formule de Cauchy pour les dérivées avec $f(z) = e^{2z}$, entière, $a = 0$ et $n = 3$ : l'intégrale vaut $\frac{2i\pi}{3!} f'''(0) = \frac{2i\pi}{6} \cdot 8 = \frac{8i\pi}{3}$.`,
    references: [
      wp("Formule intégrale de Cauchy", "topic", "L'énoncé de la formule, et sa généralisation aux dérivées successives avec le facteur $n!$."),
    ],
  },
  {
    notions: ["cauchy-integral-formula"],
    level: "L3",
    domain: "complex-analysis",
    statement: r`Soit $f$ une fonction entière. Exprimer $\displaystyle\frac{1}{2\pi}\int_0^{2\pi} f(e^{it})\,e^{-it}\,dt$ à l'aide de $f$.`,
    solution: r`$f'(0)$`,
    explanation: r`Avec $z = e^{it}$, $dz = iz\,dt$ : l'intégrale vaut $\frac{1}{2\pi}\int_{|z| = 1} \frac{f(z)}{z}\,\frac{dz}{iz} = \frac{1}{2i\pi}\int_{|z| = 1} \frac{f(z)}{z^2}\,dz$, soit $f'(0)$ par la formule de Cauchy pour la dérivée première. C'est le coefficient $a_1$ du développement de $f$ en série entière.`,
    references: [
      wp("Formule intégrale de Cauchy", "topic", "La formule de Cauchy pour les dérivées, qui exprime $f^{(n)}(a)$ comme une intégrale sur un cercle."),
      wp("Fonction analytique", "question", "Une fonction entière est développable en série entière, et ses coefficients s'expriment par les formules de Cauchy."),
    ],
  },
  // ── residue-theorem ──
  {
    notions: ["residue-theorem", "laurent-series"],
    level: "L3",
    domain: "complex-analysis",
    statement: r`Calculer le résidu en $0$ de $f(z) = \dfrac{1}{z^2 \sin z}$.`,
    solution: r`$\dfrac{1}{6}$`,
    explanation: r`$0$ est un pôle triple. Avec $\sin z = z\left(1 - \frac{z^2}{6} + O(z^4)\right)$, on a $\frac{1}{\sin z} = \frac{1}{z}\left(1 + \frac{z^2}{6} + O(z^4)\right)$, donc $f(z) = \frac{1}{z^3} + \frac{1}{6z} + O(z)$. Le coefficient de $z^{-1}$ est $\frac{1}{6}$.`,
    references: [
      wp("Résidu (analyse complexe)", "topic", "Définition du résidu comme coefficient de $(z - a)^{-1}$ du développement de Laurent, et méthodes de calcul."),
      wp("Série de Laurent", "question", "Le développement d'une fonction holomorphe sur un disque épointé, dont on lit ici le coefficient d'indice $-1$."),
    ],
  },
  {
    notions: ["residue-theorem"],
    level: "L3",
    domain: "complex-analysis",
    statement: r`Calculer $\displaystyle\int_{|z| = 1} \frac{e^z}{z^2(z - 2)}\,dz$, le cercle étant parcouru une fois dans le sens direct.`,
    solution: r`$-\dfrac{3i\pi}{2}$`,
    explanation: r`Seule la singularité $0$ (pôle double) est dans le disque ; $2$ est à l'extérieur. $\mathrm{Res}(f, 0) = \frac{d}{dz}\left[\frac{e^z}{z - 2}\right]_{z = 0} = \left[\frac{e^z(z - 3)}{(z - 2)^2}\right]_{z = 0} = -\frac{3}{4}$. Le théorème des résidus donne $2i\pi \cdot \left(-\frac{3}{4}\right) = -\frac{3i\pi}{2}$.`,
    references: [
      wp("Théorème des résidus", "topic", "L'énoncé du théorème et son usage pour calculer des intégrales sur un lacet."),
      wp("Résidu (analyse complexe)", "question", "La formule du résidu en un pôle d'ordre $m$, par dérivation de $(z - a)^m f(z)$."),
    ],
  },
  // ── rouche-theorem ──
  {
    notions: ["rouche-theorem"],
    level: "M1",
    domain: "complex-analysis",
    statement: r`Combien de zéros, comptés avec multiplicité, le polynôme $2z^5 - 6z^2 + z + 1$ a-t-il dans le disque ouvert $|z| < 1$ ?`,
    solution: r`$2$`,
    explanation: r`Sur $|z| = 1$ : $|-6z^2| = 6$ et $|2z^5 + z + 1| \le 2 + 1 + 1 = 4 < 6$. Par le théorème de Rouché, le polynôme a autant de zéros que $-6z^2$ dans le disque, soit $2$.`,
    references: [
      wp("Théorème de Rouché", "topic", "L'énoncé du théorème et son application au dénombrement des racines d'un polynôme dans un disque."),
    ],
  },
  {
    notions: ["rouche-theorem"],
    level: "M1",
    domain: "complex-analysis",
    statement: r`Combien de solutions l'équation $e^z = 4z^3$ a-t-elle dans le disque ouvert $|z| < 1$ ?`,
    solution: r`$3$ (distinctes).`,
    explanation: r`Sur $|z| = 1$ : $|e^z| = e^{\operatorname{Re} z} \le e < 4 = |4z^3|$. Par le théorème de Rouché, $4z^3 - e^z$ a autant de zéros que $4z^3$ dans le disque, soit $3$ comptés avec multiplicité. Ils sont simples : un zéro double vérifierait aussi $e^z = 12z^2$, d'où $4z^3 = 12z^2$, soit $z = 0$ ou $z = 3$, qui ne sont pas solutions dans le disque.`,
    references: [
      wp("Théorème de Rouché", "topic", "L'énoncé du théorème, qui s'applique à des fonctions holomorphes quelconques, pas seulement à des polynômes."),
      wp("Principe de l'argument", "question", "Le résultat dont découle le théorème de Rouché : le nombre de zéros comme intégrale de $f'/f$ sur le bord."),
    ],
  },
];
