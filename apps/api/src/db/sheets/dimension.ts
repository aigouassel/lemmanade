import type { HandwrittenSheet } from "./define.ts";

export const DIMENSION_COURSE: HandwrittenSheet = {
  notion: "dimension",
  kind: "course",
  content: {
    intro: String.raw`Dans un espace engendré par un nombre fini de vecteurs, toutes les bases ont le même nombre d'éléments : c'est la dimension, le nombre de paramètres indépendants nécessaires pour repérer un vecteur. Connaître ce nombre transforme beaucoup de preuves en simples comptages : $n$ vecteurs libres en dimension $n$ forment une base, un sous-espace de même dimension que l'espace lui est égal.`,
    definitions: [
      {
        term: "Espace de dimension finie",
        statement: String.raw`Un $K$-espace vectoriel $E$ est de **dimension finie** s'il possède une famille génératrice finie. Sinon, il est de dimension infinie.`,
      },
      {
        term: "Dimension",
        statement: String.raw`Si $E$ est de dimension finie, il possède des bases, et toutes ont le même nombre d'éléments. Ce nombre est la **dimension** de $E$, notée $\dim E$. L'espace $\{0\}$ a pour base la famille vide : $\dim \{0\} = 0$. Un espace de dimension $1$ est une **droite** vectorielle, un espace de dimension $2$ un **plan** vectoriel.`,
      },
      {
        term: "Rang d'une famille de vecteurs",
        statement: String.raw`Le **rang** de la famille $(x_1, \dots, x_p)$ est la dimension du sous-espace qu'elle engendre : $\operatorname{rg}(x_1, \dots, x_p) = \dim \mathrm{Vect}\,(x_1, \dots, x_p)$. On a $\operatorname{rg}(x_1, \dots, x_p) \le p$, avec égalité si et seulement si la famille est libre.`,
      },
    ],
    theorems: [
      {
        name: "Lemme fondamental",
        statement: String.raw`Si $E$ est engendré par $n$ vecteurs, alors toute famille de $n + 1$ vecteurs de $E$ est liée. Autrement dit : une famille libre n'a jamais plus d'éléments qu'une famille génératrice.`,
        proofIdea: String.raw`Par récurrence sur $n$. Pour $n = 0$, $E = \{0\}$ et la famille $(0)$ est liée. Supposons le résultat vrai au rang $n - 1$ et soient $y_1, \dots, y_{n+1}$ dans $\mathrm{Vect}\,(x_1, \dots, x_n)$ ; notons $a_j$ le coefficient de $x_n$ dans une écriture de $y_j$. Si tous les $a_j$ sont nuls, $y_1, \dots, y_n$ sont $n$ vecteurs de $\mathrm{Vect}\,(x_1, \dots, x_{n-1})$ : ils sont liés. Sinon, quitte à renuméroter, $a_{n+1} \neq 0$, et les $n$ vecteurs $z_j = y_j - \frac{a_j}{a_{n+1}}\,y_{n+1}$ ($1 \le j \le n$) sont dans $\mathrm{Vect}\,(x_1, \dots, x_{n-1})$ : ils sont liés, et une relation non triviale entre les $z_j$ se développe en une relation non triviale entre les $y_j$.`,
      },
      {
        name: "Base incomplète, base extraite",
        statement: String.raw`Soit $E$ de dimension finie. Toute famille libre de $E$ peut être complétée en une base de $E$, en lui ajoutant des vecteurs pris dans une famille génératrice finie donnée. De toute famille génératrice finie de $E$, on peut extraire une base de $E$. Enfin, toutes les bases de $E$ ont le même nombre d'éléments.`,
        proofIdea: String.raw`On part de la famille libre et on lui ajoute, un par un, des vecteurs de la famille génératrice tant que la famille reste libre. Quand on ne peut plus, chaque vecteur de la famille génératrice est combinaison linéaire de la famille obtenue (critère d'ajout d'un vecteur à une famille libre) : celle-ci est donc génératrice, et libre par construction. Partir de la famille vide donne la base extraite. Enfin, si $B$ et $B'$ sont deux bases, le lemme appliqué à $B$ libre et $B'$ génératrice, puis en échangeant les rôles, donne le même nombre d'éléments.`,
      },
      {
        name: "Familles de n vecteurs en dimension n",
        statement: String.raw`Soit $E$ de dimension $n$. Une famille libre de $E$ a au plus $n$ éléments ; une famille génératrice de $E$ en a au moins $n$. Pour une famille d'**exactement** $n$ vecteurs de $E$ :
$$\text{libre} \iff \text{génératrice de } E \iff \text{base de } E.$$`,
        proofIdea: String.raw`Les deux inégalités viennent du lemme, appliqué avec une base de $E$. Une famille libre de $n$ vecteurs se complète en une base, qui a $n$ éléments : on n'a rien ajouté, c'était déjà une base. D'une famille génératrice de $n$ vecteurs on extrait une base, qui a $n$ éléments : on n'a rien retiré.`,
      },
      {
        name: "Dimension d'un sous-espace",
        statement: String.raw`Soit $E$ de dimension finie et $F$ un sous-espace vectoriel de $E$. Alors $F$ est de dimension finie, $\dim F \le \dim E$, et
$$\dim F = \dim E \iff F = E.$$
Plus généralement, si $F \subset G$ sont deux sous-espaces de dimension finie et $\dim F = \dim G$, alors $F = G$.`,
        proofIdea: String.raw`Une famille libre de vecteurs de $F$ est libre dans $E$ : elle a au plus $n = \dim E$ éléments. On en choisit une ayant le plus grand nombre possible d'éléments ; on ne peut lui ajouter aucun vecteur de $F$ sans la rendre liée, donc elle engendre $F$ : c'est une base de $F$, d'où $\dim F \le n$. Si $\dim F = n$, cette base de $F$ est une famille libre de $n$ vecteurs de $E$, donc une base de $E$, et $F = E$.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Dimensions de référence : $K^n$, $K_n[X]$, $\mathcal{M}_{n,p}(K)$, et $\mathbb{C}$ vu comme espace réel.`,
        explanation: String.raw`$\dim K^n = n$ (base canonique). $\dim K_n[X] = n + 1$, et non $n$ : la base $(1, X, \dots, X^n)$ compte $n + 1$ polynômes. $\dim \mathcal{M}_{n,p}(K) = np$ : une base est formée des matrices $E_{i,j}$ dont tous les coefficients sont nuls sauf celui de la ligne $i$ et de la colonne $j$, qui vaut $1$. Enfin $\mathbb{C}$ est de dimension $1$ comme $\mathbb{C}$-espace vectoriel (base $(1)$) et de dimension $2$ comme $\mathbb{R}$-espace vectoriel (base $(1, i)$) : la dimension dépend du corps.`,
      },
      {
        statement: String.raw`$K[X]$ n'est pas de dimension finie.`,
        explanation: String.raw`Pour tout entier $n$, la famille $(1, X, \dots, X^n)$ est libre et compte $n + 1$ vecteurs. Si $K[X]$ était engendré par $N$ polynômes, toute famille de $N + 1$ polynômes serait liée, ce qui est faux pour $(1, X, \dots, X^N)$.`,
      },
      {
        statement: String.raw`Dans $\mathbb{R}^3$ : le sous-espace $P = \{(x, y, z) \mid x + y + z = 0\}$ et la famille $u = (1, 1, 0)$, $v = (0, 1, 1)$, $w = (1, 2, 1)$.`,
        explanation: String.raw`Un vecteur de $P$ s'écrit $(-y - z, y, z) = y\,(-1, 1, 0) + z\,(-1, 0, 1)$ : la famille $((-1, 1, 0), (-1, 0, 1))$ engendre $P$, et elle est libre (deux vecteurs non colinéaires). Donc $\dim P = 2$ : c'est un plan. Pour la famille $(u, v, w)$ : $w = u + v$, donc $\mathrm{Vect}\,(u, v, w) = \mathrm{Vect}\,(u, v)$, et $(u, v)$ est libre. Ainsi $\operatorname{rg}(u, v, w) = 2$ : trois vecteurs, mais un plan seulement.`,
      },
    ],
  },
};

export const DIMENSION_METHOD: HandwrittenSheet = {
  notion: "dimension",
  kind: "method",
  content: {
    goal: String.raw`Déterminer la dimension d'un sous-espace et en donner une base ; puis utiliser la dimension pour prouver, sans calcul superflu, qu'une famille est une base ou que deux sous-espaces sont égaux.`,
    whenToUse: String.raw`Un sous-espace est donné par des équations (dans $K^n$, dans $K_n[X]$…) ou comme un $\mathrm{Vect}$, et l'on demande « une base et la dimension ». Ou bien on doit montrer qu'une famille est une base d'un espace dont on connaît la dimension, ou une égalité $F = G$ dont une inclusion est facile.`,
    steps: [
      {
        title: "Paramétrer le sous-espace",
        detail: String.raw`Si $F$ est défini par des équations linéaires, les résoudre (pivot de Gauss) : exprimer certaines inconnues en fonction des autres, qui restent libres. Écrire alors le vecteur général de $F$ comme combinaison linéaire à coefficients les paramètres libres : on lit une famille génératrice, $F = \mathrm{Vect}\,(v_1, \dots, v_k)$, avec un vecteur par paramètre.`,
      },
      {
        title: "Vérifier la liberté",
        detail: String.raw`Une famille génératrice n'est une base que si elle est libre. Après un paramétrage, c'est immédiat : chaque $v_i$ a un $1$ à la place de « son » paramètre, là où les autres ont un $0$. Pour des polynômes non nuls, des degrés deux à deux distincts suffisent. La dimension est alors le nombre de vecteurs de la base.`,
      },
      {
        title: String.raw`Si $F$ est donné comme un $\mathrm{Vect}$ : extraire`,
        detail: String.raw`Parcourir la famille et retirer tout vecteur qui est combinaison linéaire de ceux déjà gardés (cela ne change pas le sous-espace engendré). Les vecteurs gardés forment une base de $F$, et leur nombre est le rang de la famille.`,
      },
      {
        title: "Exploiter la dimension",
        detail: String.raw`Une fois $\dim F = d$ connue : toute famille **libre** de $d$ vecteurs **de $F$** est une base de $F$ (inutile de montrer qu'elle est génératrice) ; et tout sous-espace $G \subset F$ avec $\dim G = d$ est égal à $F$. Toujours annoncer les trois ingrédients : appartenance à $F$, liberté, bon nombre de vecteurs.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Compter les vecteurs d'une famille génératrice sans vérifier qu'elle est libre : on obtient seulement un majorant de la dimension.`,
        counterexample: String.raw`$\mathrm{Vect}\,((1, 1, 0), (0, 1, 1), (1, 2, 1))$ est de dimension $2$ et non $3$, car $(1, 2, 1) = (1, 1, 0) + (0, 1, 1)$.`,
      },
      {
        statement: String.raw`Utiliser « libre $\iff$ génératrice » pour une famille qui n'a pas exactement $\dim E$ vecteurs.`,
        counterexample: String.raw`Dans $\mathbb{R}^3$, $((1, 0, 0), (0, 1, 0))$ est libre sans être génératrice ; dans $\mathbb{R}^2$, $((1, 0), (0, 1), (1, 1))$ est génératrice sans être libre.`,
      },
      {
        statement: String.raw`Annoncer « $n$ inconnues et $k$ équations, donc dimension $n - k$ » sans vérifier que les équations sont indépendantes : seul le nombre de paramètres libres après résolution compte.`,
        counterexample: String.raw`Dans $\mathbb{R}^3$, le système $x + y + z = 0$, $2x + 2y + 2z = 0$ définit un plan (dimension $2$), et non une droite.`,
      },
      {
        statement: String.raw`Conclure $F = G$ à partir de $\dim F = \dim G$ seulement : il faut aussi une inclusion.`,
        counterexample: String.raw`Dans $\mathbb{R}^2$, $\mathrm{Vect}\,((1, 0))$ et $\mathrm{Vect}\,((0, 1))$ sont deux droites distinctes.`,
      },
    ],
    workedExample: {
      statement: String.raw`Dans $E = \mathbb{R}_3[X]$, on considère $F = \{P \in E \mid P(1) = 0 \text{ et } P'(1) = 0\}$.

1. Montrer que $F$ est un sous-espace vectoriel de $E$, en donner une base et la dimension.
2. Montrer que $\big((X - 1)^2,\ X(X - 1)^2\big)$ est une base de $F$.`,
      solution: String.raw`**1.** Le polynôme nul est dans $F$. Si $P, Q \in F$ et $\lambda \in \mathbb{R}$, alors $(\lambda P + Q)(1) = \lambda P(1) + Q(1) = 0$ et $(\lambda P + Q)'(1) = \lambda P'(1) + Q'(1) = 0$ : $F$ est un sous-espace de $E$.

Paramétrons. Un élément de $E$ s'écrit $P = a + bX + cX^2 + dX^3$, avec $P' = b + 2cX + 3dX^2$. Donc
$$P \in F \iff \begin{cases} a + b + c + d = 0 \\ b + 2c + 3d = 0 \end{cases} \iff \begin{cases} b = -2c - 3d \\ a = c + 2d, \end{cases}$$
la valeur de $a$ venant de $a = -b - c - d = 2c + 3d - c - d$. Les paramètres $c$ et $d$ sont libres, et
$$P = (c + 2d) + (-2c - 3d)X + cX^2 + dX^3 = c\,(1 - 2X + X^2) + d\,(2 - 3X + X^3).$$
Posons $P_1 = X^2 - 2X + 1$ et $P_2 = X^3 - 3X + 2$. Ils sont dans $F$ (ce sont les cas $(c, d) = (1, 0)$ et $(0, 1)$) et $F = \mathrm{Vect}\,(P_1, P_2)$. Ils sont non nuls, de degrés distincts $2$ et $3$ : la famille $(P_1, P_2)$ est libre. C'est une base de $F$, et $\dim F = 2$.

Contrôle : $4$ coefficients, $2$ équations indépendantes, $2$ paramètres libres.

**2.** Posons $Q_1 = (X - 1)^2$ et $Q_2 = X(X - 1)^2 = X^3 - 2X^2 + X$.

- Ils sont dans $F$ : ils sont de degré au plus $3$ ; $Q_1(1) = 0$ et $Q_1' = 2(X - 1)$ s'annule en $1$ ; $Q_2(1) = 0$ et $Q_2' = 3X^2 - 4X + 1$ vaut $3 - 4 + 1 = 0$ en $1$.
- La famille $(Q_1, Q_2)$ est libre : deux polynômes non nuls de degrés distincts $2$ et $3$.
- Elle compte $2 = \dim F$ vecteurs.

Une famille libre de $2$ vecteurs de $F$, espace de dimension $2$, est une base de $F$. On n'a pas eu à montrer qu'elle engendre $F$.`,
    },
  },
};
