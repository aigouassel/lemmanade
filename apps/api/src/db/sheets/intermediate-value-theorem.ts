import type { HandwrittenSheet } from "./define.ts";

export const INTERMEDIATE_VALUE_THEOREM_COURSE: HandwrittenSheet = {
  notion: "intermediate-value-theorem",
  kind: "course",
  content: {
    intro: String.raw`Une fonction continue sur un intervalle ne saute aucune valeur. C'est le premier théorème d'existence de l'analyse : il prouve qu'une équation a une solution sans la calculer.`,
    definitions: [
      {
        term: "Intervalle",
        statement: String.raw`Une partie $I \subset \mathbb{R}$ est un **intervalle** si, dès qu'elle contient deux réels $a$ et $b$, elle contient tous les réels compris entre $a$ et $b$.`,
      },
      {
        term: "Fonction continue",
        statement: String.raw`$f : I \to \mathbb{R}$ est **continue en** $x_0 \in I$ si, pour tout $\varepsilon > 0$, il existe $\delta > 0$ tel que, pour tout $x \in I$, $|x - x_0| < \delta$ entraîne $|f(x) - f(x_0)| < \varepsilon$. Elle est continue sur $I$ si elle l'est en tout point de $I$.`,
      },
    ],
    theorems: [
      {
        name: "Théorème des valeurs intermédiaires",
        statement: String.raw`Soit $f : [a, b] \to \mathbb{R}$ continue. Pour tout réel $y$ compris entre $f(a)$ et $f(b)$, il existe $c \in [a, b]$ tel que $f(c) = y$.`,
        proofIdea: String.raw`Quitte à remplacer $f$ par $\pm(f - y)$, on se ramène à $f(a) \le 0 \le f(b)$ et $y = 0$. Par **dichotomie** : couper l'intervalle en deux et garder une moitié aux extrémités de laquelle $f$ est encore $\le 0$ à gauche et $\ge 0$ à droite. Les bornes forment deux suites adjacentes, de limite commune $c$, et la continuité donne $f(c) \le 0$ et $f(c) \ge 0$. Autre preuve : $c = \sup\{x \in [a, b] : f(x) \le 0\}$, par la propriété de la borne supérieure.`,
      },
      {
        name: "Image d'un intervalle",
        statement: String.raw`L'image d'un intervalle par une fonction continue est un intervalle.`,
        proofIdea: String.raw`Si $f(x_1)$ et $f(x_2)$ sont dans l'image, tout réel compris entre eux est atteint : appliquer le théorème sur le segment d'extrémités $x_1$ et $x_2$.`,
      },
      {
        name: "Théorème de la bijection",
        statement: String.raw`Une fonction continue et strictement monotone sur un intervalle $I$ réalise une bijection de $I$ sur l'intervalle $f(I)$ ; sa réciproque est continue, et de même monotonie.`,
        proofIdea: String.raw`L'injectivité vient de la stricte monotonie, et $f(I)$ est un intervalle par le résultat précédent. La réciproque est monotone et son image est l'intervalle $I$ : une fonction monotone dont l'image est un intervalle n'a pas de saut, elle est donc continue.`,
      },
    ],
    examples: [
      {
        statement: "Tout polynôme réel de degré impair a une racine réelle.",
        explanation: String.raw`Si $P$ est de degré impair, de coefficient dominant positif, $P(x) \to -\infty$ quand $x \to -\infty$ et $P(x) \to +\infty$ quand $x \to +\infty$. Il existe donc $a$ avec $P(a) < 0$ et $b$ avec $P(b) > 0$, et le théorème donne une racine entre les deux.`,
      },
      {
        statement: String.raw`Toute fonction continue $f : [0, 1] \to [0, 1]$ a un point fixe.`,
        explanation: String.raw`$g(x) = f(x) - x$ est continue, avec $g(0) = f(0) \ge 0$ et $g(1) = f(1) - 1 \le 0$ : $g$ s'annule en un point $c$, et $f(c) = c$.`,
      },
      {
        statement: String.raw`L'hypothèse « intervalle » est indispensable.`,
        explanation: String.raw`$x \mapsto 1/x$ est continue sur $\mathbb{R}^*$ et prend les valeurs $-1$ et $1$, mais jamais $0$ : $\mathbb{R}^*$ n'est pas un intervalle.`,
      },
      {
        statement: "Le théorème donne l'existence, pas l'unicité.",
        explanation: String.raw`Sur $[0, 4\pi]$, $\cos$ prend la valeur $0$ quatre fois. Pour l'unicité, il faut un argument de plus, comme la stricte monotonie.`,
      },
    ],
  },
};
