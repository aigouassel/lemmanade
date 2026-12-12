import type { HandwrittenSheet } from "./define.ts";

export const SPECTRAL_THEOREM_COURSE: HandwrittenSheet = {
  notion: "spectral-theorem",
  kind: "course",
  content: {
    intro: String.raw`Le théorème spectral affirme qu'un endomorphisme symétrique d'un espace euclidien se diagonalise dans une base **orthonormée**. Pour une matrice symétrique réelle, la matrice de passage peut donc être choisie orthogonale, et son inverse est sa transposée : c'est l'outil central pour réduire les formes quadratiques et étudier la positivité.`,
    definitions: [
      {
        term: "Endomorphisme symétrique",
        statement: String.raw`Soit $E$ un espace euclidien (espace préhilbertien réel de dimension finie). $u \in \mathcal{L}(E)$ est **symétrique** (ou autoadjoint) si $\langle u(x), y \rangle = \langle x, u(y) \rangle$ pour tous $x, y \in E$. C'est le cas si et seulement si sa matrice dans **une** (ou toute) base orthonormée est symétrique.`,
      },
      {
        term: "Matrice orthogonale",
        statement: String.raw`$P \in \mathcal{M}_n(\mathbb{R})$ est **orthogonale** si $P^T P = I_n$, c'est-à-dire si ses colonnes forment une base orthonormée de $\mathbb{R}^n$ pour le produit scalaire canonique. Alors $P^{-1} = P^T$. On note $O_n(\mathbb{R})$ leur groupe.`,
      },
      {
        term: "Matrice symétrique positive, définie positive",
        statement: String.raw`$S \in \mathcal{S}_n(\mathbb{R})$ est **positive** si $X^T S X \ge 0$ pour tout $X \in \mathbb{R}^n$, **définie positive** si de plus $X^T S X = 0$ entraîne $X = 0$. On note $\mathcal{S}_n^+(\mathbb{R})$ et $\mathcal{S}_n^{++}(\mathbb{R})$ ces ensembles.`,
      },
    ],
    theorems: [
      {
        name: "Théorème spectral",
        statement: String.raw`Tout endomorphisme symétrique d'un espace euclidien admet une base orthonormée de vecteurs propres. Matriciellement : pour toute $S \in \mathcal{S}_n(\mathbb{R})$, il existe $P \in O_n(\mathbb{R})$ et $D$ diagonale réelle telles que $S = PDP^T$.`,
        proofIdea: String.raw`Récurrence sur $\dim E$. Une valeur propre complexe $\lambda$ de $S$, avec $SX = \lambda X$ et $X \in \mathbb{C}^n \setminus \{0\}$, vérifie $\overline{X}^T S X = \lambda \|X\|^2$, et ce nombre est réel car égal à son conjugué ($S$ est réelle et symétrique) : $\lambda \in \mathbb{R}$. On prend alors un vecteur propre unitaire $e$ ; l'hyperplan $e^\perp$ est stable par $u$, car $\langle u(x), e \rangle = \langle x, u(e) \rangle = \lambda \langle x, e \rangle$, et $u$ y induit un endomorphisme symétrique : on applique l'hypothèse de récurrence.`,
      },
      {
        name: "Orthogonalité des sous-espaces propres",
        statement: String.raw`Si $u$ est symétrique, ses sous-espaces propres associés à des valeurs propres distinctes sont orthogonaux, et $E$ est leur somme directe orthogonale.`,
        proofIdea: String.raw`Si $u(x) = \lambda x$ et $u(y) = \mu y$, alors $\lambda \langle x, y \rangle = \langle u(x), y \rangle = \langle x, u(y) \rangle = \mu \langle x, y \rangle$, donc $\langle x, y \rangle = 0$ dès que $\lambda \neq \mu$.`,
      },
      {
        name: "Réciproque",
        statement: String.raw`Un endomorphisme d'un espace euclidien qui se diagonalise dans une base orthonormée est symétrique : sa matrice dans cette base est diagonale, donc symétrique.`,
      },
      {
        name: "Positivité et valeurs propres",
        statement: String.raw`Pour $S \in \mathcal{S}_n(\mathbb{R})$ de valeurs propres $\lambda_1 \le \dots \le \lambda_n$ : $\lambda_1 \|X\|^2 \le X^T S X \le \lambda_n \|X\|^2$ pour tout $X$, avec égalité pour des vecteurs propres associés. En particulier, $S \in \mathcal{S}_n^+(\mathbb{R}) \iff \lambda_1 \ge 0$, et $S \in \mathcal{S}_n^{++}(\mathbb{R}) \iff \lambda_1 > 0$.`,
        proofIdea: String.raw`Dans une base orthonormée de vecteurs propres, $X = PY$ avec $\|Y\| = \|X\|$, et $X^T S X = Y^T D Y = \sum_i \lambda_i y_i^2$, qui est compris entre $\lambda_1 \sum_i y_i^2$ et $\lambda_n \sum_i y_i^2$.`,
      },
    ],
    examples: [
      {
        statement: String.raw`$S = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$.`,
        explanation: String.raw`$\chi_S = (X - 3)(X - 1)$, avec $E_3 = \mathrm{Vect}\,(1, 1)$ et $E_1 = \mathrm{Vect}\,(1, -1)$, orthogonaux comme prévu. En normant : $P = \frac{1}{\sqrt{2}} \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix} \in O_2(\mathbb{R})$ et $S = P\,\mathrm{diag}(3, 1)\,P^T$.`,
      },
      {
        statement: String.raw`$A = \begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$, non symétrique.`,
        explanation: String.raw`Ses valeurs propres $1$ et $2$ sont distinctes : elle est diagonalisable, avec $E_1 = \mathrm{Vect}\,(1, 0)$ et $E_2 = \mathrm{Vect}\,(1, 1)$. Ces droites ne sont pas orthogonales : aucune base orthonormée ne la diagonalise, conformément à la réciproque.`,
      },
      {
        statement: String.raw`$A = \begin{pmatrix} 1 & i \\ i & -1 \end{pmatrix} \in \mathcal{M}_2(\mathbb{C})$, symétrique à coefficients complexes.`,
        explanation: String.raw`$A^2 = 0$ et $A \neq 0$ : $A$ est nilpotente non nulle, donc non diagonalisable. Le théorème spectral exige des coefficients **réels** (sur $\mathbb{C}$, son analogue porte sur les matrices hermitiennes, $\overline{A}^T = A$).`,
      },
    ],
  },
};

export const SPECTRAL_THEOREM_METHOD: HandwrittenSheet = {
  notion: "spectral-theorem",
  kind: "method",
  content: {
    goal: String.raw`Diagonaliser une matrice symétrique réelle $S$ dans une base orthonormée : trouver $P \in O_n(\mathbb{R})$ et $D$ diagonale telles que $S = PDP^T$.`,
    whenToUse: String.raw`La matrice est symétrique réelle ; on veut réduire une forme quadratique, trouver les extremums de $X^T S X$ sur la sphère unité, décider si $S$ est positive ou définie positive, ou calculer $S^k$ sans inverser de matrice.`,
    steps: [
      {
        title: "Constater la symétrie",
        detail: String.raw`Si $S \in \mathcal{S}_n(\mathbb{R})$, elle est diagonalisable dans une base orthonormée : inutile de comparer dimensions et multiplicités, le théorème spectral le garantit.`,
      },
      {
        title: "Trouver les valeurs propres",
        detail: String.raw`Factoriser $\chi_S$, en contrôlant avec $\operatorname{tr} S = \sum \lambda_i$ et $\det S = \prod \lambda_i$. Une matrice de rang $r$ a la valeur propre $0$ avec multiplicité $n - r$, ce qui accélère souvent le calcul.`,
      },
      {
        title: "Une base orthonormée de chaque sous-espace propre",
        detail: String.raw`Pour une valeur propre simple, normer un vecteur propre. Pour un sous-espace propre de dimension $\ge 2$, en choisir une base puis l'orthonormaliser par Gram-Schmidt **à l'intérieur** de ce sous-espace. Les sous-espaces propres distincts sont automatiquement orthogonaux.`,
      },
      {
        title: "Assembler",
        detail: String.raw`Les vecteurs obtenus, en colonnes, forment $P$, orthogonale ; $D$ porte les valeurs propres dans le même ordre. Alors $P^{-1} = P^T$ : vérifier $SP = PD$ suffit.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Oublier de normer les vecteurs propres : $P$ n'est alors pas orthogonale, et $P^{-1} \neq P^T$.`,
      },
      {
        statement: String.raw`Croire que deux vecteurs propres associés à la **même** valeur propre sont automatiquement orthogonaux.`,
        counterexample: String.raw`Pour $J = \begin{pmatrix} 1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{pmatrix}$, $(1, -1, 0)$ et $(1, 0, -1)$ sont dans $E_0$, mais leur produit scalaire vaut $1$.`,
      },
      {
        statement: String.raw`Appliquer le théorème à une matrice symétrique à coefficients complexes.`,
        counterexample: String.raw`$\begin{pmatrix} 1 & i \\ i & -1 \end{pmatrix}$ est symétrique, de carré nul, et n'est pas diagonalisable.`,
      },
      {
        statement: String.raw`Confondre « diagonalisable » et « diagonalisable en base orthonormée ».`,
        counterexample: String.raw`$\begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$ est diagonalisable, mais ses droites propres ne sont pas orthogonales.`,
      },
    ],
    workedExample: {
      statement: String.raw`Diagonaliser dans une base orthonormée $S = \begin{pmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{pmatrix}$.`,
      solution: String.raw`$S = I_3 + J$, où $J$ est la matrice dont tous les coefficients valent $1$. $J$ est de rang $1$ : $0$ est valeur propre de multiplicité $2$, et la troisième valeur propre est $\operatorname{tr} J = 3$. Les valeurs propres de $S$ sont donc $4$ (simple) et $1$ (double) ; contrôle : $4 + 1 + 1 = 6 = \operatorname{tr} S$.

$E_4 = \mathrm{Vect}\,(1, 1, 1)$, et $E_1 = \ker J$ est le plan $x + y + z = 0$, orthogonal à $E_4$. Dans ce plan, on part de $v_1 = (1, -1, 0)$ et $v_2 = (1, 0, -1)$. Gram-Schmidt : $v_2 - \frac{\langle v_2, v_1 \rangle}{\|v_1\|^2} v_1 = (1, 0, -1) - \frac{1}{2}(1, -1, 0) = \frac{1}{2}(1, 1, -2)$.

En normant :
$$P = \begin{pmatrix} \frac{1}{\sqrt{3}} & \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{6}} \\ \frac{1}{\sqrt{3}} & -\frac{1}{\sqrt{2}} & \frac{1}{\sqrt{6}} \\ \frac{1}{\sqrt{3}} & 0 & -\frac{2}{\sqrt{6}} \end{pmatrix}, \qquad D = \mathrm{diag}(4, 1, 1),$$
et $S = PDP^T$. Toutes les valeurs propres sont strictement positives : $S$ est définie positive.`,
    },
  },
};
