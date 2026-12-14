import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const INTEGERS_MOD_N_COURSE: HandwrittenSheet = {
  notion: "integers-mod-n",
  kind: "course",
  content: {
    intro: r`Plutôt que d'écrire des congruences entre entiers, on peut calculer directement avec les classes de congruence : elles forment un anneau fini à $n$ éléments, $\mathbb{Z}/n\mathbb{Z}$, où une congruence devient une égalité. La question centrale est alors de savoir par quels éléments on peut diviser, et la réponse est donnée par le théorème de Bézout.`,
    definitions: [
      {
        term: "Classe de congruence, ensemble ℤ/nℤ",
        statement: r`Soit $n \geq 2$ un entier. La **classe** de $a \in \mathbb{Z}$ modulo $n$ est l'ensemble des entiers congrus à $a$ :
$$\overline{a} = a + n\mathbb{Z} = \{a + kn \mid k \in \mathbb{Z}\}.$$
On a $\overline{a} = \overline{b}$ si et seulement si $a \equiv b \pmod n$. L'ensemble des classes est noté $\mathbb{Z}/n\mathbb{Z}$ ; il a exactement $n$ éléments : $\mathbb{Z}/n\mathbb{Z} = \{\overline{0}, \overline{1}, \dots, \overline{n - 1}\}$.`,
      },
      {
        term: "Addition et multiplication des classes",
        statement: r`On pose $\overline{a} + \overline{b} = \overline{a + b}$ et $\overline{a} \times \overline{b} = \overline{ab}$. Ces définitions ont un sens parce que le résultat ne dépend pas des représentants choisis : si $\overline{a} = \overline{a'}$ et $\overline{b} = \overline{b'}$, alors $\overline{a + b} = \overline{a' + b'}$ et $\overline{ab} = \overline{a'b'}$.`,
      },
      {
        term: "Inversible, diviseur de zéro",
        statement: r`Un élément $x \in \mathbb{Z}/n\mathbb{Z}$ est **inversible** s'il existe $y \in \mathbb{Z}/n\mathbb{Z}$ tel que $xy = \overline{1}$ ; un tel $y$ est unique, on le note $x^{-1}$. L'ensemble des inversibles est noté $(\mathbb{Z}/n\mathbb{Z})^\times$. Un élément $x \neq \overline{0}$ est un **diviseur de zéro** s'il existe $y \neq \overline{0}$ tel que $xy = \overline{0}$.`,
      },
    ],
    theorems: [
      {
        name: "Structure d'anneau",
        statement: r`Muni de ces deux opérations, $\mathbb{Z}/n\mathbb{Z}$ est un anneau commutatif, de neutres $\overline{0}$ et $\overline{1}$, et l'opposé de $\overline{a}$ est $\overline{-a} = \overline{n - a}$. L'application $a \mapsto \overline{a}$ est un morphisme d'anneaux surjectif de $\mathbb{Z}$ sur $\mathbb{Z}/n\mathbb{Z}$, de noyau $n\mathbb{Z}$.`,
        proofIdea: r`L'indépendance vis-à-vis des représentants est exactement la compatibilité des congruences avec la somme et le produit. Les règles de calcul (associativité, commutativité, distributivité) se vérifient ensuite sur des représentants, où ce sont celles de $\mathbb{Z}$.`,
      },
      {
        name: "Éléments inversibles",
        statement: r`Pour $a \in \mathbb{Z}$, la classe $\overline{a}$ est inversible dans $\mathbb{Z}/n\mathbb{Z}$ si et seulement si $a \wedge n = 1$. Dans ce cas, si $au + nv = 1$ est une relation de Bézout, alors $\overline{a}^{-1} = \overline{u}$. Si au contraire $\overline{a} \neq \overline{0}$ et $a \wedge n \neq 1$, alors $\overline{a}$ est un diviseur de zéro. Un élément non nul de $\mathbb{Z}/n\mathbb{Z}$ est donc soit inversible, soit diviseur de zéro, jamais les deux.`,
        proofIdea: r`$\overline{a}\,\overline{u} = \overline{1}$ signifie qu'il existe $v \in \mathbb{Z}$ avec $au + nv = 1$, ce qui équivaut à $a \wedge n = 1$ par le théorème de Bézout. Si $d = a \wedge n > 1$ et $\overline{a} \neq \overline{0}$, alors $a \times \frac{n}{d} = \frac{a}{d} \times n$ est multiple de $n$, donc $\overline{a} \times \overline{n/d} = \overline{0}$, avec $\overline{n/d} \neq \overline{0}$ car $1 \leq \frac{n}{d} < n$. Enfin, si $x$ est inversible et $xy = \overline{0}$, alors $y = x^{-1}xy = \overline{0}$.`,
      },
      {
        name: "ℤ/nℤ est un corps si et seulement si n est premier",
        statement: r`Pour $n \geq 2$, les propriétés suivantes sont équivalentes : $n$ est premier ; $\mathbb{Z}/n\mathbb{Z}$ est un corps (tout élément non nul est inversible) ; $\mathbb{Z}/n\mathbb{Z}$ est intègre (il n'a pas de diviseur de zéro).`,
        proofIdea: r`Si $n$ est premier, tout $a \in \{1, \dots, n - 1\}$ est premier avec $n$, donc $\overline{a}$ est inversible. Un corps est intègre, puisqu'un inversible n'est pas diviseur de zéro. Enfin, si $n$ est composé, $n = ab$ avec $1 < a, b < n$, et $\overline{a}\,\overline{b} = \overline{0}$ avec $\overline{a} \neq \overline{0}$ et $\overline{b} \neq \overline{0}$ : l'anneau n'est pas intègre.`,
      },
      {
        name: "Équation du premier degré",
        statement: r`Soient $a, b \in \mathbb{Z}$ et $d = a \wedge n$. L'équation $\overline{a}\,x = \overline{b}$ d'inconnue $x \in \mathbb{Z}/n\mathbb{Z}$ a des solutions si et seulement si $d$ divise $b$. Elle en a alors exactement $d$ : si $\overline{x_0}$ est l'une d'elles, ce sont les classes de $x_0 + k\,\frac{n}{d}$ pour $k = 0, 1, \dots, d - 1$. En particulier, si $\overline{a}$ est inversible, l'unique solution est $x = \overline{a}^{-1}\,\overline{b}$.`,
        proofIdea: r`Il existe $x \in \mathbb{Z}$ avec $ax \equiv b \pmod n$ si et seulement si $b \in a\mathbb{Z} + n\mathbb{Z} = d\mathbb{Z}$. Si $x_0$ et $x$ sont deux solutions entières, $n$ divise $a(x - x_0)$, donc $\frac{n}{d}$ divise $\frac{a}{d}(x - x_0)$ ; comme $\frac{n}{d}$ et $\frac{a}{d}$ sont premiers entre eux, le lemme de Gauss donne $\frac{n}{d} \mid x - x_0$. Réciproquement, les $x_0 + k\frac{n}{d}$ sont solutions, et ils forment $d$ classes distinctes modulo $n$.`,
      },
    ],
    examples: [
      {
        statement: r`Inversibles et diviseurs de zéro de $\mathbb{Z}/6\mathbb{Z}$.`,
        explanation: r`Les entiers de $\{1, \dots, 5\}$ premiers avec $6$ sont $1$ et $5$ : $(\mathbb{Z}/6\mathbb{Z})^\times = \{\overline{1}, \overline{5}\}$, et $\overline{5}^{-1} = \overline{5}$ puisque $25 = 4 \times 6 + 1$. Les trois autres éléments non nuls sont des diviseurs de zéro : $\overline{2} \times \overline{3} = \overline{0}$ et $\overline{4} \times \overline{3} = \overline{12} = \overline{0}$. Le nombre d'inversibles de $\mathbb{Z}/n\mathbb{Z}$ est l'indicatrice d'Euler $\varphi(n)$, étudiée à part.`,
      },
      {
        statement: r`$\mathbb{Z}/7\mathbb{Z}$ est un corps : inverses, et résolution de $\overline{3}\,x = \overline{4}$.`,
        explanation: r`$\overline{1}$ et $\overline{6} = \overline{-1}$ sont leurs propres inverses ; $\overline{2} \times \overline{4} = \overline{8} = \overline{1}$ et $\overline{3} \times \overline{5} = \overline{15} = \overline{1}$. Donc $\overline{3}^{-1} = \overline{5}$, et l'équation $\overline{3}\,x = \overline{4}$ a pour unique solution $x = \overline{5} \times \overline{4} = \overline{20} = \overline{6}$. Contrôle : $3 \times 6 = 18 = 2 \times 7 + 4$.`,
      },
      {
        statement: r`L'équation $x^2 = \overline{1}$ a quatre solutions dans $\mathbb{Z}/8\mathbb{Z}$.`,
        explanation: r`$1^2 = 1$, $3^2 = 9$, $5^2 = 25$ et $7^2 = 49$ sont tous congrus à $1$ modulo $8$ : les solutions sont $\overline{1}, \overline{3}, \overline{5}, \overline{7}$. Dans un anneau qui n'est pas intègre, une équation de degré $2$ peut avoir plus de deux solutions. Dans le corps $\mathbb{Z}/p\mathbb{Z}$, $p$ premier, $x^2 = \overline{1}$ s'écrit $(x - \overline{1})(x + \overline{1}) = \overline{0}$ et n'a que les solutions $\overline{1}$ et $\overline{-1}$.`,
      },
    ],
  },
};

export const INTEGERS_MOD_N_METHOD: HandwrittenSheet = {
  notion: "integers-mod-n",
  kind: "method",
  content: {
    goal: r`Calculer l'inverse d'une classe dans $\mathbb{Z}/n\mathbb{Z}$ et résoudre une équation $\overline{a}\,x = \overline{b}$, c'est-à-dire une congruence $ax \equiv b \pmod n$, que $\overline{a}$ soit inversible ou non.`,
    whenToUse: r`L'énoncé demande un inverse modulo $n$, de résoudre $ax \equiv b \pmod n$, ou contient une étape où l'on voudrait « diviser par $a$ » dans une congruence. Pour un petit module, on peut chercher l'inverse par essais ; dès que $n$ dépasse quelques dizaines, l'algorithme d'Euclide étendu est plus sûr.`,
    steps: [
      {
        title: "Calculer d = a ∧ n",
        detail: r`Par l'algorithme d'Euclide appliqué à $n$ et $a$ (après avoir éventuellement réduit $a$ modulo $n$). Si $d = 1$, $\overline{a}$ est inversible : passer à l'étape suivante. Sinon, aller directement à l'étape « Si $d > 1$ ».`,
      },
      {
        title: "Trouver l'inverse par une relation de Bézout",
        detail: r`Remonter l'algorithme d'Euclide pour obtenir $au + nv = 1$. Alors $au \equiv 1 \pmod n$ : l'inverse de $\overline{a}$ est $\overline{u}$. Ramener $u$ dans $\{0, \dots, n - 1\}$ en ajoutant un multiple de $n$, puis contrôler en calculant $au$ modulo $n$.`,
      },
      {
        title: "Multiplier par l'inverse",
        detail: r`Multiplier les deux membres de $ax \equiv b \pmod n$ par $u$ : on obtient $x \equiv ub \pmod n$. Comme $\overline{u}$ est inversible, c'est une équivalence : il y a une unique solution dans $\mathbb{Z}/n\mathbb{Z}$, et les solutions entières sont les $x = ub + kn$, $k \in \mathbb{Z}$.`,
      },
      {
        title: "Si d > 1 : tester, puis diviser le module aussi",
        detail: r`Si $d$ ne divise pas $b$, il n'y a aucune solution. Si $d \mid b$, poser $a = da'$, $b = db'$, $n = dn'$ : la congruence équivaut à $a'x \equiv b' \pmod{n'}$, où $a' \wedge n' = 1$. La résoudre par les étapes précédentes : $x \equiv x_0 \pmod{n'}$. Modulo $n$, cela donne $d$ solutions : les classes de $x_0,\ x_0 + n',\ \dots,\ x_0 + (d - 1)n'$.`,
      },
      {
        title: "Vérifier",
        detail: r`Reporter une solution dans la congruence de départ. Une erreur de signe sur le coefficient de Bézout se voit immédiatement.`,
      },
    ],
    pitfalls: [
      {
        statement: r`Simplifier par un facteur non inversible sans diviser le module.`,
        counterexample: r`Pour $4x \equiv 2 \pmod 6$, « simplifier par $2$ » donnerait $2x \equiv 1 \pmod 6$, qui n'a aucune solution ($2x - 1$ est impair). Pourtant $x = 2$ et $x = 5$ conviennent : $8 = 6 + 2$ et $20 = 18 + 2$. Le calcul correct divise aussi le module : $2x \equiv 1 \pmod 3$, soit $x \equiv 2 \pmod 3$, ce qui donne bien les classes de $2$ et de $5$ modulo $6$.`,
      },
      {
        statement: r`Utiliser « un produit est nul si et seulement si l'un des facteurs est nul » dans $\mathbb{Z}/n\mathbb{Z}$ avec $n$ composé.`,
        counterexample: r`Dans $\mathbb{Z}/6\mathbb{Z}$, l'équation $x^2 = x$ s'écrit $x(x - \overline{1}) = \overline{0}$, mais elle n'a pas que les solutions $\overline{0}$ et $\overline{1}$ : $\overline{3}$ et $\overline{4}$ conviennent aussi, car $9 = 6 + 3$ et $16 = 12 + 4$.`,
      },
      {
        statement: r`Définir une application sur $\mathbb{Z}/n\mathbb{Z}$ par une formule sur un représentant, sans vérifier que le résultat ne dépend pas du représentant choisi.`,
        counterexample: r`« $\overline{a} \mapsto \overline{a}$ » ne définit pas une application de $\mathbb{Z}/3\mathbb{Z}$ dans $\mathbb{Z}/6\mathbb{Z}$ : $0$ et $3$ ont la même classe modulo $3$, mais pas modulo $6$. Dans l'autre sens, de $\mathbb{Z}/6\mathbb{Z}$ dans $\mathbb{Z}/3\mathbb{Z}$, la formule est légitime, car $3$ divise $6$ : deux entiers congrus modulo $6$ le sont modulo $3$.`,
      },
    ],
    workedExample: {
      statement: r`1. Montrer que $\overline{17}$ est inversible dans $\mathbb{Z}/60\mathbb{Z}$ et calculer son inverse.

2. Résoudre dans $\mathbb{Z}$ la congruence $17x \equiv 5 \pmod{60}$.

3. Résoudre dans $\mathbb{Z}$ les congruences $51x \equiv 15 \pmod{180}$ et $51x \equiv 16 \pmod{180}$.`,
      solution: r`**1.** Algorithme d'Euclide :

$$60 = 3 \times 17 + 9, \qquad 17 = 1 \times 9 + 8, \qquad 9 = 1 \times 8 + 1.$$

Le dernier reste non nul est $1$ : $17 \wedge 60 = 1$, donc $\overline{17}$ est inversible. En remontant :

$$1 = 9 - 8 = 9 - (17 - 9) = 2 \times 9 - 17 = 2 \times (60 - 3 \times 17) - 17 = 2 \times 60 - 7 \times 17.$$

Donc $17 \times (-7) \equiv 1 \pmod{60}$, et $\overline{17}^{-1} = \overline{-7} = \overline{53}$. Contrôle : $17 \times 53 = 901 = 15 \times 60 + 1$.

**2.** En multipliant par $-7$, qui est inversible modulo $60$ : $17x \equiv 5 \pmod{60}$ équivaut à $x \equiv -35 \equiv 25 \pmod{60}$. Les solutions sont les entiers $x = 25 + 60k$, $k \in \mathbb{Z}$. Contrôle : $17 \times 25 = 425 = 7 \times 60 + 5$.

**3.** Ici $51 = 3 \times 17$ et $180 = 3 \times 60$, avec $17 \wedge 60 = 1$, donc $51 \wedge 180 = 3$ : $\overline{51}$ n'est pas inversible dans $\mathbb{Z}/180\mathbb{Z}$.

Pour le second membre $15$ : $3$ divise $15$, et en divisant tout par $3$, module compris, $51x \equiv 15 \pmod{180}$ équivaut à $17x \equiv 5 \pmod{60}$, c'est-à-dire à $x \equiv 25 \pmod{60}$ d'après la question 2. Les solutions sont les entiers $x = 25 + 60k$, $k \in \mathbb{Z}$ ; modulo $180$, cela fait trois classes : celles de $25$, $85$ et $145$. Contrôle : $51 \times 25 = 1275 = 7 \times 180 + 15$.

Pour le second membre $16$ : si $51x \equiv 16 \pmod{180}$, alors $3$ divise $51x - 16$ (car $3$ divise $180$), donc $3$ divise $16$, ce qui est faux. Cette congruence n'a aucune solution.`,
    },
  },
};
