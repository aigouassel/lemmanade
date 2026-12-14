import type { HandwrittenSheet } from "./define.ts";

export const MATRICES_COURSE: HandwrittenSheet = {
  notion: "matrices",
  kind: "course",
  content: {
    intro: String.raw`Une matrice est un tableau rectangulaire de nombres. On additionne les matrices terme à terme, mais on les multiplie « ligne par colonne » : ce produit, fait pour qu'un système linéaire s'écrive $AX = B$, est associatif sans être commutatif, et c'est là que se trouvent toutes les surprises du calcul matriciel. Dans toute la fiche, $K$ désigne $\mathbb{R}$ ou $\mathbb{C}$.`,
    definitions: [
      {
        term: "Matrice, somme, produit par un scalaire",
        statement: String.raw`Une **matrice** à $n$ lignes et $p$ colonnes à coefficients dans $K$ est un tableau $A = (a_{ij})_{1 \le i \le n,\ 1 \le j \le p}$, où $a_{ij} \in K$ est le coefficient de la ligne $i$ et de la colonne $j$. Leur ensemble est noté $\mathcal{M}_{n,p}(K)$, et $\mathcal{M}_n(K)$ si $n = p$ (matrices **carrées**). Deux matrices **de même taille** s'additionnent terme à terme, et on multiplie une matrice par un scalaire en multipliant chaque coefficient : $(A + B)_{ij} = a_{ij} + b_{ij}$, $(\lambda A)_{ij} = \lambda a_{ij}$.`,
      },
      {
        term: "Produit matriciel",
        statement: String.raw`Pour $A \in \mathcal{M}_{n,p}(K)$ et $B \in \mathcal{M}_{p,q}(K)$, le **produit** $AB \in \mathcal{M}_{n,q}(K)$ est défini par
$$(AB)_{ij} = \sum_{k=1}^{p} a_{ik}\,b_{kj}.$$
Le coefficient $(i, j)$ de $AB$ se calcule avec la ligne $i$ de $A$ et la colonne $j$ de $B$. Le produit n'existe que si le nombre de **colonnes de $A$** est égal au nombre de **lignes de $B$**. La matrice **identité** $I_n$ a des $1$ sur la diagonale et des $0$ ailleurs.`,
      },
      {
        term: "Transposée, matrices symétriques",
        statement: String.raw`La **transposée** de $A \in \mathcal{M}_{n,p}(K)$ est la matrice $A^T \in \mathcal{M}_{p,n}(K)$ obtenue en échangeant lignes et colonnes : $(A^T)_{ij} = a_{ji}$. Une matrice carrée est **symétrique** si $A^T = A$, **antisymétrique** si $A^T = -A$.`,
      },
      {
        term: "Matrice inversible",
        statement: String.raw`Une matrice carrée $A \in \mathcal{M}_n(K)$ est **inversible** s'il existe $B \in \mathcal{M}_n(K)$ telle que $AB = BA = I_n$. Une telle matrice $B$ est unique : c'est l'**inverse** de $A$, noté $A^{-1}$. L'ensemble des matrices inversibles de taille $n$ est noté $GL_n(K)$.`,
      },
    ],
    theorems: [
      {
        name: "Règles de calcul du produit",
        statement: String.raw`Lorsque les tailles rendent les produits possibles : $(AB)C = A(BC)$ ; $A(B + C) = AB + AC$ et $(A + B)C = AC + BC$ ; $(\lambda A)B = A(\lambda B) = \lambda(AB)$ ; et, pour $A \in \mathcal{M}_{n,p}(K)$, $I_n A = A I_p = A$. En revanche, le produit **n'est pas commutatif** (en général $AB \neq BA$, même pour des matrices carrées de même taille) et un produit peut être nul sans qu'aucun facteur le soit.`,
        proofIdea: String.raw`Pour l'associativité, on calcule le coefficient $(i, j)$ des deux membres : on trouve dans les deux cas la somme double $\sum_{k}\sum_{l} a_{ik}\,b_{kl}\,c_{lj}$, l'ordre des sommations finies étant indifférent. Les autres règles viennent de la distributivité dans $K$.`,
      },
      {
        name: "Transposée et inverse d'un produit",
        statement: String.raw`Pour $A \in \mathcal{M}_{n,p}(K)$ et $B \in \mathcal{M}_{p,q}(K)$ : $(AB)^T = B^T A^T$. Si $A, B \in GL_n(K)$, alors $AB$ est inversible et $(AB)^{-1} = B^{-1}A^{-1}$. Si $A \in GL_n(K)$, alors $A^T$ est inversible et $(A^T)^{-1} = (A^{-1})^T$. Dans les deux formules de produit, **l'ordre s'inverse**.`,
        proofIdea: String.raw`Le coefficient $(i, j)$ de $(AB)^T$ est $(AB)_{ji} = \sum_k a_{jk}\,b_{ki} = \sum_k (B^T)_{ik}\,(A^T)_{kj}$, qui est le coefficient $(i, j)$ de $B^T A^T$. Pour l'inverse : $(AB)(B^{-1}A^{-1}) = A\,I_n\,A^{-1} = I_n$, et de même $(B^{-1}A^{-1})(AB) = I_n$. Enfin $A^T (A^{-1})^T = (A^{-1}A)^T = I_n$ et $(A^{-1})^T A^T = (A A^{-1})^T = I_n$.`,
      },
      {
        name: "Inversibilité et systèmes linéaires",
        statement: String.raw`Pour $A \in \mathcal{M}_n(K)$, les propriétés suivantes sont équivalentes :

1. $A$ est inversible ;
2. pour toute colonne $B \in \mathcal{M}_{n,1}(K)$, le système $AX = B$ a une solution et une seule ;
3. le système homogène $AX = 0$ n'a que la solution $X = 0$ ;
4. le pivot de Gauss appliqué à $A$ fournit $n$ pivots.

Lorsque $A$ est inversible, l'unique solution de $AX = B$ est $X = A^{-1}B$.`,
        proofIdea: String.raw`Si $A$ est inversible, $AX = B$ équivaut à $X = A^{-1}B$ (multiplier à gauche par $A^{-1}$, ou par $A$) : (1) entraîne (2), qui entraîne (3) avec $B = 0$. Si le pivot donnait moins de $n$ pivots, il resterait une inconnue libre et $AX = 0$ aurait une solution non nulle : (3) entraîne (4). Enfin, chaque opération élémentaire sur les lignes revient à multiplier à gauche par une matrice inversible ; avec $n$ pivots, on réduit $A$ jusqu'à $I_n$, soit $E_k \cdots E_1 A = I_n$, donc $A = E_1^{-1} \cdots E_k^{-1}$ est un produit de matrices inversibles : (4) entraîne (1).`,
      },
      {
        name: "Matrices triangulaires",
        statement: String.raw`Le produit de deux matrices triangulaires supérieures de taille $n$ est triangulaire supérieur, et ses coefficients diagonaux sont les produits $a_{ii}\,b_{ii}$. Une matrice triangulaire est inversible si et seulement si tous ses coefficients diagonaux sont non nuls. Les mêmes énoncés valent pour les matrices triangulaires inférieures et, en particulier, pour les matrices diagonales.`,
        proofIdea: String.raw`Dans $(AB)_{ij} = \sum_k a_{ik}\,b_{kj}$, un terme ne peut être non nul que si $i \le k$ et $k \le j$ : la somme est nulle si $i > j$, et réduite à $a_{ii}\,b_{ii}$ si $i = j$. Pour l'inversibilité de $T$ triangulaire supérieure : si aucun coefficient diagonal n'est nul, le système $TX = 0$ se résout en remontant et donne $X = 0$. Si $t_{ii} = 0$ avec $i$ le plus petit possible, on cherche une solution avec $x_{i+1} = \dots = x_n = 0$ : il reste $i - 1$ équations homogènes à $i$ inconnues, qui ont une solution non nulle.`,
      },
    ],
    examples: [
      {
        statement: String.raw`$A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ et $B = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$.`,
        explanation: String.raw`On calcule $AB = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$ et $BA = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix} = A$. Donc $AB \neq BA$ : le produit n'est pas commutatif. De plus $AB = 0$ alors que $A \neq 0$ et $B \neq 0$, et même $A^2 = 0$ : la règle « un produit est nul si et seulement si l'un des facteurs est nul » est fausse pour les matrices.`,
      },
      {
        statement: String.raw`Une ligne et une colonne : $L = \begin{pmatrix} 1 & 2 & 3 \end{pmatrix}$ et $C = \begin{pmatrix} 1 \\ 0 \\ -1 \end{pmatrix}$.`,
        explanation: String.raw`$LC$ est de taille $1 \times 1$ : $LC = (1 \cdot 1 + 2 \cdot 0 + 3 \cdot (-1)) = (-2)$. $CL$ est de taille $3 \times 3$ : $CL = \begin{pmatrix} 1 & 2 & 3 \\ 0 & 0 & 0 \\ -1 & -2 & -3 \end{pmatrix}$. Les deux produits existent, mais n'ont même pas la même taille.`,
      },
      {
        statement: String.raw`Inverse d'une matrice $2 \times 2$ : $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$.`,
        explanation: String.raw`Avec $\widetilde{A} = \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$, un calcul direct donne $A\widetilde{A} = \widetilde{A}A = (ad - bc)\,I_2$. Si $ad - bc \neq 0$, $A$ est inversible et $A^{-1} = \frac{1}{ad - bc}\,\widetilde{A}$. Si $ad - bc = 0$, $A$ n'est pas inversible : sinon, en multipliant $A\widetilde{A} = 0$ à gauche par $A^{-1}$, on aurait $\widetilde{A} = 0$, donc $A = 0$, qui n'est pas inversible. Par exemple, pour $A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ : $ad - bc = -2$ et $A^{-1} = -\frac{1}{2}\begin{pmatrix} 4 & -2 \\ -3 & 1 \end{pmatrix}$.`,
      },
    ],
  },
};

export const MATRICES_METHOD: HandwrittenSheet = {
  notion: "matrices",
  kind: "method",
  content: {
    goal: String.raw`Décider si une matrice carrée est inversible et calculer son inverse.`,
    whenToUse: String.raw`On demande $A^{-1}$, ou de résoudre $AX = B$ pour plusieurs seconds membres, ou d'isoler une matrice dans une équation matricielle (par exemple $AM = C$, d'où $M = A^{-1}C$ si $A$ est inversible).`,
    steps: [
      {
        title: "Regarder la forme de la matrice",
        detail: String.raw`Seule une matrice carrée peut être inversible. Pour une matrice $2 \times 2$, utiliser directement la formule : $\begin{pmatrix} a & b \\ c & d \end{pmatrix}^{-1} = \frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$ si $ad - bc \neq 0$. Une matrice diagonale à coefficients diagonaux non nuls s'inverse en inversant chacun d'eux. Une ligne ou une colonne nulle, ou deux lignes proportionnelles : la matrice n'est pas inversible.`,
      },
      {
        title: "Appliquer le pivot de Gauss-Jordan",
        detail: String.raw`Écrire côte à côte $(A \mid I_n)$ et effectuer des opérations élémentaires **sur les lignes**, les mêmes des deux côtés, pour transformer $A$ en $I_n$ : d'abord des zéros sous la diagonale, puis au-dessus, puis des $1$ sur la diagonale. Si l'on aboutit à $(I_n \mid B)$, alors $A$ est inversible et $A^{-1} = B$. Si une ligne nulle apparaît à gauche, il y a moins de $n$ pivots : $A$ n'est pas inversible.`,
      },
      {
        title: "Ou résoudre un système à second membre quelconque",
        detail: String.raw`Variante équivalente : résoudre $AX = Y$ avec $Y = (y_1, \dots, y_n)^T$ quelconque. Si l'on obtient une solution unique, elle s'écrit $X = BY$, et les coefficients de $B = A^{-1}$ se lisent dans les expressions de $x_1, \dots, x_n$ en fonction de $y_1, \dots, y_n$.`,
      },
      {
        title: "Ou exploiter une relation polynomiale",
        detail: String.raw`Si l'énoncé fournit une relation comme $A^2 - 3A + 2I_n = 0$, isoler $I_n$ et factoriser $A$ : $A(A - 3I_n) = -2I_n$, donc $A \cdot \big(-\tfrac{1}{2}(A - 3I_n)\big) = I_n$. Comme $A$ commute avec $A - 3I_n$, le produit dans l'autre sens vaut aussi $I_n$ : $A^{-1} = \tfrac{1}{2}(3I_n - A)$. Cela ne marche que si le terme en $I_n$ a un coefficient non nul.`,
      },
      {
        title: "Vérifier",
        detail: String.raw`Calculer $A \cdot A^{-1}$ (au moins une ligne ou deux) et contrôler qu'on retrouve $I_n$. Une erreur de signe dans le pivot se repère immédiatement.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`« Simplifier » par une matrice non inversible : de $AB = AC$, on ne peut déduire $B = C$ que si $A$ est inversible (en multipliant à gauche par $A^{-1}$).`,
        counterexample: String.raw`Avec $A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$, $B = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ et $C = 0$ : $AB = 0 = AC$, alors que $B \neq C$.`,
      },
      {
        statement: String.raw`Appliquer les identités remarquables sans vérifier que les matrices commutent : en général $(A + B)^2 = A^2 + AB + BA + B^2$, qui ne vaut $A^2 + 2AB + B^2$ que si $AB = BA$.`,
        counterexample: String.raw`Avec les mêmes $A$ et $B$ : $A + B = \begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix}$ et $(A + B)^2 = \begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix}$, alors que $A^2 + 2AB + B^2 = 0 + 0 + B = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$.`,
      },
      {
        statement: String.raw`Mélanger opérations sur les lignes et opérations sur les colonnes dans le pivot de Gauss-Jordan : la matrice obtenue à droite n'est alors plus $A^{-1}$. On s'en tient aux lignes du début à la fin.`,
      },
      {
        statement: String.raw`Écrire $(AB)^{-1} = A^{-1}B^{-1}$ ou $(AB)^T = A^T B^T$ : l'ordre s'inverse, $(AB)^{-1} = B^{-1}A^{-1}$ et $(AB)^T = B^T A^T$. De même, dans $AM = C$ on multiplie à **gauche** par $A^{-1}$ ($M = A^{-1}C$), dans $MA = C$ à **droite** ($M = CA^{-1}$).`,
      },
    ],
    workedExample: {
      statement: String.raw`Montrer que $A = \begin{pmatrix} 1 & 2 & 1 \\ 0 & 1 & 1 \\ 1 & 1 & 1 \end{pmatrix}$ est inversible et calculer $A^{-1}$. En déduire la solution du système $AX = B$ avec $B = \begin{pmatrix} 1 \\ 2 \\ 3 \end{pmatrix}$.`,
      solution: String.raw`On applique le pivot de Gauss-Jordan à $(A \mid I_3)$, en notant $L_1, L_2, L_3$ les lignes.

$$\left(\begin{array}{ccc|ccc} 1 & 2 & 1 & 1 & 0 & 0 \\ 0 & 1 & 1 & 0 & 1 & 0 \\ 1 & 1 & 1 & 0 & 0 & 1 \end{array}\right)$$

$L_3 \leftarrow L_3 - L_1$, puis $L_3 \leftarrow L_3 + L_2$ :

$$\left(\begin{array}{ccc|ccc} 1 & 2 & 1 & 1 & 0 & 0 \\ 0 & 1 & 1 & 0 & 1 & 0 \\ 0 & -1 & 0 & -1 & 0 & 1 \end{array}\right) \quad \text{puis} \quad \left(\begin{array}{ccc|ccc} 1 & 2 & 1 & 1 & 0 & 0 \\ 0 & 1 & 1 & 0 & 1 & 0 \\ 0 & 0 & 1 & -1 & 1 & 1 \end{array}\right)$$

La partie gauche est triangulaire avec trois pivots non nuls : $A$ est inversible. On remonte : $L_2 \leftarrow L_2 - L_3$ et $L_1 \leftarrow L_1 - L_3$, puis $L_1 \leftarrow L_1 - 2L_2$ :

$$\left(\begin{array}{ccc|ccc} 1 & 2 & 0 & 2 & -1 & -1 \\ 0 & 1 & 0 & 1 & 0 & -1 \\ 0 & 0 & 1 & -1 & 1 & 1 \end{array}\right) \quad \text{puis} \quad \left(\begin{array}{ccc|ccc} 1 & 0 & 0 & 0 & -1 & 1 \\ 0 & 1 & 0 & 1 & 0 & -1 \\ 0 & 0 & 1 & -1 & 1 & 1 \end{array}\right)$$

Donc
$$A^{-1} = \begin{pmatrix} 0 & -1 & 1 \\ 1 & 0 & -1 \\ -1 & 1 & 1 \end{pmatrix}.$$

Vérification, ligne par ligne, de $A A^{-1} = I_3$ : la première ligne de $A$, $(1, 2, 1)$, donne $(0 + 2 - 1,\ -1 + 0 + 1,\ 1 - 2 + 1) = (1, 0, 0)$ ; la deuxième, $(0, 1, 1)$, donne $(1 - 1,\ 0 + 1,\ -1 + 1) = (0, 1, 0)$ ; la troisième, $(1, 1, 1)$, donne $(0 + 1 - 1,\ -1 + 0 + 1,\ 1 - 1 + 1) = (0, 0, 1)$.

Système : comme $A$ est inversible, $AX = B$ a pour unique solution
$$X = A^{-1}B = \begin{pmatrix} 0 - 2 + 3 \\ 1 + 0 - 3 \\ -1 + 2 + 3 \end{pmatrix} = \begin{pmatrix} 1 \\ -2 \\ 4 \end{pmatrix}.$$
Contrôle : $AX = (1 - 4 + 4,\ -2 + 4,\ 1 - 2 + 4)^T = (1, 2, 3)^T$.`,
    },
  },
};
