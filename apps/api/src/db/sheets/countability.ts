import type { HandwrittenSheet } from "./define.ts";

export const COUNTABILITY_COURSE: HandwrittenSheet = {
  notion: "countability",
  kind: "course",
  content: {
    intro: String.raw`Un ensemble est dénombrable si l'on peut numéroter ses éléments par les entiers naturels, sans en oublier. C'est la plus petite taille d'infini : $\mathbb{N}$, $\mathbb{Z}$ et $\mathbb{Q}$ sont dénombrables, mais $\mathbb{R}$ ne l'est pas. La notion intervient dès que l'on manipule des sommes, des réunions ou des familles indexées par autre chose que des entiers.`,
    definitions: [
      {
        term: "Ensembles équipotents",
        statement: String.raw`Deux ensembles $E$ et $F$ sont **équipotents** s'il existe une bijection de $E$ sur $F$. Pour des ensembles finis, cela signifie qu'ils ont le même nombre d'éléments.`,
      },
      {
        term: "Ensemble dénombrable",
        statement: String.raw`Un ensemble $E$ est **dénombrable** s'il est équipotent à $\mathbb{N}$, c'est-à-dire s'il existe une bijection $n \mapsto x_n$ de $\mathbb{N}$ sur $E$. Une telle bijection est une **énumération** de $E$ : $E = \{x_0, x_1, x_2, \dots\}$, chaque élément apparaissant une fois et une seule. Un ensemble dénombrable est donc infini.

$E$ est **au plus dénombrable** s'il est fini ou dénombrable. Attention : certains auteurs appellent « dénombrable » ce qui est appelé ici « au plus dénombrable » ; il faut vérifier la convention de son cours.`,
      },
    ],
    theorems: [
      {
        name: "Parties de $\\mathbb{N}$",
        statement: String.raw`Toute partie infinie de $\mathbb{N}$ est dénombrable. Par conséquent, toute partie d'un ensemble dénombrable est au plus dénombrable.`,
        proofIdea: String.raw`Soit $A \subset \mathbb{N}$ infinie. On l'énumère dans l'ordre croissant : $a_0 = \min A$, puis $a_{n+1} = \min \{a \in A \mid a > a_n\}$, ensemble non vide car $A$ est infinie. La suite $(a_n)$ est strictement croissante, donc $n \mapsto a_n$ est injective. Elle est surjective : pour $a \in A$, il n'y a qu'un nombre fini d'éléments de $A$ inférieurs à $a$, et $a$ est atteint après eux.`,
      },
      {
        name: "Caractérisation par injection ou surjection",
        statement: String.raw`Pour un ensemble $E$ non vide, sont équivalents :

- $E$ est au plus dénombrable ;
- il existe une injection de $E$ dans $\mathbb{N}$ ;
- il existe une surjection de $\mathbb{N}$ sur $E$.

On peut remplacer $\mathbb{N}$ par n'importe quel ensemble dénombrable.`,
        proofIdea: String.raw`Si $f : E \to \mathbb{N}$ est injective, $E$ est équipotent à $f(E) \subset \mathbb{N}$, qui est fini ou dénombrable d'après le théorème précédent. Si $s : \mathbb{N} \to E$ est surjective, $x \mapsto \min s^{-1}(\{x\})$ est une injection de $E$ dans $\mathbb{N}$. Enfin, si $E$ est fini non vide ou dénombrable, on construit sans peine une surjection de $\mathbb{N}$ sur $E$ (en répétant un élément si $E$ est fini).`,
      },
      {
        name: "Produits et réunions",
        statement: String.raw`- $\mathbb{N} \times \mathbb{N}$ est dénombrable. Plus généralement, un produit **fini** d'ensembles dénombrables est dénombrable.
- Une réunion **au plus dénombrable** d'ensembles au plus dénombrables est au plus dénombrable : si $I$ est au plus dénombrable et si chaque $E_i$ ($i \in I$) l'est aussi, alors $\bigcup_{i \in I} E_i$ l'est.`,
        proofIdea: String.raw`Tout entier $m \geq 1$ s'écrit de façon unique $m = 2^p(2q + 1)$ avec $p, q \in \mathbb{N}$ : l'application $(p, q) \mapsto 2^p(2q + 1) - 1$ est donc une bijection de $\mathbb{N}^2$ sur $\mathbb{N}$. Le produit de $k$ ensembles s'en déduit par récurrence sur $k$. Pour la réunion : choisir pour chaque $E_i$ non vide une surjection $s_i : \mathbb{N} \to E_i$ ; alors $(i, n) \mapsto s_i(n)$ est une surjection sur la réunion, depuis une partie de $I \times \mathbb{N}$, ensemble au plus dénombrable.`,
      },
      {
        name: "Les ensembles de nombres",
        statement: String.raw`$\mathbb{Z}$ et $\mathbb{Q}$ sont dénombrables. En revanche, $\mathbb{R}$ n'est pas dénombrable, pas plus qu'un intervalle $[a, b]$ avec $a < b$, ni $\mathcal{P}(\mathbb{N})$.`,
        proofIdea: String.raw`$\mathbb{Z} = \mathbb{N} \cup \{-n \mid n \in \mathbb{N}\}$ est une réunion de deux ensembles dénombrables, donc au plus dénombrable, et il est infini. Tout rationnel s'écrit de façon unique $\frac{p}{q}$ avec $p \in \mathbb{Z}$, $q \in \mathbb{N}^{\ast}$ et $p \wedge q = 1$ : cela donne une injection de $\mathbb{Q}$ dans $\mathbb{Z} \times \mathbb{N}^{\ast}$, qui est dénombrable ; comme $\mathbb{Q}$ est infini, il est dénombrable. La non-dénombrabilité de $\mathbb{R}$ et de $\mathcal{P}(\mathbb{N})$ se prouve par l'argument diagonal de Cantor, qui fait l'objet d'une fiche à part.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Une énumération explicite de $\mathbb{Z}$.`,
        explanation: String.raw`L'application $f : \mathbb{N} \to \mathbb{Z}$ définie par $f(n) = \frac{n}{2}$ si $n$ est pair et $f(n) = -\frac{n + 1}{2}$ si $n$ est impair est bijective : elle énumère $\mathbb{Z}$ dans l'ordre $0, -1, 1, -2, 2, -3, \dots$ Les entiers pairs donnent $\mathbb{N}$, les impairs donnent les entiers strictement négatifs.`,
      },
      {
        statement: String.raw`L'ensemble $\mathcal{P}_f(\mathbb{N})$ des parties **finies** de $\mathbb{N}$ est dénombrable.`,
        explanation: String.raw`L'application $A \mapsto \sum_{k \in A} 2^k$ (avec $\emptyset \mapsto 0$) est une bijection de $\mathcal{P}_f(\mathbb{N})$ sur $\mathbb{N}$ : c'est l'existence et l'unicité de l'écriture d'un entier en base $2$. Par exemple $\{0, 2, 3\} \mapsto 1 + 4 + 8 = 13$. À comparer avec $\mathcal{P}(\mathbb{N})$ tout entier, qui n'est pas dénombrable.`,
      },
      {
        statement: String.raw`L'ensemble $\mathbb{R} \setminus \mathbb{Q}$ des irrationnels n'est pas dénombrable.`,
        explanation: String.raw`Par l'absurde : s'il était au plus dénombrable, $\mathbb{R} = \mathbb{Q} \cup (\mathbb{R} \setminus \mathbb{Q})$ serait une réunion de deux ensembles au plus dénombrables, donc au plus dénombrable, ce qui est faux. Il y a donc « beaucoup plus » d'irrationnels que de rationnels.`,
      },
    ],
  },
};

export const COUNTABILITY_METHOD: HandwrittenSheet = {
  notion: "countability",
  kind: "method",
  content: {
    goal: String.raw`Montrer qu'un ensemble est dénombrable (ou au plus dénombrable), ou au contraire qu'il ne l'est pas, sans construire de bijection explicite avec $\mathbb{N}$.`,
    whenToUse: String.raw`L'énoncé demande si un ensemble est dénombrable : ensemble de suites, de polynômes, de parties, de points du plan vérifiant une condition, ensemble des racines d'une famille d'équations. Une bijection explicite avec $\mathbb{N}$ est rarement nécessaire : les théorèmes de stabilité suffisent presque toujours.`,
    steps: [
      {
        title: "Fixer l'objectif",
        detail: String.raw`Préciser ce qu'on veut : « au plus dénombrable » (une injection dans un ensemble dénombrable ou une surjection depuis un tel ensemble suffit) ou « dénombrable » (il faut en plus montrer que l'ensemble est infini, par exemple en exhibant une infinité d'éléments distincts).`,
      },
      {
        title: "Coder chaque élément par une donnée finie",
        detail: String.raw`Chercher une injection de $E$ dans un ensemble dénombrable connu : $\mathbb{N}$, $\mathbb{Z}$, $\mathbb{Q}$, ou un produit fini $\mathbb{N}^k$, $\mathbb{Z}^k$, $\mathbb{Q}^k$. Concrètement : décrire chaque élément de $E$ sans ambiguïté par un nombre fini, **fixé**, d'entiers ou de rationnels.`,
      },
      {
        title: "Sinon, découper en réunion dénombrable",
        detail: String.raw`Si le nombre de paramètres n'est pas borné, écrire $E = \bigcup_{n \in \mathbb{N}} E_n$ où $E_n$ regroupe les éléments de « taille » $n$ (degré, longueur, nombre d'éléments), puis montrer que chaque $E_n$ est au plus dénombrable. De même si $E$ est l'ensemble des solutions d'une famille dénombrable de problèmes ayant chacun un nombre fini de solutions.`,
      },
      {
        title: "Pour montrer qu'un ensemble n'est pas dénombrable",
        detail: String.raw`Montrer qu'il contient une partie infinie non dénombrable (un intervalle non réduit à un point, par exemple), ou raisonner par l'absurde : s'il était au plus dénombrable, un ensemble connu comme non dénombrable ($\mathbb{R}$, $\mathcal{P}(\mathbb{N})$) le serait aussi, par réunion, produit fini ou surjection.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Étendre la stabilité par produit à un produit **infini** : un produit dénombrable d'ensembles au plus dénombrables, même finis, n'est pas dénombrable en général.`,
        counterexample: String.raw`L'ensemble $\{0, 1\}^{\mathbb{N}}$ des suites de $0$ et de $1$ est équipotent à $\mathcal{P}(\mathbb{N})$ (à une partie $A$ on associe la suite qui vaut $1$ aux indices de $A$ et $0$ ailleurs) : il n'est pas dénombrable.`,
      },
      {
        statement: String.raw`Utiliser le théorème sur les réunions sans vérifier que l'ensemble d'indices est lui-même au plus dénombrable.`,
        counterexample: String.raw`$\mathbb{R} = \bigcup_{x \in \mathbb{R}} \{x\}$ est une réunion d'ensembles finis, et n'est pas dénombrable : la réunion est indexée par $\mathbb{R}$.`,
      },
      {
        statement: String.raw`Croire qu'une énumération respecte l'ordre usuel, ou qu'un ensemble dénombrable de réels se laisse ranger « du plus petit au plus grand ».`,
        counterexample: String.raw`$\mathbb{Q}$ est dénombrable, mais aucune énumération $(r_n)_{n \in \mathbb{N}}$ de $\mathbb{Q}$ n'est croissante : $r_0$ serait le plus petit rationnel, alors que $r_0 - 1$ est un rationnel plus petit. Il n'existe pas non plus de « rationnel suivant » : entre deux rationnels distincts, il y en a toujours un autre.`,
      },
    ],
    workedExample: {
      statement: String.raw`Un réel est dit **algébrique** s'il est racine d'un polynôme non nul à coefficients entiers. Montrer que l'ensemble $\mathcal{A}$ des réels algébriques est dénombrable, et en déduire qu'il existe des réels non algébriques (dits transcendants).`,
      solution: String.raw`**Les polynômes à coefficients entiers forment un ensemble dénombrable.** Pour $n \in \mathbb{N}$, soit $\mathbb{Z}_n[X]$ l'ensemble des polynômes à coefficients entiers de degré au plus $n$. L'application
$$\mathbb{Z}^{n+1} \to \mathbb{Z}_n[X], \quad (a_0, \dots, a_n) \mapsto a_0 + a_1 X + \dots + a_n X^n$$
est bijective, et $\mathbb{Z}^{n+1}$ est dénombrable comme produit fini d'ensembles dénombrables. Le nombre de coefficients n'étant pas borné, on écrit $\mathbb{Z}[X] = \bigcup_{n \in \mathbb{N}} \mathbb{Z}_n[X]$ : c'est une réunion dénombrable d'ensembles dénombrables, donc $\mathbb{Z}[X]$ est au plus dénombrable ; étant infini, il est dénombrable.

**$\mathcal{A}$ est au plus dénombrable.** Pour $P \in \mathbb{Z}[X]$ non nul, l'ensemble $Z(P)$ des racines réelles de $P$ est fini (au plus $\deg P$ éléments). Par définition,
$$\mathcal{A} = \bigcup_{P \in \mathbb{Z}[X] \setminus \{0\}} Z(P).$$
L'ensemble d'indices $\mathbb{Z}[X] \setminus \{0\}$ est au plus dénombrable, comme partie d'un ensemble dénombrable, et chaque $Z(P)$ est fini : $\mathcal{A}$ est au plus dénombrable.

**$\mathcal{A}$ est infini.** Tout entier $k \in \mathbb{Z}$ est racine de $X - k$, donc $\mathbb{Z} \subset \mathcal{A}$. Ainsi $\mathcal{A}$ est dénombrable.

**Existence de réels transcendants.** Si tout réel était algébrique, on aurait $\mathbb{R} = \mathcal{A}$ et $\mathbb{R}$ serait dénombrable, ce qui est faux. Donc $\mathbb{R} \setminus \mathcal{A} \neq \emptyset$. Mieux : $\mathbb{R} \setminus \mathcal{A}$ n'est pas au plus dénombrable, sinon $\mathbb{R} = \mathcal{A} \cup (\mathbb{R} \setminus \mathcal{A})$ le serait. On prouve ainsi l'existence de nombres transcendants sans en exhiber un seul.`,
    },
  },
};
