import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const HOMOGRAPHIES_CROSS_RATIO_COURSE: HandwrittenSheet = {
  notion: "homographies-cross-ratio",
  kind: "course",
  content: {
    intro: r`Les homographies sont les transformations de la droite projective ; elles envoient trois points distincts quelconques sur trois autres, et conservent un seul invariant de quatre points : le birapport. Sur $\mathbb{C}$, elles transforment cercles et droites en cercles et droites.`,
    definitions: [
      {
        term: "Droite projective",
        statement: r`Pour un corps $K$, la **droite projective** $\mathbb{P}^1(K)$ est l'ensemble des droites vectorielles de $K^2$. La droite engendrée par $(x, y)$ s'identifie au point $x/y$ de $K$ si $y \neq 0$, et au point $\infty$ si $y = 0$ : $\mathbb{P}^1(K) = K \cup \{\infty\}$. Pour $K = \mathbb{C}$, c'est la sphère de Riemann $\hat{\mathbb{C}}$.`,
      },
      {
        term: "Homographie",
        statement: r`L'**homographie** associée à $M = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in GL_2(K)$ est l'application de $\mathbb{P}^1(K)$ induite par $M$ : $h(z) = \dfrac{az + b}{cz + d}$, avec les conventions $h(-d/c) = \infty$ et $h(\infty) = a/c$ si $c \neq 0$, $h(\infty) = \infty$ si $c = 0$. Deux matrices définissent la même homographie si et seulement si elles sont proportionnelles : le groupe des homographies est $PGL_2(K) = GL_2(K)/K^*I_2$.`,
      },
      {
        term: "Birapport",
        statement: r`Pour $a, b, c, d \in \mathbb{P}^1(K)$ avec $a, b, c$ distincts, le **birapport** $[a, b, c, d]$ est l'image de $d$ par l'unique homographie qui envoie $a$, $b$, $c$ sur $\infty$, $0$, $1$. Quand les quatre points sont dans $K$ :
$$[a, b, c, d] = \frac{(c - a)(d - b)}{(c - b)(d - a)},$$
et l'on supprime les facteurs où figure $\infty$ si l'un des points est $\infty$. Les conventions varient selon les ouvrages : toujours préciser celle qu'on utilise.`,
      },
    ],
    theorems: [
      {
        name: "Triple transitivité",
        statement: r`Pour deux triplets $(a, b, c)$ et $(a', b', c')$ de points distincts de $\mathbb{P}^1(K)$, il existe une unique homographie $h$ telle que $h(a) = a'$, $h(b) = b'$ et $h(c) = c'$.`,
        proofIdea: r`Si $a, b, c \in K$, $z \mapsto \frac{(z - b)(c - a)}{(z - a)(c - b)}$ envoie $a, b, c$ sur $\infty, 0, 1$. Composer avec l'inverse de l'homographie analogue pour $(a', b', c')$. Unicité : une homographie qui fixe $\infty$, $0$ et $1$ est $z \mapsto \frac{az + b}{cz + d}$ avec $c = 0$, $b = 0$ et $a = d$, c'est l'identité.`,
      },
      {
        name: "Invariance du birapport",
        statement: r`Pour toute homographie $h$, $[h(a), h(b), h(c), h(d)] = [a, b, c, d]$. Réciproquement, une bijection de $\mathbb{P}^1(K)$ qui conserve le birapport est une homographie.`,
        proofIdea: r`Si $g$ envoie $a, b, c$ sur $\infty, 0, 1$, alors $g \circ h^{-1}$ envoie $h(a), h(b), h(c)$ sur $\infty, 0, 1$, et $g \circ h^{-1}(h(d)) = g(d)$.`,
      },
      {
        name: "Cocyclicité",
        statement: r`Quatre points distincts de $\mathbb{C}$ sont alignés ou cocycliques si et seulement si leur birapport est réel. Une homographie de $\hat{\mathbb{C}}$ envoie l'ensemble des cercles et droites (complétées par $\infty$) sur lui-même.`,
        proofIdea: r`L'argument de $\frac{(c - a)(d - b)}{(c - b)(d - a)}$ est la différence des angles orientés $(\overrightarrow{CB}, \overrightarrow{CA})$ et $(\overrightarrow{DB}, \overrightarrow{DA})$ : il vaut $0$ modulo $\pi$ exactement quand $A, B, C, D$ sont cocycliques ou alignés (théorème de l'angle inscrit). Comme une homographie conserve le birapport, elle conserve cette propriété.`,
      },
    ],
    examples: [
      {
        statement: r`$[1, i, -1, -i]$.`,
        explanation: r`$\frac{(-1 - 1)(-i - i)}{(-1 - i)(-i - 1)} = \frac{4i}{(1 + i)^2} = \frac{4i}{2i} = 2$ : réel, comme il se doit pour quatre points du cercle unité.`,
      },
      {
        statement: r`La transformation de Cayley $h(z) = \dfrac{z - i}{z + i}$.`,
        explanation: r`$h(0) = -1$, $h(1) = -i$, $h(\infty) = 1$ : l'image de la droite réelle est un cercle ou une droite passant par trois points du cercle unité, c'est donc le cercle unité. Comme $h(i) = 0$, le demi-plan supérieur est envoyé sur le disque unité ouvert.`,
      },
      {
        statement: r`Division harmonique.`,
        explanation: r`Quatre points sont en **division harmonique** si $[a, b, c, d] = -1$. Par exemple $[0, \infty, 1, -1] = \frac{1 - 0}{-1 - 0} = -1$ (les facteurs contenant $\infty$ supprimés).`,
      },
    ],
  },
};

export const HOMOGRAPHIES_CROSS_RATIO_METHOD: HandwrittenSheet = {
  notion: "homographies-cross-ratio",
  kind: "method",
  content: {
    goal: r`Déterminer l'homographie qui envoie trois points donnés sur trois autres, et en déduire l'image d'un cercle, d'une droite ou d'une région.`,
    whenToUse: r`On demande une transformation $z \mapsto \frac{az + b}{cz + d}$ soumise à trois conditions $h(z_k) = w_k$, ou l'image d'un cercle, d'un demi-plan ou d'un disque par une homographie.`,
    steps: [
      {
        title: "Écrire l'égalité des birapports",
        detail: r`Par invariance, $h$ est caractérisée par $[w_1, w_2, w_3, h(z)] = [z_1, z_2, z_3, z]$ pour tout $z$. On isole $h(z)$. Quand l'un des points vaut $\infty$, il est souvent plus rapide de partir de $h(z) = \frac{az + b}{cz + d}$ et de traduire chaque condition : $h(\infty) = w$ donne $a = wc$, $h(z_0) = \infty$ donne $cz_0 + d = 0$.`,
      },
      {
        title: "Normaliser et vérifier",
        detail: r`Les coefficients sont définis à un facteur près : en fixer un. Vérifier $ad - bc \neq 0$ et les trois conditions.`,
      },
      {
        title: "Image d'un cercle ou d'une droite",
        detail: r`L'image est un cercle ou une droite : elle est déterminée par les images de trois points. C'est une droite si et seulement si le cercle de départ passe par le pôle $-d/c$, qui est envoyé sur $\infty$.`,
      },
      {
        title: "Image d'une région",
        detail: r`Le cercle sépare $\hat{\mathbb{C}}$ en deux composantes, envoyées sur les deux composantes du complémentaire de l'image : l'image d'un seul point intérieur dit laquelle.`,
      },
    ],
    pitfalls: [
      {
        statement: r`Mélanger les conventions de birapport : selon les ouvrages, $[a, b, c, d]$ désigne l'une des six valeurs $\lambda$, $\frac{1}{\lambda}$, $1 - \lambda$, $\frac{1}{1 - \lambda}$, $\frac{\lambda}{\lambda - 1}$, $\frac{\lambda - 1}{\lambda}$ obtenues en permutant les points. L'égalité des birapports reste juste tant qu'on utilise la même convention des deux côtés.`,
      },
      {
        statement: r`Oublier $\infty$ : l'image d'un cercle ou d'une droite est une droite si et seulement s'il passe par le pôle $-d/c$. Une droite qui ne passe pas par le pôle a pour image un cercle, qui passe par $h(\infty)$.`,
      },
      {
        statement: r`Croire qu'une homographie envoie le centre d'un cercle sur le centre du cercle image.`,
        counterexample: r`$z \mapsto \frac{1}{z - 2}$ envoie le cercle unité sur le cercle de diamètre $\left[-1, -\frac{1}{3}\right]$ (images de $1$ et $-1$), de centre $-\frac{2}{3}$, alors que le centre $0$ du cercle unité est envoyé sur $-\frac{1}{2}$.`,
      },
    ],
    workedExample: {
      statement: r`Déterminer l'homographie $h$ telle que $h(0) = -1$, $h(1) = -i$ et $h(\infty) = 1$, puis l'image par $h$ de l'axe réel et du demi-plan $\operatorname{Im} z > 0$.`,
      solution: r`Écrivons $h(z) = \frac{az + b}{cz + d}$. $h(\infty) = \frac{a}{c} = 1$ donne $a = c$ ; $h(0) = \frac{b}{d} = -1$ donne $b = -d$. Alors $h(1) = \frac{a - d}{a + d} = -i$, soit $a - d = -ia - id$, d'où $d(1 - i) = a(1 + i)$ et $d = \frac{1 + i}{1 - i}\,a = ia$. Avec $a = 1$ :
$$h(z) = \frac{z - i}{z + i}, \qquad ad - bc = i - (-i) = 2i \neq 0.$$

L'axe réel (avec $\infty$) est un « cercle » de $\hat{\mathbb{C}}$ qui ne passe pas par le pôle $-i$ : son image est un cercle, celui qui passe par $-1$, $-i$ et $1$, c'est-à-dire le cercle unité. Directement : pour $x$ réel, $|x - i| = |x + i|$, donc $|h(x)| = 1$.

Comme $h(i) = 0$ est à l'intérieur du cercle unité, le demi-plan $\operatorname{Im} z > 0$ est envoyé sur le disque unité ouvert.`,
    },
  },
};
