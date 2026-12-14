import type { HandwrittenSheet } from "./define.ts";

export const CHARACTERISTIC_POLYNOMIAL_COURSE: HandwrittenSheet = {
  notion: "characteristic-polynomial",
  kind: "course",
  content: {
    intro: String.raw`Le polynôme caractéristique rassemble en un seul objet toutes les valeurs propres d'une matrice ou d'un endomorphisme en dimension finie : ce sont exactement ses racines. Chercher les valeurs propres devient un problème de factorisation de polynôme, et le degré, la trace et le déterminant se lisent sur ses coefficients.`,
    definitions: [
      {
        term: "Polynôme caractéristique d'une matrice",
        statement: String.raw`Pour $A \in \mathcal{M}_n(K)$, le **polynôme caractéristique** de $A$ est
$$\chi_A = \det(XI_n - A) \in K[X],$$
le déterminant étant calculé par les règles habituelles sur une matrice dont les coefficients sont des polynômes. Pour tout $\lambda \in K$, $\chi_A(\lambda) = \det(\lambda I_n - A)$. On rencontre aussi la convention $\det(A - XI_n) = (-1)^n \chi_A$, qui a les mêmes racines.`,
      },
      {
        term: "Polynôme caractéristique d'un endomorphisme",
        statement: String.raw`Soit $u$ un endomorphisme d'un espace $E$ de dimension finie $n \ge 1$. Son **polynôme caractéristique** $\chi_u$ est celui de sa matrice dans une base de $E$ ; il ne dépend pas de la base choisie, car les matrices de $u$ dans deux bases sont semblables ($B = P^{-1}AP$ avec $P$ inversible, voir le changement de base), et deux matrices semblables ont le même polynôme caractéristique.`,
      },
      {
        term: "Multiplicité d'une valeur propre",
        statement: String.raw`La **multiplicité** $m_\lambda$ d'une valeur propre $\lambda$ est sa multiplicité comme racine de $\chi_A$ : le plus grand entier $m$ tel que $(X - \lambda)^m$ divise $\chi_A$. Le polynôme $\chi_A$ est **scindé** sur $K$ s'il s'écrit $\prod_{\lambda} (X - \lambda)^{m_\lambda}$, le produit portant sur les valeurs propres ; on a alors $\sum_\lambda m_\lambda = n$.`,
      },
    ],
    theorems: [
      {
        name: "Les racines sont les valeurs propres",
        statement: String.raw`Un scalaire $\lambda \in K$ est valeur propre de $A$ si et seulement si $\chi_A(\lambda) = 0$. Comme $\chi_A$ est de degré $n$, $A$ a au plus $n$ valeurs propres. Toute matrice de $\mathcal{M}_n(\mathbb{C})$ a au moins une valeur propre complexe, et toute matrice réelle de taille **impaire** a au moins une valeur propre réelle.`,
        proofIdea: String.raw`$\chi_A(\lambda) = \det(\lambda I_n - A)$ est nul si et seulement si $\lambda I_n - A$ n'est pas inversible, c'est-à-dire s'il existe $X \neq 0$ tel que $AX = \lambda X$. Sur $\mathbb{C}$, tout polynôme non constant a une racine (théorème de d'Alembert-Gauss). Sur $\mathbb{R}$, un polynôme de degré impair change de signe entre $-\infty$ et $+\infty$ : il s'annule, par le théorème des valeurs intermédiaires.`,
      },
      {
        name: "Degré et coefficients",
        statement: String.raw`$\chi_A$ est unitaire de degré $n$, et
$$\chi_A = X^n - \operatorname{tr}(A)\, X^{n-1} + \dots + (-1)^n \det A.$$
où $\operatorname{tr}(A) = a_{11} + \dots + a_{nn}$ est la trace de $A$. Pour $n = 2$ : $\chi_A = X^2 - \operatorname{tr}(A)\, X + \det A$. Si $\chi_A$ est scindé, de racines $\lambda_1, \dots, \lambda_n$ répétées selon leur multiplicité, alors $\operatorname{tr} A = \lambda_1 + \dots + \lambda_n$ et $\det A = \lambda_1 \cdots \lambda_n$.`,
        proofIdea: String.raw`Le coefficient constant est $\chi_A(0) = \det(-A) = (-1)^n \det A$. Dans la formule du déterminant comme somme sur les permutations, une permutation autre que l'identité déplace au moins deux indices : son terme contient au plus $n - 2$ coefficients diagonaux $X - a_{ii}$, donc est de degré au plus $n - 2$. Les termes en $X^n$ et $X^{n-1}$ viennent donc du seul produit $\prod_i (X - a_{ii})$, qui vaut $X^n - (a_{11} + \dots + a_{nn})X^{n-1} + \dots$ Dans le cas scindé, on identifie avec les coefficients de $\prod_i (X - \lambda_i)$.`,
      },
      {
        name: "Invariance et calculs immédiats",
        statement: String.raw`- Deux matrices semblables ont le même polynôme caractéristique.
- $\chi_{A^T} = \chi_A$.
- Si $A$ est triangulaire, de coefficients diagonaux $a_{11}, \dots, a_{nn}$, alors $\chi_A = \prod_{i=1}^{n} (X - a_{ii})$ : ses valeurs propres sont ses coefficients diagonaux.
- Si $M = \begin{pmatrix} A & B \\ 0 & D \end{pmatrix}$ avec $A$ et $D$ carrées, alors $\chi_M = \chi_A\, \chi_D$.`,
        proofIdea: String.raw`Si $B = P^{-1}AP$, alors $XI_n - B = P^{-1}(XI_n - A)P$, et le déterminant d'un produit est le produit des déterminants : $\chi_B = \det(P)^{-1} \chi_A \det(P) = \chi_A$. Les autres points viennent des propriétés du déterminant appliquées à $XI_n - A$, qui est triangulaire (respectivement triangulaire par blocs) quand $A$ l'est, et dont la transposée est $XI_n - A^T$.`,
      },
      {
        name: "Sous-espace stable et multiplicité",
        statement: String.raw`Soient $u$ un endomorphisme de $E$ de dimension finie et $F \neq \{0\}$ un sous-espace stable par $u$. Le polynôme caractéristique de l'endomorphisme $u_F$ induit par $u$ sur $F$ divise $\chi_u$. En particulier, pour toute valeur propre $\lambda$ de $u$ :
$$1 \le \dim E_\lambda(u) \le m_\lambda.$$`,
        proofIdea: String.raw`On complète une base de $F$ en une base de $E$. Comme $F$ est stable, la matrice de $u$ dans cette base est triangulaire par blocs, $\begin{pmatrix} A & B \\ 0 & D \end{pmatrix}$, où $A$ est la matrice de $u_F$ : donc $\chi_u = \chi_{u_F}\, \chi_D$. Pour $F = E_\lambda(u)$, de dimension $d$, l'endomorphisme induit est $\lambda\,\mathrm{id}_F$, de polynôme caractéristique $(X - \lambda)^d$ : ce polynôme divise $\chi_u$, donc $d \le m_\lambda$.`,
      },
    ],
    examples: [
      {
        statement: String.raw`$A = \begin{pmatrix} 4 & -2 \\ 1 & 1 \end{pmatrix}$.`,
        explanation: String.raw`$\operatorname{tr} A = 5$ et $\det A = 4 + 2 = 6$, donc $\chi_A = X^2 - 5X + 6 = (X - 2)(X - 3)$, sans écrire de déterminant. Les valeurs propres sont $2$ et $3$, chacune de multiplicité $1$ ; leur somme est bien la trace, leur produit le déterminant.`,
      },
      {
        statement: String.raw`La matrice compagnon $C = \begin{pmatrix} 0 & 0 & -c_0 \\ 1 & 0 & -c_1 \\ 0 & 1 & -c_2 \end{pmatrix}$.`,
        explanation: String.raw`En développant selon la première ligne :
$$\chi_C = \begin{vmatrix} X & 0 & c_0 \\ -1 & X & c_1 \\ 0 & -1 & X + c_2 \end{vmatrix} = X \begin{vmatrix} X & c_1 \\ -1 & X + c_2 \end{vmatrix} + c_0 \begin{vmatrix} -1 & X \\ 0 & -1 \end{vmatrix} = X^3 + c_2 X^2 + c_1 X + c_0.$$
Tout polynôme unitaire de degré $3$ est donc le polynôme caractéristique d'une matrice ; la même construction vaut en tout degré.`,
      },
      {
        statement: String.raw`$N = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ et la matrice nulle $0_2$.`,
        explanation: String.raw`Les deux matrices sont triangulaires de diagonale nulle : $\chi_N = \chi_{0_2} = X^2$. Elles ne sont pourtant pas semblables, car la seule matrice semblable à la matrice nulle est elle-même ($P^{-1}\, 0_2\, P = 0_2$). Le polynôme caractéristique est un invariant de similitude, mais il ne suffit pas à reconnaître deux matrices semblables. On lit aussi sur $N$ que la multiplicité peut dépasser la dimension du sous-espace propre : $m_0 = 2$ alors que $E_0(N) = \mathrm{Vect}\,\big((1, 0)\big)$ est de dimension $1$.`,
      },
    ],
  },
};

export const CHARACTERISTIC_POLYNOMIAL_METHOD: HandwrittenSheet = {
  notion: "characteristic-polynomial",
  kind: "method",
  content: {
    goal: String.raw`Calculer le polynôme caractéristique d'une matrice sous forme **factorisée**, pour en lire les valeurs propres et leurs multiplicités.`,
    whenToUse: String.raw`On cherche les valeurs propres d'une matrice de taille $2$, $3$ ou $4$ donnée par ses coefficients, éventuellement avec un paramètre ; c'est aussi le premier temps de toute réduction (diagonalisation, trigonalisation). Si la matrice est triangulaire, il n'y a rien à calculer : les valeurs propres sont sur la diagonale.`,
    steps: [
      {
        title: "Poser le déterminant",
        detail: String.raw`Écrire $\chi_A = \det(XI_n - A)$ : on change le signe de tous les coefficients de $A$ et on ajoute $X$ sur la diagonale. Pour $n = 2$, ne pas poser de déterminant : $\chi_A = X^2 - \operatorname{tr}(A)\, X + \det A$.`,
      },
      {
        title: "Faire apparaître un facteur avant de développer",
        detail: String.raw`Chercher une opération sur les lignes ou les colonnes **de $XI_n - A$** qui produit une rangée multiple d'un même polynôme $X - \lambda$ : somme de toutes les colonnes si les lignes de $A$ ont la même somme, différence de deux lignes qui se ressemblent. Mettre ce facteur devant le déterminant, puis utiliser les $1$ obtenus pour créer des zéros.`,
      },
      {
        title: "Développer ce qui reste",
        detail: String.raw`Développer selon la rangée qui contient le plus de zéros. On obtient un produit de facteurs de degré $1$ par un polynôme de degré plus petit : ne pas redévelopper les facteurs déjà obtenus.`,
      },
      {
        title: "Finir la factorisation",
        detail: String.raw`Un facteur de degré $2$ se traite par son discriminant. Si l'on a dû tout développer, chercher une racine évidente : pour un polynôme unitaire à coefficients entiers, les racines rationnelles sont des entiers qui divisent le coefficient constant. Puis diviser par $X - \lambda$. Préciser sur quel corps on factorise.`,
      },
      {
        title: "Contrôler",
        detail: String.raw`Le résultat doit être unitaire de degré $n$ ; la somme des racines, comptées avec multiplicité, doit valoir $\operatorname{tr} A$ et leur produit $\det A$ ; la somme des multiplicités vaut $n$ si le polynôme est scindé. Ces contrôles détectent la plupart des erreurs de signe.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Échelonner $A$ par le pivot de Gauss, puis prendre le polynôme caractéristique de la matrice obtenue. Les opérations élémentaires conservent le rang, pas les valeurs propres ; elles ne sont permises que sur le déterminant $\det(XI_n - A)$ lui-même.`,
        counterexample: String.raw`$A = \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$ a pour polynôme caractéristique $X^2 - 2X = X(X - 2)$. Après $L_2 \leftarrow L_2 - L_1$, on obtient $\begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix}$, dont le polynôme caractéristique est $X(X - 1)$.`,
      },
      {
        statement: String.raw`Confondre la multiplicité d'une valeur propre avec la dimension de son sous-espace propre : on a seulement $\dim E_\lambda \le m_\lambda$, et la dimension se calcule à part, par le rang de $A - \lambda I_n$.`,
        counterexample: String.raw`Pour $\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$, $\chi = X^2$ : la valeur propre $0$ est de multiplicité $2$, mais $E_0$ est la droite $\mathrm{Vect}\,\big((1, 0)\big)$.`,
      },
      {
        statement: String.raw`Se tromper de signe en posant $XI_n - A$ : les coefficients hors diagonale changent tous de signe, et la diagonale porte $X - a_{ii}$. Avec l'autre convention $\det(A - XI_n)$, on obtient $(-1)^n \chi_A$, qui n'est pas unitaire quand $n$ est impair : choisir une convention et s'y tenir.`,
      },
    ],
    workedExample: {
      statement: String.raw`Calculer le polynôme caractéristique de $A = \begin{pmatrix} 1 & 2 & -2 \\ 2 & 1 & -2 \\ 2 & 2 & -3 \end{pmatrix}$ et en déduire ses valeurs propres avec leurs multiplicités.`,
      solution: String.raw`**Poser.**

$$\chi_A = \begin{vmatrix} X - 1 & -2 & 2 \\ -2 & X - 1 & 2 \\ -2 & -2 & X + 3 \end{vmatrix}.$$

**Faire apparaître un facteur.** Les deux premières lignes se ressemblent : $L_1 \leftarrow L_1 - L_2$ ne change pas le déterminant et donne la ligne $(X + 1,\ -(X + 1),\ 0)$, dont on sort le facteur $X + 1$ :

$$\chi_A = (X + 1) \begin{vmatrix} 1 & -1 & 0 \\ -2 & X - 1 & 2 \\ -2 & -2 & X + 3 \end{vmatrix}.$$

**Créer un zéro et développer.** Avec $C_2 \leftarrow C_2 + C_1$, la première ligne devient $(1, 0, 0)$ :

$$\chi_A = (X + 1) \begin{vmatrix} 1 & 0 & 0 \\ -2 & X - 3 & 2 \\ -2 & -4 & X + 3 \end{vmatrix} = (X + 1)\big[(X - 3)(X + 3) + 8\big] = (X + 1)(X^2 - 1).$$

**Factoriser.** $X^2 - 1 = (X - 1)(X + 1)$, donc

$$\chi_A = (X + 1)^2 (X - 1).$$

**Contrôles.** Le polynôme est unitaire de degré $3$. Somme des racines : $(-1) + (-1) + 1 = -1$, et $\operatorname{tr} A = 1 + 1 - 3 = -1$. Produit des racines : $(-1)(-1)(1) = 1$, et en développant selon la première ligne, $\det A = 1 \cdot (-3 + 4) - 2 \cdot (-6 + 4) - 2 \cdot (4 - 2) = 1 + 4 - 4 = 1$.

**Conclusion.** Les valeurs propres de $A$ sont $-1$, de multiplicité $2$, et $1$, de multiplicité $1$.

**Pour aller plus loin.** Les multiplicités encadrent les dimensions des sous-espaces propres : $\dim E_1 = 1$ nécessairement, et $1 \le \dim E_{-1} \le 2$. Ici $A + I_3$ a ses trois lignes égales à $(2, 2, -2)$ : elle est de rang $1$, donc $\dim E_{-1} = 3 - 1 = 2$.`,
    },
  },
};
