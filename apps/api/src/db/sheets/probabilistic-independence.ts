import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const PROBABILISTIC_INDEPENDENCE_COURSE: HandwrittenSheet = {
  notion: "probabilistic-independence",
  kind: "course",
  content: {
    intro: r`Deux événements sont indépendants quand savoir que l'un est réalisé ne change pas la probabilité de l'autre. La définition est une égalité entre nombres, qui dépend de la probabilité choisie : elle se vérifie par le calcul, ou se pose comme hypothèse de modélisation (lancers successifs, tirages avec remise). Elle transforme les probabilités d'intersections en produits.`,
    definitions: [
      {
        term: "Indépendance de deux événements",
        statement: r`Dans un espace probabilisé $(\Omega, \mathcal{A}, P)$, deux événements $A$ et $B$ sont **indépendants** si

$$P(A \cap B) = P(A)\,P(B).$$

Si $P(B) > 0$, cela équivaut à $P(A \mid B) = P(A)$. La définition par le produit a l'avantage d'être symétrique et de garder un sens quand $P(B) = 0$.`,
      },
      {
        term: "Indépendance mutuelle",
        statement: r`Les événements d'une famille $(A_i)_{i \in I}$ sont **mutuellement indépendants** si, pour toute partie finie $J \subset I$,

$$P\Big(\bigcap_{j \in J} A_j\Big) = \prod_{j \in J} P(A_j).$$

Ils sont **deux à deux indépendants** si cette égalité a lieu pour les parties $J$ à deux éléments : c'est une condition plus faible dès qu'il y a au moins trois événements.`,
      },
      {
        term: "Variables aléatoires indépendantes",
        statement: r`Deux variables aléatoires discrètes $X$ et $Y$, définies sur le même espace, sont **indépendantes** si, pour toutes valeurs $x \in X(\Omega)$ et $y \in Y(\Omega)$,

$$P(X = x,\, Y = y) = P(X = x)\,P(Y = y).$$

Des variables $X_1, \dots, X_n$ sont **mutuellement indépendantes** si $P(X_1 = x_1, \dots, X_n = x_n) = \prod_{i=1}^{n} P(X_i = x_i)$ pour toutes valeurs $x_1, \dots, x_n$. Une suite $(X_n)_{n \in \mathbb{N}}$ est formée de variables indépendantes si c'est le cas de chacune de ses sous-familles finies.`,
      },
    ],
    theorems: [
      {
        name: "Passage au complémentaire",
        statement: r`Si $A$ et $B$ sont indépendants, alors $A$ et $\overline{B}$, $\overline{A}$ et $B$, $\overline{A}$ et $\overline{B}$ le sont aussi. Plus généralement, si les $(A_i)_{i \in I}$ sont mutuellement indépendants et si, pour chaque $i$, $B_i$ désigne $A_i$ ou $\overline{A_i}$, alors les $(B_i)_{i \in I}$ sont mutuellement indépendants.`,
        proofIdea: r`$A$ est la réunion disjointe de $A \cap B$ et de $A \cap \overline{B}$, donc $P(A \cap \overline{B}) = P(A) - P(A)P(B) = P(A)\,(1 - P(B)) = P(A)\,P(\overline{B})$. Le cas général s'obtient en remplaçant un événement à la fois par son contraire, avec le même calcul appliqué à l'intersection des autres.`,
      },
      {
        name: "Indépendance des variables et événements associés",
        statement: r`Deux variables discrètes $X$ et $Y$ sont indépendantes si et seulement si, pour toutes parties $A \subset X(\Omega)$ et $B \subset Y(\Omega)$,

$$P(X \in A,\, Y \in B) = P(X \in A)\,P(Y \in B).$$

De même, $X_1, \dots, X_n$ sont mutuellement indépendantes si et seulement si, pour tous $A_1, \dots, A_n$, les événements $\{X_1 \in A_1\}, \dots, \{X_n \in A_n\}$ sont mutuellement indépendants.`,
        proofIdea: r`L'événement $\{X \in A,\, Y \in B\}$ est la réunion finie ou dénombrable, disjointe, des $\{X = x,\, Y = y\}$ pour $(x, y) \in A \times B$. Sa probabilité est $\sum_{(x, y) \in A \times B} P(X = x)\,P(Y = y)$, somme de termes positifs qui se factorise en $\big(\sum_{x \in A} P(X = x)\big)\big(\sum_{y \in B} P(Y = y)\big)$. La réciproque s'obtient avec $A = \{x\}$ et $B = \{y\}$.`,
      },
      {
        name: "Lemme des coalitions",
        statement: r`Si $X_1, \dots, X_n$ sont mutuellement indépendantes et $1 \le k < n$, alors pour toutes fonctions $f$ et $g$, les variables $f(X_1, \dots, X_k)$ et $g(X_{k+1}, \dots, X_n)$ sont indépendantes. En particulier, si $X$ et $Y$ sont indépendantes, $f(X)$ et $g(Y)$ le sont.`,
        proofIdea: r`Les vecteurs $U = (X_1, \dots, X_k)$ et $W = (X_{k+1}, \dots, X_n)$ sont des variables discrètes indépendantes : la définition donne $P(U = u,\, W = w)$ comme produit de $n$ facteurs, qui se regroupent en $P(U = u)\,P(W = w)$ (en sommant sur toutes les valeurs de $w$, on voit que le produit des $k$ premiers facteurs est $P(U = u)$, et de même pour $W$). Il reste à appliquer le théorème précédent aux parties $A = \{u \mid f(u) = a\}$ et $B = \{w \mid g(w) = b\}$.`,
      },
      {
        name: "Loi d'une somme de variables indépendantes",
        statement: r`Si $X$ et $Y$ sont indépendantes et à valeurs dans $\mathbb{Z}$, alors pour tout $s \in \mathbb{Z}$,

$$P(X + Y = s) = \sum_{k \in \mathbb{Z}} P(X = k)\,P(Y = s - k).$$`,
        proofIdea: r`$\{X + Y = s\}$ est la réunion disjointe des événements $\{X = k,\, Y = s - k\}$ pour $k \in \mathbb{Z}$ ; la $\sigma$-additivité puis l'indépendance donnent la formule. C'est elle qui fournit la loi d'une somme de variables indépendantes de lois usuelles.`,
      },
    ],
    examples: [
      {
        statement: r`On tire une carte au hasard. Dans un jeu de $52$ cartes, « tirer un as » et « tirer un cœur » sont indépendants ; dans un jeu de $54$ cartes (avec deux jokers), ils ne le sont plus.`,
        explanation: r`Avec $52$ cartes : $P(A) = \frac{4}{52} = \frac{1}{13}$, $P(B) = \frac{13}{52} = \frac{1}{4}$ et $P(A \cap B) = \frac{1}{52} = \frac{1}{13} \times \frac{1}{4}$. Avec $54$ cartes : $P(A)\,P(B) = \frac{4}{54} \times \frac{13}{54} = \frac{13}{729}$, alors que $P(A \cap B) = \frac{1}{54} = \frac{13{,}5}{729}$. L'indépendance est une propriété de la probabilité, pas seulement des événements.`,
      },
      {
        statement: r`Deux à deux indépendants sans être mutuellement indépendants : on lance deux pièces équilibrées, $A$ : « la première donne pile », $B$ : « la seconde donne pile », $C$ : « les deux pièces donnent le même résultat ».`,
        explanation: r`Sur $\Omega = \{PP, PF, FP, FF\}$ uniforme, $P(A) = P(B) = P(C) = \frac{1}{2}$ et $A \cap B = A \cap C = B \cap C = \{PP\}$, de probabilité $\frac{1}{4} = \frac{1}{2} \times \frac{1}{2}$ : les trois événements sont deux à deux indépendants. Mais $A \cap B \cap C = \{PP\}$ aussi, de probabilité $\frac{1}{4} \ne \frac{1}{8}$. De fait, connaître $A$ et $B$ détermine $C$.`,
      },
      {
        statement: r`$X$ et $Y$ sont les résultats de deux dés équilibrés, supposés indépendants ; $S = X + Y$ et $D = X - Y$.`,
        explanation: r`La formule de la somme donne $P(S = 7) = \sum_{k=1}^{6} P(X = k)\,P(Y = 7 - k) = 6 \times \frac{1}{36} = \frac{1}{6}$. En revanche $S$ et $D$ ne sont pas indépendantes : $P(S = 12) = P(X = 6,\, Y = 6) = \frac{1}{36}$ et $P(D = 5) = P(X = 6,\, Y = 1) = \frac{1}{36}$, mais $P(S = 12,\, D = 5) = 0$. Le lemme des coalitions ne s'applique pas : $S$ et $D$ dépendent toutes deux de $X$ et de $Y$.`,
      },
    ],
  },
};

export const PROBABILISTIC_INDEPENDENCE_METHOD: HandwrittenSheet = {
  notion: "probabilistic-independence",
  kind: "method",
  content: {
    goal: r`Décider par le calcul si des événements ou des variables aléatoires discrètes sont indépendants, et exploiter une indépendance donnée pour calculer des probabilités.`,
    whenToUse: r`L'énoncé demande « $A$ et $B$ sont-ils indépendants ? », « $X$ et $Y$ sont-elles indépendantes ? » ; ou bien il fournit l'indépendance (lancers successifs, tirages avec remise, composants qui tombent en panne « indépendamment les uns des autres ») et demande la probabilité d'une conjonction ou d'un « au moins un ».`,
    steps: [
      {
        title: "Hypothèse ou question ?",
        detail: r`Si l'indépendance vient de la description de l'expérience, c'est une hypothèse du modèle : on l'utilise sans la démontrer. Si elle porte sur des événements ou des variables construits à partir de l'expérience, elle se **démontre par le calcul** ; l'intuition (« ces deux événements n'ont rien à voir ») ne prouve rien, dans un sens comme dans l'autre.`,
      },
      {
        title: "Tester des événements",
        detail: r`Calculer séparément $P(A)$, $P(B)$ et $P(A \cap B)$, puis comparer $P(A \cap B)$ au produit $P(A)\,P(B)$. Pour l'indépendance mutuelle de $n$ événements, vérifier l'égalité pour **toutes** les sous-familles d'au moins deux événements : il y en a $2^n - n - 1$, soit $4$ égalités pour trois événements (trois paires et le triplet).`,
      },
      {
        title: "Tester des variables",
        detail: r`Dresser le tableau de la loi conjointe $P(X = x,\, Y = y)$, calculer les lois marginales en sommant lignes et colonnes, et comparer chaque case au produit des marges. Pour **réfuter** l'indépendance, une seule case suffit : chercher un couple $(x, y)$ impossible, donc de probabilité $0$, alors que $P(X = x) > 0$ et $P(Y = y) > 0$.`,
      },
      {
        title: "Exploiter l'indépendance",
        detail: r`Une intersection d'événements mutuellement indépendants devient un produit. Pour « au moins un », passer au contraire, les événements contraires étant encore mutuellement indépendants :

$$P(A_1 \cup \dots \cup A_n) = 1 - \prod_{i=1}^{n} \big(1 - P(A_i)\big).$$

Pour des variables, des fonctions de blocs disjoints de variables mutuellement indépendantes restent indépendantes (lemme des coalitions).`,
      },
    ],
    pitfalls: [
      {
        statement: r`Confondre « indépendants » et « incompatibles ». Deux événements incompatibles de probabilités non nulles ne sont jamais indépendants : $P(A \cap B) = 0 \ne P(A)\,P(B)$.`,
        counterexample: r`Avec un dé équilibré, $A = \{1\}$ et $B = \{2\}$ sont incompatibles, et $P(A \cap B) = 0$ alors que $P(A)\,P(B) = \frac{1}{36}$. Savoir que $A$ est réalisé renseigne complètement sur $B$ : il ne l'est pas.`,
      },
      {
        statement: r`Pour trois événements, se contenter des paires, ou de la seule égalité $P(A \cap B \cap C) = P(A)\,P(B)\,P(C)$ : ni l'un ni l'autre ne suffit.`,
        counterexample: r`Sur $\Omega = \{1, \dots, 8\}$ uniforme, $A = \{1, 2, 3, 4\}$, $B = \{1, 2, 3, 5\}$, $C = \{1, 6, 7, 8\}$ : chacun est de probabilité $\frac{1}{2}$ et $P(A \cap B \cap C) = P(\{1\}) = \frac{1}{8}$, mais $P(A \cap B) = \frac{3}{8} \ne \frac{1}{4}$. Pour des événements deux à deux indépendants sans l'être mutuellement, voir l'exemple des deux pièces dans la fiche de cours.`,
      },
      {
        statement: r`Croire que l'indépendance se conserve quand on change de probabilité, en particulier quand on conditionne ou qu'on cesse de conditionner.`,
        counterexample: r`On choisit au hasard entre une pièce équilibrée et une pièce à deux côtés pile, puis on la lance deux fois. Une fois la pièce fixée, les lancers sont indépendants. Pourtant, avec $A_i$ : « pile au lancer $i$ », $P(A_1) = P(A_2) = \frac{1}{2} \times \frac{1}{2} + \frac{1}{2} \times 1 = \frac{3}{4}$ et $P(A_1 \cap A_2) = \frac{1}{2} \times \frac{1}{4} + \frac{1}{2} \times 1 = \frac{5}{8} \ne \frac{9}{16}$ : un premier pile rend la pièce truquée plus vraisemblable.`,
      },
    ],
    workedExample: {
      statement: r`Une famille a $n$ enfants, avec $n \ge 2$ ; chaque enfant est une fille ou un garçon avec probabilité $\frac{1}{2}$, indépendamment des autres. On note $A$ : « la famille a des enfants des deux sexes » et $B$ : « la famille a au plus une fille ». Pour quelles valeurs de $n$ les événements $A$ et $B$ sont-ils indépendants ?`,
      solution: r`**Modèle.** L'hypothèse revient à munir $\Omega = \{F, G\}^n$ de la probabilité uniforme : chacune des $2^n$ listes a pour probabilité $\big(\frac{1}{2}\big)^n$.

**Calcul de $P(A)$.** L'événement contraire $\overline{A}$ est « tous du même sexe », formé des deux listes $(F, \dots, F)$ et $(G, \dots, G)$. Donc $P(A) = 1 - \frac{2}{2^n}$.

**Calcul de $P(B)$.** $B$ contient la liste sans fille et les $n$ listes avec exactement une fille (choix de son rang) : $P(B) = \frac{n + 1}{2^n}$.

**Calcul de $P(A \cap B)$.** $A \cap B$ est « au plus une fille, et des enfants des deux sexes », c'est-à-dire « exactement une fille » : une telle famille compte bien un garçon, puisque $n \ge 2$. Donc $P(A \cap B) = \frac{n}{2^n}$.

**Comparaison.** $A$ et $B$ sont indépendants si et seulement si

$$\frac{n}{2^n} = \Big(1 - \frac{2}{2^n}\Big) \frac{n + 1}{2^n} \iff n = (n + 1) - \frac{2(n + 1)}{2^n} \iff 2^{n-1} = n + 1.$$

Pour $n = 2$ : $2 \ne 3$. Pour $n = 3$ : $4 = 4$. Pour $n \ge 4$, on a $2^{n-1} > n + 1$ par récurrence : c'est vrai pour $n = 4$ ($8 > 5$), et si $2^{n-1} > n + 1$ alors $2^n > 2n + 2 > n + 2$.

**Conclusion.** $A$ et $B$ sont indépendants si et seulement si $n = 3$. Contrôle pour $n = 3$ : $P(A) = \frac{3}{4}$, $P(B) = \frac{1}{2}$, $P(A \cap B) = \frac{3}{8}$. Rien dans l'énoncé ne laissait deviner ce résultat : l'indépendance se constate sur les nombres.`,
    },
  },
};
