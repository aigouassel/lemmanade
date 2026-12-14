import type { HandwrittenSheet } from "./define.ts";

export const SHIFT_OPERATORS_COURSE: HandwrittenSheet = {
  notion: "shift-operators",
  kind: "course",
  content: {
    intro: String.raw`Décaler d'un cran les coordonnées d'une suite de $\ell^2$ définit les opérateurs les plus simples qui n'existent qu'en dimension infinie : injectif sans être surjectif, spectre sans valeur propre, inverse d'un seul côté. Leur spectre se calcule à la main, ce qui en fait la source de contre-exemples de référence en théorie des opérateurs.`,
    definitions: [
      {
        term: String.raw`Décalages à droite et à gauche sur $\ell^2(\mathbb{N})$`,
        statement: String.raw`On note $\ell^2 = \ell^2(\mathbb{N}, \mathbb{C})$, muni de $\langle x, y \rangle = \sum_{n \ge 0} x_n \overline{y_n}$, et $(e_n)_{n \in \mathbb{N}}$ sa base hilbertienne canonique. Le **décalage à droite** $S$ et le **décalage à gauche** $T$ sont les applications linéaires de $\ell^2$ dans $\ell^2$ définies par
$$S(x_0, x_1, x_2, \dots) = (0, x_0, x_1, \dots), \qquad T(x_0, x_1, x_2, \dots) = (x_1, x_2, x_3, \dots).$$

Autrement dit $S e_n = e_{n+1}$ pour tout $n$, $T e_0 = 0$ et $T e_n = e_{n-1}$ pour $n \ge 1$.`,
      },
      {
        term: String.raw`Décalage bilatéral sur $\ell^2(\mathbb{Z})$`,
        statement: String.raw`Sur $\ell^2(\mathbb{Z})$, de base hilbertienne canonique $(e_n)_{n \in \mathbb{Z}}$, le **décalage bilatéral** $U$ est défini par $(Ux)_n = x_{n-1}$ pour tout $n \in \mathbb{Z}$, c'est-à-dire $U e_n = e_{n+1}$. Il est bijectif, d'inverse $(U^{-1}x)_n = x_{n+1}$.`,
      },
      {
        term: "Décalage à poids",
        statement: String.raw`Soit $w = (w_n)_{n \in \mathbb{N}}$ une suite bornée de nombres complexes. Le **décalage à poids** $W_w$ est l'opérateur de $\ell^2$ défini par $W_w e_n = w_n e_{n+1}$, soit
$$W_w(x_0, x_1, x_2, \dots) = (0, w_0 x_0, w_1 x_1, \dots).$$

Il est borné, de norme $\|W_w\| = \sup_n |w_n|$. Pour $w$ constante égale à $1$, on retrouve $S$.`,
      },
    ],
    theorems: [
      {
        name: "Propriétés algébriques",
        statement: String.raw`$S$ est une isométrie : $\|Sx\| = \|x\|$ pour tout $x \in \ell^2$. Elle est injective mais pas surjective : son image est l'hyperplan fermé $\{e_0\}^\perp$. L'opérateur $T$ est de norme $1$, surjectif mais pas injectif : $\ker T = \mathrm{Vect}(e_0)$. De plus
$$S^* = T, \qquad TS = I, \qquad ST = I - P_0,$$
où $P_0 : x \mapsto x_0 e_0$ est le projecteur orthogonal sur $\mathrm{Vect}(e_0)$.`,
        proofIdea: String.raw`Tout se lit sur les coordonnées. $\|Sx\|^2 = \sum_n |x_n|^2 = \|x\|^2$ et $\|Tx\|^2 = \sum_{n \ge 1} |x_n|^2 \le \|x\|^2$, avec égalité pour $x = e_1$. Pour l'adjoint : $\langle Sx, y \rangle = \sum_{n \ge 0} x_n \overline{y_{n+1}} = \langle x, Ty \rangle$. Enfin $TSx = x$ et $STx = (0, x_1, x_2, \dots) = x - x_0 e_0$.`,
      },
      {
        name: "Spectre du décalage à gauche",
        statement: String.raw`Notons $\mathbb{D} = \{\lambda \in \mathbb{C} : |\lambda| < 1\}$. L'ensemble des valeurs propres de $T$ est $\mathbb{D}$ et, pour $\lambda \in \mathbb{D}$, l'espace propre est la droite engendrée par $v_\lambda = (\lambda^n)_{n \in \mathbb{N}}$ (avec $0^0 = 1$). Le spectre de $T$ est le disque fermé :
$$\sigma(T) = \overline{\mathbb{D}} = \{\lambda \in \mathbb{C} : |\lambda| \le 1\}.$$

Pour $|\lambda| = 1$, $T - \lambda I$ est injectif, d'image dense, mais non surjectif.`,
        proofIdea: String.raw`$Tx = \lambda x$ s'écrit $x_{n+1} = \lambda x_n$ pour tout $n$, soit $x = x_0 v_\lambda$ ; or $v_\lambda \in \ell^2$ si et seulement si $\sum |\lambda|^{2n} < +\infty$, c'est-à-dire $|\lambda| < 1$. Donc $\mathbb{D} \subset \sigma(T)$. Le spectre est fermé et contenu dans le disque fermé de rayon $\|T\| = 1$ : c'est $\overline{\mathbb{D}}$. Pour $|\lambda| = 1$, l'image de $T - \lambda I$ est dense car son orthogonal est $\ker(S - \overline{\lambda} I) = \{0\}$ ; comme $\lambda \in \sigma(T)$ et que $T - \lambda I$ est injectif, il n'est pas surjectif.`,
      },
      {
        name: "Spectre du décalage à droite",
        statement: String.raw`$S$ n'a aucune valeur propre, et pourtant
$$\sigma(S) = \overline{\mathbb{D}}.$$

Pour $|\lambda| < 1$, $S - \lambda I$ est injectif et son image n'est pas dense : elle est contenue dans l'hyperplan fermé $\{v_{\overline{\lambda}}\}^\perp$. Pour $|\lambda| = 1$, $S - \lambda I$ est injectif, d'image dense, mais non surjectif.`,
        proofIdea: String.raw`Si $Sx = \lambda x$ avec $\lambda \neq 0$, alors $\lambda x_0 = 0$ et $\lambda x_{n+1} = x_n$, donc $x = 0$ par récurrence ; pour $\lambda = 0$, $S$ est injectif. Pour $|\lambda| < 1$ et $x \in \ell^2$, comme $S^* = T$ et $T v_{\overline{\lambda}} = \overline{\lambda} v_{\overline{\lambda}}$,
$$\langle (S - \lambda I)x, v_{\overline{\lambda}} \rangle = \langle x, (T - \overline{\lambda} I) v_{\overline{\lambda}} \rangle = 0,$$
donc $S - \lambda I$ n'est pas surjectif et $\mathbb{D} \subset \sigma(S)$. On conclut comme pour $T$ : spectre fermé, contenu dans le disque de rayon $\|S\| = 1$. Sur le cercle, l'orthogonal de l'image est $\ker(T - \overline{\lambda} I) = \{0\}$.`,
      },
      {
        name: "Spectre du décalage bilatéral",
        statement: String.raw`Le décalage bilatéral $U$ est unitaire : $U^* = U^{-1}$. Il n'a aucune valeur propre et son spectre est le cercle unité :
$$\sigma(U) = \{\lambda \in \mathbb{C} : |\lambda| = 1\}.$$`,
        proofIdea: String.raw`$U$ est une isométrie bijective, donc $\|U\| = \|U^{-1}\| = 1$. Pour $|\lambda| > 1$, $U - \lambda I$ est inversible (série de Neumann) ; pour $|\lambda| < 1$, $U - \lambda I = U(I - \lambda U^{-1})$ l'est aussi car $\|\lambda U^{-1}\| < 1$. Pour $|\lambda| = 1$, les vecteurs unitaires $x^{(N)} = \frac{1}{\sqrt{2N+1}} \sum_{|n| \le N} \lambda^{-n} e_n$ vérifient $\|(U - \lambda I)x^{(N)}\| = \sqrt{\frac{2}{2N+1}} \to 0$ (seuls les deux termes de bord subsistent) : $U - \lambda I$ n'a pas d'inverse borné. Enfin $Ux = \lambda x$ avec $\lambda \neq 0$ ($U$ est injectif) donne $x_{n-1} = \lambda x_n$, d'où $|x_n| = |\lambda|^{-n} |x_0|$ pour tout $n \in \mathbb{Z}$, ce qui n'est de carré sommable sur $\mathbb{Z}$ que si $x = 0$.`,
      },
      {
        name: "Itérés des décalages",
        statement: String.raw`Pour tout $x \in \ell^2$, $\|T^n x\| \to 0$ quand $n \to +\infty$, alors que $\|T^n\| = 1$ pour tout $n$ : la suite $(T^n)$ converge vers $0$ fortement (point par point), mais pas en norme d'opérateur. De même, pour tous $x, y \in \ell^2$, $\langle S^n x, y \rangle \to 0$, alors que $\|S^n x\| = \|x\|$ pour tout $n$.`,
        proofIdea: String.raw`$\|T^n x\|^2 = \sum_{k \ge n} |x_k|^2$ est le reste d'une série convergente, et $T^n e_n = e_0$ donne $\|T^n\| \ge 1$. Pour $S$ : $S^n$ est une isométrie comme composée d'isométries, et $|\langle S^n x, y \rangle| = |\langle x, T^n y \rangle| \le \|x\| \, \|T^n y\| \to 0$ par Cauchy-Schwarz.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Un inverse d'un seul côté : $TS = I$ mais $ST \neq I$.`,
        explanation: String.raw`$T$ est un inverse à gauche de $S$, mais $S$ n'est pas inversible : $e_0$ n'est pas dans son image. En dimension finie, c'est impossible : un endomorphisme injectif est bijectif, et $BA = I$ entraîne $AB = I$. Sur $\ell^2$, $STe_0 = 0$.`,
      },
      {
        statement: String.raw`$\sigma(AB)$ et $\sigma(BA)$ peuvent différer en $0$.`,
        explanation: String.raw`$TS = I$ a pour spectre $\{1\}$. $ST = I - P_0$ est un projecteur orthogonal distinct de $0$ et de $I$ : son spectre est $\{0, 1\}$, avec $0$ valeur propre de vecteur propre $e_0$. Les deux spectres ne coïncident qu'en dehors de $0$.`,
      },
      {
        statement: String.raw`Un spectre réduit à $\{0\}$ sans valeur propre : le décalage à poids $W e_n = \frac{1}{n+1} e_{n+1}$.`,
        explanation: String.raw`Pour $k \ge 0$, $W^k e_n = \frac{n!}{(n+k)!} e_{n+k}$, donc $\|W^k\| = \sup_n \frac{n!}{(n+k)!} = \frac{1}{k!}$. Pour $\lambda \neq 0$, la série $\sum_{k \ge 0} \lambda^{-k-1} W^k$ converge donc en norme, et sa somme est l'inverse de $\lambda I - W$. Comme $W$ n'est pas surjectif ($e_0$ est orthogonal à son image), $\sigma(W) = \{0\}$. Mais $W$ est injectif : $0$ n'est pas valeur propre, et $W$ n'est pas nilpotent puisque $W^k e_0 \neq 0$ pour tout $k$. En dimension finie, un spectre réduit à $\{0\}$ impose la nilpotence.`,
      },
    ],
  },
};

export const SHIFT_OPERATORS_METHOD: HandwrittenSheet = {
  notion: "shift-operators",
  kind: "method",
  content: {
    goal: String.raw`Déterminer les valeurs propres et le spectre d'un opérateur construit à partir des décalages de $\ell^2$ (décalage, décalage à poids, combinaison de $S$ et $T$), et savoir utiliser ces opérateurs comme contre-exemples.`,
    whenToUse: String.raw`L'opérateur est donné par son action sur les coordonnées d'une suite ou sur la base canonique, et l'équation $Ax = \lambda x$ devient une relation de récurrence ; ou l'énoncé demande un opérateur injectif non surjectif, un spectre sans valeur propre, une convergence forte qui n'est pas une convergence en norme.`,
    steps: [
      {
        title: "Écrire l'opérateur en coordonnées et majorer sa norme",
        detail: String.raw`Exprimer $(Ax)_n$ en fonction des $x_k$, ou $A e_n$ dans la base canonique. Majorer $\|A\|$ (par exemple $\|S\| = \|T\| = 1$ et l'inégalité triangulaire) : le spectre est contenu dans le disque fermé de centre $0$ et de rayon $\|A\|$.`,
      },
      {
        title: "Chercher les valeurs propres par récurrence",
        detail: String.raw`Écrire $Ax = \lambda x$ coordonnée par coordonnée : c'est une relation de récurrence, dont on calcule toutes les solutions. Puis **tester l'appartenance à $\ell^2$** : c'est la condition $\sum |x_n|^2 < +\infty$ qui décide si $\lambda$ est valeur propre, pas l'existence d'une solution formelle.`,
      },
      {
        title: "Passer à l'adjoint",
        detail: String.raw`Calculer $A^*$ par $\langle A e_n, e_m \rangle = \langle e_n, A^* e_m \rangle$ (on a $S^* = T$). L'orthogonal de l'image de $A - \lambda I$ est $\ker(A^* - \overline{\lambda} I)$ : si $\overline{\lambda}$ est valeur propre de $A^*$, l'image de $A - \lambda I$ n'est pas dense et $\lambda \in \sigma(A)$, même si $\lambda$ n'est pas valeur propre de $A$. Si $A$ est autoadjoint, son spectre est réel.`,
      },
      {
        title: "Compléter : fermeture et vecteurs propres approchés",
        detail: String.raw`Le spectre est fermé : il contient l'adhérence des points déjà trouvés ; comparer avec la borne de la première étape. Pour un point restant, tronquer une solution formelle de la récurrence en un vecteur $y^{(N)} \in \ell^2$ et montrer que $\|(A - \lambda I) y^{(N)}\| / \|y^{(N)}\| \to 0$ : alors $A - \lambda I$ n'a pas d'inverse borné et $\lambda \in \sigma(A)$.`,
      },
    ],
    pitfalls: [
      {
        statement: "Confondre le spectre avec l'ensemble des valeurs propres.",
        counterexample: String.raw`Le décalage à droite $S$ n'a aucune valeur propre, et son spectre est le disque unité fermé tout entier.`,
      },
      {
        statement: String.raw`Résoudre la récurrence et oublier de vérifier que la solution est dans $\ell^2$.`,
        counterexample: String.raw`Pour tout $\lambda \in \mathbb{C}$, la suite $(\lambda^n)$ vérifie $x_{n+1} = \lambda x_n$, mais elle n'est dans $\ell^2$ que pour $|\lambda| < 1$ : $\lambda = 1$ n'est pas valeur propre de $T$, la suite constante égale à $1$ n'étant pas de carré sommable.`,
      },
      {
        statement: "Raisonner comme en dimension finie : « injectif donc bijectif », « inverse à gauche donc inverse ».",
        counterexample: String.raw`$S$ est injectif (c'est une isométrie) mais pas surjectif ; $TS = I$ alors que $ST e_0 = 0$.`,
      },
      {
        statement: String.raw`Déduire de $A^n x \to 0$ pour tout $x$ que $\|A^n\| \to 0$.`,
        counterexample: String.raw`$\|T^n x\| \to 0$ pour tout $x \in \ell^2$, mais $\|T^n\| = 1$ pour tout $n$ puisque $T^n e_n = e_0$.`,
      },
    ],
    workedExample: {
      statement: String.raw`Sur $\ell^2 = \ell^2(\mathbb{N}, \mathbb{C})$, on pose $A = S + T$ : $(Ax)_0 = x_1$ et $(Ax)_n = x_{n-1} + x_{n+1}$ pour $n \ge 1$. Montrer que $A$ n'a aucune valeur propre et que $\sigma(A) = [-2, 2]$.`,
      solution: String.raw`**Norme et adjoint.** $\|A\| \le \|S\| + \|T\| = 2$ et $A^* = S^* + T^* = T + S = A$ : $A$ est autoadjoint. Le spectre d'un opérateur autoadjoint est réel : si $\lambda = a + ib$ avec $b \neq 0$, alors $\|(A - \lambda I)x\|^2 = \|(A - aI)x\|^2 + b^2 \|x\|^2 \ge b^2 \|x\|^2$, donc $A - \lambda I$ est injectif d'image fermée ; il en va de même de $A - \overline{\lambda} I$, donc l'image de $A - \lambda I$, d'orthogonal $\ker(A - \overline{\lambda} I) = \{0\}$, est dense : $A - \lambda I$ est bijectif. Le spectre de $A$ est donc réel et contenu dans le disque de rayon $2$ : $\sigma(A) \subset [-2, 2]$. En particulier une valeur propre éventuelle s'écrit $\lambda = 2\cos\theta$ avec $\theta \in [0, \pi]$.

**Pas de valeur propre.** $Ax = \lambda x$ s'écrit $x_1 = \lambda x_0$ et $x_{n+1} = \lambda x_n - x_{n-1}$ pour $n \ge 1$ : la suite $x$ est déterminée par $x_0$, et $x_0 = 0$ donne $x = 0$. On peut donc supposer $x_0 = 1$.

- Si $\theta \in \,]0, \pi[$, la solution est $x_n = \dfrac{\sin((n+1)\theta)}{\sin\theta}$ : en effet $x_0 = 1$, $x_1 = \dfrac{\sin 2\theta}{\sin\theta} = 2\cos\theta$, et $\sin(n\theta) + \sin((n+2)\theta) = 2\cos\theta \, \sin((n+1)\theta)$. Cette suite ne tend pas vers $0$ : si $\sin(n\theta) \to 0$, alors $\sin((n+1)\theta) = \sin(n\theta)\cos\theta + \cos(n\theta)\sin\theta \to 0$ impose $\cos(n\theta) \to 0$ (car $\sin\theta \neq 0$), ce qui contredit $\sin^2(n\theta) + \cos^2(n\theta) = 1$. Donc $x \notin \ell^2$.
- Si $\theta = 0$ ($\lambda = 2$), la solution est $x_n = n + 1$ ; si $\theta = \pi$ ($\lambda = -2$), c'est $x_n = (-1)^n (n+1)$. Aucune n'est dans $\ell^2$.

Ainsi $A$ n'a pas de valeur propre.

**Le spectre contient $]-2, 2[$.** Soit $\lambda = 2\cos\theta$ avec $\theta \in \,]0, \pi[$. On tronque la solution formelle : pour $N \ge 1$, soit
$$y^{(N)} = \sum_{n=0}^{N-1} \sin((n+1)\theta) \, e_n.$$
Pour $n \le N - 2$, la récurrence donne $((A - \lambda I)y^{(N)})_n = 0$. Il reste deux coordonnées : celle d'indice $N - 1$ vaut $\sin((N-1)\theta) - 2\cos\theta \sin(N\theta) = -\sin((N+1)\theta)$, et celle d'indice $N$ vaut $y^{(N)}_{N-1} = \sin(N\theta)$. Donc
$$\|(A - \lambda I)y^{(N)}\|^2 = \sin^2((N+1)\theta) + \sin^2(N\theta) \le 2.$$
D'autre part, avec $\sin^2 t = \frac{1 - \cos 2t}{2}$ et $\sum_{k=1}^{N} \cos(2k\theta) = \dfrac{\sin(N\theta)\cos((N+1)\theta)}{\sin\theta}$,
$$\|y^{(N)}\|^2 = \sum_{k=1}^{N} \sin^2(k\theta) = \frac{N}{2} - \frac{1}{2}\sum_{k=1}^{N} \cos(2k\theta) \ge \frac{N}{2} - \frac{1}{2\sin\theta} \xrightarrow[N \to +\infty]{} +\infty.$$
Ainsi $\|(A - \lambda I)y^{(N)}\| / \|y^{(N)}\| \to 0$. Si $A - \lambda I$ avait un inverse borné $R$, on aurait $\|y^{(N)}\| \le \|R\| \, \|(A - \lambda I)y^{(N)}\|$, ce qui est impossible. Donc $\lambda \in \sigma(A)$.

**Conclusion.** $]-2, 2[ \, \subset \sigma(A) \subset [-2, 2]$ et le spectre est fermé : $\sigma(A) = [-2, 2]$. C'est un spectre sans aucune valeur propre, et $\|A\| = 2$ puisque le spectre est contenu dans le disque de rayon $\|A\|$.`,
    },
  },
};
