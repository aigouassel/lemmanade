import type { HandwrittenSheet } from "./define.ts";

export const DIFFERENTIAL_FORMS_COURSE: HandwrittenSheet = {
  notion: "differential-forms",
  kind: "course",
  content: {
    intro: String.raw`Une forme différentielle de degré $k$ est ce que l'on intègre sur un objet orienté de dimension $k$ : une courbe, une surface, un domaine. La différentielle extérieure $d$ et la formule de Stokes $\int_M d\omega = \int_{\partial M} \omega$ réunissent en un seul énoncé le théorème fondamental de l'analyse, la formule de Green-Riemann et les formules du rotationnel et de la divergence.`,
    definitions: [
      {
        term: String.raw`Forme différentielle de degré $k$, produit extérieur`,
        statement: String.raw`Soit $U$ un ouvert de $\mathbb{R}^n$. Une **forme différentielle de degré $k$** (ou $k$-forme) sur $U$ est une application $C^\infty$ de $U$ dans l'espace des formes $k$-linéaires alternées sur $\mathbb{R}^n$. Elle s'écrit de façon unique
$$\omega = \sum_{i_1 < \dots < i_k} a_{i_1 \dots i_k}\, dx_{i_1} \wedge \dots \wedge dx_{i_k}, \qquad a_{i_1 \dots i_k} \in C^\infty(U),$$
où $dx_i$ est la $i$-ième forme coordonnée. Une $0$-forme est une fonction ; il n'y a pas de forme non nulle de degré $k > n$. Le **produit extérieur** $\wedge$ est bilinéaire, associatif, et vérifie $dx_i \wedge dx_j = -\, dx_j \wedge dx_i$, donc $dx_i \wedge dx_i = 0$ ; pour $\alpha$ de degré $k$ et $\beta$ de degré $l$, $\alpha \wedge \beta = (-1)^{kl}\, \beta \wedge \alpha$.`,
      },
      {
        term: "Différentielle extérieure, formes fermées et exactes",
        statement: String.raw`La **différentielle extérieure** de $\omega = \sum_I a_I\, dx_I$ (où $dx_I = dx_{i_1} \wedge \dots \wedge dx_{i_k}$) est la $(k+1)$-forme
$$d\omega = \sum_I da_I \wedge dx_I, \qquad da_I = \sum_{j=1}^n \frac{\partial a_I}{\partial x_j}\, dx_j.$$
Pour une fonction $f$, $df$ est la différentielle usuelle. La forme $\omega$ est **fermée** si $d\omega = 0$, et **exacte** s'il existe une $(k-1)$-forme $\eta$ sur $U$ telle que $\omega = d\eta$ ($\eta$ est alors une primitive de $\omega$).`,
      },
      {
        term: "Image réciproque",
        statement: String.raw`Soit $\varphi = (\varphi_1, \dots, \varphi_n) : V \to U$ de classe $C^\infty$, avec $V$ ouvert de $\mathbb{R}^m$. L'**image réciproque** de $\omega = \sum_I a_I\, dx_{i_1} \wedge \dots \wedge dx_{i_k}$ est la $k$-forme sur $V$
$$\varphi^*\omega = \sum_I (a_I \circ \varphi)\, d\varphi_{i_1} \wedge \dots \wedge d\varphi_{i_k}.$$
Autrement dit, on remplace $x_i$ par $\varphi_i(u)$ et $dx_i$ par $d\varphi_i$. Si $m = n$, on obtient $\varphi^*(f\, dx_1 \wedge \dots \wedge dx_n) = (f \circ \varphi)\, \det(J_\varphi)\, du_1 \wedge \dots \wedge du_n$.`,
      },
      {
        term: "Intégrale d'une forme",
        statement: String.raw`Si $D \subset \mathbb{R}^k$ est mesurable et $g$ intégrable sur $D$, on pose $\int_D g\, du_1 \wedge \dots \wedge du_k = \int_D g(u)\, du_1 \cdots du_k$. Si $M$ est une sous-variété **orientée** de dimension $k$ de $U$, paramétrée, à un ensemble négligeable près, par $\varphi : D \to M$ injective, $C^\infty$ et compatible avec l'orientation, l'intégrale d'une $k$-forme $\omega$ sur $M$ est
$$\int_M \omega = \int_D \varphi^*\omega.$$
Pour $k = 1$, on retrouve l'intégrale curviligne : $\int_\gamma \sum_i a_i\, dx_i = \int_a^b \sum_i a_i(\gamma(t))\, \gamma_i'(t)\, dt$.`,
      },
    ],
    theorems: [
      {
        name: "Règles de calcul",
        statement: String.raw`Pour toutes formes $\alpha$ (de degré $k$) et $\beta$ sur $U$, et toute application $\varphi : V \to U$ de classe $C^\infty$ :
$$d(d\alpha) = 0, \qquad d(\alpha \wedge \beta) = d\alpha \wedge \beta + (-1)^k\, \alpha \wedge d\beta,$$
$$\varphi^*(\alpha \wedge \beta) = \varphi^*\alpha \wedge \varphi^*\beta, \qquad \varphi^*(d\alpha) = d(\varphi^*\alpha).$$
En particulier, toute forme exacte est fermée.`,
        proofIdea: String.raw`Pour une fonction $f$, $d(df) = \sum_{i, j} \frac{\partial^2 f}{\partial x_i \partial x_j}\, dx_i \wedge dx_j$ : par le théorème de Schwarz, le coefficient est symétrique en $(i, j)$ alors que $dx_i \wedge dx_j$ est antisymétrique, donc la somme est nulle. La règle de Leibniz se vérifie sur $\alpha = a\, dx_I$, $\beta = b\, dx_J$, le signe venant du passage de $db$ à travers $dx_I$ ; elle donne $d \circ d = 0$ en tout degré. Pour une fonction, $\varphi^*(df) = d(f \circ \varphi)$ est la règle de dérivation des fonctions composées ; le cas général s'en déduit avec la règle de Leibniz et $d(d\varphi_i) = 0$.`,
      },
      {
        name: "Indépendance du paramétrage",
        statement: String.raw`Soit $\psi : D' \to D$ un $C^1$-difféomorphisme entre ouverts de $\mathbb{R}^k$ et $\omega$ une $k$-forme intégrable sur $D$. Si $\det J_\psi > 0$ sur $D'$, alors $\int_{D'} \psi^*\omega = \int_D \omega$ ; si $\det J_\psi < 0$ sur $D'$, alors $\int_{D'} \psi^*\omega = -\int_D \omega$. L'intégrale d'une forme sur une sous-variété orientée ne dépend donc pas du paramétrage compatible avec l'orientation, et change de signe quand on renverse l'orientation.`,
        proofIdea: String.raw`Si $\omega = g\, du_1 \wedge \dots \wedge du_k$, alors $\psi^*\omega = (g \circ \psi)\, \det(J_\psi)\, dv_1 \wedge \dots \wedge dv_k$. La formule de changement de variables fait apparaître $|\det J_\psi|$ : les deux expressions coïncident si le jacobien est positif, et sont opposées s'il est négatif.`,
      },
      {
        name: "Lemme de Poincaré",
        statement: String.raw`Soit $U$ un ouvert **étoilé** de $\mathbb{R}^n$ et $k \ge 1$. Toute $k$-forme fermée sur $U$ est exacte.`,
        proofIdea: String.raw`Supposons $U$ étoilé par rapport à $0$. Pour $\omega = \sum_i a_i\, dx_i$ fermée, c'est-à-dire $\frac{\partial a_i}{\partial x_j} = \frac{\partial a_j}{\partial x_i}$, on pose $f(x) = \int_0^1 \sum_i a_i(tx)\, x_i\, dt$ (l'intégrale de $\omega$ le long du segment $[0, x]$). En dérivant sous l'intégrale et en utilisant la fermeture, $\frac{\partial f}{\partial x_j}(x) = \int_0^1 \frac{d}{dt}\big(t\, a_j(tx)\big)\, dt = a_j(x)$, donc $df = \omega$. En degré quelconque, la même intégration le long des rayons définit un opérateur $K$ qui vérifie $dK\omega + K d\omega = \omega$ : si $d\omega = 0$, alors $\omega = d(K\omega)$.`,
      },
      {
        name: "Formule de Stokes",
        statement: String.raw`Soit $M$ une sous-variété à bord de $\mathbb{R}^n$, **compacte**, **orientée**, de dimension $k \ge 1$ et de classe $C^\infty$, dont le bord $\partial M$ est muni de l'orientation induite (une base $(v_2, \dots, v_k)$ de $T_x \partial M$ est directe si $(\nu, v_2, \dots, v_k)$ est directe dans $T_x M$, où $\nu$ est un vecteur sortant). Pour toute $(k-1)$-forme $\omega$ définie sur un ouvert contenant $M$,
$$\int_M d\omega = \int_{\partial M} \omega.$$
En particulier, si $\partial M = \emptyset$, alors $\int_M d\omega = 0$.`,
        proofIdea: String.raw`Une partition de l'unité ramène au cas où $\omega$ est à support dans une carte, c'est-à-dire à une $(k-1)$-forme à support compact dans le demi-espace $\{u_1 \le 0\}$ de $\mathbb{R}^k$. Pour le terme $a\, du_2 \wedge \dots \wedge du_k$, le théorème de Fubini et le théorème fondamental de l'analyse donnent $\int_{u_1 \le 0} \frac{\partial a}{\partial u_1}\, du = \int_{\mathbb{R}^{k-1}} a(0, u_2, \dots, u_k)\, du_2 \cdots du_k$, qui est l'intégrale sur le bord ; les autres termes ont une intégrale de $d\omega$ nulle (on intègre une dérivée d'une fonction à support compact sur $\mathbb{R}$) et une restriction au bord nulle (car $du_1 = 0$ sur le bord).`,
      },
      {
        name: "Cas du plan : formule de Green-Riemann",
        statement: String.raw`Soit $K$ un compact de $\mathbb{R}^2$, adhérence de son intérieur, dont le bord est une réunion finie de courbes fermées simples deux à deux disjointes, de classe $C^1$ par morceaux, orientées de façon à laisser $K$ à gauche. Si $P$ et $Q$ sont de classe $C^1$ sur un ouvert contenant $K$, alors
$$\int_{\partial K} P\, dx + Q\, dy = \iint_K \Big( \frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} \Big)\, dx\, dy.$$`,
        proofIdea: String.raw`C'est la formule de Stokes pour $\omega = P\, dx + Q\, dy$, puisque $d\omega = \big( \frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} \big)\, dx \wedge dy$. Directement : sur un domaine $\{a \le x \le b,\ g(x) \le y \le h(x)\}$, on a $\iint_K -\frac{\partial P}{\partial y} = \int_a^b \big( P(x, g(x)) - P(x, h(x)) \big)\, dx = \int_{\partial K} P\, dx$ (le graphe de $g$ est parcouru de gauche à droite, celui de $h$ de droite à gauche, et $dx = 0$ sur les côtés verticaux). On fait de même pour $Q$, puis on découpe un domaine général en domaines de ce type : les intégrales sur les coupures se compensent.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Aire par une intégrale curviligne : l'ellipse.`,
        explanation: String.raw`Pour $\omega = x\, dy - y\, dx$, $d\omega = dx \wedge dy - dy \wedge dx = 2\, dx \wedge dy$, donc $\mathrm{Aire}(K) = \frac{1}{2} \int_{\partial K} x\, dy - y\, dx$. Pour l'ellipse pleine $\frac{x^2}{a^2} + \frac{y^2}{b^2} \le 1$, le bord est paramétré dans le sens direct par $(a \cos t, b \sin t)$, $t \in [0, 2\pi]$ : $x\, dy - y\, dx = ab(\cos^2 t + \sin^2 t)\, dt = ab\, dt$, d'où l'aire $\frac{1}{2} \cdot 2\pi ab = \pi ab$.`,
      },
      {
        statement: String.raw`Fermée mais pas exacte : $\omega = \dfrac{x\, dy - y\, dx}{x^2 + y^2}$ sur $\mathbb{R}^2 \setminus \{0\}$.`,
        explanation: String.raw`Avec $P = \frac{-y}{x^2 + y^2}$ et $Q = \frac{x}{x^2 + y^2}$, on trouve $\frac{\partial Q}{\partial x} = \frac{y^2 - x^2}{(x^2 + y^2)^2} = \frac{\partial P}{\partial y}$ : $\omega$ est fermée. Sur le cercle unité paramétré par $(\cos t, \sin t)$, $\omega$ devient $dt$, donc $\int_{C} \omega = 2\pi$. Or l'intégrale d'une forme exacte $df$ sur une courbe fermée vaut $f(\gamma(b)) - f(\gamma(a)) = 0$ : $\omega$ n'est pas exacte. Le lemme de Poincaré ne s'applique pas, car $\mathbb{R}^2 \setminus \{0\}$ n'est pas étoilé. Sur l'ouvert étoilé $\mathbb{R}^2 \setminus (]-\infty, 0] \times \{0\})$, en revanche, $\omega = d\theta$ où $\theta$ est l'argument principal.`,
      },
      {
        statement: String.raw`Dans $\mathbb{R}^3$ : gradient, rotationnel, divergence.`,
        explanation: String.raw`À un champ $F = (P, Q, R)$ on associe la $1$-forme $\omega_F = P\, dx + Q\, dy + R\, dz$ (circulation) et la $2$-forme $\Phi_F = P\, dy \wedge dz + Q\, dz \wedge dx + R\, dx \wedge dy$ (flux). Alors $df = \omega_{\nabla f}$, $d\omega_F = \Phi_{\operatorname{rot} F}$ et $d\Phi_F = (\operatorname{div} F)\, dx \wedge dy \wedge dz$. La relation $d \circ d = 0$ redonne $\operatorname{rot}(\nabla f) = 0$ et $\operatorname{div}(\operatorname{rot} F) = 0$, et la formule de Stokes redonne la formule du rotationnel (pour une surface à bord) et la formule d'Ostrogradski $\int_{\partial K} \Phi_F = \iiint_K \operatorname{div} F$.`,
      },
    ],
  },
};

export const DIFFERENTIAL_FORMS_METHOD: HandwrittenSheet = {
  notion: "differential-forms",
  kind: "method",
  content: {
    goal: String.raw`Calculer une différentielle extérieure, décider si une forme fermée est exacte, et calculer l'intégrale d'une forme sur une courbe, une surface ou un bord, directement ou par la formule de Stokes.`,
    whenToUse: String.raw`L'énoncé demande une intégrale curviligne ou de surface (circulation, flux, aire), une primitive d'une forme, ou de montrer qu'une forme n'est pas exacte ; ou bien une intégrale sur un bord est pénible à paramétrer alors que $d\omega$ est simple (ou l'inverse).`,
    steps: [
      {
        title: String.raw`Calculer $d\omega$`,
        detail: String.raw`Différentier chaque coefficient, puis développer en utilisant $dx_i \wedge dx_i = 0$ et $dx_j \wedge dx_i = -\, dx_i \wedge dx_j$ pour tout ramener aux monômes ordonnés. À retenir : $d(P\, dx + Q\, dy) = \big( \frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} \big)\, dx \wedge dy$ et $d(P\, dy \wedge dz + Q\, dz \wedge dx + R\, dx \wedge dy) = \big( \frac{\partial P}{\partial x} + \frac{\partial Q}{\partial y} + \frac{\partial R}{\partial z} \big)\, dx \wedge dy \wedge dz$.`,
      },
      {
        title: "Fermée, puis exacte ?",
        detail: String.raw`Si $d\omega \neq 0$, la forme n'est pas exacte. Si $d\omega = 0$ et que le domaine est étoilé, elle est exacte (lemme de Poincaré) : pour une $1$-forme, on trouve $f$ en intégrant $\frac{\partial f}{\partial x} = P$ puis en ajustant la « constante » qui dépend des autres variables. Si le domaine n'est pas étoilé, on ne peut pas conclure ainsi : pour montrer la non-exactitude, exhiber une sous-variété compacte **sans bord** (courbe fermée, sphère) sur laquelle l'intégrale de $\omega$ n'est pas nulle.`,
      },
      {
        title: "Intégrer en paramétrant",
        detail: String.raw`Choisir un paramétrage $\varphi : D \to M$ compatible avec l'orientation, remplacer chaque $x_i$ par $\varphi_i$ et chaque $dx_i$ par $d\varphi_i$, développer le produit extérieur, puis intégrer la fonction obtenue sur $D$. Si le paramétrage renverse l'orientation, changer le signe.`,
      },
      {
        title: "Ou intégrer par Stokes",
        detail: String.raw`Vérifier que $M$ est compacte, que $\omega$ est définie (et lisse) sur un voisinage de **tout** $M$, et que le bord est orienté par la normale sortante. Remplacer alors $\int_{\partial M} \omega$ par $\int_M d\omega$, ou l'inverse. Si la forme est fermée, $\int_{\partial M} \omega = 0$ : on peut ainsi remplacer une surface par une autre plus simple qui borde avec elle un domaine où $\omega$ est définie.`,
      },
      {
        title: "Isoler une singularité",
        detail: String.raw`Si $\omega$ n'est pas définie en un point $a$ intérieur au domaine $K$, retirer une petite boule ouverte $B(a, \varepsilon)$ et appliquer Stokes à $K \setminus B(a, \varepsilon)$, dont le bord est $\partial K$ et la sphère $S(a, \varepsilon)$ munie de l'orientation **opposée** à celle de bord de la boule.`,
      },
    ],
    pitfalls: [
      {
        statement: "Conclure « fermée donc exacte » sur un domaine qui n'est pas étoilé.",
        counterexample: String.raw`$\omega = \frac{x\, dy - y\, dx}{x^2 + y^2}$ est fermée sur $\mathbb{R}^2 \setminus \{0\}$, mais son intégrale sur le cercle unité vaut $2\pi \neq 0$ : elle n'est pas exacte.`,
      },
      {
        statement: "Appliquer Stokes à une forme qui n'est pas définie sur tout le domaine.",
        counterexample: String.raw`Pour la même forme $\omega$ et le disque unité $D$ : $d\omega = 0$ sur $D \setminus \{0\}$, et pourtant $\int_{\partial D} \omega = 2\pi$. La formule ne s'applique pas, car $\omega$ ne se prolonge pas en une forme lisse (ni même continue) en $0$.`,
      },
      {
        statement: "Oublier l'orientation, ou l'ordre des facteurs dans un produit extérieur.",
        counterexample: String.raw`Sur le cercle unité, $\int x\, dy = \int_0^{2\pi} \cos^2 t\, dt = \pi$ dans le sens direct (c'est l'aire du disque), mais $-\pi$ dans le sens des aiguilles d'une montre. De même $dy \wedge dx = -\, dx \wedge dy$ : $\int_{[0, 1]^2} dy \wedge dx = -1$ pour l'orientation usuelle du plan.`,
      },
    ],
    workedExample: {
      statement: String.raw`Sur $U = \mathbb{R}^3 \setminus \{0\}$, on pose $r = \sqrt{x^2 + y^2 + z^2}$ et
$$\omega = \frac{x\, dy \wedge dz + y\, dz \wedge dx + z\, dx \wedge dy}{r^3}.$$

1. Montrer que $\omega$ est fermée.
2. Calculer $\int_{S_\varepsilon} \omega$, où $S_\varepsilon$ est la sphère de centre $0$ et de rayon $\varepsilon > 0$, orientée par la normale sortante.
3. La forme $\omega$ est-elle exacte sur $U$ ?
4. Soit $K \subset \mathbb{R}^3$ une sous-variété à bord compacte de dimension $3$, de classe $C^\infty$, telle que $0 \notin \partial K$, le bord étant orienté par la normale sortante. Calculer $\int_{\partial K} \omega$.`,
      solution: String.raw`**1.** On a $\frac{\partial r}{\partial x} = \frac{x}{r}$, donc
$$\frac{\partial}{\partial x}\Big( \frac{x}{r^3} \Big) = \frac{1}{r^3} - \frac{3x^2}{r^5},$$
et de même pour $y$ et $z$. Comme $dy \wedge dz \wedge dx = dz \wedge dx \wedge dy = dx \wedge dy \wedge dz$ (permutations circulaires, donc paires),
$$d\omega = \Big( \frac{3}{r^3} - \frac{3(x^2 + y^2 + z^2)}{r^5} \Big)\, dx \wedge dy \wedge dz = \Big( \frac{3}{r^3} - \frac{3}{r^3} \Big)\, dx \wedge dy \wedge dz = 0.$$

**2.** Posons $\omega_0 = x\, dy \wedge dz + y\, dz \wedge dx + z\, dx \wedge dy$, forme lisse sur $\mathbb{R}^3$ tout entier, avec $d\omega_0 = 3\, dx \wedge dy \wedge dz$. En tout point de $S_\varepsilon$ on a $r = \varepsilon$, donc les restrictions à $S_\varepsilon$ vérifient $\omega = \varepsilon^{-3}\, \omega_0$. La formule de Stokes s'applique à $\omega_0$ sur la boule fermée $B_f(0, \varepsilon)$, de bord $S_\varepsilon$ :
$$\int_{S_\varepsilon} \omega = \frac{1}{\varepsilon^3} \int_{S_\varepsilon} \omega_0 = \frac{1}{\varepsilon^3} \int_{B_f(0, \varepsilon)} 3\, dx\, dy\, dz = \frac{1}{\varepsilon^3} \cdot 3 \cdot \frac{4}{3} \pi \varepsilon^3 = 4\pi.$$
On ne peut pas appliquer Stokes directement à $\omega$ sur la boule : $\omega$ n'est pas définie en $0$ (on trouverait $0$ au lieu de $4\pi$).

**3.** Non. Si $\omega = d\eta$ avec $\eta$ une $1$-forme sur $U$, la formule de Stokes sur la sphère $S_1 \subset U$, compacte, orientée et sans bord, donnerait $\int_{S_1} \omega = \int_{S_1} d\eta = 0$, ce qui contredit la question 2. Il n'y a pas de contradiction avec le lemme de Poincaré : $U$ n'est pas étoilé.

**4.** *Premier cas : $0 \notin K$.* Alors $\omega$ est définie et lisse sur un ouvert contenant $K$ (à savoir $U$), et Stokes donne $\int_{\partial K} \omega = \int_K d\omega = 0$.

*Second cas : $0$ est intérieur à $K$.* On choisit $\varepsilon > 0$ tel que $B_f(0, \varepsilon)$ soit contenue dans l'intérieur de $K$, et on pose $K_\varepsilon = K \setminus B(0, \varepsilon)$ : c'est une sous-variété à bord compacte contenue dans $U$, de bord $\partial K \cup S_\varepsilon$. Sur $S_\varepsilon$, la normale sortante de $K_\varepsilon$ pointe vers $0$ : c'est l'orientation opposée à celle de la question 2. Comme $d\omega = 0$, Stokes donne
$$0 = \int_{K_\varepsilon} d\omega = \int_{\partial K} \omega - \int_{S_\varepsilon} \omega, \qquad \text{donc} \qquad \int_{\partial K} \omega = 4\pi.$$

Conclusion : $\int_{\partial K} \omega$ vaut $4\pi$ si $0$ est intérieur à $K$ et $0$ sinon. C'est le théorème de Gauss : le flux du champ $\frac{(x, y, z)}{r^3}$ à travers une surface fermée ne dépend que de la position de l'origine par rapport à elle.`,
    },
  },
};
