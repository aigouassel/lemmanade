import type { HandwrittenSheet } from "./define.ts";

export const LINEAR_INDEPENDENCE_COURSE: HandwrittenSheet = {
  notion: "linear-independence",
  kind: "course",
  content: {
    intro: String.raw`Une famille génératrice permet d'écrire tous les vecteurs d'un espace ; une famille libre ne contient aucun vecteur redondant. Une base réunit les deux : chaque vecteur s'y écrit d'une seule façon, ce qui le ramène à une liste de nombres, ses coordonnées. Dans toute la fiche, $E$ est un $K$-espace vectoriel ($K = \mathbb{R}$ ou $\mathbb{C}$) et les familles sont finies.`,
    definitions: [
      {
        term: "Famille génératrice",
        statement: String.raw`La famille $(x_1, \dots, x_n)$ de vecteurs de $E$ est **génératrice** de $E$ si $\mathrm{Vect}\,(x_1, \dots, x_n) = E$ : tout vecteur de $E$ est combinaison linéaire de $x_1, \dots, x_n$.`,
      },
      {
        term: "Famille libre, famille liée",
        statement: String.raw`La famille $(x_1, \dots, x_n)$ est **libre** si la seule combinaison linéaire nulle est celle dont tous les coefficients sont nuls : pour tous $\lambda_1, \dots, \lambda_n \in K$,
$$\lambda_1 x_1 + \dots + \lambda_n x_n = 0 \implies \lambda_1 = \dots = \lambda_n = 0.$$
Sinon, elle est **liée** : il existe des scalaires **non tous nuls** tels que $\lambda_1 x_1 + \dots + \lambda_n x_n = 0$ (une relation de dépendance linéaire). On dit aussi que les vecteurs sont linéairement indépendants, ou dépendants.`,
      },
      {
        term: "Base, coordonnées",
        statement: String.raw`Une **base** de $E$ est une famille à la fois libre et génératrice de $E$. Si $(e_1, \dots, e_n)$ est une base de $E$ et $x = x_1 e_1 + \dots + x_n e_n$, les scalaires $x_1, \dots, x_n$ sont les **coordonnées** de $x$ dans cette base.`,
      },
    ],
    theorems: [
      {
        name: "Caractérisation des familles liées",
        statement: String.raw`Une famille d'au moins deux vecteurs est liée si et seulement si **l'un** de ses vecteurs est combinaison linéaire des autres. Cas à connaître : une famille $(x)$ d'un seul vecteur est libre si et seulement si $x \neq 0$ ; une famille $(x, y)$ est libre si et seulement si $x$ et $y$ ne sont pas colinéaires ; une famille qui contient le vecteur nul, ou deux fois le même vecteur, est liée.`,
        proofIdea: String.raw`Si $\lambda_1 x_1 + \dots + \lambda_n x_n = 0$ avec $\lambda_k \neq 0$, on isole $x_k = -\sum_{i \neq k} \frac{\lambda_i}{\lambda_k} x_i$. Réciproquement, si $x_k = \sum_{i \neq k} \mu_i x_i$, alors $x_k - \sum_{i \neq k} \mu_i x_i = 0$ est une relation dont le coefficient de $x_k$ vaut $1 \neq 0$.`,
      },
      {
        name: "Existence et unicité des coordonnées",
        statement: String.raw`La famille $(e_1, \dots, e_n)$ est une base de $E$ si et seulement si tout vecteur $x \in E$ s'écrit **de manière unique** sous la forme $x = x_1 e_1 + \dots + x_n e_n$. Plus précisément : l'existence de l'écriture, pour tout $x$, équivaut à « génératrice » ; son unicité équivaut à « libre ».`,
        proofIdea: String.raw`Si $\sum x_i e_i = \sum y_i e_i$, alors $\sum (x_i - y_i) e_i = 0$ : pour une famille libre, $x_i = y_i$ pour tout $i$. Réciproquement, le vecteur nul s'écrit $0 e_1 + \dots + 0 e_n$ ; si l'écriture est unique, toute combinaison linéaire nulle a donc ses coefficients nuls.`,
      },
      {
        name: "Ajouter ou retirer un vecteur",
        statement: String.raw`Toute sous-famille d'une famille libre est libre ; toute famille qui contient une famille génératrice de $E$ est génératrice de $E$. Si $(x_1, \dots, x_n)$ est libre et $y \in E$, alors $(x_1, \dots, x_n, y)$ est libre si et seulement si $y \notin \mathrm{Vect}\,(x_1, \dots, x_n)$.`,
        proofIdea: String.raw`Pour le dernier point : soit $\lambda_1 x_1 + \dots + \lambda_n x_n + \mu y = 0$. Si $\mu \neq 0$, on isole $y$, qui est alors dans $\mathrm{Vect}\,(x_1, \dots, x_n)$. Si $y$ n'y est pas, on a donc $\mu = 0$, puis tous les $\lambda_i$ sont nuls car $(x_1, \dots, x_n)$ est libre. Réciproquement, si $y = \sum \mu_i x_i$, la relation $y - \sum \mu_i x_i = 0$ montre que la famille est liée.`,
      },
      {
        name: "Polynômes de degrés échelonnés",
        statement: String.raw`Une famille de polynômes **non nuls** dont les degrés sont deux à deux distincts est libre dans $K[X]$.`,
        proofIdea: String.raw`Supposons $\lambda_1 P_1 + \dots + \lambda_n P_n = 0$ avec des coefficients non tous nuls. Parmi les $P_i$ dont le coefficient $\lambda_i$ est non nul, soit $P_k$ celui de plus grand degré $d$. Le coefficient de $X^d$ dans la somme est $\lambda_k$ fois le coefficient dominant de $P_k$, car les autres termes sont de degré strictement inférieur : il est non nul, ce qui contredit la nullité de la somme.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Les bases canoniques de $K^n$ et de $K_n[X]$.`,
        explanation: String.raw`Dans $K^n$, avec $e_i = (0, \dots, 0, 1, 0, \dots, 0)$ (le $1$ en position $i$), on a $(x_1, \dots, x_n) = x_1 e_1 + \dots + x_n e_n$, et cette écriture est la seule possible : $(e_1, \dots, e_n)$ est une base, et les coordonnées d'un vecteur y sont ses composantes. De même, tout polynôme de degré au plus $n$ s'écrit de façon unique $a_0 + a_1 X + \dots + a_n X^n$ : $(1, X, \dots, X^n)$ est une base de $K_n[X]$, qui compte $n + 1$ vecteurs.`,
      },
      {
        statement: String.raw`Dans $\mathbb{R}^3$ : $u = (1, 1, 0)$, $v = (0, 1, 1)$, $w = (1, 2, 1)$.`,
        explanation: String.raw`$(u, v)$ est libre : les deux vecteurs ne sont pas colinéaires. Mais $w = u + v$, donc $(u, v, w)$ est liée, avec la relation $u + v - w = 0$. Pourtant, les trois vecteurs sont deux à deux non colinéaires.`,
      },
      {
        statement: String.raw`Dans $\mathcal{F}(\mathbb{R}, \mathbb{R})$ : les familles $(\cos, \sin)$ et $(1, \cos^2, \sin^2)$, où $1$ désigne la fonction constante égale à $1$.`,
        explanation: String.raw`Si $a\cos + b\sin = 0$ (égalité de fonctions, donc vraie en tout point), alors en $t = 0$ on obtient $a = 0$ et en $t = \frac{\pi}{2}$ on obtient $b = 0$ : $(\cos, \sin)$ est libre. En revanche, $\cos^2 t + \sin^2 t - 1 = 0$ pour tout réel $t$ : c'est une relation de dépendance à coefficients $(-1, 1, 1)$, et $(1, \cos^2, \sin^2)$ est liée.`,
      },
    ],
  },
};

export const LINEAR_INDEPENDENCE_METHOD: HandwrittenSheet = {
  notion: "linear-independence",
  kind: "method",
  content: {
    goal: String.raw`Décider si une famille de vecteurs est libre ou liée, montrer qu'elle est une base, et calculer les coordonnées d'un vecteur dans cette base.`,
    whenToUse: String.raw`L'énoncé donne des vecteurs explicites (dans $\mathbb{R}^n$, des polynômes, des fonctions, éventuellement avec un paramètre) et demande « la famille est-elle libre ? », « est-ce une base ? », « pour quelles valeurs du paramètre… ? » ou « exprimer $x$ dans la base… ».`,
    steps: [
      {
        title: "Poser une combinaison linéaire nulle",
        detail: String.raw`Écrire $\lambda_1 x_1 + \dots + \lambda_n x_n = 0$ avec des scalaires **inconnus**. Tout l'enjeu est de savoir si cette égalité force $\lambda_1 = \dots = \lambda_n = 0$. Avant de calculer, regarder s'il y a une raison évidente d'être liée : vecteur nul, deux vecteurs colinéaires, un vecteur somme de deux autres.`,
      },
      {
        title: "Traduire en système",
        detail: String.raw`Dans $K^n$ : une équation par coordonnée. Pour des polynômes : identifier les coefficients de chaque puissance de $X$ (ou utiliser les degrés échelonnés). Pour des fonctions : l'égalité vaut pour **tout** $t$ ; on l'évalue en des points bien choisis, on la dérive ou on regarde une limite pour obtenir des équations sur les $\lambda_i$.`,
      },
      {
        title: "Résoudre et conclure",
        detail: String.raw`Si la seule solution est $\lambda_1 = \dots = \lambda_n = 0$, la famille est libre. Sinon, choisir une solution non nulle et **écrire la relation obtenue**, puis la vérifier sur les vecteurs : c'est elle qui prouve que la famille est liée.`,
      },
      {
        title: "Pour une base : résoudre avec un second membre",
        detail: String.raw`Pour montrer que $(x_1, \dots, x_n)$ est une base de $E$, prendre $y \in E$ quelconque et résoudre $\lambda_1 x_1 + \dots + \lambda_n x_n = y$. S'il y a une solution et une seule pour chaque $y$, la famille est une base, et la solution donne les coordonnées de $y$. Le cas $y = 0$ redonne la liberté. (Quand on connaît la dimension de $E$, un argument de dimension évite la moitié du travail : voir la fiche « Dimension finie ».)`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Croire que des vecteurs deux à deux non colinéaires forment une famille libre. C'est vrai pour deux vecteurs, faux à partir de trois.`,
        counterexample: String.raw`Dans $\mathbb{R}^2$ : $(1, 0)$, $(0, 1)$, $(1, 1)$ sont deux à deux non colinéaires, mais $(1, 0) + (0, 1) - (1, 1) = (0, 0)$.`,
      },
      {
        statement: String.raw`Croire que, dans une famille liée, **chaque** vecteur est combinaison linéaire des autres. La caractérisation dit seulement que c'est le cas d'au moins un.`,
        counterexample: String.raw`Dans $\mathbb{R}^2$ : $((1, 0), (2, 0), (0, 1))$ est liée, car $2\,(1, 0) - (2, 0) = (0, 0)$, mais $(0, 1)$ n'est pas combinaison linéaire de $(1, 0)$ et $(2, 0)$.`,
      },
      {
        statement: String.raw`Pour des fonctions, conclure « liée » à partir d'une égalité vraie en un seul point. Évaluer en un point donne une condition nécessaire sur les coefficients ; une relation de dépendance doit être vraie en tout point.`,
        counterexample: String.raw`Avec $f : t \mapsto t$ et $g : t \mapsto t^2$, on a $f(1) - g(1) = 0$, mais $f - g$ n'est pas la fonction nulle. La famille $(f, g)$ est libre : si $af + bg = 0$, les valeurs en $1$ et en $-1$ donnent $a + b = 0$ et $-a + b = 0$, donc $a = b = 0$.`,
      },
      {
        statement: String.raw`Oublier que la liberté dépend du corps des scalaires.`,
        counterexample: String.raw`Dans $\mathbb{C}$, la famille $(1, i)$ est libre sur $\mathbb{R}$ (si $a + ib = 0$ avec $a, b$ réels, alors $a = b = 0$), mais liée sur $\mathbb{C}$ : $i \cdot 1 + (-1) \cdot i = 0$.`,
      },
    ],
    workedExample: {
      statement: String.raw`Dans $\mathbb{R}^3$, on pose $u_1 = (1, 1, 0)$, $u_2 = (1, 0, 1)$, $u_3 = (0, 1, 1)$.

1. Montrer que $(u_1, u_2, u_3)$ est une base de $\mathbb{R}^3$ et donner les coordonnées de $(1, 2, 3)$ dans cette base.
2. Pour quelles valeurs du réel $m$ la famille $(u_1, u_2, w_m)$, avec $w_m = (2, 1, m)$, est-elle libre ?`,
      solution: String.raw`**1.** Soit $(x, y, z) \in \mathbb{R}^3$ quelconque. On cherche $a, b, c$ réels tels que $a u_1 + b u_2 + c u_3 = (x, y, z)$, c'est-à-dire
$$\begin{cases} a + b = x \\ a + c = y \\ b + c = z. \end{cases}$$
En additionnant les trois lignes : $2(a + b + c) = x + y + z$. En retranchant à $a + b + c = \frac{x + y + z}{2}$ chacune des trois équations, on obtient nécessairement
$$c = \frac{-x + y + z}{2}, \qquad b = \frac{x - y + z}{2}, \qquad a = \frac{x + y - z}{2}.$$
Réciproquement, ces valeurs conviennent : $a + b = x$, $a + c = y$, $b + c = z$. Le système a donc une solution et une seule pour chaque $(x, y, z)$ : la famille $(u_1, u_2, u_3)$ est une base de $\mathbb{R}^3$.

Pour $(x, y, z) = (1, 2, 3)$ : $a = 0$, $b = 1$, $c = 2$. Vérification : $0 \cdot u_1 + u_2 + 2u_3 = (1, 0, 1) + (0, 2, 2) = (1, 2, 3)$. Les coordonnées cherchées sont $(0, 1, 2)$.

**2.** Soient $a, b, c$ réels tels que $a u_1 + b u_2 + c\,w_m = 0$ :
$$\begin{cases} a + b + 2c = 0 \\ a + c = 0 \\ b + mc = 0. \end{cases}$$
Les deux dernières lignes donnent $a = -c$ et $b = -mc$ ; la première devient $-c - mc + 2c = 0$, soit $(1 - m)\,c = 0$.

- Si $m \neq 1$ : $c = 0$, puis $a = b = 0$. La famille est libre.
- Si $m = 1$ : $c = 1$, $a = b = -1$ est une solution non nulle. On vérifie : $-u_1 - u_2 + w_1 = (-1 - 1 + 2,\, -1 + 1,\, -1 + 1) = (0, 0, 0)$. La famille est liée ; d'ailleurs $w_1 = u_1 + u_2$.

La famille est libre si et seulement si $m \neq 1$.`,
    },
  },
};
