import type { HandwrittenSheet } from "./define.ts";

export const TYCHONOFF_THEOREM_COURSE: HandwrittenSheet = {
  notion: "tychonoff-theorem",
  kind: "course",
  content: {
    intro: String.raw`Le théorème de Tychonoff affirme qu'un produit quelconque, même non dénombrable, d'espaces compacts est compact pour la topologie produit. C'est l'outil qui fournit la compacité des espaces de fonctions munis de la convergence simple, et qui permet de passer d'une propriété vraie sur toute partie finie à une propriété globale.`,
    definitions: [
      {
        term: "Ouverts élémentaires du produit (notations)",
        statement: String.raw`Soit $(X_i)_{i \in I}$ une famille d'espaces topologiques, $X = \prod_{i \in I} X_i$ muni de la topologie produit et $p_i : X \to X_i$ les projections. Un **ouvert élémentaire** est une partie de la forme
$$p_{i_1}^{-1}(U_{i_1}) \cap \dots \cap p_{i_n}^{-1}(U_{i_n}),$$
où $i_1, \dots, i_n \in I$ sont en **nombre fini** et $U_{i_k}$ est un ouvert de $X_{i_k}$. Les ouverts élémentaires forment une base de la topologie produit. Si $X_i = Y$ pour tout $i$, alors $X = Y^I$ est l'ensemble des applications de $I$ dans $Y$ et la topologie produit est celle de la **convergence simple**.`,
      },
      {
        term: "Propriété de l'intersection finie",
        statement: String.raw`Une famille $(F_j)_{j \in J}$ de parties d'un ensemble a la **propriété de l'intersection finie** si $F_{j_1} \cap \dots \cap F_{j_n} \neq \emptyset$ pour tous $j_1, \dots, j_n \in J$ en nombre fini.`,
      },
      {
        term: "Filtre, ultrafiltre, convergence",
        statement: String.raw`Un **filtre** sur un ensemble $X$ est un ensemble $\mathcal{F}$ de parties de $X$, non vide, ne contenant pas $\emptyset$, stable par intersection finie et tel que toute partie de $X$ contenant un élément de $\mathcal{F}$ est dans $\mathcal{F}$. Un **ultrafiltre** est un filtre maximal pour l'inclusion ; de façon équivalente, c'est un filtre $\mathcal{U}$ tel que, pour toute partie $A \subset X$, on a $A \in \mathcal{U}$ ou $X \setminus A \in \mathcal{U}$. Si $X$ est un espace topologique, un filtre $\mathcal{F}$ **converge vers** $x \in X$ si tout voisinage de $x$ appartient à $\mathcal{F}$.`,
      },
    ],
    theorems: [
      {
        name: "Compacité, fermés et ultrafiltres",
        statement: String.raw`Pour un espace topologique séparé $X$, les propriétés suivantes sont équivalentes :

1. $X$ est compact ;
2. toute famille de fermés de $X$ ayant la propriété de l'intersection finie a une intersection non vide ;
3. tout ultrafiltre sur $X$ converge.`,
        proofIdea: String.raw`$1 \Leftrightarrow 2$ est la définition de Borel-Lebesgue lue sur les complémentaires. $1 \Rightarrow 3$ : si un ultrafiltre $\mathcal{U}$ ne converge vers aucun point, tout $x$ a un voisinage ouvert $V_x \notin \mathcal{U}$, donc $X \setminus V_x \in \mathcal{U}$ ; un sous-recouvrement fini $V_{x_1}, \dots, V_{x_n}$ donne $\emptyset = \bigcap_k (X \setminus V_{x_k}) \in \mathcal{U}$, absurde. $3 \Rightarrow 2$ : les parties contenant une intersection finie de fermés de la famille forment un filtre ; par le lemme de Zorn, il est contenu dans un ultrafiltre $\mathcal{U}$, qui converge vers un point $x$. Tout voisinage de $x$ est dans $\mathcal{U}$, donc rencontre chaque fermé $F_j \in \mathcal{U}$ : $x$ est adhérent à $F_j$, donc $x \in F_j$.`,
      },
      {
        name: "Théorème de Tychonoff",
        statement: String.raw`Soit $(X_i)_{i \in I}$ une famille quelconque d'espaces compacts. Alors le produit $\prod_{i \in I} X_i$, muni de la topologie produit, est compact.`,
        proofIdea: String.raw`Le produit $X$ est séparé : deux points distincts diffèrent en une coordonnée $i$, et l'on sépare leurs coordonnées dans $X_i$. Soit $\mathcal{U}$ un ultrafiltre sur $X$. Pour chaque $i$, l'ensemble $\mathcal{U}_i = \{B \subset X_i : p_i^{-1}(B) \in \mathcal{U}\}$ est un ultrafiltre sur $X_i$ ; il converge donc vers un point $x_i$, unique car $X_i$ est séparé. Posons $x = (x_i)_{i \in I}$. Si $U_i$ est un voisinage ouvert de $x_i$, alors $U_i \in \mathcal{U}_i$, c'est-à-dire $p_i^{-1}(U_i) \in \mathcal{U}$. Par intersection finie, tout ouvert élémentaire contenant $x$ est dans $\mathcal{U}$, donc tout voisinage de $x$ aussi : $\mathcal{U}$ converge vers $x$, et $X$ est compact par la caractérisation précédente. L'axiome du choix intervient par le lemme de Zorn (existence d'ultrafiltres).`,
      },
      {
        name: "Cas dénombrable métrique",
        statement: String.raw`Soit $(X_n, d_n)_{n \in \mathbb{N}}$ une suite d'espaces métriques compacts. La topologie produit sur $X = \prod_{n \in \mathbb{N}} X_n$ est définie par la distance
$$d(x, y) = \sum_{n = 0}^{+\infty} 2^{-n} \min\big(1, d_n(x_n, y_n)\big),$$
et $(X, d)$ est un espace métrique compact.`,
        proofIdea: String.raw`Une suite converge pour $d$ si et seulement si chacune de ses coordonnées converge (on coupe la série à un rang $N$ tel que $\sum_{n > N} 2^{-n} \le \varepsilon$). Pour la compacité, on vérifie Bolzano-Weierstrass par **extraction diagonale** : étant donnée une suite $(x^k)_k$ de $X$, on extrait $\varphi_0$ telle que la coordonnée $0$ converge, puis $\varphi_1$ telle que la coordonnée $1$ de $(x^{\varphi_0 \circ \varphi_1(k)})_k$ converge, etc. L'extraction $\psi(k) = \varphi_0 \circ \dots \circ \varphi_k(k)$ convient : pour chaque $n$, la suite $(x^{\psi(k)})_{k \ge n}$ est extraite de la $n$-ième, donc sa coordonnée $n$ converge. Cette preuve n'utilise pas le lemme de Zorn.`,
      },
      {
        name: "Réciproque",
        statement: String.raw`Soit $(X_i)_{i \in I}$ une famille d'espaces topologiques **non vides**. Si le produit $\prod_{i \in I} X_i$ est compact, alors chaque $X_i$ est compact.`,
        proofIdea: String.raw`Fixons $a$ dans le produit et $i \in I$. L'application qui à $t \in X_i$ associe le point de coordonnée $i$ égale à $t$ et de coordonnées $a_j$ pour $j \neq i$ est un homéomorphisme de $X_i$ sur son image : $X_i$ est homéomorphe à un sous-espace d'un espace séparé, donc séparé. De plus $X_i = p_i\big(\prod_j X_j\big)$ est l'image d'un compact par une application continue à valeurs dans un séparé, donc est compact.`,
      },
    ],
    examples: [
      {
        statement: String.raw`L'espace de Cantor $\{0, 1\}^{\mathbb{N}}$ et le cube de Hilbert $[0, 1]^{\mathbb{N}}$ sont compacts et métrisables.`,
        explanation: String.raw`Ce sont des produits dénombrables d'espaces métriques compacts ($\{0, 1\}$ discret, $[0, 1]$ usuel). Une suite $(x^k)$ y converge si et seulement si chaque coordonnée $(x^k_n)_k$ converge ; dans $\{0, 1\}^{\mathbb{N}}$, cela signifie que chaque coordonnée est stationnaire.`,
      },
      {
        statement: String.raw`$[0, 1]^{[0, 1]}$ est compact, mais il existe une suite de cet espace sans aucune sous-suite convergente.`,
        explanation: String.raw`La compacité est le théorème de Tychonoff ; la convergence dans cet espace est la convergence simple des fonctions de $[0, 1]$ dans $[0, 1]$. Pour $n \ge 1$, soit $f_n(x)$ le $n$-ième chiffre du développement binaire propre de $x \in [0, 1[$ (celui qui ne se termine pas par une infinité de $1$), et $f_n(1) = 0$. Soit $(f_{n_k})_{k \in \mathbb{N}}$ une sous-suite, avec $(n_k)$ strictement croissante. Le réel $x = \sum_{k \text{ impair}} 2^{-n_k}$ a un développement qui comporte une infinité de $0$ (aux rangs $n_k$, $k$ pair) : c'est son développement propre, et $x < 1$. Donc $f_{n_k}(x)$ vaut $1$ pour $k$ impair et $0$ pour $k$ pair : la sous-suite ne converge pas en $x$. Dans un produit non dénombrable, compact n'implique pas séquentiellement compact.`,
      },
      {
        statement: String.raw`Cas limite : pour la topologie des boîtes, le théorème est faux.`,
        explanation: String.raw`Sur $\{0, 1\}^{\mathbb{N}}$, la topologie engendrée par **tous** les produits $\prod_n U_n$ d'ouverts (sans condition de finitude) rend ouvert chaque singleton $\{x\} = \prod_n \{x_n\}$ : elle est discrète. Un espace discret infini n'est pas compact (le recouvrement par les singletons n'a pas de sous-recouvrement fini). La condition « un nombre fini de coordonnées contraintes » est essentielle.`,
      },
    ],
  },
};

export const TYCHONOFF_THEOREM_METHOD: HandwrittenSheet = {
  notion: "tychonoff-theorem",
  kind: "method",
  content: {
    goal: String.raw`Montrer qu'un espace est compact en le réalisant comme un fermé d'un produit de compacts, et en déduire l'existence d'un objet global (fonction, coloriage, limite simple) à partir de son existence sur chaque partie finie.`,
    whenToUse: String.raw`Les objets cherchés sont des familles $(x_i)_{i \in I}$ ou des fonctions sur un ensemble $I$ éventuellement non dénombrable, chaque coordonnée vit dans un compact, et les contraintes ne portent chacune que sur un nombre fini de coordonnées ; ou bien on veut extraire d'une suite de fonctions bornées une sous-suite convergeant simplement sur un ensemble dénombrable.`,
    steps: [
      {
        title: "Coder les objets comme points d'un produit de compacts",
        detail: String.raw`Voir un objet comme une famille $(x_i)_{i \in I}$ et trouver, pour chaque $i$, un compact $K_i$ qui contient toutes les valeurs possibles de $x_i$ : un ensemble fini discret, un segment $[-M_i, M_i]$, un disque fermé. L'espace ambiant est $K = \prod_{i \in I} K_i$, compact par Tychonoff.`,
      },
      {
        title: "Écrire chaque contrainte comme un fermé",
        detail: String.raw`Une contrainte qui ne fait intervenir que des coordonnées $i_1, \dots, i_n$ en nombre fini s'écrit $\{x \in K : (x_{i_1}, \dots, x_{i_n}) \in C\}$. Elle est fermée dès que $C$ est un fermé de $K_{i_1} \times \dots \times K_{i_n}$, car $x \mapsto (x_{i_1}, \dots, x_{i_n})$ est continue. Typiquement : une égalité ou une inégalité large entre fonctions continues des coordonnées.`,
      },
      {
        title: "Conclure à la compacité ou à l'existence",
        detail: String.raw`L'ensemble des objets est l'intersection des fermés précédents : c'est un fermé du compact $K$, donc un compact. Pour une existence, vérifier la propriété de l'intersection finie : un nombre fini de contraintes ne concerne qu'un nombre fini de coordonnées, et l'hypothèse « finie » fournit un point de $K$ qui les satisfait toutes (compléter arbitrairement les autres coordonnées). L'intersection de tous les fermés est alors non vide.`,
      },
      {
        title: "Si l'ensemble d'indices est dénombrable : extraction diagonale",
        detail: String.raw`Quand $I$ est dénombrable et les $K_i$ métriques, $K$ est métrique compact : on peut raisonner avec des suites, et toute suite de $K$ a une sous-suite dont chaque coordonnée converge. Quand $I$ n'est pas dénombrable, raisonner avec des recouvrements ouverts ou des familles de fermés, pas avec des suites.`,
      },
    ],
    pitfalls: [
      {
        statement: "Extraire une sous-suite convergente dans un produit non dénombrable de compacts.",
        counterexample: String.raw`Dans $[0, 1]^{[0, 1]}$, compact, la suite $(f_n)_{n \ge 1}$ des chiffres binaires ($f_n(x)$ est le $n$-ième chiffre du développement binaire propre de $x$) n'a aucune sous-suite simplement convergente : pour $(n_k)$ strictement croissante, $x = \sum_{k \text{ impair}} 2^{-n_k}$ donne une suite $(f_{n_k}(x))_k$ qui alterne entre $0$ et $1$.`,
      },
      {
        statement: "Appliquer le théorème à une autre topologie que la topologie produit, par exemple celle de la convergence uniforme.",
        counterexample: String.raw`$[0, 1]^{\mathbb{N}}$ muni de la distance $d_\infty(x, y) = \sup_n |x_n - y_n|$ n'est pas compact : les suites $e_n$ (de terme d'indice $n$ égal à $1$, les autres nuls) vérifient $d_\infty(e_n, e_m) = 1$ pour $n \neq m$. Pour la topologie produit, en revanche, $e_n$ converge vers la suite nulle.`,
      },
      {
        statement: "Croire qu'une contrainte portant sur une infinité de coordonnées définit un fermé.",
        counterexample: String.raw`Dans $\{0, 1\}^{\mathbb{N}}$, l'ensemble $D$ des suites nulles à partir d'un certain rang n'est pas fermé : il est dense (tout ouvert élémentaire non vide ne contraint qu'un nombre fini de coordonnées et contient donc un point de $D$) et distinct de l'espace entier, puisque la suite constante égale à $1$ n'est pas dans $D$.`,
      },
      {
        statement: "Oublier de borner chaque coordonnée dans un compact.",
        counterexample: String.raw`$\mathbb{R}^{\mathbb{N}}$ n'est pas compact : sa projection sur la coordonnée $0$ est $\mathbb{R}$, qui serait compact comme image continue d'un compact.`,
      },
    ],
    workedExample: {
      statement: String.raw`Soit $G = (S, A)$ un graphe : $S$ est un ensemble quelconque (les sommets) et $A$ un ensemble de paires $\{s, t\}$ de sommets distincts (les arêtes). Soit $k \ge 1$ un entier. Un **$k$-coloriage** d'une partie $T \subset S$ est une application $c : T \to \{1, \dots, k\}$ telle que $c(s) \neq c(t)$ pour toute arête $\{s, t\} \in A$ avec $s, t \in T$. On suppose que toute partie **finie** $T \subset S$ admet un $k$-coloriage. Montrer que $S$ admet un $k$-coloriage.`,
      solution: String.raw`**Codage.** Une application $c : S \to \{1, \dots, k\}$ est un point de $X = \{1, \dots, k\}^S$. On munit $\{1, \dots, k\}$ de la topologie discrète : c'est un espace fini séparé, donc compact. Par le théorème de Tychonoff, $X$ est compact pour la topologie produit, quel que soit le cardinal de $S$.

**Contraintes fermées.** Pour une arête $a = \{s, t\} \in A$, posons
$$F_a = \{c \in X : c(s) \neq c(t)\}.$$
Son complémentaire est
$$X \setminus F_a = \bigcup_{j = 1}^{k} p_s^{-1}(\{j\}) \cap p_t^{-1}(\{j\}),$$
réunion finie d'ouverts élémentaires (chaque $\{j\}$ est ouvert dans l'espace discret $\{1, \dots, k\}$). Donc $F_a$ est fermé. L'ensemble des $k$-coloriages de $S$ est exactement $\bigcap_{a \in A} F_a$.

**Propriété de l'intersection finie.** Soit $a_1, \dots, a_n \in A$ et $T$ l'ensemble des extrémités de ces arêtes : $T$ est fini (au plus $2n$ sommets). Par hypothèse, il existe un $k$-coloriage $c_T$ de $T$. Définissons $c \in X$ par $c(s) = c_T(s)$ si $s \in T$ et $c(s) = 1$ sinon. Pour chaque $a_m = \{s, t\}$, on a $s, t \in T$, donc $c(s) = c_T(s) \neq c_T(t) = c(t)$ : ainsi $c \in F_{a_1} \cap \dots \cap F_{a_n}$, qui est donc non vide.

**Conclusion.** Si $A = \emptyset$, toute application constante convient. Sinon, $(F_a)_{a \in A}$ est une famille de fermés du compact $X$ ayant la propriété de l'intersection finie : son intersection est non vide, et tout élément de $\bigcap_{a \in A} F_a$ est un $k$-coloriage de $S$.

**Remarque.** On ne peut pas en général recoller directement les coloriages des parties finies, car ils ne sont pas compatibles entre eux : c'est la compacité qui fait le choix cohérent. Si $S$ est dénombrable, $X$ est métrique compact et l'on peut conclure par extraction diagonale à partir de coloriages $c_N$ des parties $\{s_0, \dots, s_N\}$.`,
    },
  },
};
