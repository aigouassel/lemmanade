import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const ROLLE_MEAN_VALUE_COURSE: HandwrittenSheet = {
  notion: "rolle-mean-value",
  kind: "course",
  content: {
    intro: r`Le théorème de Rolle et celui des accroissements finis relient les valeurs d'une fonction à celles de sa dérivée. Ils donnent l'existence d'un point où la dérivée prend une valeur donnée, et surtout des inégalités : c'est d'eux que vient le lien entre signe de la dérivée et sens de variation.`,
    definitions: [
      {
        term: "Extremum local",
        statement: r`Soit $f : I \to \mathbb{R}$ et $c \in I$. $f$ admet un **maximum local** en $c$ s'il existe $\delta > 0$ tel que $f(x) \le f(c)$ pour tout $x \in I \cap \, ]c - \delta, c + \delta[$ ; de même pour un **minimum local**, avec $f(x) \ge f(c)$. Un **extremum local** est un maximum ou un minimum local.`,
      },
      {
        term: "Hypothèses de Rolle",
        statement: r`Pour $a < b$, on dit que $f$ vérifie les hypothèses usuelles sur $[a, b]$ si elle est **continue sur le segment** $[a, b]$ et **dérivable sur l'ouvert** $]a, b[$. La dérivabilité aux extrémités n'est pas demandée.`,
      },
    ],
    theorems: [
      {
        name: "Extremum en un point intérieur",
        statement: r`Si $f : I \to \mathbb{R}$ admet un extremum local en un point $c$ **intérieur** à $I$ et si $f$ est dérivable en $c$, alors $f'(c) = 0$.`,
        proofIdea: r`Pour un maximum, le taux d'accroissement $\frac{f(x) - f(c)}{x - c}$ est $\ge 0$ pour $x < c$ proche de $c$ et $\le 0$ pour $x > c$ : sa limite $f'(c)$ est à la fois $\ge 0$ et $\le 0$. Le point doit être intérieur : $x \mapsto x$ sur $[0, 1]$ a un maximum en $1$, où la dérivée vaut $1$.`,
      },
      {
        name: "Théorème de Rolle",
        statement: r`Soit $f$ continue sur $[a, b]$ et dérivable sur $]a, b[$, avec $f(a) = f(b)$. Il existe $c \in \, ]a, b[$ tel que $f'(c) = 0$.`,
        proofIdea: r`Continue sur un segment, $f$ est bornée et atteint ses bornes. Si elle est constante, tout $c$ convient. Sinon, l'une des bornes diffère de $f(a) = f(b)$ : elle est atteinte en un point intérieur, où la dérivée s'annule par le résultat précédent.`,
      },
      {
        name: "Théorème des accroissements finis",
        statement: r`Soit $f$ continue sur $[a, b]$ et dérivable sur $]a, b[$. Il existe $c \in \, ]a, b[$ tel que $f(b) - f(a) = f'(c)\,(b - a)$.`,
        proofIdea: r`Appliquer Rolle à $g(x) = f(x) - \frac{f(b) - f(a)}{b - a}(x - a)$, qui vérifie $g(a) = g(b) = f(a)$. Géométriquement : la tangente en $c$ est parallèle à la corde.`,
      },
      {
        name: "Inégalité des accroissements finis",
        statement: r`Sous les mêmes hypothèses, si $|f'(x)| \le M$ pour tout $x \in \, ]a, b[$, alors $|f(b) - f(a)| \le M\,(b - a)$. En particulier, une fonction dérivable sur un intervalle, de dérivée bornée par $M$, est $M$-lipschitzienne.`,
        proofIdea: r`Prendre la valeur absolue dans l'égalité des accroissements finis, et l'appliquer entre deux points quelconques de l'intervalle.`,
      },
      {
        name: "Signe de la dérivée et monotonie",
        statement: r`Soit $f$ continue sur un intervalle $I$ et dérivable sur son intérieur. Si $f' \ge 0$ sur l'intérieur de $I$, $f$ est croissante sur $I$ ; si $f' > 0$, elle y est strictement croissante ; si $f' = 0$, elle y est constante.`,
        proofIdea: r`Pour $x < y$ dans $I$, $f(y) - f(x) = f'(c)(y - x)$ avec $c \in \, ]x, y[$, du signe de $f'(c)$. L'hypothèse « intervalle » est essentielle : sur $\mathbb{R}^*$, la fonction valant $0$ sur $]-\infty, 0[$ et $1$ sur $]0, +\infty[$ a une dérivée nulle sans être constante.`,
      },
    ],
    examples: [
      {
        statement: r`La dérivabilité sur $]a, b[$ est indispensable.`,
        explanation: r`$x \mapsto |x|$ est continue sur $[-1, 1]$ et prend la même valeur en $-1$ et en $1$, mais sa dérivée, là où elle existe, vaut $\pm 1$ : elle ne s'annule pas. Rolle ne s'applique pas, car $|x|$ n'est pas dérivable en $0$.`,
      },
      {
        statement: r`Pour tous réels $a, b$ : $|\sin b - \sin a| \le |b - a|$.`,
        explanation: r`$\sin$ est dérivable sur $\mathbb{R}$ et $|\sin'| = |\cos| \le 1$ : l'inégalité des accroissements finis donne le résultat. Avec $a = 0$, on retrouve $|\sin x| \le |x|$.`,
      },
      {
        statement: r`La réciproque du premier théorème est fausse.`,
        explanation: r`$f(x) = x^3$ vérifie $f'(0) = 0$ mais n'a pas d'extremum en $0$ : elle est strictement croissante sur $\mathbb{R}$. Une dérivée nulle désigne un point **candidat** à l'extremum, rien de plus.`,
      },
    ],
  },
};

export const ROLLE_MEAN_VALUE_METHOD: HandwrittenSheet = {
  notion: "rolle-mean-value",
  kind: "method",
  content: {
    goal: r`Utiliser le théorème de Rolle ou celui des accroissements finis pour prouver qu'une dérivée s'annule, compter des racines, ou encadrer une différence $f(b) - f(a)$.`,
    whenToUse: r`On demande l'existence d'un point où une dérivée prend une valeur donnée ; on veut compter les racines d'une fonction ou de ses dérivées ; on cherche une inégalité entre $f(b) - f(a)$ et $b - a$, ou la limite d'une différence $f(x + 1) - f(x)$.`,
    steps: [
      {
        title: "Choisir la fonction et le segment",
        detail: r`Pour un encadrement de $f(b) - f(a)$, appliquer les accroissements finis à $f$ sur $[a, b]$. Pour montrer que $g$ s'annule, chercher une primitive $f$ de $g$ (ou une fonction dont $g$ est la dérivée à un facteur près) prenant deux fois la même valeur.`,
      },
      {
        title: "Vérifier les hypothèses",
        detail: r`Continuité sur le **segment** fermé, dérivabilité sur l'**ouvert**, et pour Rolle l'égalité $f(a) = f(b)$. Une seule de ces hypothèses manquante suffit à rendre la conclusion fausse.`,
      },
      {
        title: "Écrire l'égalité, puis encadrer",
        detail: r`$f(b) - f(a) = f'(c)(b - a)$ avec $c \in \, ]a, b[$. On ne connaît pas $c$ : on encadre $f'(c)$ grâce aux variations de $f'$ sur $]a, b[$, ce qui encadre $f(b) - f(a)$.`,
      },
      {
        title: "Pour compter des racines, itérer",
        detail: r`Si $f$ a $k$ racines distinctes sur un intervalle, Rolle entre deux racines consécutives donne $k - 1$ racines distinctes de $f'$, strictement intercalées. Réciproquement, si $f'$ s'annule au plus $m$ fois, $f$ s'annule au plus $m + 1$ fois.`,
      },
    ],
    pitfalls: [
      {
        statement: r`Croire que le point $c$ est unique, ou qu'il est connu : le théorème n'en donne que l'existence, et $c$ dépend de $a$ et $b$.`,
      },
      {
        statement: "Oublier la continuité aux extrémités.",
        counterexample: r`La fonction valant $x$ sur $[0, 1[$ et $0$ en $1$ est dérivable sur $]0, 1[$ avec $f(0) = f(1) = 0$, mais $f' = 1$ partout sur $]0, 1[$ : elle n'est pas continue en $1$.`,
      },
      {
        statement: r`Appliquer Rolle à une fonction à valeurs complexes ou vectorielles : il n'y vaut plus. Seule l'inégalité des accroissements finis survit.`,
        counterexample: r`$f(t) = e^{it}$ sur $[0, 2\pi]$ vérifie $f(0) = f(2\pi)$, mais $|f'(t)| = |ie^{it}| = 1$ ne s'annule jamais.`,
      },
    ],
    workedExample: {
      statement: r`Montrer que, pour tout $x > 0$ : $\displaystyle \frac{x}{1 + x} < \ln(1 + x) < x$.`,
      solution: r`$\ln$ est continue et dérivable sur $[1, 1 + x]$. Par les accroissements finis, il existe $c \in \, ]1, 1 + x[$ tel que

$$\ln(1 + x) - \ln 1 = \frac{1}{c} \cdot x.$$

Comme $1 < c < 1 + x$, on a $\frac{1}{1 + x} < \frac{1}{c} < 1$, et en multipliant par $x > 0$ :

$$\frac{x}{1 + x} < \ln(1 + x) < x.$$

Les inégalités sont strictes parce que $c$ est strictement entre $1$ et $1 + x$ : c'est l'intérêt d'avoir $c$ dans l'**ouvert**.`,
    },
  },
};
