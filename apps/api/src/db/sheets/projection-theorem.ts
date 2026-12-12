import type { HandwrittenSheet } from "./define.ts";

export const PROJECTION_THEOREM_COURSE: HandwrittenSheet = {
  notion: "projection-theorem",
  kind: "course",
  content: {
    intro: String.raw`Dans un espace de Hilbert, tout point a une unique meilleure approximation dans un convexe fermé non vide. Ce théorème est le moteur de la géométrie hilbertienne : supplémentaire orthogonal, représentation de Riesz, Lax-Milgram, moindres carrés.`,
    definitions: [
      {
        term: "Espace de Hilbert",
        statement: String.raw`Un **espace de Hilbert** est un espace préhilbertien (réel ou complexe) $(H, \langle \cdot, \cdot \rangle)$ complet pour la norme $\|x\| = \sqrt{\langle x, x \rangle}$.`,
      },
      {
        term: "Partie convexe",
        statement: String.raw`$C \subset H$ est **convexe** si, pour tous $x, y \in C$ et $t \in [0, 1]$, $tx + (1 - t)y \in C$.`,
      },
      {
        term: "Projection",
        statement: String.raw`Si $C$ est non vide, on note $d(x, C) = \inf_{y \in C} \|x - y\|$. Un point $p \in C$ tel que $\|x - p\| = d(x, C)$ est une **meilleure approximation** de $x$ dans $C$ ; quand il existe et est unique, on le note $P_C(x)$, **projection** de $x$ sur $C$.`,
      },
    ],
    theorems: [
      {
        name: "Théorème de projection sur un convexe fermé",
        statement: String.raw`Soit $H$ un espace de Hilbert et $C \subset H$ un convexe fermé non vide. Pour tout $x \in H$, il existe un unique $p \in C$ tel que $\|x - p\| = d(x, C)$. Il est caractérisé par :
$$p \in C \quad \text{et} \quad \forall y \in C,\ \operatorname{Re}\langle x - p, y - p \rangle \le 0.$$`,
        proofIdea: String.raw`Soit $(y_n)$ une suite minimisante. L'identité du parallélogramme donne
$$\Big\|\frac{y_n - y_m}{2}\Big\|^2 = \frac{1}{2}\|x - y_n\|^2 + \frac{1}{2}\|x - y_m\|^2 - \Big\|x - \frac{y_n + y_m}{2}\Big\|^2,$$
et $\frac{y_n + y_m}{2} \in C$ par convexité : le dernier terme est $\ge d(x, C)^2$, donc $(y_n)$ est de Cauchy. Sa limite est dans $C$ (complétude, fermeture) et réalise la distance ; le même calcul donne l'unicité. La caractérisation s'obtient en développant $\|x - (p + t(y - p))\|^2 \ge \|x - p\|^2$ pour $t \in\, ]0, 1]$, puis en faisant $t \to 0$.`,
      },
      {
        name: "Projection sur un sous-espace fermé",
        statement: String.raw`Si $F$ est un sous-espace vectoriel fermé de $H$, $p = P_F(x)$ est caractérisé par $p \in F$ et $x - p \perp F$. L'application $P_F$ est linéaire, continue, de norme $1$ si $F \neq \{0\}$, et $H = F \oplus F^\perp$.`,
        proofIdea: String.raw`Dans la caractérisation, remplacer $y$ par $p \pm z$ (et $p \pm iz$ dans le cas complexe) pour $z \in F$ : l'inégalité devient l'égalité $\langle x - p, z \rangle = 0$. La linéarité découle de cette caractérisation, et $\|x\|^2 = \|p\|^2 + \|x - p\|^2$ donne $\|P_F(x)\| \le \|x\|$.`,
      },
      {
        name: "Critère de densité",
        statement: String.raw`Pour tout sous-espace $F$ de $H$, $(F^\perp)^\perp = \overline{F}$. En particulier, $F$ est dense dans $H$ si et seulement si $F^\perp = \{0\}$.`,
        proofIdea: String.raw`$\overline{F} \subset F^{\perp\perp}$ car un orthogonal est fermé. Réciproquement, si $x \in F^{\perp\perp}$, $x - P_{\overline{F}}(x) \in \overline{F}^\perp = F^\perp$ est aussi dans $F^{\perp\perp}$, donc orthogonal à lui-même : il est nul.`,
      },
      {
        name: "Projection lipschitzienne",
        statement: String.raw`Pour tous $x, x' \in H$, $\|P_C(x) - P_C(x')\| \le \|x - x'\|$.`,
        proofIdea: String.raw`Sommer les caractérisations de $p = P_C(x)$ (avec $y = p'$) et de $p' = P_C(x')$ (avec $y = p$) : $\|p - p'\|^2 \le \operatorname{Re}\langle x - x', p - p' \rangle$, puis Cauchy-Schwarz.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Projection sur la boule unité fermée $B$.`,
        explanation: String.raw`$P_B(x) = x$ si $\|x\| \le 1$, et $P_B(x) = \frac{x}{\|x\|}$ sinon. On le vérifie par la caractérisation : pour $\|x\| > 1$, $p = x/\|x\|$ et $\|y\| \le 1$, $\operatorname{Re}\langle x - p, y - p \rangle = (\|x\| - 1)\big(\operatorname{Re}\langle p, y \rangle - 1\big) \le 0$.`,
      },
      {
        statement: String.raw`Projection sur les constantes dans $L^2(0, 1)$.`,
        explanation: String.raw`Le sous-espace $F$ des fonctions constantes est de dimension $1$, donc fermé. $P_F(f) = c$ avec $f - c \perp 1$, soit $c = \int_0^1 f$ : la projection est la moyenne.`,
      },
      {
        statement: String.raw`L'existence peut échouer hors des hypothèses.`,
        explanation: String.raw`Dans $\ell^2$, le sous-espace $c_{00}$ des suites à support fini est convexe mais pas fermé : il est dense, donc $d(x, c_{00}) = 0$ pour $x = (2^{-n})_n$, mais $x \notin c_{00}$, et aucun point ne réalise la distance. Dans $\mathbb{R}^2$ muni de $\|\cdot\|_\infty$, qui n'est pas hilbertienne, la projection de $(0, 2)$ sur la droite $\mathbb{R} \times \{0\}$ n'est pas unique : tous les $(t, 0)$ avec $|t| \le 2$ sont à distance $2$.`,
      },
    ],
  },
};

export const PROJECTION_THEOREM_METHOD: HandwrittenSheet = {
  notion: "projection-theorem",
  kind: "method",
  content: {
    goal: String.raw`Calculer la projection d'un point sur un convexe fermé ou un sous-espace fermé d'un espace de Hilbert, et en déduire une distance ou la solution d'un problème de minimisation.`,
    whenToUse: String.raw`On cherche $\inf_{y \in C} \|x - y\|$ dans un espace de Hilbert ($\mathbb{R}^n$ euclidien, $L^2$, $\ell^2$), un problème de moindres carrés, ou la meilleure approximation d'une fonction par des fonctions d'une classe donnée.`,
    steps: [
      {
        title: "Vérifier les hypothèses",
        detail: String.raw`L'espace est-il un Hilbert (complet, norme issue d'un produit scalaire) ? $C$ est-il non vide, convexe, fermé ? Dans $L^2$, la fermeture s'obtient souvent ainsi : une suite convergente dans $L^2$ a une sous-suite qui converge presque partout.`,
      },
      {
        title: "Deviner un candidat",
        detail: String.raw`Pour un sous-espace de dimension finie, résoudre le système des équations normales $\langle x - p, e_j \rangle = 0$ sur une base $(e_j)$. Pour une contrainte ponctuelle (comme $g \le a$ presque partout), projeter point par point : tronquer.`,
      },
      {
        title: "Vérifier par la caractérisation",
        detail: String.raw`Montrer $p \in C$ et $\operatorname{Re}\langle x - p, y - p \rangle \le 0$ pour tout $y \in C$ ; pour un sous-espace, $x - p \perp F$. L'unicité du théorème conclut que $p = P_C(x)$.`,
      },
      {
        title: "Calculer la distance",
        detail: String.raw`$d(x, C) = \|x - p\|$ ; pour un sous-espace, aussi $d(x, F)^2 = \|x\|^2 - \|p\|^2$ (Pythagore).`,
      },
    ],
    pitfalls: [
      {
        statement: "Appliquer le théorème à un convexe non fermé ou dans un espace non complet.",
        counterexample: String.raw`$c_{00}$ dans $\ell^2$ : la distance de $(2^{-n})_n$ à $c_{00}$ vaut $0$ et n'est pas atteinte.`,
      },
      {
        statement: String.raw`Utiliser la caractérisation par orthogonalité $x - p \perp C$ pour un convexe qui n'est pas un sous-espace : seule l'inégalité $\operatorname{Re}\langle x - p, y - p \rangle \le 0$ est valable.`,
      },
      {
        statement: String.raw`Projeter successivement sur deux convexes pour obtenir la projection sur leur intersection : c'est faux en général.`,
        counterexample: String.raw`Dans $\mathbb{R}^2$, avec $D_1 = \mathbb{R}(1, 1)$ et $D_2 = \mathbb{R} \times \{0\}$, d'intersection $\{0\}$ : $P_{D_2}(P_{D_1}(1, 0)) = P_{D_2}(\frac{1}{2}, \frac{1}{2}) = (\frac{1}{2}, 0) \neq 0$.`,
      },
    ],
    workedExample: {
      statement: String.raw`Dans $L^2(0, 1)$ réel, soit $C = \{g \in L^2(0, 1) : g \le \frac{1}{2} \text{ presque partout}\}$. Calculer la projection de $f(t) = t$ sur $C$ et la distance de $f$ à $C$.`,
      solution: String.raw`**Hypothèses.** $C$ est non vide ($0 \in C$) et convexe. Il est fermé : si $g_n \in C$ et $g_n \to g$ dans $L^2$, une sous-suite converge presque partout vers $g$, donc $g \le \frac{1}{2}$ presque partout.

**Candidat.** On tronque : $p(t) = \min(t, \frac{1}{2})$, qui est dans $C$.

**Caractérisation.** $f - p$ est nulle sur $[0, \frac{1}{2}]$ et vaut $t - \frac{1}{2}$ sur $[\frac{1}{2}, 1]$, où $p = \frac{1}{2}$. Pour $g \in C$ :
$$\langle f - p, g - p \rangle = \int_{1/2}^1 \Big(t - \frac{1}{2}\Big)\Big(g(t) - \frac{1}{2}\Big)\,dt \le 0,$$
car le premier facteur est $\ge 0$ et le second $\le 0$ presque partout. Donc $P_C(f) = p$.

**Distance.** $d(f, C)^2 = \int_{1/2}^1 \big(t - \frac{1}{2}\big)^2\,dt = \frac{1}{3}\Big(\frac{1}{2}\Big)^3 = \frac{1}{24}$, soit $d(f, C) = \frac{1}{2\sqrt{6}}$.`,
    },
  },
};
