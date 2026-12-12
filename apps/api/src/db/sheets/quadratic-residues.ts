import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const QUADRATIC_RESIDUES_COURSE: HandwrittenSheet = {
  notion: "quadratic-residues",
  kind: "course",
  content: {
    intro: r`Savoir si un entier est un carré modulo un nombre premier $p$, c'est savoir si l'équation $x^2 \equiv a \pmod p$ a des solutions. Le symbole de Legendre code cette information par $\pm 1$ ; il est multiplicatif et se calcule par le critère d'Euler ou par la loi de réciprocité quadratique.`,
    definitions: [
      {
        term: "Résidu quadratique",
        statement: r`Soit $p$ un nombre premier impair et $a \in \mathbb{Z}$ non divisible par $p$. On dit que $a$ est un **résidu quadratique** modulo $p$ s'il existe $x \in \mathbb{Z}$ tel que $x^2 \equiv a \pmod p$, et un **non-résidu quadratique** sinon.`,
      },
      {
        term: "Symbole de Legendre",
        statement: r`Pour $p$ premier impair et $a \in \mathbb{Z}$, on pose

$$\left(\frac{a}{p}\right) = \begin{cases} 0 & \text{si } p \mid a, \\ 1 & \text{si } a \text{ est un résidu quadratique modulo } p, \\ -1 & \text{sinon.} \end{cases}$$

Il ne dépend que de la classe de $a$ modulo $p$, et l'équation $x^2 \equiv a \pmod p$ a exactement $1 + \left(\frac{a}{p}\right)$ solutions dans $\mathbb{Z}/p\mathbb{Z}$.`,
      },
    ],
    theorems: [
      {
        name: "Nombre de résidus",
        statement: r`Modulo un premier impair $p$, il y a exactement $\frac{p-1}{2}$ résidus quadratiques et $\frac{p-1}{2}$ non-résidus parmi $1, \dots, p - 1$ ; ce sont les classes de $1^2, 2^2, \dots, \left(\frac{p-1}{2}\right)^2$.`,
        proofIdea: r`Dans le corps $\mathbb{F}_p$, $x^2 = y^2$ équivaut à $x = \pm y$, et $x \neq -x$ pour $x \neq 0$ car $p$ est impair : l'application $x \mapsto x^2$ de $\mathbb{F}_p^*$ dans lui-même prend chaque valeur de son image exactement deux fois.`,
      },
      {
        name: "Critère d'Euler",
        statement: r`Pour $p$ premier impair et $a \in \mathbb{Z}$ : $\left(\frac{a}{p}\right) \equiv a^{\frac{p-1}{2}} \pmod p$.`,
        proofIdea: r`Si $p \mid a$, les deux membres sont nuls modulo $p$. Sinon, $\left(a^{\frac{p-1}{2}}\right)^2 = a^{p-1} = 1$ dans $\mathbb{F}_p$ (petit théorème de Fermat), donc $a^{\frac{p-1}{2}} = \pm 1$. Un carré $a = x^2$ donne $a^{\frac{p-1}{2}} = x^{p-1} = 1$ ; ainsi les $\frac{p-1}{2}$ résidus sont racines du polynôme $X^{\frac{p-1}{2}} - 1$, qui n'en a pas d'autre puisqu'il est de degré $\frac{p-1}{2}$. Les non-résidus donnent donc $-1$.`,
      },
      {
        name: "Multiplicativité",
        statement: r`Pour tous $a, b \in \mathbb{Z}$ : $\left(\frac{ab}{p}\right) = \left(\frac{a}{p}\right)\left(\frac{b}{p}\right)$. En particulier, le produit de deux non-résidus est un résidu.`,
        proofIdea: r`Par le critère d'Euler, les deux membres sont congrus à $(ab)^{\frac{p-1}{2}}$ modulo $p$ ; comme ils valent $0$ ou $\pm 1$ et que $p \geq 3$, ils sont égaux.`,
      },
      {
        name: "Lois complémentaires",
        statement: r`Pour $p$ premier impair :

$$\left(\frac{-1}{p}\right) = (-1)^{\frac{p-1}{2}}, \qquad \left(\frac{2}{p}\right) = (-1)^{\frac{p^2-1}{8}}.$$

Autrement dit, $-1$ est un carré modulo $p$ si et seulement si $p \equiv 1 \pmod 4$, et $2$ l'est si et seulement si $p \equiv \pm 1 \pmod 8$.`,
        proofIdea: r`La première est le critère d'Euler pour $a = -1$. La seconde vient du lemme de Gauss : $\left(\frac{2}{p}\right) = (-1)^\mu$, où $\mu$ est le nombre d'entiers parmi $2, 4, \dots, p - 1$ qui dépassent $\frac{p}{2}$, et l'on compte $\mu$ selon $p$ modulo $8$.`,
      },
      {
        name: "Loi de réciprocité quadratique",
        statement: r`Pour $p \neq q$ premiers impairs : $\left(\frac{p}{q}\right)\left(\frac{q}{p}\right) = (-1)^{\frac{p-1}{2}\cdot\frac{q-1}{2}}$. Les deux symboles sont donc égaux, sauf si $p \equiv q \equiv 3 \pmod 4$, auquel cas ils sont opposés.`,
      },
    ],
    examples: [
      {
        statement: r`Les résidus quadratiques modulo $11$.`,
        explanation: r`$1^2, 2^2, 3^2, 4^2, 5^2$ valent $1, 4, 9, 5, 3$ modulo $11$ : les résidus sont $\{1, 3, 4, 5, 9\}$, soit $\frac{11-1}{2} = 5$ classes. On retrouve $\left(\frac{2}{11}\right) = -1$, car $11 \equiv 3 \pmod 8$, et en effet $2^5 = 32 \equiv -1 \pmod{11}$.`,
      },
      {
        statement: r`Le produit de deux non-résidus modulo $7$.`,
        explanation: r`Les résidus modulo $7$ sont $\{1, 2, 4\}$ ; $3$ et $5$ sont des non-résidus, et $3 \times 5 = 15 \equiv 1$ est bien un résidu.`,
      },
      {
        statement: r`$x^2 \equiv 3 \pmod{13}$ a-t-elle des solutions ?`,
        explanation: r`Oui : $13 \equiv 1 \pmod 4$, donc par réciprocité $\left(\frac{3}{13}\right) = \left(\frac{13}{3}\right) = \left(\frac{1}{3}\right) = 1$. Les deux solutions sont $x \equiv \pm 4$, puisque $16 \equiv 3 \pmod{13}$.`,
      },
    ],
  },
};

export const QUADRATIC_RESIDUES_METHOD: HandwrittenSheet = {
  notion: "quadratic-residues",
  kind: "method",
  content: {
    goal: r`Décider si un entier $a$ est un carré modulo un nombre premier impair $p$, c'est-à-dire calculer le symbole de Legendre $\left(\frac{a}{p}\right)$.`,
    whenToUse: r`Une équation $x^2 \equiv a \pmod p$, ou plus généralement $ax^2 + bx + c \equiv 0 \pmod p$ avec $p \nmid a$ (elle a une solution si et seulement si son discriminant $b^2 - 4ac$ est un carré modulo $p$) ; une question « $a$ est-il un carré modulo $p$ ? » ; une obstruction à l'existence de solutions entières d'une équation diophantienne.`,
    steps: [
      {
        title: r`Réduire $a$ modulo $p$`,
        detail: r`Remplacer $a$ par son reste modulo $p$, ou par un représentant de petite valeur absolue : $\left(\frac{a}{p}\right)$ ne dépend que de la classe de $a$. Si $p \mid a$, le symbole vaut $0$ et $x \equiv 0$ est l'unique solution.`,
      },
      {
        title: "Factoriser et utiliser la multiplicativité",
        detail: r`Écrire $a = \pm 2^k q_1 \cdots q_m$ avec des $q_i$ premiers impairs, puis $\left(\frac{a}{p}\right) = \left(\frac{\pm 1}{p}\right)\left(\frac{2}{p}\right)^k \prod_i \left(\frac{q_i}{p}\right)$. Un facteur carré disparaît : $\left(\frac{b^2 c}{p}\right) = \left(\frac{c}{p}\right)$ si $p \nmid b$.`,
      },
      {
        title: "Traiter chaque facteur",
        detail: r`Pour $-1$ et $2$, appliquer les lois complémentaires. Pour un premier impair $q$, soit utiliser la réciprocité pour se ramener à $\left(\frac{p}{q}\right)$, avec $p$ réduit modulo $q$, plus petit ; soit, si $p$ est petit, calculer $q^{\frac{p-1}{2}}$ modulo $p$ par exponentiation rapide (critère d'Euler).`,
      },
      {
        title: "Conclure et, si possible, exhiber une racine",
        detail: r`Si le symbole vaut $1$, il y a exactement deux solutions $\pm x_0$. Pour un petit $p$, on trouve $x_0$ en essayant les carrés des entiers de $1$ à $\frac{p-1}{2}$ : la vérification $x_0^2 \equiv a$ contrôle tout le calcul.`,
      },
    ],
    pitfalls: [
      {
        statement: "Croire qu'une somme de résidus est un résidu.",
        counterexample: r`Modulo $7$, $1$ et $2$ sont des résidus, mais $1 + 2 = 3$ n'en est pas un. Seul le produit se comporte bien.`,
      },
      {
        statement: r`Appliquer le critère d'Euler ou la multiplicativité modulo un entier composé.`,
        counterexample: r`Modulo $15$, $2$ n'est pas un carré (il ne l'est pas modulo $3$), et pourtant $\left(\frac{2}{3}\right)\left(\frac{2}{5}\right) = (-1)(-1) = 1$. Un entier est un carré modulo $n$ si et seulement s'il l'est modulo chaque facteur $p^k$ de la décomposition de $n$ en facteurs premiers (lemme chinois).`,
      },
      {
        statement: r`Utiliser la réciprocité sans vérifier que les deux nombres sont des premiers impairs distincts, ou oublier le signe quand $p \equiv q \equiv 3 \pmod 4$.`,
        counterexample: r`$\left(\frac{3}{7}\right) = -\left(\frac{7}{3}\right) = -\left(\frac{1}{3}\right) = -1$ : sans le signe, on conclurait à tort que $3$ est un carré modulo $7$, dont les carrés non nuls sont $1, 2, 4$.`,
      },
    ],
    workedExample: {
      statement: r`L'équation $x^2 \equiv 6 \pmod{23}$ a-t-elle des solutions ? Si oui, les donner.`,
      solution: r`Par multiplicativité, $\left(\frac{6}{23}\right) = \left(\frac{2}{23}\right)\left(\frac{3}{23}\right)$.

- $23 \equiv 7 \equiv -1 \pmod 8$, donc $\left(\frac{2}{23}\right) = 1$.
- Pour $\left(\frac{3}{23}\right)$, critère d'Euler : $3^3 = 27 \equiv 4$, $3^9 \equiv 4^3 = 64 \equiv 18$, puis $3^{11} \equiv 18 \times 9 = 162 \equiv 1 \pmod{23}$. Donc $\left(\frac{3}{23}\right) = 1$. (Par réciprocité, avec $3 \equiv 23 \equiv 3 \pmod 4$ : $\left(\frac{3}{23}\right) = -\left(\frac{23}{3}\right) = -\left(\frac{2}{3}\right) = 1$.)

Ainsi $\left(\frac{6}{23}\right) = 1$ : il y a deux solutions. En essayant les carrés, $11^2 = 121 = 5 \times 23 + 6$ : les solutions sont $x \equiv \pm 11$, soit $x \equiv 11$ ou $x \equiv 12 \pmod{23}$.`,
    },
  },
};
