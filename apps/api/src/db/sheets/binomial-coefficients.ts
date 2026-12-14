import type { HandwrittenSheet } from "./define.ts";

export const BINOMIAL_COEFFICIENTS_COURSE: HandwrittenSheet = {
  notion: "binomial-coefficients",
  kind: "course",
  content: {
    intro: String.raw`Le coefficient binomial $\binom{n}{k}$ compte les façons de choisir $k$ objets parmi $n$, sans ordre et sans répétition. Il se calcule par une formule avec des factorielles ou, de proche en proche, par le triangle de Pascal ; ses identités se démontrent souvent plus simplement en comptant qu'en calculant.`,
    definitions: [
      {
        term: "Combinaison, coefficient binomial",
        statement: String.raw`Soient $n, k \in \mathbb{N}$ et $E$ un ensemble à $n$ éléments. Une **combinaison** de $k$ éléments de $E$ est une partie de $E$ à $k$ éléments. Leur nombre, qui ne dépend que de $n$ et $k$, est le **coefficient binomial** $\binom{n}{k}$, lu « $k$ parmi $n$ ». En particulier $\binom{n}{0} = \binom{n}{n} = 1$, $\binom{n}{1} = n$, et $\binom{n}{k} = 0$ si $k > n$.`,
      },
      {
        term: "Triangle de Pascal",
        statement: String.raw`C'est le tableau triangulaire dont la ligne $n$ (numérotée à partir de $0$) contient $\binom{n}{0}, \binom{n}{1}, \dots, \binom{n}{n}$. Chaque ligne commence et finit par $1$, et chaque autre coefficient est la somme des deux coefficients situés au-dessus de lui, à sa gauche et à sa droite (formule de Pascal).`,
      },
    ],
    theorems: [
      {
        name: "Formule factorielle",
        statement: String.raw`Pour $0 \leq k \leq n$ :
$$\binom{n}{k} = \frac{n!}{k!\,(n - k)!} = \frac{n(n - 1) \cdots (n - k + 1)}{k!}.$$
Dans la seconde écriture, le numérateur a $k$ facteurs.`,
        proofIdea: String.raw`Comptons les $k$-listes d'éléments distincts de $E$ (les arrangements) : il y en a $n(n - 1) \cdots (n - k + 1) = \frac{n!}{(n - k)!}$. On peut aussi les fabriquer en choisissant d'abord la partie formée par leurs éléments ($\binom{n}{k}$ choix), puis un ordre sur ces $k$ éléments ($k!$ choix). D'où $\binom{n}{k} \, k! = \frac{n!}{(n - k)!}$.`,
      },
      {
        name: "Symétrie et formule de Pascal",
        statement: String.raw`Pour $0 \leq k \leq n$ : $\displaystyle\binom{n}{k} = \binom{n}{n - k}$.

Pour $1 \leq k \leq n$ :
$$\binom{n}{k} = \binom{n - 1}{k - 1} + \binom{n - 1}{k}.$$`,
        proofIdea: String.raw`Symétrie : le passage au complémentaire $A \mapsto E \setminus A$ est une bijection entre les parties à $k$ éléments et les parties à $n - k$ éléments. Pascal : fixer un élément $a \in E$. Les parties à $k$ éléments qui contiennent $a$ s'obtiennent en choisissant $k - 1$ éléments parmi les $n - 1$ autres ; celles qui ne contiennent pas $a$, en en choisissant $k$ parmi les $n - 1$ autres. Ces deux cas sont disjoints et couvrent tout.`,
      },
      {
        name: "Formule du capitaine",
        statement: String.raw`Pour $1 \leq k \leq n$ :
$$k \binom{n}{k} = n \binom{n - 1}{k - 1}.$$`,
        proofIdea: String.raw`Compter de deux façons les couples (équipe de $k$ joueurs parmi $n$, capitaine choisi dans l'équipe). Équipe d'abord : $\binom{n}{k}$ choix, puis $k$ choix de capitaine. Capitaine d'abord : $n$ choix, puis $\binom{n-1}{k-1}$ choix pour le reste de l'équipe. On peut aussi le vérifier avec la formule factorielle.`,
      },
      {
        name: "Somme d'une ligne",
        statement: String.raw`Pour tout $n \in \mathbb{N}$ :
$$\sum_{k=0}^{n} \binom{n}{k} = 2^n.$$`,
        proofIdea: String.raw`Un ensemble à $n$ éléments a $2^n$ parties ; les classer selon leur cardinal $k$, de $0$ à $n$, donne $n + 1$ cas disjoints de cardinaux $\binom{n}{k}$.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Les premières lignes du triangle de Pascal.`,
        explanation: String.raw`- $n = 0$ : $1$
- $n = 1$ : $1 \quad 1$
- $n = 2$ : $1 \quad 2 \quad 1$
- $n = 3$ : $1 \quad 3 \quad 3 \quad 1$
- $n = 4$ : $1 \quad 4 \quad 6 \quad 4 \quad 1$
- $n = 5$ : $1 \quad 5 \quad 10 \quad 10 \quad 5 \quad 1$
- $n = 6$ : $1 \quad 6 \quad 15 \quad 20 \quad 15 \quad 6 \quad 1$

Par exemple $\binom{6}{2} = \binom{5}{1} + \binom{5}{2} = 5 + 10 = 15$. On lit la symétrie sur chaque ligne, et la somme de la ligne $6$ vaut bien $64 = 2^6$.`,
      },
      {
        statement: String.raw`Mains de $5$ cartes dans un jeu de $32$ cartes.`,
        explanation: String.raw`Une main est une partie à $5$ éléments : il y en a $\binom{32}{5} = \frac{32 \times 31 \times 30 \times 29 \times 28}{5!} = 201\,376$. Mains contenant exactement deux as : on choisit $2$ as parmi $4$, puis $3$ cartes parmi les $28$ qui ne sont pas des as, soit $\binom{4}{2}\binom{28}{3} = 6 \times 3276 = 19\,656$.`,
      },
      {
        statement: String.raw`Chemins sur un quadrillage : aller de $(0, 0)$ à $(4, 3)$ par des pas d'une unité vers la droite ou vers le haut.`,
        explanation: String.raw`Un chemin est une suite de $7$ pas dont exactement $3$ sont vers le haut. Il est déterminé par les positions de ces $3$ pas parmi les $7$ : il y a $\binom{7}{3} = \frac{7 \times 6 \times 5}{3!} = 35$ chemins. Plus généralement, il y a $\binom{p + q}{p}$ chemins de $(0, 0)$ à $(p, q)$.`,
      },
    ],
  },
};

export const BINOMIAL_COEFFICIENTS_METHOD: HandwrittenSheet = {
  notion: "binomial-coefficients",
  kind: "method",
  content: {
    goal: String.raw`Dénombrer des choix simultanés (sans ordre ni répétition) à l'aide de coefficients binomiaux, et calculer ces coefficients efficacement.`,
    whenToUse: String.raw`On choisit un groupe d'objets où seul compte « qui est choisi » : mains de cartes, comités, tirages simultanés, positions occupées dans une liste. Les mots-clés sont « exactement $k$ », « au moins », « au plus », avec des objets répartis en catégories (as et non-as, filles et garçons, boules rouges et noires).`,
    steps: [
      {
        title: "Reconnaître une combinaison",
        detail: String.raw`Vérifier que l'objet à compter est une **partie** : pas d'ordre entre les éléments choisis, pas de répétition. Préciser l'ensemble dans lequel on choisit et son cardinal.`,
      },
      {
        title: "Découper selon les catégories",
        detail: String.raw`Pour une contrainte du type « exactement $k_1$ de la catégorie 1, $k_2$ de la catégorie 2 », choisir séparément dans chaque catégorie et multiplier : $\binom{n_1}{k_1}\binom{n_2}{k_2}$. Les catégories doivent être disjointes, et les $k_i$ avoir pour somme la taille totale du groupe.`,
      },
      {
        title: "Traiter « au moins » et « au plus »",
        detail: String.raw`Soit additionner les cas « exactement $j$ », qui sont disjoints ; soit passer au complémentaire : « au moins un » $=$ total $-$ « aucun ». Choisir la voie qui demande le moins de termes.`,
      },
      {
        title: "Calculer",
        detail: String.raw`Utiliser $\binom{n}{k} = \frac{n(n-1)\cdots(n-k+1)}{k!}$ avec $k$ facteurs en haut, après avoir remplacé $k$ par $n - k$ si $k > n/2$. Simplifier avant de multiplier : le résultat est toujours un entier.`,
      },
      {
        title: "Contrôler",
        detail: String.raw`Vérifier que les cas disjoints redonnent bien le total, ou recompter par l'autre voie (somme directe contre complémentaire).`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Compter des listes ordonnées alors que l'ordre ne compte pas.`,
        counterexample: String.raw`Choisir $2$ délégués parmi $30$ élèves : $30 \times 29 = 870$ compte chaque paire deux fois (Alice puis Bob, Bob puis Alice). Il y a $\binom{30}{2} = 435$ paires.`,
      },
      {
        statement: String.raw`Pour « au moins un », réserver d'abord un élément imposé puis compléter librement : une même partie est alors comptée plusieurs fois.`,
        counterexample: String.raw`Mains de $5$ cartes parmi $32$ avec au moins un as : « un as ($4$ choix), puis $4$ cartes parmi les $31$ restantes » donne $4 \binom{31}{4} = 125\,860$, alors qu'une main à deux as est comptée deux fois. Le bon résultat est $\binom{32}{5} - \binom{28}{5} = 201\,376 - 98\,280 = 103\,096$.`,
      },
      {
        statement: String.raw`Appliquer la formule factorielle hors de son domaine : elle n'a de sens que pour $0 \leq k \leq n$. Pour $k > n$, $\binom{n}{k} = 0$ (on ne peut pas choisir plus d'éléments qu'il n'y en a), ce qui doit être traité à part dans une somme ou une discussion.`,
        counterexample: String.raw`Dans un jeu de $32$ cartes, le nombre de mains de $5$ cartes contenant $5$ as est $\binom{4}{5}\binom{28}{0} = 0$, et non une valeur tirée de $\frac{4!}{5!\,(-1)!}$, qui n'est pas définie.`,
      },
    ],
    workedExample: {
      statement: String.raw`Une classe compte $12$ filles et $10$ garçons. On forme un comité de $4$ élèves. Combien y a-t-il de comités : (a) en tout ? (b) avec exactement deux filles ? (c) avec au moins une fille et au moins un garçon ?`,
      solution: String.raw`Un comité est une partie à $4$ éléments de l'ensemble des $22$ élèves : pas d'ordre, pas de répétition.

**(a)** $$\binom{22}{4} = \frac{22 \times 21 \times 20 \times 19}{4 \times 3 \times 2 \times 1} = \frac{175\,560}{24} = 7315.$$

**(b)** Exactement deux filles, donc exactement deux garçons : on choisit $2$ filles parmi $12$ et $2$ garçons parmi $10$.
$$\binom{12}{2}\binom{10}{2} = 66 \times 45 = 2970.$$

**(c)** Par complémentaire : les comités exclus sont ceux formés uniquement de filles, ou uniquement de garçons, deux cas disjoints.
$$\binom{12}{4} = \frac{12 \times 11 \times 10 \times 9}{24} = 495, \qquad \binom{10}{4} = \frac{10 \times 9 \times 8 \times 7}{24} = 210.$$
D'où $7315 - 495 - 210 = 6610$ comités.

**Contrôle de (c) par somme directe**, selon le nombre de filles ($1$, $2$ ou $3$) :
$$\binom{12}{1}\binom{10}{3} + \binom{12}{2}\binom{10}{2} + \binom{12}{3}\binom{10}{1} = 12 \times 120 + 2970 + 220 \times 10 = 1440 + 2970 + 2200 = 6610.$$`,
    },
  },
};
