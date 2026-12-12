import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const INCLUSION_EXCLUSION_COURSE: HandwrittenSheet = {
  notion: "inclusion-exclusion",
  kind: "course",
  content: {
    intro: r`Le principe d'inclusion-exclusion donne le cardinal d'une réunion à partir des cardinaux des intersections. Il sert surtout à compter les objets qui n'ont **aucune** d'une liste de propriétés, quand chaque intersection est facile à dénombrer.`,
    definitions: [
      {
        term: "Notations",
        statement: r`Soient $A_1, \dots, A_n$ des parties d'un ensemble fini $E$. Pour $I \subset \{1, \dots, n\}$ non vide, on note $A_I = \bigcap_{i \in I} A_i$, et l'on convient que $A_\emptyset = E$. Le complémentaire de $A$ dans $E$ est noté $\overline{A}$.`,
      },
    ],
    theorems: [
      {
        name: "Deux et trois ensembles",
        statement: r`$$|A \cup B| = |A| + |B| - |A \cap B|,$$

$$|A \cup B \cup C| = |A| + |B| + |C| - |A \cap B| - |A \cap C| - |B \cap C| + |A \cap B \cap C|.$$`,
        proofIdea: r`Pour deux ensembles, $A \cup B$ est la réunion disjointe de $A$ et de $B \setminus A$, et $|B \setminus A| = |B| - |A \cap B|$. Pour trois, appliquer la formule à $A \cup B$ et $C$, en remarquant que $(A \cup B) \cap C = (A \cap C) \cup (B \cap C)$.`,
      },
      {
        name: "Formule du crible de Poincaré",
        statement: r`$$\left|\bigcup_{i=1}^n A_i\right| = \sum_{k=1}^n (-1)^{k+1} \sum_{1 \leq i_1 < \dots < i_k \leq n} |A_{i_1} \cap \dots \cap A_{i_k}| = \sum_{\emptyset \neq I \subset \{1, \dots, n\}} (-1)^{|I|+1} |A_I|.$$`,
        proofIdea: r`Un élément qui appartient à exactement $m \geq 1$ des $A_i$ est compté, dans le membre de droite, $\sum_{k=1}^m (-1)^{k+1}\binom{m}{k} = 1 - (1 - 1)^m = 1$ fois, par la formule du binôme ; un élément qui n'appartient à aucun $A_i$ n'est pas compté. Autre preuve : par récurrence sur $n$, comme pour trois ensembles.`,
      },
      {
        name: "Forme complémentaire",
        statement: r`Le nombre d'éléments de $E$ qui n'appartiennent à aucun $A_i$ est

$$\left|\overline{A_1} \cap \dots \cap \overline{A_n}\right| = \sum_{I \subset \{1, \dots, n\}} (-1)^{|I|} |A_I|,$$

le terme $I = \emptyset$ valant $|E|$. Si $|A_I|$ ne dépend que de $|I| = k$, disons $|A_I| = N_k$, cela devient $\sum_{k=0}^n (-1)^k \binom{n}{k} N_k$.`,
        proofIdea: r`Passer au complémentaire dans la formule précédente : $|E| - \left|\bigcup_i A_i\right|$. Dans le cas symétrique, il y a $\binom{n}{k}$ parties $I$ de cardinal $k$.`,
      },
      {
        name: "Version probabiliste",
        statement: r`Pour des événements $A_1, \dots, A_n$ d'un espace probabilisé : $P\left(\bigcup_i A_i\right) = \sum_{\emptyset \neq I} (-1)^{|I|+1} P(A_I)$.`,
        proofIdea: r`Même preuve, en intégrant l'identité $\mathbf{1}_{\bigcup A_i} = 1 - \prod_i (1 - \mathbf{1}_{A_i})$ développée.`,
      },
    ],
    examples: [
      {
        statement: r`Entiers de $1$ à $100$ divisibles par $2$, $3$ ou $5$.`,
        explanation: r`Avec $A_d$ l'ensemble des multiples de $d$, $|A_d| = \lfloor 100/d \rfloor$ et $A_2 \cap A_3 = A_6$, etc. On obtient $50 + 33 + 20 - 16 - 10 - 6 + 3 = 74$.`,
      },
      {
        statement: r`Nombre de surjections d'un ensemble à $p$ éléments sur un ensemble à $n$ éléments.`,
        explanation: r`Soit $A_i$ l'ensemble des applications qui n'atteignent pas le $i$-ième élément : $|A_I| = (n - k)^p$ si $|I| = k$. La forme complémentaire donne $\sum_{k=0}^n (-1)^k \binom{n}{k}(n - k)^p$. Pour $p = 4$, $n = 3$ : $81 - 3 \times 16 + 3 \times 1 - 0 = 36$.`,
      },
      {
        statement: r`Indicatrice d'Euler.`,
        explanation: r`Si $p_1, \dots, p_r$ sont les facteurs premiers distincts de $n$, les entiers de $1$ à $n$ premiers avec $n$ sont ceux qui ne sont multiples d'aucun $p_i$. Comme $|A_I| = n / \prod_{i \in I} p_i$, on trouve $\varphi(n) = \sum_I (-1)^{|I|} \frac{n}{\prod_{i \in I} p_i} = n \prod_{i=1}^r \left(1 - \frac{1}{p_i}\right)$.`,
      },
    ],
  },
};

export const INCLUSION_EXCLUSION_METHOD: HandwrittenSheet = {
  notion: "inclusion-exclusion",
  kind: "method",
  content: {
    goal: r`Compter les éléments d'un ensemble fini qui vérifient au moins une, ou au contraire aucune, d'une liste de propriétés.`,
    whenToUse: r`On compte des objets « sans … » ou « avec au moins un … » : entiers non divisibles par certains premiers, applications surjectives, permutations sans point fixe, mots qui utilisent toutes les lettres. Le signe distinctif : compter les objets qui ont **plusieurs** propriétés imposées à la fois est facile, alors que compter directement ceux qui n'en ont aucune ne l'est pas.`,
    steps: [
      {
        title: "Fixer l'univers et les « mauvais » ensembles",
        detail: r`Préciser l'ensemble fini $E$ de tous les objets, et définir $A_i$ comme l'ensemble des objets qui ont la $i$-ème propriété à éviter. L'ensemble cherché est $\overline{A_1} \cap \dots \cap \overline{A_n}$, ou $A_1 \cup \dots \cup A_n$.`,
      },
      {
        title: "Dénombrer les intersections",
        detail: r`Calculer $|A_I|$ pour chaque $I$ : on impose simultanément les propriétés d'indices dans $I$. Le plus souvent, $|A_I|$ ne dépend que de $k = |I|$ ; noter alors $N_k$ cette valeur, avec $N_0 = |E|$.`,
      },
      {
        title: "Appliquer la formule",
        detail: r`Aucune propriété : $\sum_{k=0}^n (-1)^k \binom{n}{k} N_k$. Au moins une : $\sum_{k=1}^n (-1)^{k+1} \binom{n}{k} N_k$. Sans symétrie, écrire tous les termes, rangés par taille de $I$.`,
      },
      {
        title: "Contrôler sur un petit cas",
        detail: r`Vérifier la formule obtenue pour $n = 1$ ou $2$ par un comptage direct, et que le résultat est un entier compris entre $0$ et $|E|$.`,
      },
    ],
    pitfalls: [
      {
        statement: r`Compter « au moins une propriété » en additionnant les $|A_i|$ : les éléments qui en ont plusieurs sont comptés plusieurs fois.`,
        counterexample: r`Entre $1$ et $10$, il y a $5$ multiples de $2$ et $3$ multiples de $3$, mais seulement $5 + 3 - 1 = 7$ entiers multiples de $2$ ou de $3$ : $6$ a été compté deux fois.`,
      },
      {
        statement: r`Oublier le facteur $\binom{n}{k}$ dans le cas symétrique, ou le terme $k = 0$ (qui vaut $|E|$) dans la forme complémentaire.`,
      },
      {
        statement: r`Confondre « au moins une », « aucune » et « exactement une ».`,
        counterexample: r`Le nombre d'éléments dans exactement un des $A_i$ est $\sum_{k \geq 1} (-1)^{k+1} k \binom{n}{k} N_k$ dans le cas symétrique, et non le cardinal de la réunion.`,
      },
    ],
    workedExample: {
      statement: r`Combien d'entiers de $1$ à $1000$ ne sont divisibles ni par $2$, ni par $3$, ni par $7$ ?`,
      solution: r`Soit $A_d$ l'ensemble des multiples de $d$ entre $1$ et $1000$ : $|A_d| = \lfloor 1000/d \rfloor$. Comme $2$, $3$ et $7$ sont premiers entre eux deux à deux, $A_2 \cap A_3 = A_6$, $A_2 \cap A_7 = A_{14}$, $A_3 \cap A_7 = A_{21}$ et $A_2 \cap A_3 \cap A_7 = A_{42}$.

- $|A_2| + |A_3| + |A_7| = 500 + 333 + 142 = 975$ ;
- $|A_6| + |A_{14}| + |A_{21}| = 166 + 71 + 47 = 284$ ;
- $|A_{42}| = 23$.

Le nombre cherché est $1000 - 975 + 284 - 23 = 286$.`,
    },
  },
};
