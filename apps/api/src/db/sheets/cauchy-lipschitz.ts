import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const CAUCHY_LIPSCHITZ_COURSE: HandwrittenSheet = {
  notion: "cauchy-lipschitz",
  kind: "course",
  content: {
    intro: r`La plupart des équations différentielles ne se résolvent pas explicitement. Le théorème de Cauchy-Lipschitz garantit pourtant qu'une condition initiale détermine une unique solution, et cette unicité suffit souvent à décrire les solutions sans les calculer.`,
    definitions: [
      {
        term: "Problème de Cauchy",
        statement: r`Soit $U$ un ouvert de $\mathbb{R} \times \mathbb{R}^n$ et $f : U \to \mathbb{R}^n$ continue. Une **solution** de $y' = f(t, y)$ est un couple $(I, y)$ où $I$ est un intervalle et $y : I \to \mathbb{R}^n$ est dérivable, avec $(t, y(t)) \in U$ et $y'(t) = f(t, y(t))$ pour tout $t \in I$. Le **problème de Cauchy** en $(t_0, y_0) \in U$ ajoute la condition $y(t_0) = y_0$.`,
      },
      {
        term: "Solution maximale",
        statement: r`Une solution $(J, z)$ **prolonge** $(I, y)$ si $I \subset J$ et $z = y$ sur $I$. Une solution est **maximale** si elle n'admet pas d'autre prolongement qu'elle-même.`,
      },
      {
        term: "Fonction localement lipschitzienne en la seconde variable",
        statement: r`$f$ est **localement lipschitzienne par rapport à $y$** si tout point de $U$ a un voisinage $V$ et une constante $k$ tels que $\|f(t, y) - f(t, z)\| \le k\|y - z\|$ pour tous $(t, y), (t, z) \in V$. C'est le cas dès que $f$ est de classe $C^1$ sur $U$, par l'inégalité des accroissements finis.`,
      },
    ],
    theorems: [
      {
        name: "Théorème de Cauchy-Lipschitz",
        statement: r`Si $f : U \to \mathbb{R}^n$ est continue et localement lipschitzienne par rapport à $y$, alors pour tout $(t_0, y_0) \in U$, le problème de Cauchy $y' = f(t, y)$, $y(t_0) = y_0$ a une unique solution maximale. Elle est définie sur un intervalle ouvert, et toute solution du problème en est une restriction.`,
        proofIdea: r`$y$ est solution si et seulement si $y(t) = y_0 + \int_{t_0}^t f(s, y(s))\,ds$. Sur un intervalle assez court, l'application $\Phi(y)(t) = y_0 + \int_{t_0}^t f(s, y(s))\,ds$ est contractante dans un espace complet de fonctions continues : le théorème du point fixe de Banach donne une solution locale unique. L'unicité globale vient du lemme de Grönwall, et la solution maximale est la réunion de toutes les solutions.`,
      },
      {
        name: "Les trajectoires ne se croisent pas",
        statement: r`Sous les mêmes hypothèses, si deux solutions $y$ et $z$ coïncident en un instant $t_1$, alors elles coïncident sur tout leur intervalle commun de définition.`,
        proofIdea: r`Ce sont deux solutions du même problème de Cauchy en $(t_1, y(t_1))$ : ce sont des restrictions de la même solution maximale.`,
      },
      {
        name: "Cas linéaire",
        statement: r`Si $A : I \to \mathcal{M}_n(\mathbb{R})$ et $B : I \to \mathbb{R}^n$ sont continues sur un intervalle $I$, le problème $y' = A(t)y + B(t)$, $y(t_0) = y_0$ a une unique solution, et elle est définie sur **tout** $I$.`,
        proofIdea: r`Ici $f(t, y) = A(t)y + B(t)$ est lipschitzienne en $y$ sur $[\alpha, \beta] \times \mathbb{R}^n$ pour tout segment $[\alpha, \beta] \subset I$ : les itérées de Picard convergent sur tout le segment.`,
      },
    ],
    examples: [
      {
        statement: r`Une solution maximale n'est pas forcément globale : $y' = y^2$, $y(0) = 1$.`,
        explanation: r`$f(t, y) = y^2$ est $C^\infty$, et la solution maximale est $y(t) = \frac{1}{1 - t}$ sur $]-\infty, 1[$ : elle explose en $1$. Le théorème donne l'unicité, pas l'existence sur $\mathbb{R}$.`,
      },
      {
        statement: r`Sans hypothèse de Lipschitz, l'unicité peut tomber : $y' = 3y^{2/3}$, $y(0) = 0$ (avec $y^{2/3} = (\sqrt[3]{y})^2$).`,
        explanation: r`La fonction nulle et $t \mapsto t^3$ sont deux solutions sur $\mathbb{R}$. La fonction $y \mapsto 3y^{2/3}$ est continue mais n'est lipschitzienne sur aucun voisinage de $0$.`,
      },
      {
        statement: r`Piéger une solution entre deux solutions constantes : $y' = y(1 - y)$.`,
        explanation: r`Les constantes $0$ et $1$ sont solutions. Une solution telle que $0 < y(t_0) < 1$ ne peut toucher ni $0$ ni $1$ sans coïncider avec une constante : elle reste dans $]0, 1[$ sur tout son intervalle.`,
      },
    ],
  },
};

export const CAUCHY_LIPSCHITZ_METHOD: HandwrittenSheet = {
  notion: "cauchy-lipschitz",
  kind: "method",
  content: {
    goal: r`Utiliser l'unicité de Cauchy-Lipschitz pour obtenir des propriétés qualitatives des solutions d'une équation qu'on ne sait pas résoudre : signe, encadrement, monotonie, symétrie.`,
    whenToUse: r`L'équation $y' = f(t, y)$ n'a pas de solution explicite commode, et on demande de montrer qu'une solution reste positive, est bornée, est monotone, est paire ou impaire, ou est identiquement nulle.`,
    steps: [
      {
        title: "Mettre l'équation sous forme résolue et vérifier les hypothèses",
        detail: r`Écrire $y' = f(t, y)$ sur un ouvert $U$, et vérifier que $f$ est $C^1$ (ou au moins continue et localement lipschitzienne en $y$). Une équation $a(t)y' = \dots$ ne se résout que là où $a$ ne s'annule pas.`,
      },
      {
        title: "Chercher des solutions évidentes",
        detail: r`Les constantes $c$ telles que $f(t, c) = 0$ pour tout $t$, ou d'autres solutions explicites simples. Ce sont les barrières que les autres solutions ne pourront pas franchir.`,
      },
      {
        title: "Comparer par l'unicité",
        detail: r`Si une solution prenait en un instant la valeur d'une solution connue, elle lui serait égale. On en déduit qu'elle reste strictement d'un côté. Pour une symétrie : vérifier que $t \mapsto -y(-t)$ (ou $y(-t)$) est encore solution, avec la même condition initiale ; l'unicité donne l'égalité.`,
      },
      {
        title: "En tirer le comportement",
        detail: r`Le signe de $f$ dans la région où la solution est piégée donne sa monotonie ; une solution bornée et monotone a des limites, et le théorème de sortie de tout compact dit si elle est définie jusqu'au bout.`,
      },
    ],
    pitfalls: [
      {
        statement: r`Appliquer le théorème là où l'équation n'est pas sous forme résolue.`,
        counterexample: r`$ty' = 2y$, $y(0) = 0$ : toutes les fonctions valant $\lambda t^2$ pour $t \ge 0$ et $\mu t^2$ pour $t \le 0$ sont solutions de classe $C^1$ sur $\mathbb{R}$. Le coefficient de $y'$ s'annule en $t_0 = 0$.`,
      },
      {
        statement: r`Croire que l'unicité donne l'existence sur tout l'intervalle : seule la solution maximale est garantie, et elle peut exploser en temps fini (voir $y' = y^2$).`,
      },
      {
        statement: r`Se contenter de la continuité de $f$ : elle donne l'existence (Cauchy-Peano), pas l'unicité.`,
        counterexample: r`$y' = 3y^{2/3}$, $y(0) = 0$ a pour solutions $0$ et $t^3$.`,
      },
    ],
    workedExample: {
      statement: r`Soit $y$ la solution maximale de $y' = y(1 - y)$, $y(0) = \frac{1}{2}$. Montrer que $0 < y < 1$, que $y$ est croissante et définie sur $\mathbb{R}$, sans résoudre l'équation.`,
      solution: r`$f(t, y) = y(1 - y)$ est $C^1$ sur $\mathbb{R}^2$ : Cauchy-Lipschitz s'applique. Les fonctions constantes $0$ et $1$ sont solutions. Si $y$ prenait la valeur $0$ (ou $1$) en un instant, elle coïnciderait avec la constante, ce qui contredit $y(0) = \frac{1}{2}$. Par le théorème des valeurs intermédiaires, $0 < y(t) < 1$ sur tout son intervalle de définition $]\alpha, \beta[$.

Alors $y'(t) = y(t)(1 - y(t)) > 0$ : $y$ est strictement croissante. Si $\beta$ était fini, la solution maximale resterait dans le compact $[0, \beta] \times [0, 1]$ au voisinage de $\beta$, ce que le théorème de sortie de tout compact interdit : $\beta = +\infty$, et de même $\alpha = -\infty$.

Contrôle : la solution est $y(t) = \frac{1}{1 + e^{-t}}$, qui tend vers $1$ en $+\infty$ et vers $0$ en $-\infty$.`,
    },
  },
};
