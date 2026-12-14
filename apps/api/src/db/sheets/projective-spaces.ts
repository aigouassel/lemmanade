import type { HandwrittenSheet } from "./define.ts";

export const PROJECTIVE_SPACES_COURSE: HandwrittenSheet = {
  notion: "projective-spaces",
  kind: "course",
  content: {
    intro: String.raw`L'espace projectif $P(E)$ est l'ensemble des droites vectorielles d'un espace vectoriel $E$ : c'est un espace affine complété par des « points à l'infini », où deux droites d'un plan se coupent toujours. Les énoncés d'incidence y perdent leurs cas particuliers, et tout calcul s'y ramène à de l'algèbre linéaire dans $E$.`,
    definitions: [
      {
        term: "Espace projectif, coordonnées homogènes",
        statement: String.raw`Soit $K$ un corps commutatif et $E$ un $K$-espace vectoriel de dimension finie. L'**espace projectif** $P(E)$ est le quotient de $E \setminus \{0\}$ par la relation de colinéarité ($x \sim y$ s'il existe $\lambda \in K^*$ tel que $y = \lambda x$) : ses points sont les droites vectorielles de $E$. On note $[x]$ la classe de $x \neq 0$, et on pose $\dim P(E) = \dim E - 1$ ; en particulier $P(\{0\}) = \emptyset$ est de dimension $-1$.

On note $P^n(K) = P(K^{n+1})$. La classe de $(x_0, \dots, x_n) \neq 0$ se note $[x_0 : \dots : x_n]$ : ce sont des **coordonnées homogènes** du point, définies à un facteur non nul près.`,
      },
      {
        term: "Sous-espace projectif",
        statement: String.raw`Un **sous-espace projectif** de $P(E)$ est une partie de la forme $P(F)$, où $F$ est un sous-espace vectoriel de $E$ ; sa dimension est $\dim F - 1$. Les sous-espaces de dimension $0$, $1$ et $\dim P(E) - 1$ sont les **points**, les **droites** et les **hyperplans** projectifs. On a $P(F) \cap P(G) = P(F \cap G)$, et le plus petit sous-espace projectif contenant $P(F) \cup P(G)$ est $P(F + G)$, noté $\langle P(F) \cup P(G) \rangle$.`,
      },
      {
        term: "Homographie, groupe projectif",
        statement: String.raw`Si $f : E \to E'$ est un isomorphisme linéaire, l'application $P(f) : P(E) \to P(E')$, $[x] \mapsto [f(x)]$, est bien définie et bijective : c'est une **homographie**. Elle envoie tout sous-espace projectif sur un sous-espace projectif de même dimension. Les homographies de $P(E)$ dans lui-même forment le **groupe projectif** $\mathrm{PGL}(E)$.`,
      },
      {
        term: "Repère projectif",
        statement: String.raw`Soit $P(E)$ de dimension $n \ge 1$. Un **repère projectif** de $P(E)$ est une famille $(p_0, p_1, \dots, p_{n+1})$ de $n + 2$ points dont $n + 1$ quelconques ne sont contenus dans aucun hyperplan projectif. Sur une droite, c'est un triplet de points distincts ; dans un plan, quatre points dont trois quelconques ne sont pas alignés.`,
      },
    ],
    theorems: [
      {
        name: "Formule des dimensions et incidence",
        statement: String.raw`Si $V$ et $W$ sont deux sous-espaces projectifs de $P(E)$, alors
$$\dim \langle V \cup W \rangle + \dim (V \cap W) = \dim V + \dim W.$$

En particulier, si $\dim V + \dim W \ge \dim P(E)$, alors $V \cap W \neq \emptyset$. Dans un plan projectif, deux droites distinctes se coupent en exactement un point.`,
        proofIdea: String.raw`Avec $V = P(F)$ et $W = P(G)$, c'est la formule de Grassmann $\dim(F + G) + \dim(F \cap G) = \dim F + \dim G$, à laquelle on retranche $2$. Comme $\dim \langle V \cup W \rangle \le \dim P(E)$, on obtient $\dim(V \cap W) \ge \dim V + \dim W - \dim P(E) \ge 0$, donc $V \cap W$ n'est pas vide. Pour deux droites distinctes d'un plan, l'intersection est de dimension $\ge 0$ et $< 1$ : c'est un point.`,
      },
      {
        name: "Cartes affines et points à l'infini",
        statement: String.raw`Soit $\varphi$ une forme linéaire non nulle sur $E$, $H = \ker \varphi$ et $\mathcal{H} = \varphi^{-1}(1)$, hyperplan affine de $E$ de direction $H$. L'application $x \mapsto [x]$ est une bijection de $\mathcal{H}$ sur $P(E) \setminus P(H)$, de réciproque $[x] \mapsto \frac{x}{\varphi(x)}$. Pour tout sous-espace vectoriel $F \not\subset H$, elle identifie $F \cap \mathcal{H}$, sous-espace affine de dimension $\dim P(F)$, à $P(F) \setminus P(H)$.

Ainsi $P(E)$ est la réunion disjointe d'un espace affine de même dimension et de l'hyperplan $P(H)$ des **points à l'infini** : $P^n(K) = K^n \sqcup P^{n-1}(K)$. Si $K$ est fini de cardinal $q$, $P^n(K)$ a $1 + q + \dots + q^n$ points.`,
        proofIdea: String.raw`Une droite vectorielle $Kx$ non contenue dans $H$ vérifie $\varphi(x) \neq 0$ et coupe $\mathcal{H}$ en l'unique point $\frac{x}{\varphi(x)}$ : d'où la bijection. Si $F \not\subset H$, $F \cap \mathcal{H}$ est non vide, de direction $F \cap H$, de dimension $\dim F - 1$. Le cardinal s'obtient par récurrence sur $n$ à partir de $P^0(K)$, réduit à un point, ou directement : $\frac{q^{n+1} - 1}{q - 1}$ classes de $q - 1$ vecteurs non nuls.`,
      },
      {
        name: "Deux applications linéaires qui induisent la même homographie",
        statement: String.raw`Soit $f, g : E \to E'$ deux isomorphismes linéaires. Alors $P(f) = P(g)$ si et seulement s'il existe $\lambda \in K^*$ tel que $g = \lambda f$. En particulier, $\mathrm{PGL}(E)$ est isomorphe au quotient de $\mathrm{GL}(E)$ par le sous-groupe $K^* \mathrm{Id}_E$ des homothéties.`,
        proofIdea: String.raw`Si $P(f) = P(g)$, l'endomorphisme $u = f^{-1} \circ g$ stabilise toute droite vectorielle : $u(x) = \lambda_x x$ pour tout $x \neq 0$. Pour $x, y$ libres, $u(x + y) = \lambda_{x+y}(x + y) = \lambda_x x + \lambda_y y$ donne $\lambda_x = \lambda_y$ ; pour $x, y$ colinéaires c'est immédiat. Donc $u$ est une homothétie. Le morphisme surjectif $f \mapsto P(f)$ de $\mathrm{GL}(E)$ sur $\mathrm{PGL}(E)$ a donc pour noyau $K^* \mathrm{Id}_E$.`,
      },
      {
        name: "Théorème fondamental : homographies et repères",
        statement: String.raw`Soit $P(E)$ et $P(E')$ deux espaces projectifs de même dimension $n \ge 1$, $(p_0, \dots, p_{n+1})$ un repère projectif de $P(E)$ et $(p'_0, \dots, p'_{n+1})$ un repère projectif de $P(E')$. Il existe une unique homographie $h : P(E) \to P(E')$ telle que $h(p_i) = p'_i$ pour tout $i \in \{0, \dots, n+1\}$.`,
        proofIdea: String.raw`Lemme : il existe une base $(e_1, \dots, e_{n+1})$ de $E$ telle que $p_i = [e_i]$ pour $i \ge 1$ et $p_0 = [e_1 + \dots + e_{n+1}]$, unique à un facteur commun près. En effet, des représentants $a_i$ des $p_i$ ($i \ge 1$) forment une base ; un représentant de $p_0$ s'écrit $\sum \lambda_i a_i$, et aucun $\lambda_i$ n'est nul (sinon $p_0$ et les $p_j$, $j \neq i$, seraient dans un même hyperplan) : on pose $e_i = \lambda_i a_i$. L'isomorphisme $f$ qui envoie $e_i$ sur $e'_i$ convient. Si $P(g)$ convient aussi, $g(e_i) = \mu_i e'_i$ et $g(\sum e_i) = \mu \sum e'_i$ imposent $\mu_i = \mu$ pour tout $i$, donc $g = \mu f$.`,
      },
    ],
    examples: [
      {
        statement: String.raw`La droite projective : $P^1(K) = K \cup \{\infty\}$ et les homographies $z \mapsto \frac{az + b}{cz + d}$.`,
        explanation: String.raw`On identifie $[x : y]$ à $z = \frac{x}{y} \in K$ si $y \neq 0$, et on note $\infty = [1 : 0]$. L'homographie de matrice $\begin{pmatrix} a & b \\ c & d \end{pmatrix}$, avec $ad - bc \neq 0$, envoie $[z : 1]$ sur $[az + b : cz + d]$ : c'est $z \mapsto \frac{az + b}{cz + d}$, avec $h(\infty) = \frac{a}{c}$ et $h(-\frac{d}{c}) = \infty$ si $c \neq 0$, et $h(\infty) = \infty$ si $c = 0$. Un repère de $P^1(K)$ étant un triplet de points distincts, il existe une unique homographie envoyant trois points distincts donnés sur trois points distincts donnés.`,
      },
      {
        statement: String.raw`Deux droites affines parallèles se coupent à l'infini.`,
        explanation: String.raw`On plonge $K^2$ dans $P^2(K)$ par $(x, y) \mapsto [x : y : 1]$ ; la droite à l'infini est $x_3 = 0$. La droite affine $y = mx + p$ est la trace de la droite projective $x_2 = m x_1 + p x_3$. Pour $p \neq p'$, les droites $x_2 = m x_1 + p x_3$ et $x_2 = m x_1 + p' x_3$ donnent par différence $x_3 = 0$, puis $x_2 = m x_1$ : elles se coupent au seul point $[1 : m : 0]$, point à l'infini qui code la direction commune $(1, m)$.`,
      },
      {
        statement: String.raw`Le plan de Fano $P^2(\mathbb{F}_2)$ a $7$ points et $7$ droites.`,
        explanation: String.raw`Les points sont les $2^3 - 1 = 7$ vecteurs non nuls de $\mathbb{F}_2^3$ (chaque droite vectorielle n'en contient qu'un). Une droite projective est $P(F)$ avec $F$ un plan vectoriel, noyau d'une forme linéaire non nulle : il y a $7$ telles formes, donc $7$ droites, chacune ayant $2^2 - 1 = 3$ points. Deux droites distinctes se coupent en un point, deux points distincts sont sur une unique droite. Plus généralement, $P^2(\mathbb{F}_q)$ a $q^2 + q + 1$ points et autant de droites, de $q + 1$ points chacune.`,
      },
      {
        statement: String.raw`Cas limite : $n + 2$ points distincts ne forment pas toujours un repère.`,
        explanation: String.raw`Dans $P^2(\mathbb{R})$, les points $[1:0:0]$, $[0:1:0]$, $[1:1:0]$ et $[0:0:1]$ sont distincts, mais les trois premiers sont alignés sur la droite $x_3 = 0$. L'unicité du théorème fondamental tombe : pour tout $\lambda \notin \{0, 1\}$, l'homographie de matrice $\mathrm{diag}(1, 1, \lambda)$ fixe ces quatre points, alors qu'elle envoie $[1:0:1]$ sur $[1:0:\lambda] \neq [1:0:1]$. L'existence aussi : aucune homographie ne les envoie sur un repère, puisqu'une homographie conserve l'alignement.`,
      },
    ],
  },
};

export const PROJECTIVE_SPACES_METHOD: HandwrittenSheet = {
  notion: "projective-spaces",
  kind: "method",
  content: {
    goal: String.raw`Calculer en coordonnées homogènes dans $P^n(K)$ : tester un alignement, trouver l'équation d'une droite ou une intersection, passer d'une carte affine au projectif, et déterminer l'homographie qui envoie un repère projectif sur un autre.`,
    whenToUse: String.raw`L'énoncé donne des points par leurs coordonnées homogènes, demande une homographie connue par les images de quelques points, ou porte sur des droites affines dont le parallélisme crée des cas particuliers que le passage au projectif fait disparaître.`,
    steps: [
      {
        title: "Remonter dans l'espace vectoriel",
        detail: String.raw`Choisir un représentant non nul de chaque point : un énoncé projectif devient un énoncé d'algèbre linéaire. Les points $[a_1], \dots, [a_k]$ engendrent un sous-espace projectif de dimension $\mathrm{rg}(a_1, \dots, a_k) - 1$. Dans $P^2(K)$, trois points $[a]$, $[b]$, $[c]$ sont alignés si et seulement si $\det(a, b, c) = 0$.`,
      },
      {
        title: "Droites et intersections dans le plan",
        detail: String.raw`Dans $P^2(K)$, une droite a une équation $u_1 x_1 + u_2 x_2 + u_3 x_3 = 0$ avec $u = (u_1, u_2, u_3) \neq 0$ défini à un facteur près. La droite passant par deux points distincts $[a]$ et $[b]$ est $\det(a, b, x) = 0$, de coefficients $u = a \wedge b$ (formules du produit vectoriel, valables sur tout corps). De même, les droites de coefficients $u$ et $v$, si elles sont distinctes, se coupent au point $[u \wedge v]$.`,
      },
      {
        title: "Passer d'une carte affine au projectif",
        detail: String.raw`Identifier $(x, y) \in K^2$ à $[x : y : 1]$ et homogénéiser les équations : $ax + by + c = 0$ devient $a x_1 + b x_2 + c x_3 = 0$. Les points à l'infini d'une figure s'obtiennent en faisant $x_3 = 0$ dans l'équation homogène. Pour revenir à la carte, diviser par $x_3$ quand $x_3 \neq 0$.`,
      },
      {
        title: "Normaliser un repère",
        detail: String.raw`Pour un repère $(p_0, p_1, \dots, p_{n+1})$ de $P^n(K)$, choisir des représentants $a_i$ et résoudre le système linéaire $a_0 = \lambda_1 a_1 + \dots + \lambda_{n+1} a_{n+1}$. La famille est un repère si et seulement si $(a_1, \dots, a_{n+1})$ est une base et tous les $\lambda_i$ sont non nuls. La matrice $M$ de colonnes $\lambda_1 a_1, \dots, \lambda_{n+1} a_{n+1}$ définit alors l'homographie qui envoie le repère canonique $([1 : \dots : 1], [e_1], \dots, [e_{n+1}])$ sur $(p_0, p_1, \dots, p_{n+1})$.`,
      },
      {
        title: "Composer pour passer d'un repère à un autre",
        detail: String.raw`Si $M$ et $M'$ sont les matrices obtenues à l'étape précédente pour les repères $(p_i)$ et $(p'_i)$, l'unique homographie qui envoie chaque $p_i$ sur $p'_i$ a pour matrice $M' M^{-1}$, à un facteur non nul près. Vérifier le résultat sur les $n + 2$ points, en particulier sur $p_0$.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Écrire une condition qui dépend du représentant : seules les équations homogènes définissent une partie de $P^n(K)$.`,
        counterexample: String.raw`Dans $P^1(\mathbb{R})$, « $x_0 = 1$ » n'a pas de sens : $[1 : 1] = [2 : 2]$. De même $x_0 + x_1^2 = 0$ est vraie pour $(-1, 1)$ et fausse pour $(-2, 2)$, qui représentent le même point.`,
      },
      {
        statement: String.raw`Croire qu'une homographie de $P^n(K)$ est déterminée par les images de $n + 1$ points : il en faut $n + 2$, formant un repère.`,
        counterexample: String.raw`Sur $P^1(\mathbb{R})$, $z \mapsto 2z$ fixe $0$ et $\infty$ sans être l'identité. C'est aussi pourquoi la matrice de colonnes $a_1, \dots, a_{n+1}$, sans les coefficients $\lambda_i$, envoie bien $[e_i]$ sur $p_i$ mais en général pas $[1 : \dots : 1]$ sur $p_0$.`,
      },
      {
        statement: String.raw`Oublier que $[0 : \dots : 0]$ n'est pas un point : un calcul qui aboutit au vecteur nul signale un cas dégénéré.`,
        counterexample: String.raw`Si $[a] = [b]$, alors $a \wedge b = 0$ : il n'y a pas « la » droite passant par deux points confondus. De même $u \wedge v = 0$ quand les deux équations définissent la même droite.`,
      },
      {
        statement: String.raw`Confondre la dimension de $P(E)$ et celle de $E$ : $P^n(K) = P(K^{n+1})$, une droite projective est $P(F)$ avec $F$ un plan vectoriel, et la formule des dimensions n'est juste qu'avec la convention $\dim \emptyset = -1$.`,
        counterexample: String.raw`Dans $P^3(K)$, deux droites $P(F)$ et $P(G)$ avec $F \oplus G = K^4$ sont disjointes : $\dim \langle V \cup W \rangle + \dim(V \cap W) = 3 + (-1) = 1 + 1$.`,
      },
    ],
    workedExample: {
      statement: String.raw`Dans $P^2(\mathbb{R})$, on considère les points $A = [1:0:1]$, $B = [0:1:1]$, $C = [1:1:0]$ et $D = [0:0:1]$.

1. Montrer que $(D, A, B, C)$ est un repère projectif.
2. Déterminer la matrice de l'homographie $h$ telle que $h([1:0:0]) = A$, $h([0:1:0]) = B$, $h([0:0:1]) = C$ et $h([1:1:1]) = D$.
3. Soit $\Delta$ la droite d'équation $x_3 = 0$. Déterminer une équation de $h(\Delta)$, puis le point $h(\Delta) \cap \Delta$.`,
      solution: String.raw`**1.** Posons $a = (1, 0, 1)$, $b = (0, 1, 1)$, $c = (1, 1, 0)$ et $d = (0, 0, 1)$. En développant selon la première ligne,
$$\det(a, b, c) = \begin{vmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 1 & 1 & 0 \end{vmatrix} = 1 \cdot (0 - 1) - 0 + 1 \cdot (0 - 1) = -2 \neq 0,$$
donc $(a, b, c)$ est une base de $\mathbb{R}^3$. Cherchons $d = \lambda a + \mu b + \nu c$, c'est-à-dire
$$\lambda + \nu = 0, \qquad \mu + \nu = 0, \qquad \lambda + \mu = 1.$$
Les deux premières équations donnent $\lambda = \mu = -\nu$, la troisième $\lambda = \mu = \frac{1}{2}$ et $\nu = -\frac{1}{2}$. Les trois coefficients sont non nuls : $D$ n'est sur aucune des droites $(AB)$, $(AC)$, $(BC)$, et $A$, $B$, $C$ ne sont pas alignés. Donc $(D, A, B, C)$ est un repère projectif.

**2.** Les points $[1:0:0]$, $[0:1:0]$, $[0:0:1]$, $[1:1:1]$ forment le repère canonique : par le théorème fondamental, $h$ existe et est unique. En multipliant par $2$ la relation précédente, $a + b - c = 2d$. La matrice de colonnes $a$, $b$, $-c$,
$$M = \begin{pmatrix} 1 & 0 & -1 \\ 0 & 1 & -1 \\ 1 & 1 & 0 \end{pmatrix},$$
est inversible ($\det M = -\det(a, b, c) = 2$) et envoie $e_1$, $e_2$, $e_3$ sur $a$, $b$, $-c$, et $(1, 1, 1)$ sur $a + b - c = (0, 0, 2)$. L'homographie de matrice $M$ envoie donc $[1:0:0]$, $[0:1:0]$, $[0:0:1]$, $[1:1:1]$ sur $A$, $B$, $[-1:-1:0] = C$ et $[0:0:2] = D$ : c'est $h$, et sa matrice est $M$ à un facteur non nul près. (La matrice de colonnes $a$, $b$, $c$ ne convient pas : elle envoie $(1, 1, 1)$ sur $(2, 2, 2)$, donc $[1:1:1]$ sur lui-même.)

**3.** La droite $\Delta$ passe par $[1:0:0]$ et $[0:1:0]$. Une homographie envoie une droite sur une droite, donc $h(\Delta)$ est la droite $(AB)$. Ses coefficients sont
$$a \wedge b = (0 \cdot 1 - 1 \cdot 1,\ 1 \cdot 0 - 1 \cdot 1,\ 1 \cdot 1 - 0 \cdot 0) = (-1, -1, 1),$$
d'où l'équation $h(\Delta) : x_3 = x_1 + x_2$ (on vérifie : $1 = 1 + 0$ pour $A$, $1 = 0 + 1$ pour $B$).

Un point de $h(\Delta) \cap \Delta$ vérifie $x_3 = 0$ et $x_1 + x_2 = 0$ : c'est le point $[1 : -1 : 0]$, unique comme prévu puisque $h(\Delta) \neq \Delta$ ($A \notin \Delta$). Interprétation dans la carte $x_3 = 1$ : $A$ et $B$ sont les points $(1, 0)$ et $(0, 1)$ du plan affine, $(AB)$ est la droite $x + y = 1$, de vecteur directeur $(1, -1)$, et $[1 : -1 : 0]$ est son point à l'infini.`,
    },
  },
};
