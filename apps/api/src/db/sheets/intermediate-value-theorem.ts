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

export const INTERMEDIATE_VALUE_THEOREM_METHOD: HandwrittenSheet = {
  notion: "intermediate-value-theorem",
  kind: "method",
  content: {
    goal: String.raw`Montrer qu'une équation $f(x) = \lambda$ a au moins une solution sur un intervalle, prouver qu'elle est unique, et la localiser.`,
    whenToUse: String.raw`L'énoncé demande de « montrer qu'il existe $c$ tel que… » ou « montrer que l'équation admet une unique solution », pour une équation qu'on ne sait pas résoudre explicitement ; ou bien il faut étudier une quantité définie implicitement comme solution d'une équation (une suite de racines, un point fixe).`,
    steps: [
      {
        title: "Se ramener à une fonction qui s'annule",
        detail: String.raw`Tout passer du même côté : l'équation $u(x) = v(x)$ devient $g(x) = 0$ avec $g = u - v$. Pour un point fixe, $g(x) = f(x) - x$. Préciser l'intervalle $I$ sur lequel on travaille.`,
      },
      {
        title: "Justifier la continuité sur un intervalle",
        detail: String.raw`Écrire explicitement que $g$ est continue sur $I$ (somme, produit, composée de fonctions continues) et que $I$ est bien un **intervalle**. Ce sont les deux hypothèses du théorème.`,
      },
      {
        title: "Trouver un changement de signe",
        detail: String.raw`Calculer $g$ en deux points $a < b$ de $I$ tels que $g(a)$ et $g(b)$ soient de signes contraires, ou utiliser les limites de $g$ aux bornes de $I$ : si $g$ tend vers $-\infty$ d'un côté et $+\infty$ de l'autre, elle prend des valeurs strictement négatives et strictement positives. Le théorème donne alors $c$ entre $a$ et $b$ tel que $g(c) = 0$ ; si $g(a)\,g(b) < 0$, alors $c \in \, ]a, b[$.`,
      },
      {
        title: "Pour l'unicité : la stricte monotonie",
        detail: String.raw`Montrer que $g$ est strictement monotone sur $I$ (somme de fonctions strictement croissantes, ou signe de la dérivée) : elle est alors injective et s'annule au plus une fois. On peut aussi invoquer directement le théorème de la bijection.`,
      },
      {
        title: "Localiser par dichotomie",
        detail: String.raw`Calculer le signe de $g$ au milieu $m$ de $[a, b]$ et garder la moitié aux extrémités de laquelle $g$ change de signe. Chaque étape divise par $2$ la longueur de l'encadrement. Pour comparer la solution $c$ à un réel $t$ quand $g$ est strictement croissante : $g(t) < 0 = g(c)$ équivaut à $t < c$.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Appliquer le théorème sans la continuité.`,
        counterexample: String.raw`La partie entière prend sur $[0, 1]$ les valeurs $\lfloor 0 \rfloor = 0$ et $\lfloor 1 \rfloor = 1$, mais jamais la valeur $\frac{1}{2}$ : elle n'est pas continue en $1$.`,
      },
      {
        statement: String.raw`Croire que l'absence de changement de signe aux extrémités prouve l'absence de solution.`,
        counterexample: String.raw`$g(x) = x^2 - 1$ vérifie $g(-2) = g(2) = 3 > 0$, et pourtant $g$ s'annule deux fois sur $[-2, 2]$, en $-1$ et en $1$.`,
      },
      {
        statement: String.raw`Annoncer une solution « unique » avec le seul théorème des valeurs intermédiaires : il donne l'existence, jamais l'unicité. Sans stricte monotonie, il peut y avoir plusieurs solutions, comme dans l'exemple précédent.`,
      },
    ],
    workedExample: {
      statement: String.raw`Pour tout entier $n \ge 1$, on considère l'équation $(E_n)$ : $x^n + x - 1 = 0$, d'inconnue $x \ge 0$.

1. Montrer que $(E_n)$ a une unique solution $x_n$ dans $[0, +\infty[$, et que $x_n \in \, ]0, 1[$.

2. Montrer que la suite $(x_n)$ est strictement croissante.

3. Montrer que $(x_n)$ converge et déterminer sa limite.`,
      solution: String.raw`Posons $f_n(x) = x^n + x - 1$ pour $x \ge 0$.

**1.** $f_n$ est une fonction polynomiale, donc continue sur l'intervalle $[0, +\infty[$. On a $f_n(0) = -1 < 0$ et $f_n(1) = 1 > 0$ : par le théorème des valeurs intermédiaires, $f_n$ s'annule en un point de $]0, 1[$. De plus, $x \mapsto x^n$ et $x \mapsto x - 1$ sont strictement croissantes sur $[0, +\infty[$, donc $f_n$ aussi : elle est injective et s'annule au plus une fois. L'équation $(E_n)$ a donc une unique solution $x_n \ge 0$, et $0 < x_n < 1$.

**2.** On compare $x_n$ et $x_{n+1}$ en calculant le signe de $f_{n+1}$ au point $x_n$. Comme $x_n^n + x_n - 1 = 0$, on a $x_n - 1 = -x_n^n$, donc

$$f_{n+1}(x_n) = x_n^{n+1} + x_n - 1 = x_n^{n+1} - x_n^n = x_n^n\,(x_n - 1) < 0,$$

puisque $0 < x_n < 1$. Ainsi $f_{n+1}(x_n) < 0 = f_{n+1}(x_{n+1})$. Si l'on avait $x_n \ge x_{n+1}$, la croissance de $f_{n+1}$ donnerait $f_{n+1}(x_n) \ge f_{n+1}(x_{n+1})$ : c'est exclu. Donc $x_n < x_{n+1}$.

**3.** La suite $(x_n)$ est croissante et majorée par $1$ : elle converge vers un réel $\ell$, avec $x_n \le \ell \le 1$ pour tout $n$. Supposons $\ell < 1$. Alors $0 < x_n^n \le \ell^n$, et $\ell^n \to 0$ car $0 \le \ell < 1$ : par encadrement, $x_n^n \to 0$. Mais $x_n = 1 - x_n^n$, donc $x_n \to 1$, c'est-à-dire $\ell = 1$ : contradiction. Donc $\ell = 1$.

On n'a jamais calculé $x_n$ (sauf $x_1 = \frac{1}{2}$) : tout repose sur le signe de $f_{n+1}$ en un point bien choisi et sur la stricte monotonie.`,
    },
  },
};
