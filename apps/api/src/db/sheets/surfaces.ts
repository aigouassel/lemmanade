import type { HandwrittenSheet } from "./define.ts";

export const SURFACES_COURSE: HandwrittenSheet = {
  notion: "surfaces",
  kind: "course",
  content: {
    intro: String.raw`Sur une surface de $\mathbb{R}^3$, la première forme fondamentale mesure les longueurs, les angles et les aires ; la seconde décrit la façon dont la surface se courbe dans l'espace. La courbure de Gauss, définie à partir de la seconde, ne dépend en réalité que de la première : c'est le theorema egregium, qui explique par exemple qu'aucune carte plane d'une région de la sphère ne respecte les distances.`,
    definitions: [
      {
        term: "Surface, paramétrage local, normale unitaire",
        statement: String.raw`Une **surface** est une sous-variété $S$ de dimension $2$ et de classe $C^\infty$ de $\mathbb{R}^3$. Un **paramétrage local** est une immersion injective $X : U \to \mathbb{R}^3$ de classe $C^\infty$, où $U$ est un ouvert de $\mathbb{R}^2$, qui est un homéomorphisme de $U$ sur un ouvert de $S$. En notant $X_u = \frac{\partial X}{\partial u}$ et $X_v = \frac{\partial X}{\partial v}$, la famille $(X_u, X_v)$ est une base du plan tangent $T_pS$ en $p = X(u, v)$, et
$$\nu = \frac{X_u \wedge X_v}{\|X_u \wedge X_v\|}$$
est un vecteur **normal unitaire**. L'autre choix possible est $-\nu$.`,
      },
      {
        term: "Première forme fondamentale",
        statement: String.raw`La **première forme fondamentale** de $S$ en $p$ est la restriction $\mathrm{I}_p$ du produit scalaire de $\mathbb{R}^3$ au plan tangent $T_pS$. Dans un paramétrage, ses coefficients sont
$$E = \langle X_u, X_u \rangle, \qquad F = \langle X_u, X_v \rangle, \qquad G = \langle X_v, X_v \rangle,$$
avec $E > 0$, $G > 0$ et $EG - F^2 = \|X_u \wedge X_v\|^2 > 0$. La longueur d'une courbe $t \mapsto X(u(t), v(t))$, $t \in [a, b]$, est $\int_a^b \sqrt{E u'^2 + 2F u'v' + G v'^2}\, dt$, et l'aire de $X(D)$ pour une partie mesurable $D \subset U$ est $\iint_D \sqrt{EG - F^2}\, du\, dv$.`,
      },
      {
        term: "Endomorphisme de Weingarten, seconde forme fondamentale",
        statement: String.raw`Soit $\nu$ un champ normal unitaire $C^\infty$ sur $S$ (au moins au voisinage de $p$) : c'est l'**application de Gauss**, à valeurs dans la sphère unité. Comme $\langle \nu, \nu \rangle = 1$, sa différentielle $d\nu_p$ envoie $T_pS$ dans $T_pS$. L'**endomorphisme de Weingarten** est $W_p = -d\nu_p$, et la **seconde forme fondamentale** est $\mathrm{II}_p(v, w) = \langle W_p(v), w \rangle$. Dans un paramétrage, ses coefficients sont
$$L = \langle X_{uu}, \nu \rangle, \qquad M = \langle X_{uv}, \nu \rangle, \qquad N = \langle X_{vv}, \nu \rangle.$$`,
      },
      {
        term: "Courbures principales, courbure de Gauss, courbure moyenne",
        statement: String.raw`Les **courbures principales** $k_1 \le k_2$ de $S$ en $p$ sont les valeurs propres de $W_p$, et les **directions principales** ses directions propres. La **courbure de Gauss** et la **courbure moyenne** sont
$$K = \det W_p = k_1 k_2, \qquad H = \tfrac{1}{2} \operatorname{tr} W_p = \tfrac{1}{2}(k_1 + k_2).$$
Remplacer $\nu$ par $-\nu$ change $\mathrm{II}$, $k_1$, $k_2$ et $H$ en leurs opposés, mais ne change pas $K$. Le point $p$ est dit **elliptique** si $K(p) > 0$, **hyperbolique** si $K(p) < 0$, **parabolique** si $K(p) = 0$ avec $W_p \neq 0$, **planaire** si $W_p = 0$.`,
      },
    ],
    theorems: [
      {
        name: "L'endomorphisme de Weingarten est symétrique",
        statement: String.raw`Pour tout $p \in S$, $W_p$ est un endomorphisme symétrique de l'espace euclidien $(T_pS, \mathrm{I}_p)$ : la seconde forme fondamentale est une forme bilinéaire symétrique. En particulier, les courbures principales sont réelles et il existe une base orthonormée de $T_pS$ formée de directions principales.`,
        proofIdea: String.raw`On dérive $\langle \nu, X_u \rangle = 0$ par rapport à $v$ et $\langle \nu, X_v \rangle = 0$ par rapport à $u$ : on obtient $\langle \nu_v, X_u \rangle = -\langle \nu, X_{uv} \rangle = \langle \nu_u, X_v \rangle$ par le lemme de Schwarz. Comme $\nu_u = d\nu(X_u)$ et $\nu_v = d\nu(X_v)$, cela dit que $\langle W(X_v), X_u \rangle = \langle W(X_u), X_v \rangle$ ; le même calcul donne $\langle W(X_u), X_u \rangle = \langle \nu, X_{uu} \rangle = L$, et de même pour $M$ et $N$. Le théorème spectral conclut.`,
      },
      {
        name: "Courbures dans un paramétrage",
        statement: String.raw`Dans un paramétrage local, la matrice de $W$ dans la base $(X_u, X_v)$ est
$$\begin{pmatrix} E & F \\ F & G \end{pmatrix}^{-1} \begin{pmatrix} L & M \\ M & N \end{pmatrix},$$
de sorte que
$$K = \frac{LN - M^2}{EG - F^2}, \qquad H = \frac{EN - 2FM + GL}{2(EG - F^2)}.$$
Les courbures principales sont les racines de $k^2 - 2Hk + K = 0$.`,
        proofIdea: String.raw`Notons $A$ la matrice de $W$ dans la base $(X_u, X_v)$, $P$ celle de $\mathrm{I}$ et $Q$ celle de $\mathrm{II}$. L'égalité $\mathrm{II}(v, w) = \mathrm{I}(W v, w)$ s'écrit $Q = {}^t\!A\, P$, d'où, $P$ et $Q$ étant symétriques, $A = P^{-1} Q$. On prend le déterminant et la trace, avec $P^{-1} = \frac{1}{EG - F^2} \begin{pmatrix} G & -F \\ -F & E \end{pmatrix}$.`,
      },
      {
        name: "Courbure normale : Meusnier et Euler",
        statement: String.raw`Soit $\gamma : I \to S$ une courbe de classe $C^2$ paramétrée par l'abscisse curviligne, avec $\gamma(0) = p$ et $\gamma'(0) = v$. Alors
$$\langle \gamma''(0), \nu(p) \rangle = \mathrm{II}_p(v, v) :$$
la composante normale de l'accélération ne dépend que du vecteur tangent $v$ (c'est la **courbure normale** dans la direction $v$). Si $(e_1, e_2)$ est une base orthonormée de directions principales, associées à $k_1$ et $k_2$, et $v = \cos\theta\, e_1 + \sin\theta\, e_2$, alors
$$\mathrm{II}_p(v, v) = k_1 \cos^2\theta + k_2 \sin^2\theta.$$
Ainsi $k_1$ et $k_2$ sont le minimum et le maximum de la courbure normale sur les vecteurs unitaires de $T_pS$.`,
        proofIdea: String.raw`On dérive la relation $\langle \gamma'(t), \nu(\gamma(t)) \rangle = 0$ : $\langle \gamma'', \nu \rangle = -\langle \gamma', d\nu(\gamma') \rangle = \mathrm{II}(\gamma', \gamma')$. La formule d'Euler est le développement de $\langle W v, v \rangle$ dans une base orthonormée de vecteurs propres de $W$.`,
      },
      {
        name: "Theorema egregium (Gauss)",
        statement: String.raw`La courbure de Gauss ne dépend que de la première forme fondamentale : dans un paramétrage, $K$ s'exprime à l'aide de $E$, $F$, $G$ et de leurs dérivées partielles d'ordre au plus $2$. Par exemple, si $F = 0$,
$$K = -\frac{1}{2\sqrt{EG}} \left( \frac{\partial}{\partial u}\Big( \frac{G_u}{\sqrt{EG}} \Big) + \frac{\partial}{\partial v}\Big( \frac{E_v}{\sqrt{EG}} \Big) \right).$$
Par conséquent, si $\varphi : S \to S'$ est une **isométrie locale** (une application $C^\infty$ dont la différentielle en chaque point préserve le produit scalaire des plans tangents), alors $K'(\varphi(p)) = K(p)$ pour tout $p \in S$.`,
        proofIdea: String.raw`On décompose $X_{uu}$, $X_{uv}$, $X_{vv}$ dans la base $(X_u, X_v, \nu)$. Les composantes normales sont $L$, $M$, $N$ ; les composantes tangentielles (symboles de Christoffel) se calculent à partir de produits scalaires comme $\langle X_{uu}, X_u \rangle = \frac{1}{2} E_u$, $\langle X_{uv}, X_u \rangle = \frac{1}{2} E_v$, $\langle X_{uu}, X_v \rangle = F_u - \frac{1}{2} E_v$ : elles ne dépendent que de $E$, $F$, $G$ et de leurs dérivées premières. On écrit ensuite $(X_{uu})_v = (X_{uv})_u$, en remplaçant $\nu_u$ et $\nu_v$ par leur expression à l'aide de $W$ : la composante selon $X_v$ de cette égalité isole $LN - M^2$, donc $K$, en fonction des symboles de Christoffel, de leurs dérivées et de $E$, $F$, $G$. Une isométrie locale transporte un paramétrage de $S$ sur un paramétrage de $S'$ ayant les mêmes $E$, $F$, $G$.`,
      },
      {
        name: "Une surface compacte a un point elliptique",
        statement: String.raw`Toute surface compacte non vide de $\mathbb{R}^3$ possède un point où $K > 0$. En particulier, il n'existe pas de surface compacte de $\mathbb{R}^3$ dont la courbure de Gauss est partout négative ou nulle, ni de surface compacte minimale ($H = 0$ partout).`,
        proofIdea: String.raw`Soit $p$ un point de $S$ où $x \mapsto \|x\|^2$ est maximale, et $R = \|p\| > 0$. Pour toute courbe $\gamma$ tracée sur $S$, paramétrée par l'abscisse curviligne, avec $\gamma(0) = p$, la fonction $f(t) = \|\gamma(t)\|^2$ est maximale en $0$ : $f'(0) = 2\langle \gamma'(0), p \rangle = 0$, donc $p$ est normal à $S$ en $p$, et $f''(0) = 2 + 2\langle \gamma''(0), p \rangle \le 0$. Avec $\nu(p) = p / R$, la formule de Meusnier donne $\mathrm{II}_p(v, v) \le -\frac{1}{R}$ pour tout $v$ unitaire : les deux courbures principales sont $\le -\frac{1}{R}$, donc $K(p) \ge \frac{1}{R^2} > 0$. Si $H = 0$, alors $k_1 = -k_2$ et $K = -k_2^2 \le 0$.`,
      },
    ],
    examples: [
      {
        statement: String.raw`La sphère de rayon $R$ a pour courbure de Gauss $K = \frac{1}{R^2}$ : aucun ouvert non vide de la sphère n'est isométrique à un ouvert du plan.`,
        explanation: String.raw`Sur la sphère de centre $0$ et de rayon $R$, la normale sortante est $\nu(p) = \frac{p}{R}$, donc $d\nu_p = \frac{1}{R} \mathrm{Id}$ et $W_p = -\frac{1}{R} \mathrm{Id}$ : $k_1 = k_2 = -\frac{1}{R}$, $K = \frac{1}{R^2}$ et $H = -\frac{1}{R}$ (ou $+\frac{1}{R}$ avec la normale rentrante). Le plan a une courbure de Gauss nulle : par le theorema egregium, il n'existe pas d'isométrie locale d'un ouvert non vide de la sphère vers le plan.`,
      },
      {
        statement: String.raw`Cas limite : le cylindre $x^2 + y^2 = 1$ est courbe dans l'espace, mais $K = 0$. La courbure moyenne, elle, n'est pas invariante par isométrie locale.`,
        explanation: String.raw`Avec $X(u, v) = (\cos u, \sin u, v)$ : $X_u = (-\sin u, \cos u, 0)$, $X_v = (0, 0, 1)$, donc $E = G = 1$ et $F = 0$, comme pour le plan : $X$ est une isométrie locale de $\mathbb{R}^2$ sur le cylindre (on enroule une feuille sans la déformer). On a $\nu = X_u \wedge X_v = (\cos u, \sin u, 0)$ et $X_{uu} = (-\cos u, -\sin u, 0)$, d'où $L = -1$, $M = N = 0$ : les courbures principales sont $-1$ et $0$, $K = 0$ et $H = -\frac{1}{2}$. Le plan a $H = 0$ : $H$ dépend de la position de la surface dans l'espace, pas seulement de la première forme fondamentale.`,
      },
      {
        statement: String.raw`La selle $z = xy$ est formée de points hyperboliques.`,
        explanation: String.raw`Pour un graphe $z = h(x, y)$, paramétré par $X(x, y) = (x, y, h(x, y))$, on trouve $EG - F^2 = 1 + h_x^2 + h_y^2$ et
$$K = \frac{h_{xx} h_{yy} - h_{xy}^2}{(1 + h_x^2 + h_y^2)^2}.$$
Ici $h_{xx} = h_{yy} = 0$ et $h_{xy} = 1$, donc $K = -\frac{1}{(1 + x^2 + y^2)^2} < 0$ partout : en chaque point, la surface traverse son plan tangent.`,
      },
      {
        statement: String.raw`Contre-exemple : $K(p) = 0$ ne dit pas que la surface est plane près de $p$. La « selle de singe » $z = x^3 - 3xy^2$ a un point planaire en $0$, et $K < 0$ partout ailleurs.`,
        explanation: String.raw`Avec $h(x, y) = x^3 - 3xy^2$ : $h_{xx} = 6x$, $h_{yy} = -6x$, $h_{xy} = -6y$, donc $h_{xx} h_{yy} - h_{xy}^2 = -36(x^2 + y^2)$. En l'origine, les dérivées premières et secondes de $h$ sont nulles : $L = M = N = 0$, le point est planaire. En tout autre point, $K < 0$. Le signe de $K$ en un seul point où $K = 0$ ne renseigne donc pas sur la forme de la surface au voisinage.`,
      },
    ],
  },
};

export const SURFACES_METHOD: HandwrittenSheet = {
  notion: "surfaces",
  kind: "method",
  content: {
    goal: String.raw`Calculer la première et la seconde forme fondamentale d'une surface paramétrée, en déduire ses courbures (principales, de Gauss, moyenne), puis les exploiter : longueurs et aires, nature des points, existence ou non d'une isométrie locale.`,
    whenToUse: String.raw`L'énoncé donne une surface par un paramétrage $X(u, v)$, comme un graphe $z = h(x, y)$ ou comme une surface de révolution, et demande une longueur, une aire, une courbure, la position de la surface par rapport à son plan tangent, ou si deux surfaces sont localement isométriques.`,
    steps: [
      {
        title: "Paramétrer et vérifier la régularité",
        detail: String.raw`Calculer $X_u$, $X_v$ et $X_u \wedge X_v$, et vérifier que $X_u \wedge X_v \neq 0$ sur le domaine. Poser $\nu = \frac{X_u \wedge X_v}{\|X_u \wedge X_v\|}$ et garder ce choix de normale jusqu'au bout.`,
      },
      {
        title: "Première forme fondamentale",
        detail: String.raw`Calculer $E = \|X_u\|^2$, $F = \langle X_u, X_v \rangle$, $G = \|X_v\|^2$. Contrôle : $EG - F^2 = \|X_u \wedge X_v\|^2$. On en tire les longueurs ($\int \sqrt{E u'^2 + 2F u'v' + G v'^2}\, dt$) et les aires ($\iint \sqrt{EG - F^2}\, du\, dv$, sur un domaine où $X$ est injectif).`,
      },
      {
        title: "Seconde forme fondamentale",
        detail: String.raw`Calculer $X_{uu}$, $X_{uv}$, $X_{vv}$ puis $L = \langle X_{uu}, \nu \rangle$, $M = \langle X_{uv}, \nu \rangle$, $N = \langle X_{vv}, \nu \rangle$. Pour éviter de normaliser trop tôt : $L = \frac{\det(X_u, X_v, X_{uu})}{\sqrt{EG - F^2}}$, et de même pour $M$ et $N$.`,
      },
      {
        title: "Courbures",
        detail: String.raw`$K = \frac{LN - M^2}{EG - F^2}$ et $H = \frac{EN - 2FM + GL}{2(EG - F^2)}$ ; les courbures principales sont les racines de $k^2 - 2Hk + K = 0$. Si $F = M = 0$, ce sont simplement $\frac{L}{E}$ et $\frac{N}{G}$, et les directions principales sont celles de $X_u$ et $X_v$. Pour un graphe $z = h(x, y)$ : $K = \frac{h_{xx} h_{yy} - h_{xy}^2}{(1 + h_x^2 + h_y^2)^2}$.`,
      },
      {
        title: "Interpréter et contrôler",
        detail: String.raw`Le signe de $K$ donne la nature des points : elliptique ($K > 0$, la surface reste localement d'un seul côté de son plan tangent), hyperbolique ($K < 0$, elle le traverse). Pour montrer que deux surfaces ne sont pas localement isométriques, comparer leurs courbures de Gauss (theorema egregium). Quand $F = 0$, recalculer $K$ par la formule intrinsèque en $E$ et $G$ est un bon contrôle.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Prendre $LN - M^2$ pour la courbure de Gauss, ou les valeurs propres de la matrice de $\mathrm{II}$ pour les courbures principales : cela n'est vrai que si la base $(X_u, X_v)$ est orthonormée.`,
        counterexample: String.raw`Sphère de rayon $R$ paramétrée par $X(u, v) = R(\cos u \cos v, \cos u \sin v, \sin u)$, avec $\nu = \frac{X}{R}$ : $E = R^2$, $F = 0$, $G = R^2 \cos^2 u$, $L = -R$, $M = 0$, $N = -R \cos^2 u$. On a $LN - M^2 = R^2 \cos^2 u$, alors que $K = \frac{LN - M^2}{EG - F^2} = \frac{1}{R^2}$.`,
      },
      {
        statement: String.raw`Confondre un point singulier du paramétrage avec un point singulier de la surface.`,
        counterexample: String.raw`Dans le paramétrage précédent, $X_v = R(-\cos u \sin v, \cos u \cos v, 0)$ s'annule pour $u = \pm\frac{\pi}{2}$ : $X$ n'est pas une immersion aux pôles, alors que la sphère y est parfaitement régulière. Il faut changer de paramétrage près de ces points.`,
      },
      {
        statement: String.raw`Croire que $K = 0$ partout signifie « contenue dans un plan », ou que deux surfaces localement isométriques ont la même courbure moyenne.`,
        counterexample: String.raw`Le cylindre $x^2 + y^2 = 1$ est localement isométrique au plan et vérifie $K = 0$, mais ses courbures principales sont $0$ et $\pm 1$, et $H = \pm\frac{1}{2}$ alors que $H = 0$ pour le plan.`,
      },
      {
        statement: String.raw`Changer de normale en cours de calcul : $\mathrm{II}$, $H$ et les courbures principales changent de signe avec $\nu$ ; seule $K$ n'en dépend pas.`,
        counterexample: String.raw`Sur la sphère de rayon $R$, $H = -\frac{1}{R}$ pour la normale sortante et $H = +\frac{1}{R}$ pour la normale rentrante.`,
      },
    ],
    workedExample: {
      statement: String.raw`Soit $0 < r < R$. Le tore de révolution $T$ est l'image de
$$X(u, v) = \big( (R + r\cos u)\cos v,\ (R + r\cos u)\sin v,\ r\sin u \big), \qquad (u, v) \in \mathbb{R}^2 ;$$
on admet que c'est une surface, dont $X$ est un paramétrage local au voisinage de chaque point de $\mathbb{R}^2$.

1. Calculer la première forme fondamentale et l'aire de $T$.
2. Calculer la seconde forme fondamentale, les courbures principales, $K$ et $H$. Préciser la nature des points de $T$.
3. Calculer $\iint_T K\, dA$.
4. Existe-t-il un ouvert non vide de $T$ isométrique à un ouvert du plan ?`,
      solution: String.raw`Notons $\rho = R + r\cos u$ ; comme $r < R$, on a $\rho \ge R - r > 0$.

**1.** On a
$$X_u = (-r\sin u\cos v,\ -r\sin u\sin v,\ r\cos u), \qquad X_v = (-\rho\sin v,\ \rho\cos v,\ 0).$$
Donc $E = r^2\sin^2 u + r^2\cos^2 u = r^2$, $F = r\rho\sin u\cos v\sin v - r\rho\sin u\sin v\cos v = 0$ et $G = \rho^2$. Ainsi $\sqrt{EG - F^2} = r\rho > 0$ : $X$ est bien une immersion.

La restriction de $X$ à $]0, 2\pi[^2$ est injective (le point $X(u, v)$ détermine $\rho = \sqrt{x^2 + y^2}$, donc $\cos u$, puis $\sin u = z / r$, puis $\cos v$ et $\sin v$), et son image est $T$ privé de deux cercles, d'aire nulle. Donc
$$\mathrm{Aire}(T) = \int_0^{2\pi}\!\!\int_0^{2\pi} r(R + r\cos u)\, du\, dv = 2\pi \cdot 2\pi r R = 4\pi^2 r R.$$

**2.** Le produit vectoriel vaut
$$X_u \wedge X_v = (-r\rho\cos u\cos v,\ -r\rho\cos u\sin v,\ -r\rho\sin u),$$
de norme $r\rho$, d'où $\nu = -(\cos u\cos v,\ \cos u\sin v,\ \sin u)$. Les dérivées secondes sont
$$X_{uu} = (-r\cos u\cos v,\ -r\cos u\sin v,\ -r\sin u), \quad X_{uv} = (r\sin u\sin v,\ -r\sin u\cos v,\ 0), \quad X_{vv} = (-\rho\cos v,\ -\rho\sin v,\ 0).$$
On en déduit
$$L = r(\cos^2 u\cos^2 v + \cos^2 u\sin^2 v + \sin^2 u) = r, \qquad M = -r\sin u\cos u\,(\sin v\cos v - \cos v\sin v) = 0, \qquad N = \rho\cos u.$$
Comme $F = M = 0$, les courbures principales sont
$$\frac{L}{E} = \frac{1}{r} \qquad \text{et} \qquad \frac{N}{G} = \frac{\cos u}{R + r\cos u},$$
et
$$K = \frac{\cos u}{r(R + r\cos u)}, \qquad H = \frac{1}{2}\Big( \frac{1}{r} + \frac{\cos u}{R + r\cos u} \Big) = \frac{R + 2r\cos u}{2r(R + r\cos u)}.$$
Le signe de $K$ est celui de $\cos u$ : les points de la partie extérieure du tore ($\cos u > 0$) sont elliptiques, ceux de la partie intérieure ($\cos u < 0$) sont hyperboliques, et ceux des deux cercles $u \equiv \pm\frac{\pi}{2} \pmod{2\pi}$ (le haut et le bas du tore) sont paraboliques, car $K = 0$ mais la courbure principale $\frac{1}{r}$ n'est pas nulle.

Contrôle par la formule intrinsèque ($F = 0$, $E_v = 0$) : $G_u = -2r\rho\sin u$ et $\sqrt{EG} = r\rho$, donc $\frac{G_u}{\sqrt{EG}} = -2\sin u$ et $K = -\frac{1}{2r\rho} \cdot (-2\cos u) = \frac{\cos u}{r\rho}$. On retrouve bien la même valeur.

**3.** Avec $dA = \sqrt{EG - F^2}\, du\, dv = r\rho\, du\, dv$ et le paramétrage injectif de la question 1,
$$\iint_T K\, dA = \int_0^{2\pi}\!\!\int_0^{2\pi} \frac{\cos u}{r\rho}\, r\rho\, du\, dv = 2\pi \int_0^{2\pi} \cos u\, du = 0.$$
La courbure positive de la partie extérieure compense exactement la courbure négative de la partie intérieure. (C'est un cas particulier de la formule de Gauss-Bonnet.)

**4.** Non. Soit $\Omega$ un ouvert non vide de $T$. L'ensemble des points où $K = 0$ est la réunion de deux cercles, d'intérieur vide dans $T$ : $\Omega$ contient donc un point $p$ où $K(p) \neq 0$. S'il existait une isométrie de $\Omega$ sur un ouvert du plan, le theorema egregium donnerait $K = 0$ sur $\Omega$, puisque la courbure de Gauss du plan est nulle : contradiction.`,
    },
  },
};
