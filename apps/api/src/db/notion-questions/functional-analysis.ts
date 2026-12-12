import { wp } from "../references.ts";
import type { NotionQuestion } from "./define.ts";

const r = String.raw;

export const FUNCTIONAL_ANALYSIS_QUESTIONS: NotionQuestion[] = [
  // ── bounded-operators ──
  {
    notions: ["bounded-operators"],
    level: "L3",
    domain: "functional-analysis",
    statement: r`On munit $\mathbb{R}^2$ de la norme $\|\cdot\|_\infty$, au départ comme à l'arrivée. Quelle est la norme d'opérateur de la matrice $A = \begin{pmatrix} 1 & -2 \\ 3 & 1 \end{pmatrix}$ ?`,
    solution: r`$4$`,
    explanation: r`Pour $\|\cdot\|_\infty$, la norme subordonnée est le maximum des sommes des valeurs absolues sur chaque ligne : $\max(1 + 2,\ 3 + 1) = 4$. En effet $|(Ax)_i| \le \sum_j |a_{ij}|\,\|x\|_\infty$, et pour $x = (1, 1)$, qui suit les signes de la deuxième ligne, $Ax = (-1, 4)$, de norme $4 = 4\,\|x\|_\infty$.`,
    references: [
      wp("Norme d'opérateur", "topic", "Définition de la norme subordonnée et calcul explicite pour les normes $\\|\\cdot\\|_1$ et $\\|\\cdot\\|_\\infty$ sur les matrices."),
    ],
  },
  {
    notions: ["bounded-operators"],
    level: "L3",
    domain: "functional-analysis",
    statement: r`Sur $C([0, 1])$ muni de $\|f\|_1 = \int_0^1 |f|$, au départ comme à l'arrivée, quelle est la norme de l'opérateur $T$ défini par $(Tf)(x) = \int_0^x f(t)\,dt$ ? Est-elle atteinte ?`,
    solution: r`$\|T\| = 1$, et elle n'est pas atteinte.`,
    explanation: r`Par Fubini, $\|Tf\|_1 \le \int_0^1 \int_0^x |f(t)|\,dt\,dx = \int_0^1 (1 - t)\,|f(t)|\,dt \le \|f\|_1$. Pour des $f_n \ge 0$ d'intégrale $1$ concentrées sur $[0, \frac{1}{n}]$, $\|Tf_n\|_1 = \int_0^1 (1 - t) f_n(t)\,dt \ge 1 - \frac{1}{n}$ : $\|T\| = 1$. L'égalité $\|Tf\|_1 = \|f\|_1$ forcerait $\int_0^1 t\,|f(t)|\,dt = 0$, donc $f = 0$ par continuité.`,
    references: [
      wp("Norme d'opérateur", "topic", "La norme d'opérateur comme plus petite constante de continuité, et le fait qu'elle n'est pas toujours atteinte."),
      wp("Opérateur borné", "topic", "Opérateurs linéaires bornés entre espaces normés, équivalence avec la continuité."),
    ],
  },
  // ── projection-theorem ──
  {
    notions: ["projection-theorem"],
    level: "M1",
    domain: "functional-analysis",
    statement: r`Dans $L^2(0, 1)$ réel, quelle est la distance de la fonction $f(t) = t$ au sous-espace des fonctions constantes ?`,
    solution: r`$\dfrac{1}{2\sqrt{3}}$`,
    explanation: r`Ce sous-espace est de dimension $1$, donc fermé. La projection est la constante $c$ telle que $f - c \perp 1$, soit $c = \int_0^1 t\,dt = \frac{1}{2}$. La distance vaut $\|f - \frac{1}{2}\|_2 = \big(\int_0^1 (t - \frac{1}{2})^2\,dt\big)^{1/2} = \sqrt{1/12} = \frac{1}{2\sqrt{3}}$.`,
    references: [
      wp("Théorème de projection sur un convexe fermé", "topic", "Existence, unicité et caractérisation de la projection, avec le cas d'un sous-espace fermé (orthogonalité)."),
    ],
  },
  {
    notions: ["projection-theorem"],
    level: "M1",
    domain: "functional-analysis",
    statement: r`Dans $\ell^2(\mathbb{N})$, soit $c_{00}$ le sous-espace des suites à support fini et $x = (2^{-n})_{n \ge 0}$. Existe-t-il un point de $c_{00}$ qui réalise la distance de $x$ à $c_{00}$ ?`,
    solution: r`Non.`,
    explanation: r`$c_{00}$ est dense dans $\ell^2$ : les troncatures $(1, 2^{-1}, \dots, 2^{-N}, 0, \dots)$ tendent vers $x$, donc $d(x, c_{00}) = 0$. Un point qui réalise cette distance serait égal à $x$, qui n'est pas à support fini. Le théorème de projection ne s'applique pas : $c_{00}$ est convexe mais pas fermé.`,
    references: [
      wp("Théorème de projection sur un convexe fermé", "topic", "Les hypothèses du théorème : convexe, fermé, non vide, dans un espace de Hilbert."),
      wp("Espace de Hilbert", "topic", "L'espace $\\ell^2$ et ses propriétés géométriques."),
    ],
  },
  // ── banach-steinhaus ──
  {
    notions: ["banach-steinhaus"],
    level: "M1",
    domain: "functional-analysis",
    statement: r`Soit $(a_n)$ une suite réelle telle que la série $\sum a_n b_n$ converge pour toute suite $(b_n) \in \ell^2$. A-t-on nécessairement $(a_n) \in \ell^2$ ?`,
    solution: r`Oui.`,
    explanation: r`Les formes linéaires $\varphi_N(b) = \sum_{n \le N} a_n b_n$ sont continues sur l'espace de Banach $\ell^2$, de norme $\big(\sum_{n \le N} a_n^2\big)^{1/2}$ (Cauchy-Schwarz, avec égalité pour $b = (a_0, \dots, a_N, 0, \dots)$). Pour chaque $b$, $(\varphi_N(b))_N$ converge, donc est bornée ; Banach-Steinhaus donne $\sup_N \sum_{n \le N} a_n^2 < +\infty$.`,
    references: [
      wp("Théorème de Banach-Steinhaus", "topic", "L'énoncé du principe de la borne uniforme et ses conséquences."),
    ],
  },
  {
    notions: ["banach-steinhaus"],
    level: "M1",
    domain: "functional-analysis",
    statement: r`Sur $c_{00}$ (suites à support fini) muni de $\|\cdot\|_\infty$, on pose $\varphi_n(x) = n\,x_n$. La famille $(\varphi_n)$ est-elle bornée en norme d'opérateur, alors que $\sup_n |\varphi_n(x)| < +\infty$ pour tout $x$ ?`,
    solution: r`Non : $\|\varphi_n\| = n$. Pas de contradiction avec Banach-Steinhaus, car $c_{00}$ n'est pas complet.`,
    explanation: r`$|\varphi_n(x)| \le n\,\|x\|_\infty$ avec égalité pour $x = e_n$ : $\|\varphi_n\| = n$. Pour $x \in c_{00}$ fixé, $\varphi_n(x) = 0$ dès que $n$ dépasse le support de $x$ : la famille est simplement bornée. Banach-Steinhaus exige un espace de départ complet, ce que $c_{00}$ n'est pas (il est dense dans $c_0$, sans lui être égal).`,
    references: [
      wp("Théorème de Banach-Steinhaus", "topic", "Les hypothèses du théorème, dont la complétude de l'espace de départ."),
      wp("Théorème de Baire", "topic", "Le théorème sur lequel repose la preuve, et qui demande la complétude."),
    ],
  },
];
