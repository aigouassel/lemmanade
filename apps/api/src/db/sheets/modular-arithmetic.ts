import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const MODULAR_ARITHMETIC_COURSE: HandwrittenSheet = {
  notion: "modular-arithmetic",
  kind: "course",
  content: {
    intro: r`Calculer modulo $n$, c'est ne retenir d'un entier que son reste dans la division par $n$, comme on le fait avec les heures modulo $12$. Les congruences se manipulent presque comme des égalités : on peut les additionner, les multiplier, les élever à une puissance. C'est ce qui permet de trouver le reste d'un nombre gigantesque sans jamais le calculer.`,
    definitions: [
      {
        term: "Congruence modulo n",
        statement: r`Soit $n \geq 1$ un entier. Deux entiers $a, b \in \mathbb{Z}$ sont **congrus modulo $n$** si $n$ divise $a - b$, c'est-à-dire s'il existe $k \in \mathbb{Z}$ tel que $a = b + kn$. On note $a \equiv b \pmod n$, ou $a \equiv b \ [n]$. En particulier, $a \equiv 0 \pmod n$ signifie que $n$ divise $a$.`,
      },
      {
        term: "Reste et représentants",
        statement: r`Si $r$ est le reste de la division euclidienne de $a$ par $n$, alors $a \equiv r \pmod n$, et $r$ est le seul entier de $\{0, 1, \dots, n - 1\}$ congru à $a$. Tout entier congru à $a$ modulo $n$ est un **représentant** de $a$ ; dans un calcul, on choisit le plus commode, souvent le plus petit en valeur absolue : par exemple $n - 1 \equiv -1 \pmod n$.`,
      },
    ],
    theorems: [
      {
        name: "Relation d'équivalence et restes",
        statement: r`La congruence modulo $n$ est une relation d'équivalence sur $\mathbb{Z}$. Deux entiers sont congrus modulo $n$ si et seulement s'ils ont le même reste dans la division euclidienne par $n$. Il y a donc exactement $n$ classes d'équivalence, celles de $0, 1, \dots, n - 1$.`,
        proofIdea: r`Réflexivité : $n \mid 0$. Symétrie : $b - a = -(a - b)$. Transitivité : $a - c = (a - b) + (b - c)$. Si $a = nq + r$ et $b = nq' + r'$ sont les divisions euclidiennes, $a - b = n(q - q') + (r - r')$ avec $|r - r'| < n$ : $n$ divise $a - b$ si et seulement s'il divise $r - r'$, c'est-à-dire si et seulement si $r = r'$.`,
      },
      {
        name: "Compatibilité avec les opérations",
        statement: r`Si $a \equiv a' \pmod n$ et $b \equiv b' \pmod n$, alors
$$a + b \equiv a' + b', \qquad a - b \equiv a' - b', \qquad ab \equiv a'b' \pmod n,$$
et $a^k \equiv a'^k \pmod n$ pour tout $k \in \mathbb{N}$. Dans une somme ou un produit, on peut donc remplacer chaque terme par un entier qui lui est congru.`,
        proofIdea: r`Pour le produit : $ab - a'b' = a(b - b') + (a - a')b'$ est une combinaison de deux multiples de $n$. La somme et la différence sont immédiates, et les puissances s'obtiennent par récurrence sur $k$ à partir du produit.`,
      },
      {
        name: "Puissances modulo n",
        statement: r`Soient $a \in \mathbb{Z}$ et $m \geq 1$ tels que $a^m \equiv 1 \pmod n$. Alors, pour tout $k \in \mathbb{N}$, $a^k \equiv a^r \pmod n$, où $r$ est le reste de la division euclidienne de $k$ par $m$. Sans cette hypothèse, la suite des restes de $a^k$ modulo $n$ est toujours périodique à partir d'un certain rang.`,
        proofIdea: r`Si $k = mq + r$, alors $a^k = (a^m)^q\, a^r \equiv 1^q\, a^r = a^r$. Dans le cas général, parmi $a^0, a^1, \dots, a^n$, deux puissances ont le même reste : $a^i \equiv a^j$ avec $i < j$. En multipliant par $a^{k - i}$, on obtient $a^{k + (j - i)} \equiv a^k$ pour tout $k \geq i$.`,
      },
      {
        name: "Changement de module",
        statement: r`Soient $a, b \in \mathbb{Z}$.

- Si $a \equiv b \pmod n$ et si $d \geq 1$ divise $n$, alors $a \equiv b \pmod d$.
- Pour tout entier $c \geq 1$ : $a \equiv b \pmod n$ si et seulement si $ac \equiv bc \pmod{nc}$.`,
        proofIdea: r`Si $d \mid n$ et $n \mid a - b$, alors $d \mid a - b$ par transitivité. Pour le second point : $n$ divise $a - b$ si et seulement si $nc$ divise $(a - b)c$. Simplifier une congruence par $c$ est donc permis à condition de diviser aussi le module.`,
      },
    ],
    examples: [
      {
        statement: r`Critères de divisibilité par $9$ et par $11$.`,
        explanation: r`Comme $10 \equiv 1 \pmod 9$, on a $10^k \equiv 1 \pmod 9$ pour tout $k$ : un entier $c_p 10^p + \dots + c_1 10 + c_0$ est congru modulo $9$ à la somme $c_p + \dots + c_0$ de ses chiffres. Comme $10 \equiv -1 \pmod{11}$, il est congru modulo $11$ à la somme alternée $c_0 - c_1 + c_2 - \dots$ Par exemple, pour $918\,082$ : $2 - 8 + 0 - 8 + 1 - 9 = -22 \equiv 0 \pmod{11}$, donc $11$ divise $918\,082$ (en effet $918\,082 = 11 \times 83\,462$).`,
      },
      {
        statement: r`L'équation $x^2 + y^2 = 2023$ n'a pas de solution dans $\mathbb{Z}^2$.`,
        explanation: r`Modulo $4$, un entier est congru à $0, 1, 2$ ou $3$, donc son carré à $0, 1, 4 \equiv 0$ ou $9 \equiv 1$ : un carré est congru à $0$ ou $1$ modulo $4$. Une somme de deux carrés est donc congrue à $0$, $1$ ou $2$, jamais à $3$. Or $2023 = 4 \times 505 + 3$. Regarder une équation modulo un entier bien choisi est le moyen le plus courant de prouver qu'elle n'a pas de solution entière.`,
      },
      {
        statement: r`On ne peut pas toujours simplifier une congruence.`,
        explanation: r`$2 \times 1 \equiv 2 \times 4 \pmod 6$, puisque $8 - 2 = 6$, mais $1 \not\equiv 4 \pmod 6$. Ce qui est vrai, d'après le changement de module : $2 \times 1 \equiv 2 \times 4 \pmod{2 \times 3}$ donne $1 \equiv 4 \pmod 3$. On peut simplifier par $c$ sans toucher au module lorsque $c$ est premier avec $n$ : c'est l'inversibilité dans $\mathbb{Z}/n\mathbb{Z}$, traitée avec cet anneau.`,
      },
    ],
  },
};

export const MODULAR_ARITHMETIC_METHOD: HandwrittenSheet = {
  notion: "modular-arithmetic",
  kind: "method",
  content: {
    goal: r`Calculer le reste d'une grande puissance dans la division par $n$, ou montrer qu'une expression contenant des puissances est divisible par $n$ pour tout exposant.`,
    whenToUse: r`On demande le reste de $a^k$ par $n$ avec $k$ grand, le dernier chiffre d'une puissance (c'est son reste modulo $10$), ou de prouver « pour tout $k \in \mathbb{N}$, $n$ divise … » pour une expression où $k$ est en exposant.`,
    steps: [
      {
        title: "Réduire la base",
        detail: r`Remplacer $a$ par un entier congru modulo $n$, le plus petit possible en valeur absolue : le reste $r$ de $a$ par $n$, ou $r - n$ s'il est plus petit en valeur absolue. Un représentant comme $-1$ ou $-2$ simplifie beaucoup les calculs.`,
      },
      {
        title: "Chercher une puissance congrue à 1 ou à −1",
        detail: r`Calculer $a^2, a^3, \dots$ modulo $n$, chacune à partir de la précédente (multiplier par $a$, puis réduire), jusqu'à trouver $a^m \equiv 1$ ou $a^m \equiv -1 \pmod n$. Si $a^m \equiv -1$, alors $a^{2m} \equiv 1$. S'il n'y en a pas, repérer à partir de quel rang et avec quelle période les restes se répètent.`,
      },
      {
        title: "Diviser l'exposant par la période",
        detail: r`Écrire la division euclidienne $k = mq + r$. Alors $a^k = (a^m)^q\, a^r$, qui est congru à $a^r$ si $a^m \equiv 1$, et à $(-1)^q a^r$ si $a^m \equiv -1$. C'est l'**exposant** qu'on divise par $m$ ; on ne le réduit jamais modulo $n$.`,
      },
      {
        title: "Conclure par un reste",
        detail: r`Si l'on demande un reste, ramener le résultat dans $\{0, \dots, n - 1\}$ : $-3$ modulo $13$ donne le reste $10$. Pour une divisibilité « pour tout $k$ », soit le calcul donne directement $0$ en factorisant une puissance commune, soit on dresse le tableau des restes selon le reste de $k$ par $m$ et on vérifie chaque cas.`,
      },
    ],
    pitfalls: [
      {
        statement: r`Réduire l'exposant modulo $n$ : la compatibilité concerne la base, pas l'exposant.`,
        counterexample: r`Modulo $7$, on a $10 \equiv 3$, mais $2^{10} = 1024 = 7 \times 146 + 2 \equiv 2$ alors que $2^3 = 8 \equiv 1$. Le bon calcul : $2^3 \equiv 1 \pmod 7$ et $10 = 3 \times 3 + 1$, donc $2^{10} \equiv 2^1 = 2$.`,
      },
      {
        statement: r`Simplifier une congruence par un facteur commun, ou conclure de $ab \equiv 0 \pmod n$ que $a \equiv 0$ ou $b \equiv 0$.`,
        counterexample: r`$2 \times 1 \equiv 2 \times 4 \pmod 6$ mais $1 \not\equiv 4 \pmod 6$ ; et $2 \times 3 \equiv 0 \pmod 6$ alors que ni $2$ ni $3$ n'est congru à $0$ modulo $6$.`,
      },
      {
        statement: r`Chercher à tout prix un exposant $m \geq 1$ tel que $a^m \equiv 1 \pmod n$ : il n'en existe que si $a$ et $n$ sont premiers entre eux.`,
        counterexample: r`Modulo $8$, les puissances de $2$ valent $1, 2, 4, 0, 0, 0, \dots$ : $2^k \equiv 0 \pmod 8$ pour tout $k \geq 3$, et l'on ne retombe jamais sur $1$. La suite des restes est bien périodique, mais seulement à partir du rang $3$.`,
      },
    ],
    workedExample: {
      statement: r`1. Déterminer le reste de la division euclidienne de $2025^{2026}$ par $13$.

2. Montrer que, pour tout $n \in \mathbb{N}$, l'entier $3^{2n+1} + 2^{n+2}$ est divisible par $7$.`,
      solution: r`**1.** Réduction de la base : $2025 = 13 \times 155 + 10$, donc $2025 \equiv 10 \equiv -3 \pmod{13}$.

Puissances de $-3$ modulo $13$ : $(-3)^2 = 9$, puis $(-3)^3 = -27 = -2 \times 13 - 1 \equiv -1 \pmod{13}$.

Division de l'exposant par $3$ : $2026 = 3 \times 675 + 1$. Donc

$$2025^{2026} \equiv (-3)^{2026} = \left((-3)^3\right)^{675} \times (-3) \equiv (-1)^{675} \times (-3) = 3 \pmod{13}.$$

Comme $0 \leq 3 < 13$, le reste cherché est $3$.

**2.** On isole les puissances d'exposant $n$ : $3^{2n+1} = 3 \times 9^n$ et $2^{n+2} = 4 \times 2^n$. Or $9 \equiv 2 \pmod 7$, donc $9^n \equiv 2^n \pmod 7$. Ainsi

$$3^{2n+1} + 2^{n+2} \equiv 3 \times 2^n + 4 \times 2^n = 7 \times 2^n \equiv 0 \pmod 7.$$

Donc $7$ divise $3^{2n+1} + 2^{n+2}$ pour tout $n \in \mathbb{N}$. Contrôle pour $n = 0$ : $3 + 4 = 7$ ; pour $n = 1$ : $27 + 8 = 35 = 7 \times 5$.`,
    },
  },
};
