import type { HandwrittenSheet } from "./define.ts";

export const DETERMINANT_COURSE: HandwrittenSheet = {
  notion: "determinant",
  kind: "course",
  content: {
    intro: String.raw`Le déterminant associe à une matrice carrée un seul nombre, qui dit si elle est inversible : il est non nul exactement dans ce cas. Sur $\mathbb{R}$, en dimension $2$ ou $3$, sa valeur absolue est l'aire du parallélogramme, ou le volume du parallélépipède, porté par les colonnes. Il se calcule en pratique par opérations sur les lignes et les colonnes, pas par sa formule de définition.`,
    definitions: [
      {
        term: "Déterminant d'une matrice carrée",
        statement: String.raw`Soit $A = (a_{ij}) \in \mathcal{M}_n(K)$. Son **déterminant** est le scalaire
$$\det A = \sum_{\sigma \in \mathfrak{S}_n} \varepsilon(\sigma) \prod_{j=1}^{n} a_{\sigma(j),\, j},$$
où $\mathfrak{S}_n$ est le groupe des permutations de $\{1, \dots, n\}$ et $\varepsilon(\sigma)$ la signature de $\sigma$. Chaque produit prend un coefficient dans chaque colonne et dans chaque ligne. Pour $n = 2$ : $\begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc$. Pour $n = 3$, la somme a $6$ termes (règle de Sarrus) ; pour $n$ quelconque, elle en a $n!$.`,
      },
      {
        term: "Mineur et cofacteur",
        statement: String.raw`Pour $1 \le i, j \le n$, le **mineur** $\Delta_{ij}$ de $A$ est le déterminant de la matrice de taille $n - 1$ obtenue en supprimant la ligne $i$ et la colonne $j$ de $A$. Le **cofacteur** d'indice $(i, j)$ est $(-1)^{i+j} \Delta_{ij}$. Les signes $(-1)^{i+j}$ alternent en damier à partir de $+$ en haut à gauche.`,
      },
    ],
    theorems: [
      {
        name: "Multilinéarité, alternance, transposée",
        statement: String.raw`Le déterminant est linéaire par rapport à chaque colonne (les autres étant fixées), il est nul dès que deux colonnes sont égales, et $\det I_n = 1$. De plus $\det(A^T) = \det A$, donc tout ce qui est vrai pour les colonnes l'est pour les lignes. Conséquences :

- échanger deux colonnes (ou deux lignes) change le déterminant en son opposé ;
- multiplier une colonne (ou une ligne) par $\lambda$ multiplie le déterminant par $\lambda$ ; en particulier $\det(\lambda A) = \lambda^n \det A$ ;
- ajouter à une colonne un multiple d'une **autre** colonne (de même pour les lignes) ne change pas le déterminant.`,
        proofIdea: String.raw`La linéarité se lit sur la formule : chaque produit contient exactement un coefficient de la colonne $j$. Si les colonnes $j$ et $k$ sont égales, on regroupe les permutations par paires $\sigma$ et $\sigma \circ \tau$, où $\tau$ est la transposition qui échange $j$ et $k$ : elles donnent le même produit avec des signatures opposées, et la somme est nulle. Pour la transposée, on réindexe la somme par $\sigma^{-1}$, qui a la même signature que $\sigma$. Les conséquences s'obtiennent en développant par linéarité : par exemple $\det(\dots, C_j + \lambda C_k, \dots, C_k, \dots) = \det A + \lambda \cdot 0$.`,
      },
      {
        name: "Produit et inversibilité",
        statement: String.raw`Pour $A, B \in \mathcal{M}_n(K)$ : $\det(AB) = \det A \cdot \det B$. La matrice $A$ est inversible si et seulement si $\det A \neq 0$, et alors $\det(A^{-1}) = \dfrac{1}{\det A}$. En particulier, deux matrices semblables ont le même déterminant : $\det(P^{-1}AP) = \det A$.`,
        proofIdea: String.raw`Toute application $f$ des matrices vers $K$ qui est linéaire par rapport à chaque colonne et alternée vérifie $f(M) = f(I_n) \det M$. Pour $A$ fixée, $B \mapsto \det(AB)$ est de ce type, car les colonnes de $AB$ sont les images par $A$ des colonnes de $B$ ; elle vaut $\det A$ en $I_n$, d'où la formule. Si $A$ est inversible, $\det A \cdot \det(A^{-1}) = \det I_n = 1$, donc $\det A \neq 0$. Si $A$ ne l'est pas, une de ses colonnes est combinaison linéaire des autres : par linéarité, $\det A$ est une combinaison de déterminants ayant deux colonnes égales, donc nul.`,
      },
      {
        name: "Développement selon une ligne ou une colonne",
        statement: String.raw`Pour toute colonne $j$ et pour toute ligne $i$ :
$$\det A = \sum_{i=1}^{n} (-1)^{i+j} a_{ij}\, \Delta_{ij} \quad \text{(colonne } j\text{)}, \qquad \det A = \sum_{j=1}^{n} (-1)^{i+j} a_{ij}\, \Delta_{ij} \quad \text{(ligne } i\text{)}.$$`,
        proofIdea: String.raw`Par linéarité par rapport à la colonne $j$, on se ramène au cas où cette colonne a un seul coefficient non nul, égal à $1$, en ligne $i$. On l'amène en haut à gauche par $i - 1$ échanges de lignes voisines et $j - 1$ échanges de colonnes voisines, ce qui multiplie le déterminant par $(-1)^{i+j}$ sans changer l'ordre des autres lignes et colonnes. Dans la formule de définition, seules restent alors les permutations qui fixent $1$ : leur somme est le mineur $\Delta_{ij}$.`,
      },
      {
        name: "Matrices triangulaires et triangulaires par blocs",
        statement: String.raw`Le déterminant d'une matrice triangulaire (supérieure ou inférieure) est le produit de ses coefficients diagonaux. Plus généralement, si $A$ et $D$ sont des blocs carrés,
$$\det \begin{pmatrix} A & B \\ 0 & D \end{pmatrix} = \det A \cdot \det D.$$`,
        proofIdea: String.raw`Pour une matrice triangulaire supérieure, $a_{\sigma(j), j} = 0$ dès que $\sigma(j) > j$. Une permutation telle que $\sigma(j) \le j$ pour tout $j$ est l'identité (on le voit de proche en proche : $\sigma(1) = 1$, puis $\sigma(2) = 2$, etc.) : il ne reste que le terme $a_{11} \cdots a_{nn}$. Le cas inférieur s'en déduit par transposition.`,
      },
    ],
    examples: [
      {
        statement: String.raw`$A = \begin{pmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 10 \end{pmatrix}$, par le pivot de Gauss.`,
        explanation: String.raw`Les opérations $L_2 \leftarrow L_2 - 4L_1$ et $L_3 \leftarrow L_3 - 7L_1$, puis $L_3 \leftarrow L_3 - 2L_2$, ne changent pas le déterminant :
$$\det A = \begin{vmatrix} 1 & 2 & 3 \\ 0 & -3 & -6 \\ 0 & -6 & -11 \end{vmatrix} = \begin{vmatrix} 1 & 2 & 3 \\ 0 & -3 & -6 \\ 0 & 0 & 1 \end{vmatrix} = 1 \times (-3) \times 1 = -3.$$
Comme $\det A \neq 0$, $A$ est inversible. Contrôle par développement selon la première ligne : $1 \cdot (50 - 48) - 2 \cdot (40 - 42) + 3 \cdot (32 - 35) = 2 + 4 - 9 = -3$.`,
      },
      {
        statement: String.raw`Déterminant de Vandermonde d'ordre $3$ : $V(a, b, c) = \begin{vmatrix} 1 & a & a^2 \\ 1 & b & b^2 \\ 1 & c & c^2 \end{vmatrix}$.`,
        explanation: String.raw`On effectue $C_3 \leftarrow C_3 - aC_2$ puis $C_2 \leftarrow C_2 - aC_1$ (dans cet ordre), et on développe selon la première ligne :
$$V(a, b, c) = \begin{vmatrix} 1 & 0 & 0 \\ 1 & b - a & b(b - a) \\ 1 & c - a & c(c - a) \end{vmatrix} = (b - a)(c - a) \begin{vmatrix} 1 & b \\ 1 & c \end{vmatrix} = (b - a)(c - a)(c - b).$$
La matrice est donc inversible si et seulement si $a$, $b$, $c$ sont deux à deux distincts.`,
      },
      {
        statement: String.raw`Une matrice dont les lignes sont liées : $B = \begin{pmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{pmatrix}$.`,
        explanation: String.raw`On a $L_1 + L_3 = 2L_2$. L'opération $L_3 \leftarrow L_3 - 2L_2 + L_1$ ne change pas le déterminant et produit une ligne nulle : $\det B = 0$, et $B$ n'est pas inversible. Aucun calcul n'est nécessaire dès qu'une relation de dépendance entre lignes ou entre colonnes est visible.`,
      },
    ],
  },
};

export const DETERMINANT_METHOD: HandwrittenSheet = {
  notion: "determinant",
  kind: "method",
  content: {
    goal: String.raw`Calculer un déterminant d'ordre $3$ ou plus, numérique ou dépendant d'un paramètre, sous forme **factorisée**, et en déduire pour quelles valeurs la matrice est inversible.`,
    whenToUse: String.raw`On demande un déterminant, l'inversibilité d'une matrice carrée ou d'un système selon un paramètre, ou de savoir si $n$ vecteurs de $K^n$ forment une base. Dès que $n \ge 4$, ou qu'un paramètre est présent, on n'applique ni la formule de définition ni la règle de Sarrus : on crée des zéros.`,
    steps: [
      {
        title: "Chercher une structure avant de calculer",
        detail: String.raw`Matrice triangulaire ou triangulaire par blocs : le résultat est immédiat. Deux lignes ou deux colonnes égales ou proportionnelles, une ligne combinaison des autres : le déterminant est nul. Toutes les lignes ont la même somme : l'opération $C_1 \leftarrow C_1 + C_2 + \dots + C_n$ fera apparaître un facteur commun.`,
      },
      {
        title: "Créer des zéros en tenant les comptes",
        detail: String.raw`Les opérations $L_i \leftarrow L_i + \lambda L_j$ et $C_i \leftarrow C_i + \lambda C_j$ (avec $j \neq i$) ne changent rien. Un échange de deux lignes ou de deux colonnes change le signe. Remplacer $L_i$ par $\lambda L_i$ multiplie le déterminant par $\lambda$ : il faut alors diviser par $\lambda$, et $\lambda$ doit être non nul. Écrire chaque opération en marge.`,
      },
      {
        title: "Mettre en facteur dès que possible",
        detail: String.raw`Un facteur commun à tous les coefficients d'une ligne ou d'une colonne sort du déterminant (une fois par ligne ou colonne concernée). Avec un paramètre, c'est ce qui donne directement la forme factorisée, donc les valeurs qui annulent le déterminant.`,
      },
      {
        title: "Développer selon la rangée la plus creuse",
        detail: String.raw`Quand une ligne ou une colonne n'a plus qu'un ou deux coefficients non nuls, développer selon elle, sans oublier le signe $(-1)^{i+j}$ de chaque coefficient. On est ramené à un déterminant d'ordre $n - 1$, auquel on applique de nouveau la méthode.`,
      },
      {
        title: "Contrôler le résultat",
        detail: String.raw`Tester une valeur simple du paramètre pour laquelle le déterminant se calcule de tête (souvent $0$, ou une valeur qui rend deux lignes égales). Vérifier aussi le degré et le coefficient dominant en le paramètre, qui se lisent sur le produit des coefficients diagonaux quand le paramètre n'apparaît que sur la diagonale.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Écrire $\det(A + B) = \det A + \det B$ : le déterminant est linéaire par rapport à chaque colonne séparément, pas par rapport à la matrice.`,
        counterexample: String.raw`$A = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ et $B = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$ : $\det A = \det B = 0$, mais $\det(A + B) = \det I_2 = 1$.`,
      },
      {
        statement: String.raw`Écrire $\det(\lambda A) = \lambda \det A$ : le facteur $\lambda$ sort une fois par colonne, donc $\det(\lambda A) = \lambda^n \det A$.`,
        counterexample: String.raw`$\det(2 I_2) = 4$, et non $2$. De même $\det(-A) = (-1)^n \det A$ : pour $n$ pair, $\det(-A) = \det A$.`,
      },
      {
        statement: String.raw`Croire que $L_i \leftarrow \lambda L_i + \mu L_j$ ne change pas le déterminant : cette opération le multiplie par $\lambda$.`,
        counterexample: String.raw`Sur $I_2$, de déterminant $1$, l'opération $L_2 \leftarrow 2L_2 - L_1$ donne $\begin{pmatrix} 1 & 0 \\ -1 & 2 \end{pmatrix}$, de déterminant $2$.`,
      },
      {
        statement: String.raw`Appliquer la règle de Sarrus à l'ordre $4$ : elle ne vaut que pour $n = 3$. À l'ordre $4$, la formule de définition comporte $4! = 24$ produits, et non $8$.`,
      },
    ],
    workedExample: {
      statement: String.raw`Pour $a \in \mathbb{R}$, on pose $M_a = \begin{pmatrix} a & 1 & 1 \\ 1 & a & 1 \\ 1 & 1 & a \end{pmatrix}$. Calculer $\det M_a$ sous forme factorisée et déterminer les valeurs de $a$ pour lesquelles $M_a$ est inversible.`,
      solution: String.raw`**Structure.** Chaque ligne a pour somme $a + 2$. L'opération $C_1 \leftarrow C_1 + C_2 + C_3$ ne change pas le déterminant et remplit la première colonne de $a + 2$, que l'on met en facteur :

$$\det M_a = \begin{vmatrix} a + 2 & 1 & 1 \\ a + 2 & a & 1 \\ a + 2 & 1 & a \end{vmatrix} = (a + 2) \begin{vmatrix} 1 & 1 & 1 \\ 1 & a & 1 \\ 1 & 1 & a \end{vmatrix}.$$

**Zéros.** Les opérations $L_2 \leftarrow L_2 - L_1$ et $L_3 \leftarrow L_3 - L_1$ ne changent pas le déterminant :

$$\det M_a = (a + 2) \begin{vmatrix} 1 & 1 & 1 \\ 0 & a - 1 & 0 \\ 0 & 0 & a - 1 \end{vmatrix}.$$

**Conclusion.** La matrice obtenue est triangulaire, donc

$$\det M_a = (a + 2)(a - 1)^2.$$

**Contrôles.** Pour $a = 1$, les trois lignes de $M_1$ sont égales : le déterminant est bien nul. Pour $a = 0$, le développement selon la première ligne donne $0 - 1 \cdot (0 - 1) + 1 \cdot (1 - 0) = 2$, et la formule donne $2 \times (-1)^2 = 2$. Enfin le résultat est de degré $3$ et de coefficient dominant $1$, comme le produit $a \cdot a \cdot a$ des coefficients diagonaux.

**Inversibilité.** $M_a$ est inversible si et seulement si $\det M_a \neq 0$, c'est-à-dire si et seulement si $a \neq 1$ et $a \neq -2$.

**Remarque.** Les mêmes opérations traitent la matrice d'ordre $n$ ayant des $a$ sur la diagonale et des $1$ ailleurs : son déterminant vaut $(a + n - 1)(a - 1)^{n-1}$.`,
    },
  },
};
