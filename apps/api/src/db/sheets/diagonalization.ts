import type { HandwrittenSheet } from "./define.ts";

export const DIAGONALIZATION_COURSE: HandwrittenSheet = {
  notion: "diagonalization",
  kind: "course",
  content: {
    intro: String.raw`Diagonaliser un endomorphisme, c'est trouver une base de vecteurs propres : sa matrice y est diagonale, et les calculs (puissances, exponentielle, systèmes linéaires) se ramènent à ceux de ses coefficients diagonaux.`,
    definitions: [
      {
        term: "Endomorphisme diagonalisable",
        statement: String.raw`Soit $E$ un $K$-espace vectoriel de dimension finie $n$. Un endomorphisme $u$ de $E$ est **diagonalisable** s'il existe une base de $E$ formée de vecteurs propres de $u$, c'est-à-dire une base dans laquelle sa matrice est diagonale.`,
      },
      {
        term: "Matrice diagonalisable",
        statement: String.raw`$A \in \mathcal{M}_n(K)$ est **diagonalisable** si elle est semblable à une matrice diagonale : il existe $P \in GL_n(K)$ et $D$ diagonale telles que $A = PDP^{-1}$. Les colonnes de $P$ sont alors des vecteurs propres de $A$, et les coefficients de $D$ les valeurs propres associées, dans le même ordre.`,
      },
      {
        term: "Sous-espace propre, multiplicité",
        statement: String.raw`Pour $\lambda \in K$, on note $E_\lambda = \ker(u - \lambda\,\mathrm{id}_E)$ ; $\lambda$ est une valeur propre de $u$ si $E_\lambda \neq \{0\}$. Sa **multiplicité** $m_\lambda$ est sa multiplicité comme racine du polynôme caractéristique $\chi_u$.`,
      },
    ],
    theorems: [
      {
        name: "Critère par les sous-espaces propres",
        statement: String.raw`$u$ est diagonalisable si et seulement si $E = \bigoplus_\lambda E_\lambda$, si et seulement si $\sum_\lambda \dim E_\lambda = n$.`,
        proofIdea: String.raw`Les sous-espaces propres sont toujours en somme directe : des vecteurs propres associés à des valeurs propres distinctes forment une famille libre. Une base adaptée à cette somme est une base de vecteurs propres, et c'est une base de $E$ exactement quand la somme vaut $E$.`,
      },
      {
        name: "Critère par le polynôme caractéristique",
        statement: String.raw`$u$ est diagonalisable si et seulement si $\chi_u$ est scindé sur $K$ et, pour chaque valeur propre $\lambda$, $\dim E_\lambda = m_\lambda$.`,
        proofIdea: String.raw`On a toujours $1 \le \dim E_\lambda \le m_\lambda$ : compléter une base de $E_\lambda$ en une base de $E$ et calculer $\chi_u$ par blocs. Comme $\sum_\lambda m_\lambda \le n$, avec égalité si et seulement si $\chi_u$ est scindé, l'égalité $\sum_\lambda \dim E_\lambda = n$ force les deux conditions.`,
      },
      {
        name: "Valeurs propres distinctes",
        statement: String.raw`Si $\chi_u$ a $n$ racines distinctes dans $K$, alors $u$ est diagonalisable.`,
        proofIdea: String.raw`Chacun des $n$ sous-espaces propres est de dimension au moins $1$ : la somme des dimensions vaut $n$. La réciproque est fausse : l'identité est diagonalisable, avec une seule valeur propre.`,
      },
      {
        name: "Critère par le polynôme minimal",
        statement: String.raw`$u$ est diagonalisable si et seulement s'il est annulé par un polynôme scindé à racines simples, si et seulement si son polynôme minimal est scindé à racines simples.`,
        proofIdea: String.raw`Si $P = \prod_i (X - \lambda_i)$, à racines distinctes, annule $u$, le lemme des noyaux donne $E = \ker P(u) = \bigoplus_i \ker(u - \lambda_i\,\mathrm{id}_E)$. Réciproquement, si $u$ est diagonalisable, $\prod_\lambda (X - \lambda)$ l'annule, puisqu'il annule chaque vecteur d'une base de vecteurs propres.`,
      },
    ],
    examples: [
      {
        statement: String.raw`$A = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$ sur $\mathbb{R}$.`,
        explanation: String.raw`$\chi_A = (X-1)^2 - 4 = (X-3)(X+1)$ : deux valeurs propres distinctes, donc $A$ est diagonalisable. On trouve $E_3 = \mathrm{Vect}\,(1, 1)$ et $E_{-1} = \mathrm{Vect}\,(1, -1)$, d'où $A = PDP^{-1}$ avec $P = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$ et $D = \mathrm{diag}(3, -1)$.`,
      },
      {
        statement: String.raw`La rotation d'angle droit $R = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$.`,
        explanation: String.raw`$\chi_R = X^2 + 1$ n'a pas de racine réelle : $R$ n'est pas diagonalisable sur $\mathbb{R}$. Sur $\mathbb{C}$, ses valeurs propres $i$ et $-i$ sont distinctes : elle y est diagonalisable. Le corps compte.`,
      },
      {
        statement: String.raw`$N = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$.`,
        explanation: String.raw`$\chi_N = (X-1)^2$ est scindé, mais $E_1 = \ker(N - I_2) = \mathrm{Vect}\,(1, 0)$ est de dimension $1 < 2$ : $N$ n'est diagonalisable sur aucun corps. Autre argument : diagonalisable avec $1$ pour seule valeur propre, elle serait semblable à $I_2$, donc égale à $I_2$.`,
      },
    ],
  },
};

export const DIAGONALIZATION_METHOD: HandwrittenSheet = {
  notion: "diagonalization",
  kind: "method",
  content: {
    goal: String.raw`Décider si une matrice $A \in \mathcal{M}_n(K)$ est diagonalisable et, si oui, la diagonaliser : trouver $P$ inversible et $D$ diagonale telles que $A = PDP^{-1}$.`,
    whenToUse: String.raw`On demande de diagonaliser, de calculer $A^k$ ou $\exp(A)$, de résoudre une récurrence $X_{k+1} = AX_k$ ou un système différentiel $X' = AX$, ou de discuter la diagonalisabilité selon un paramètre.`,
    steps: [
      {
        title: "Calculer le polynôme caractéristique",
        detail: String.raw`$\chi_A = \det(XI_n - A)$. Chercher à le factoriser directement, par des opérations sur les lignes et les colonnes, plutôt que de tout développer. Deux contrôles : la somme des valeurs propres, comptées avec multiplicité, vaut $\operatorname{tr} A$, et leur produit vaut $\det A$.`,
      },
      {
        title: String.raw`Vérifier qu'il est scindé sur $K$`,
        detail: String.raw`S'il ne l'est pas, $A$ n'est pas diagonalisable sur $K$ : c'est fini. S'il a $n$ racines distinctes, $A$ est diagonalisable : passer directement à la construction de $P$.`,
      },
      {
        title: "Comparer dimensions et multiplicités",
        detail: String.raw`Pour chaque valeur propre multiple $\lambda$, calculer $\dim E_\lambda = n - \operatorname{rg}(A - \lambda I_n)$. $A$ est diagonalisable si et seulement si $\dim E_\lambda = m_\lambda$ pour chacune. Une valeur propre simple n'a rien à vérifier.`,
      },
      {
        title: String.raw`Construire $P$ et $D$`,
        detail: String.raw`Choisir une base de chaque $E_\lambda$ ; ces vecteurs, en colonnes, forment $P$. $D$ porte les valeurs propres dans le même ordre que les colonnes de $P$. Vérifier $AP = PD$ : c'est plus rapide que d'inverser $P$.`,
      },
    ],
    pitfalls: [
      {
        statement: "Croire qu'un polynôme caractéristique scindé suffit.",
        counterexample: String.raw`$\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ : $\chi = (X-1)^2$ est scindé, mais $\dim E_1 = 1 < 2$.`,
      },
      {
        statement: "Oublier de préciser le corps.",
        counterexample: String.raw`$\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ n'est pas diagonalisable sur $\mathbb{R}$, mais l'est sur $\mathbb{C}$.`,
      },
      {
        statement: String.raw`Ranger les valeurs propres dans $D$ dans un autre ordre que les vecteurs propres dans $P$ : on obtient alors $AP \neq PD$.`,
      },
      {
        statement: "Confondre « inversible » et « diagonalisable ».",
        counterexample: String.raw`$\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ est inversible sans être diagonalisable ; $\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ est diagonalisable sans être inversible.`,
      },
    ],
    workedExample: {
      statement: String.raw`Pour quelles valeurs de $a \in \mathbb{R}$ la matrice $A = \begin{pmatrix} 1 & a & 1 \\ 0 & 1 & 0 \\ 0 & 0 & 2 \end{pmatrix}$ est-elle diagonalisable ? La diagonaliser dans ce cas.`,
      solution: String.raw`La matrice est triangulaire : $\chi_A = (X-1)^2(X-2)$, scindé sur $\mathbb{R}$. La valeur propre $2$ est simple : rien à vérifier. Pour $\lambda = 1$, de multiplicité $2$ :

$$A - I_3 = \begin{pmatrix} 0 & a & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix},$$

de rang $2$ si $a \neq 0$ et de rang $1$ si $a = 0$. Si $a \neq 0$, $\dim E_1 = 1 < 2$ : $A$ n'est pas diagonalisable. Si $a = 0$, $\dim E_1 = 2$ : elle l'est.

Pour $a = 0$ : $E_1$ est le plan $z = 0$, de base $e_1, e_2$, et $E_2 = \ker(A - 2I_3)$ est donné par $-x + z = 0$ et $y = 0$, soit $\mathrm{Vect}\,(1, 0, 1)$. Avec $P = \begin{pmatrix} 1 & 0 & 1 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$ et $D = \mathrm{diag}(1, 1, 2)$, on vérifie $AP = PD$ : la troisième colonne de $AP$ est $A\,(1, 0, 1)^T = (2, 0, 2)^T$, soit deux fois la troisième colonne de $P$.`,
    },
  },
};
