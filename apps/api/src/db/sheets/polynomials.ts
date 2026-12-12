import type { HandwrittenSheet } from "./define.ts";

export const POLYNOMIALS_COURSE: HandwrittenSheet = {
  notion: "polynomials",
  kind: "course",
  content: {
    intro: String.raw`Les polynômes à coefficients dans $\mathbb{K} = \mathbb{Q}$, $\mathbb{R}$ ou $\mathbb{C}$ se divisent comme les entiers, avec un reste de degré plus petit que le diviseur. Les racines d'un polynôme correspondent à ses facteurs de degré $1$, et leur multiplicité se lit sur les dérivées successives.`,
    definitions: [
      {
        term: "Degré",
        statement: String.raw`Le **degré** d'un polynôme non nul $P = \sum_{k=0}^{n} a_k X^k$ avec $a_n \neq 0$ est $\deg P = n$, et $a_n$ est son coefficient dominant ; par convention $\deg 0 = -\infty$. Pour $P, Q \in \mathbb{K}[X]$ : $\deg(PQ) = \deg P + \deg Q$ et $\deg(P + Q) \le \max(\deg P, \deg Q)$.`,
      },
      {
        term: "Racine, multiplicité",
        statement: String.raw`$a \in \mathbb{K}$ est une **racine** de $P$ si $P(a) = 0$. Pour $P \neq 0$, sa **multiplicité** est le plus grand entier $m$ tel que $(X - a)^m$ divise $P$ ; la racine est simple si $m = 1$, multiple si $m \ge 2$.`,
      },
      {
        term: "Polynôme scindé",
        statement: String.raw`Un polynôme non constant est **scindé** sur $\mathbb{K}$ s'il s'écrit $P = c \prod_{i=1}^{n} (X - a_i)$ avec $c, a_1, \dots, a_n \in \mathbb{K}$, autrement dit si la somme des multiplicités de ses racines dans $\mathbb{K}$ est égale à son degré.`,
      },
    ],
    theorems: [
      {
        name: "Division euclidienne",
        statement: String.raw`Pour $A, B \in \mathbb{K}[X]$ avec $B \neq 0$, il existe un unique couple $(Q, R)$ de polynômes tel que $A = BQ + R$ et $\deg R < \deg B$.`,
        proofIdea: String.raw`Existence par récurrence sur $\deg A$ : si $\deg A \ge \deg B$, on retranche à $A$ le multiple $\frac{a_n}{b_p} X^{n-p} B$ qui annule son terme dominant. Unicité : si $BQ + R = BQ' + R'$, alors $B(Q - Q') = R' - R$, de degré $< \deg B$, ce qui force $Q = Q'$.`,
      },
      {
        name: "Racines et divisibilité",
        statement: String.raw`$a$ est racine de $P$ si et seulement si $X - a$ divise $P$. Un polynôme non nul de degré $n$ a au plus $n$ racines, comptées avec multiplicité. En particulier, un polynôme de degré au plus $n$ qui a $n + 1$ racines distinctes, ou une infinité de racines, est nul.`,
        proofIdea: String.raw`Le reste de la division de $P$ par $X - a$ est une constante, égale à $P(a)$. Des racines distinctes $a_1, \dots, a_k$ de multiplicités $m_i$ donnent des facteurs $(X - a_i)^{m_i}$ premiers entre eux, dont le produit divise $P$ ; on compare les degrés.`,
      },
      {
        name: "Multiplicité et dérivées",
        statement: String.raw`Sur $\mathbb{K} = \mathbb{Q}$, $\mathbb{R}$ ou $\mathbb{C}$, $a$ est racine de $P$ de multiplicité exactement $m \ge 1$ si et seulement si $P(a) = P'(a) = \dots = P^{(m-1)}(a) = 0$ et $P^{(m)}(a) \neq 0$. En particulier, $a$ est racine multiple si et seulement si $P(a) = P'(a) = 0$.`,
        proofIdea: String.raw`Formule de Taylor pour les polynômes : $P = \sum_{k \ge 0} \frac{P^{(k)}(a)}{k!} (X - a)^k$. $(X - a)^m$ divise $P$ si et seulement si les coefficients d'indice $k < m$ sont nuls.`,
      },
      {
        name: "Théorème de d'Alembert-Gauss",
        statement: String.raw`Tout polynôme non constant de $\mathbb{C}[X]$ a au moins une racine complexe ; il est donc scindé sur $\mathbb{C}$. Les polynômes irréductibles de $\mathbb{R}[X]$ sont ceux de degré $1$ et ceux de degré $2$ de discriminant strictement négatif.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Reste de la division de $X^n$ par $(X - 1)(X - 2)$, pour $n \ge 1$.`,
        explanation: String.raw`Le reste est de degré au plus $1$ : $R = aX + b$. En évaluant $X^n = (X - 1)(X - 2)Q + R$ en $1$ et en $2$ : $a + b = 1$ et $2a + b = 2^n$. D'où $R = (2^n - 1)X + 2 - 2^n$.`,
      },
      {
        statement: String.raw`Multiplicité de la racine $1$ dans $P = X^5 - 5X + 4$.`,
        explanation: String.raw`$P(1) = 0$, $P' = 5X^4 - 5$ s'annule en $1$, et $P'' = 20X^3$ vaut $20 \neq 0$ en $1$ : la racine est double. On vérifie : $P = (X - 1)^2 (X^3 + 2X^2 + 3X + 4)$.`,
      },
      {
        statement: String.raw`$X^2 + 1$ sur $\mathbb{R}$ et sur $\mathbb{C}$.`,
        explanation: String.raw`Il n'a pas de racine réelle, et il est irréductible sur $\mathbb{R}$ (degré $2$, discriminant $-4 < 0$). Sur $\mathbb{C}$, il est scindé : $X^2 + 1 = (X - i)(X + i)$.`,
      },
    ],
  },
};

export const POLYNOMIALS_METHOD: HandwrittenSheet = {
  notion: "polynomials",
  kind: "method",
  content: {
    goal: String.raw`Calculer le reste de la division euclidienne d'un polynôme $A$ par un polynôme $B$ dont on connaît les racines, sans poser la division.`,
    whenToUse: String.raw`$A$ est de grand degré ou dépend d'un paramètre ($X^n$, $(X + 1)^n$…) et $B$ est de petit degré, avec des racines explicites, éventuellement multiples ou complexes.`,
    steps: [
      {
        title: "Écrire la forme du reste",
        detail: String.raw`Si $\deg B = p$, le reste s'écrit $R = c_{p-1} X^{p-1} + \dots + c_0$ : il y a $p$ inconnues. On part de $A = BQ + R$, où $Q$ reste inconnu.`,
      },
      {
        title: "Évaluer aux racines de $B$",
        detail: String.raw`Pour chaque racine $r$ de $B$, $B(r) = 0$ donne $A(r) = R(r)$ : une équation par racine distincte.`,
      },
      {
        title: "Dériver pour les racines multiples",
        detail: String.raw`Si $r$ est racine de $B$ de multiplicité $m$, alors $(X - r)^m$ divise $BQ$, donc $A^{(k)}(r) = R^{(k)}(r)$ pour $0 \le k \le m - 1$. On obtient ainsi exactement $p$ équations au total.`,
      },
      {
        title: "Résoudre et vérifier",
        detail: String.raw`Résoudre le système linéaire en $c_0, \dots, c_{p-1}$. Vérifier sur une petite valeur du paramètre (par exemple $n = \deg B$, où le calcul direct est facile).`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Oublier qu'une racine multiple ne fournit qu'une équation par évaluation : il faut dériver pour obtenir les autres.`,
        counterexample: String.raw`Pour $B = (X - 1)^2$, l'évaluation en $1$ ne donne que $R(1) = A(1)$ ; avec $A = X^n$, il faut aussi $R'(1) = A'(1) = n$, d'où $R = nX + 1 - n$.`,
      },
      {
        statement: String.raw`Chercher un reste de degré trop grand : $\deg R < \deg B$, sinon l'unicité est perdue et le système a trop d'inconnues.`,
      },
      {
        statement: String.raw`Pour une racine complexe d'un polynôme réel, ne pas exploiter les parties réelle et imaginaire : une évaluation en $r \in \mathbb{C} \setminus \mathbb{R}$ fournit deux équations réelles.`,
        counterexample: String.raw`Reste de $X^{2026}$ par $X^2 + 1$ : $R = aX + b$ et $R(i) = i^{2026} = -1$ (car $2026 \equiv 2 \pmod 4$), donc $ai + b = -1$, soit $a = 0$ et $b = -1$.`,
      },
    ],
    workedExample: {
      statement: String.raw`Pour $n \ge 3$, calculer le reste de la division euclidienne de $X^n$ par $B = (X - 1)^2 (X + 1)$.`,
      solution: String.raw`$\deg B = 3$, donc $R = aX^2 + bX + c$. La racine double $1$ donne $R(1) = 1$ et $R'(1) = n$ ; la racine simple $-1$ donne $R(-1) = (-1)^n$ :
$$a + b + c = 1, \qquad 2a + b = n, \qquad a - b + c = (-1)^n.$$
En soustrayant la troisième équation à la première : $b = \frac{1 - (-1)^n}{2}$. Puis $a = \frac{n - b}{2}$ et $c = 1 - a - b$.

- Si $n$ est pair : $b = 0$, $a = \frac{n}{2}$, $c = 1 - \frac{n}{2}$, soit $R = \frac{n}{2} X^2 + 1 - \frac{n}{2}$.
- Si $n$ est impair : $b = 1$, $a = \frac{n - 1}{2}$, $c = -\frac{n - 1}{2}$, soit $R = \frac{n - 1}{2} (X^2 - 1) + X$.

Vérification pour $n = 3$ : $X^3 - B = X^3 - (X^3 - X^2 - X + 1) = X^2 + X - 1$, et la formule donne $X^2 - 1 + X$.`,
    },
  },
};
