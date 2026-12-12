import { wp } from "../references.ts";
import type { NotionQuestion } from "./define.ts";

const r = String.raw;

export const NUMBER_THEORY_QUESTIONS: NotionQuestion[] = [
  {
    level: "L1-L2",
    domain: "number-theory",
    notions: ["gcd-bezout"],
    statement: r`Quel est le plus petit entier strictement positif qui s'écrit $391u + 299v$ avec $u, v \in \mathbb{Z}$ ?`,
    solution: r`$23$`,
    explanation: r`Par le théorème de Bézout, $391\mathbb{Z} + 299\mathbb{Z} = (391 \wedge 299)\mathbb{Z}$ : la réponse est le PGCD. L'algorithme d'Euclide donne $391 = 299 + 92$, $299 = 3 \times 92 + 23$, $92 = 4 \times 23$, donc $391 \wedge 299 = 23$ (en effet $391 = 17 \times 23$ et $299 = 13 \times 23$).`,
    references: [
      wp("Théorème de Bachet-Bézout", "topic", "L'identité de Bézout et la description de $a\\mathbb{Z} + b\\mathbb{Z}$ comme l'ensemble des multiples du PGCD."),
      wp("Algorithme d'Euclide", "topic", "Le calcul du PGCD par divisions euclidiennes successives."),
    ],
  },
  {
    level: "L1-L2",
    domain: "number-theory",
    notions: ["gcd-bezout", "divisibility"],
    statement: r`Pour $n \in \mathbb{N}$, que vaut $\operatorname{pgcd}(n^2 + 1,\ n + 1)$ ?`,
    solution: r`$1$ si $n$ est pair, $2$ si $n$ est impair.`,
    explanation: r`La division euclidienne $n^2 + 1 = (n + 1)(n - 1) + 2$ donne $\operatorname{pgcd}(n^2 + 1, n + 1) = \operatorname{pgcd}(n + 1, 2)$. Il vaut $2$ si $n + 1$ est pair, c'est-à-dire si $n$ est impair, et $1$ sinon.`,
    references: [
      wp("Plus grand commun diviseur", "topic", "Définition du PGCD et propriété $\\operatorname{pgcd}(a, b) = \\operatorname{pgcd}(b, a - bq)$, au cœur de l'algorithme d'Euclide."),
    ],
  },
  {
    level: "L3",
    domain: "number-theory",
    notions: ["quadratic-residues"],
    statement: r`Combien l'équation $x^2 \equiv 2 \pmod{101}$ a-t-elle de solutions dans $\mathbb{Z}/101\mathbb{Z}$ ?`,
    solution: r`Aucune.`,
    explanation: r`$101$ est premier et $101 \equiv 5 \pmod 8$. Par la deuxième loi complémentaire, $\left(\frac{2}{101}\right) = (-1)^{\frac{101^2 - 1}{8}} = -1$ : $2$ n'est pas un carré modulo $101$, et l'équation a $1 + \left(\frac{2}{101}\right) = 0$ solution.`,
    references: [
      wp("Symbole de Legendre", "topic", "Définition, multiplicativité et lois complémentaires, dont $\\left(\\frac{2}{p}\\right) = 1$ si et seulement si $p \\equiv \\pm 1 \\pmod 8$."),
      wp("Résidu quadratique", "topic", "Les carrés modulo un nombre premier et le nombre de solutions de $x^2 \\equiv a \\pmod p$."),
    ],
  },
  {
    level: "L3",
    domain: "number-theory",
    notions: ["quadratic-residues"],
    statement: r`Calculer le symbole de Legendre $\left(\dfrac{10}{13}\right)$.`,
    solution: r`$1$`,
    explanation: r`Par multiplicativité, $\left(\frac{10}{13}\right) = \left(\frac{2}{13}\right)\left(\frac{5}{13}\right)$. Comme $13 \equiv 5 \pmod 8$, $\left(\frac{2}{13}\right) = -1$. Par le critère d'Euler, $5^2 = 25 \equiv -1$ donc $5^6 \equiv -1 \pmod{13}$, et $\left(\frac{5}{13}\right) = -1$. Le produit vaut $1$ : en effet, $6^2 = 36 \equiv 10 \pmod{13}$.`,
    references: [
      wp("Critère d'Euler", "topic", "Le critère $\\left(\\frac{a}{p}\\right) \\equiv a^{(p-1)/2} \\pmod p$, qui permet de calculer un symbole de Legendre par exponentiation."),
      wp("Symbole de Legendre", "topic", "Multiplicativité du symbole et loi complémentaire pour $2$."),
    ],
  },
  {
    level: "M1",
    domain: "number-theory",
    notions: ["pell-equation"],
    statement: r`Donner les trois plus petites solutions $(x, y)$, avec $x, y \geq 1$, de l'équation $x^2 - 3y^2 = 1$.`,
    solution: r`$(2, 1)$, $(7, 4)$ et $(26, 15)$.`,
    explanation: r`La solution fondamentale est $(2, 1)$ : $4 - 3 = 1$. Les solutions positives sont données par $x_n + y_n\sqrt{3} = (2 + \sqrt{3})^n$ : $(2 + \sqrt{3})^2 = 7 + 4\sqrt{3}$ et $(2 + \sqrt{3})^3 = 26 + 15\sqrt{3}$. Contrôle : $49 - 48 = 1$ et $676 - 675 = 1$.`,
    references: [
      wp("Équation de Pell-Fermat", "topic", "La solution fondamentale et l'obtention de toutes les solutions comme ses puissances dans $\\mathbb{Z}[\\sqrt{d}]$."),
    ],
  },
  {
    level: "M1",
    domain: "number-theory",
    notions: ["pell-equation"],
    statement: r`Sachant que $(70, 13)$ est la plus petite solution en entiers $x, y \geq 1$ de $x^2 - 29y^2 = -1$, déterminer la solution fondamentale de $x^2 - 29y^2 = 1$.`,
    solution: r`$(9801, 1820)$`,
    explanation: r`Quand l'équation négative a des solutions, sa plus petite solution $\eta = 70 + 13\sqrt{29}$ engendre les éléments de norme $\pm 1$ de $\mathbb{Z}[\sqrt{29}]$, et la solution fondamentale de l'équation positive est $\eta^2 = 4900 + 29 \times 169 + 2 \times 70 \times 13\sqrt{29} = 9801 + 1820\sqrt{29}$. Contrôle : $9801^2 - 29 \times 1820^2 = 96\,059\,601 - 96\,059\,600 = 1$.`,
    references: [
      wp("Équation de Pell-Fermat", "topic", "Lien entre les équations $x^2 - dy^2 = 1$ et $x^2 - dy^2 = -1$, et structure du groupe des solutions."),
      wp("Fraction continue d'un irrationnel quadratique", "question", "Le développement périodique de $\\sqrt{d}$ : une période impaire, comme pour $\\sqrt{29} = [5; \\overline{2, 1, 1, 2, 10}]$, signale une solution de l'équation négative."),
    ],
  },
];
