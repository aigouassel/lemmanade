import type { HandwrittenSheet } from "./define.ts";

export const ARGUMENT_PRINCIPLE_COURSE: HandwrittenSheet = {
  notion: "argument-principle",
  kind: "course",
  content: {
    intro: String.raw`L'intégrale de la dérivée logarithmique $f'/f$ le long d'un lacet compte les zéros de $f$ entourés, moins ses pôles, avec multiplicité ; c'est aussi le nombre de tours que fait la courbe image $f \circ \gamma$ autour de $0$. Ce principe permet de dénombrer et de localiser des zéros sans les calculer, et il est à la source du théorème de Rouché et du théorème de l'application ouverte.`,
    definitions: [
      {
        term: "Fonction méromorphe, ordre d'un zéro ou d'un pôle",
        statement: String.raw`Une fonction $f$ est **méromorphe** sur un ouvert $U$ s'il existe une partie $P \subset U$ sans point d'accumulation dans $U$ telle que $f$ soit holomorphe sur $U \setminus P$ et que chaque point de $P$ soit un pôle de $f$. Si $f$ est méromorphe et non identiquement nulle au voisinage de $a$, il existe un unique $m \in \mathbb{Z}$ et une fonction $g$ holomorphe au voisinage de $a$, avec $g(a) \neq 0$, tels que
$$f(z) = (z - a)^m g(z).$$
Cet entier est la **valuation** $v_a(f)$ : si $m > 0$, $a$ est un zéro d'ordre (ou de multiplicité) $m$ ; si $m < 0$, $a$ est un pôle d'ordre $-m$.`,
      },
      {
        term: "Dérivée logarithmique",
        statement: String.raw`La **dérivée logarithmique** d'une fonction méromorphe $f$ non identiquement nulle est $\dfrac{f'}{f}$. Elle transforme les produits en sommes : $\dfrac{(fg)'}{fg} = \dfrac{f'}{f} + \dfrac{g'}{g}$, et $\dfrac{(f^k)'}{f^k} = k\,\dfrac{f'}{f}$ pour $k \in \mathbb{Z}$.`,
      },
      {
        term: "Variation de l'argument le long d'un chemin",
        statement: String.raw`Soit $\sigma : [\alpha, \beta] \to \mathbb{C}^*$ un chemin ne passant pas par $0$. Il existe une fonction continue $\theta : [\alpha, \beta] \to \mathbb{R}$ telle que $\sigma(t) = |\sigma(t)|\,e^{i\theta(t)}$ pour tout $t$ (une **détermination continue de l'argument** le long de $\sigma$), unique à l'addition près d'un multiple constant de $2\pi$. La **variation de l'argument** le long de $\sigma$ est $\Delta_\sigma \arg = \theta(\beta) - \theta(\alpha)$ ; elle ne dépend pas du choix de $\theta$ et s'ajoute quand on met des chemins bout à bout. Si $\sigma$ est un lacet,
$$\Delta_\sigma \arg = 2\pi\,\mathrm{Ind}_\sigma(0).$$`,
      },
    ],
    theorems: [
      {
        name: "Résidu de la dérivée logarithmique",
        statement: String.raw`Soit $f$ méromorphe et non identiquement nulle au voisinage de $a$, de valuation $m = v_a(f) \in \mathbb{Z}$. Alors $\dfrac{f'}{f}$ est holomorphe en $a$ si $m = 0$, et a un pôle simple en $a$ si $m \neq 0$ ; dans tous les cas
$$\mathrm{Res}\left(\frac{f'}{f}, a\right) = v_a(f).$$`,
        proofIdea: String.raw`Écrire $f(z) = (z - a)^m g(z)$ avec $g$ holomorphe et $g(a) \neq 0$. Alors $f'(z) = m(z - a)^{m-1} g(z) + (z - a)^m g'(z)$, donc
$$\frac{f'(z)}{f(z)} = \frac{m}{z - a} + \frac{g'(z)}{g(z)},$$
et $g'/g$ est holomorphe au voisinage de $a$ puisque $g$ ne s'y annule pas.`,
      },
      {
        name: "Principe de l'argument",
        statement: String.raw`Soit $U$ un ouvert étoilé et $f$ une fonction méromorphe sur $U$ n'ayant dans $U$ qu'un nombre fini de zéros $a_1, \dots, a_p$ et de pôles $b_1, \dots, b_q$. Soit $\gamma$ un lacet de $U$ ne passant par aucun zéro ni pôle de $f$. Alors
$$\frac{1}{2i\pi}\int_\gamma \frac{f'(z)}{f(z)}\,dz = \sum_{j=1}^{p} \mathrm{Ind}_\gamma(a_j)\,v_{a_j}(f) - \sum_{k=1}^{q} \mathrm{Ind}_\gamma(b_k)\,\big|v_{b_k}(f)\big|.$$
Cas usuel : si $f$ est méromorphe sur un ouvert contenant le disque fermé $\overline{D}(z_0, r)$, sans zéro ni pôle sur le cercle $|z - z_0| = r$, alors
$$\frac{1}{2i\pi}\int_{|z - z_0| = r} \frac{f'(z)}{f(z)}\,dz = Z - P,$$
où $Z$ et $P$ sont les nombres de zéros et de pôles de $f$ dans le disque ouvert, comptés avec multiplicité.`,
        proofIdea: String.raw`$f'/f$ est holomorphe sur $U$ privé de l'ensemble fini des zéros et des pôles de $f$ : on lui applique le théorème des résidus, et le résultat précédent donne ses résidus, $v_{a_j}(f) > 0$ en un zéro et $v_{b_k}(f) < 0$ en un pôle. Pour le disque : $\overline{D}(z_0, r)$ est compact et $f$ n'est pas identiquement nulle, donc il ne contient qu'un nombre fini de zéros et de pôles ; on se place sur un disque ouvert un peu plus grand, étoilé, qui n'en contient pas d'autres, et l'indice du cercle vaut $1$ aux points du disque ouvert.`,
      },
      {
        name: "Interprétation géométrique",
        statement: String.raw`Sous les mêmes hypothèses, $f \circ \gamma$ est un lacet de $\mathbb{C}^*$ et
$$\frac{1}{2i\pi}\int_\gamma \frac{f'(z)}{f(z)}\,dz = \mathrm{Ind}_{f \circ \gamma}(0) = \frac{1}{2\pi}\,\Delta_{f \circ \gamma} \arg.$$
Dans le cas du disque : quand $z$ parcourt le cercle une fois dans le sens direct, $f(z)$ fait $Z - P$ tours autour de $0$.`,
        proofIdea: String.raw`C'est un changement de variable. Si $\gamma$ est définie sur $[\alpha, \beta]$, le lacet $\sigma = f \circ \gamma$ est $C^1$ par morceaux, de dérivée $\sigma'(t) = f'(\gamma(t))\,\gamma'(t)$, donc
$$\int_{\sigma} \frac{dw}{w} = \int_\alpha^\beta \frac{f'(\gamma(t))\,\gamma'(t)}{f(\gamma(t))}\,dt = \int_\gamma \frac{f'(z)}{f(z)}\,dz.$$`,
      },
      {
        name: "Principe de l'argument généralisé",
        statement: String.raw`Sous les hypothèses du principe de l'argument, soit de plus $h$ holomorphe sur $U$. Alors
$$\frac{1}{2i\pi}\int_\gamma h(z)\,\frac{f'(z)}{f(z)}\,dz = \sum_{j=1}^{p} \mathrm{Ind}_\gamma(a_j)\,v_{a_j}(f)\,h(a_j) - \sum_{k=1}^{q} \mathrm{Ind}_\gamma(b_k)\,\big|v_{b_k}(f)\big|\,h(b_k).$$
Par exemple, avec $h(z) = z$ et $f$ holomorphe, l'intégrale sur un cercle donne la somme des zéros de $f$ dans le disque, répétés selon leur multiplicité.`,
        proofIdea: String.raw`Au voisinage d'un zéro ou d'un pôle $a$, $h(z)\dfrac{f'(z)}{f(z)} = \dfrac{v_a(f)\,h(z)}{z - a} + h(z)\dfrac{g'(z)}{g(z)}$ : le résidu en $a$ vaut $v_a(f)\,h(a)$ (la singularité est effaçable si $h(a) = 0$, et la formule reste vraie). On conclut par le théorème des résidus.`,
      },
      {
        name: "Stabilité du nombre de solutions",
        statement: String.raw`Soit $f$ holomorphe sur un ouvert contenant le disque fermé $\overline{D}(z_0, r)$, $C$ le cercle $|z - z_0| = r$ et $w_0 \in \mathbb{C} \setminus f(C)$. Posons $\delta = \min_{z \in C} |f(z) - w_0| > 0$. Pour tout $w$ tel que $|w - w_0| < \delta$, l'équation $f(z) = w$ a dans $D(z_0, r)$ autant de solutions, comptées avec multiplicité, que l'équation $f(z) = w_0$.`,
        proofIdea: String.raw`Pour $|w - w_0| < \delta$ et $z \in C$, $|f(z) - w| \ge \delta - |w - w_0| > 0$ : le principe de l'argument s'applique à $f - w$, dont le nombre de zéros dans le disque est
$$N(w) = \frac{1}{2i\pi}\int_C \frac{f'(z)}{f(z) - w}\,dz.$$
L'intégrande est continu en $(z, w)$ sur $C \times D(w_0, \delta)$, donc $N$ est continue sur $D(w_0, \delta)$ ; à valeurs entières sur un connexe, elle est constante. C'est l'argument central du théorème de l'application ouverte.`,
      },
    ],
    examples: [
      {
        statement: String.raw`$f(z) = z^n$ ($n \ge 1$) sur le cercle unité.`,
        explanation: String.raw`$\dfrac{f'(z)}{f(z)} = \dfrac{n}{z}$, donc $\dfrac{1}{2i\pi}\displaystyle\int_{|z| = 1} \frac{f'(z)}{f(z)}\,dz = n$ : un seul zéro, mais de multiplicité $n$. Géométriquement, $f(e^{it}) = e^{int}$ fait $n$ tours autour de $0$ quand $t$ décrit $[0, 2\pi]$.`,
      },
      {
        statement: String.raw`$f(z) = \dfrac{(z - 1)^3}{z(z - 3)}$ sur le cercle $|z| = 2$.`,
        explanation: String.raw`Dans le disque $|z| < 2$, $f$ a un zéro triple en $1$ et un pôle simple en $0$ ; le pôle $3$ est à l'extérieur. Donc $Z - P = 3 - 1 = 2$ et $\displaystyle\int_{|z| = 2} \frac{f'(z)}{f(z)}\,dz = 4i\pi$. On le retrouve directement : $\dfrac{f'}{f} = \dfrac{3}{z - 1} - \dfrac{1}{z} - \dfrac{1}{z - 3}$, et seuls les deux premiers termes ont un pôle dans le disque.`,
      },
      {
        statement: String.raw`Cas limite : un zéro sur le lacet. $f(z) = z - 1$ sur le cercle unité.`,
        explanation: String.raw`$\dfrac{f'}{f} = \dfrac{1}{z - 1}$ n'est pas intégrable sur le cercle : avec $z = e^{it}$, $|e^{it} - 1| = 2\left|\sin\frac{t}{2}\right|$, équivalent à $|t|$ en $0$, et $\dfrac{1}{|t|}$ n'est pas intégrable en $0$. De même, la courbe image passe par $0$ et son indice en $0$ n'est pas défini. L'hypothèse « ni zéro ni pôle sur $\gamma^*$ » est indispensable.`,
      },
      {
        statement: String.raw`Contre-exemple sans holomorphie : $f(z) = \bar{z}$ sur le cercle unité.`,
        explanation: String.raw`$f$ s'annule une seule fois dans le disque, en $0$, mais $f(e^{it}) = e^{-it}$ fait $-1$ tour autour de $0$. Pour une fonction holomorphe, le nombre de tours de la courbe image vaut $Z \ge 0$ : il ne peut pas être négatif. L'égalité entre nombre de tours et nombre de zéros est propre aux fonctions holomorphes.`,
      },
    ],
  },
};

export const ARGUMENT_PRINCIPLE_METHOD: HandwrittenSheet = {
  notion: "argument-principle",
  kind: "method",
  content: {
    goal: String.raw`Compter les zéros d'une fonction holomorphe dans un domaine (disque, demi-plan, quadrant) en suivant l'argument de $f(z)$ le long du bord, ou calculer une intégrale de la forme $\displaystyle\int_\gamma h\,\frac{f'}{f}$ à partir des zéros et des pôles de $f$.`,
    whenToUse: String.raw`On demande le nombre de zéros d'un polynôme ou d'une fonction holomorphe dans une région dont le bord n'est pas un cercle adapté au théorème de Rouché (quadrant, demi-plan, secteur) ; ou l'intégrande est une dérivée logarithmique ; ou l'on veut une somme portant sur les zéros de $f$.`,
    steps: [
      {
        title: "Choisir le lacet et vérifier qu'il évite zéros et pôles",
        detail: String.raw`Prendre pour $\gamma$ le bord du domaine, parcouru une fois dans le sens direct (pour un domaine non borné, le tronquer par un arc de cercle de grand rayon $R$). Montrer que $f$ ne s'annule pas sur $\gamma^*$ : souvent, sur un axe, la partie réelle ou la partie imaginaire de $f$ garde un signe strict.`,
      },
      {
        title: "Si les zéros et les pôles sont connus : appliquer la formule",
        detail: String.raw`$\dfrac{1}{2i\pi}\displaystyle\int_\gamma \frac{f'}{f} = Z - P$, chaque zéro et chaque pôle entouré étant compté avec son ordre ; avec un poids holomorphe $h$, chaque zéro $a$ contribue pour $v_a(f)\,h(a)$ et chaque pôle $b$ pour $-|v_b(f)|\,h(b)$.`,
      },
      {
        title: "Sinon : suivre l'argument morceau par morceau",
        detail: String.raw`Découper $\gamma$ en morceaux et calculer la variation de l'argument de $f$ sur chacun. Si $f$ reste réelle de signe constant sur un morceau, la variation est $0$. Si $f$ reste dans le demi-plan $\mathrm{Re} > 0$, l'argument principal $\mathrm{Arg}$ y est continu et la variation vaut $\mathrm{Arg}(f(\text{fin})) - \mathrm{Arg}(f(\text{début}))$.`,
      },
      {
        title: "Sur un grand arc : factoriser le terme dominant",
        detail: String.raw`Pour un polynôme de degré $n$ de coefficient dominant $1$, écrire $P(z) = z^n(1 + \varepsilon(z))$ avec $|\varepsilon(z)| < 1$ pour $|z| = R$ assez grand. Sur l'arc $z = Re^{i\theta}$, $\theta \mapsto n\theta + \mathrm{Arg}(1 + \varepsilon(Re^{i\theta}))$ est une détermination continue de l'argument : la variation vaut $n$ fois l'ouverture de l'arc, plus une correction donnée par les extrémités.`,
      },
      {
        title: "Additionner et conclure",
        detail: String.raw`La somme des variations, divisée par $2\pi$, est un entier : c'est $Z$ si $f$ est holomorphe, $Z - P$ sinon. Vérifier la cohérence (les arguments doivent se raccorder aux jonctions modulo $2\pi$), puis faire tendre $R$ vers $+\infty$ si le domaine est non borné.`,
      },
    ],
    pitfalls: [
      {
        statement: "Oublier les multiplicités : la formule compte les zéros avec leur ordre, pas les zéros distincts.",
        counterexample: String.raw`Pour $f(z) = z^2$ sur le cercle unité, $\dfrac{1}{2i\pi}\displaystyle\int \frac{f'}{f} = 2$ alors que $f$ n'a qu'un zéro dans le disque.`,
      },
      {
        statement: String.raw`Oublier les pôles : l'intégrale donne $Z - P$, et une valeur nulle ne signifie pas « aucun zéro ».`,
        counterexample: String.raw`$f(z) = \dfrac{2z - 1}{z}$ a un zéro simple en $\frac{1}{2}$ et un pôle simple en $0$ : sur le cercle unité, $Z - P = 1 - 1 = 0$, bien que $f$ s'annule dans le disque.`,
      },
      {
        statement: "Mesurer la variation avec l'argument principal au lieu d'une détermination continue.",
        counterexample: String.raw`Pour $f(z) = z^2$ sur le cercle unité, $f(e^{it}) = e^{2it}$ vaut $1$ en $t = 0$ et en $t = 2\pi$ : la différence des arguments principaux aux extrémités est $0$. La détermination continue $t \mapsto 2t$ varie, elle, de $4\pi$, ce qui donne bien $2$ zéros.`,
      },
      {
        statement: String.raw`Se tromper d'orientation ou d'indice : parcouru dans le sens indirect, le lacet donne $-(Z - P)$, et un zéro extérieur au lacet (indice $0$) ne compte pas.`,
      },
    ],
    workedExample: {
      statement: String.raw`Combien de zéros le polynôme $P(z) = z^4 + z + 1$ a-t-il dans le quadrant ouvert $Q = \{z \in \mathbb{C} : \mathrm{Re}\,z > 0,\ \mathrm{Im}\,z > 0\}$ ? En déduire la répartition de ses quatre racines.`,
      solution: String.raw`**Lacet.** Pour $R \ge 2$, soit $\Gamma_R$ le bord du quart de disque $Q_R = \{z \in Q : |z| < R\}$, parcouru dans le sens direct : le segment $[0, R]$, puis l'arc $z = Re^{i\theta}$, $\theta \in [0, \frac{\pi}{2}]$, puis le segment de $iR$ à $0$. L'indice de $\Gamma_R$ vaut $1$ aux points de $Q_R$ et $0$ aux points extérieurs au quart de disque fermé.

**Pas de zéro sur le lacet.** Pour $x \ge 0$, $P(x) = x^4 + x + 1 \ge 1$. Pour $y$ réel, $P(iy) = (y^4 + 1) + iy$, de partie réelle $y^4 + 1 > 0$. Pour $|z| = R \ge 2$, $|z|^4 = R^3 \cdot R \ge 8R > R + 1 \ge |z + 1|$, donc $P(z) \neq 0$ ; ce calcul montre aussi que toutes les racines de $P$ vérifient $|z| < 2$.

**Segment $[0, R]$.** $P$ y est réel strictement positif : la variation de l'argument est $0$.

**Arc.** On écrit $P(Re^{i\theta}) = R^4 e^{4i\theta}\,(1 + \varepsilon(\theta))$ avec $\varepsilon(\theta) = \dfrac{Re^{i\theta} + 1}{R^4 e^{4i\theta}}$, et $|\varepsilon(\theta)| \le \dfrac{R + 1}{R^4} \le \dfrac{3}{16} < 1$. Ainsi $1 + \varepsilon(\theta)$ reste dans le demi-plan $\mathrm{Re} > 0$, et $\varphi(\theta) = 4\theta + \mathrm{Arg}(1 + \varepsilon(\theta))$ est une détermination continue de l'argument de $P$ le long de l'arc. En $\theta = 0$, $\varepsilon(0) = \dfrac{R + 1}{R^4} > 0$, donc $\varphi(0) = 0$. En $\theta = \frac{\pi}{2}$, $e^{4i\theta} = 1$ et $1 + \varepsilon\left(\frac{\pi}{2}\right) = \dfrac{R^4 + 1 + iR}{R^4}$, d'argument principal
$$\alpha_R = \arctan\frac{R}{R^4 + 1}.$$
La variation de l'argument sur l'arc est donc $\varphi\left(\frac{\pi}{2}\right) - \varphi(0) = 2\pi + \alpha_R$.

**Segment de $iR$ à $0$.** $P(iy) = (y^4 + 1) + iy$ reste dans le demi-plan $\mathrm{Re} > 0$, où l'argument principal est continu : $\mathrm{Arg}\,P(iy) = \arctan\dfrac{y}{y^4 + 1}$. Quand $y$ décroît de $R$ à $0$, il passe de $\alpha_R$ à $0$ : la variation est $-\alpha_R$. (Raccord cohérent en $iR$ : $2\pi + \alpha_R$ et $\alpha_R$ diffèrent de $2\pi$.)

**Conclusion.** La variation totale est $0 + (2\pi + \alpha_R) - \alpha_R = 2\pi$. Par le principe de l'argument, $P$, qui est holomorphe, a exactement $\dfrac{2\pi}{2\pi} = 1$ zéro dans $Q_R$, compté avec multiplicité, pour tout $R \ge 2$. Comme toutes les racines sont de module $< 2$, $P$ a **exactement un zéro dans $Q$**, et il est simple.

**Répartition.** $P$ est à coefficients réels : le conjugué de ce zéro est une racine, située dans le quadrant $\mathrm{Re}\,z > 0$, $\mathrm{Im}\,z < 0$, et c'est la seule de ce quadrant (le conjugué d'une autre serait dans $Q$). $P$ n'a pas de racine imaginaire pure, puisque $\mathrm{Re}\,P(iy) > 0$, ni de racine réelle : on l'a vu pour $x \ge 0$ ; pour $-1 \le x < 0$, $x^4 > 0$ et $x + 1 \ge 0$ ; pour $x < -1$, $x^4 > |x|$ donc $x^4 + x > 0$. Les deux racines restantes (il y en a quatre avec multiplicité) sont donc dans le demi-plan $\mathrm{Re}\,z < 0$, hors de l'axe réel, et conjuguées l'une de l'autre : $P$ a exactement une racine, simple, dans chacun des quatre quadrants ouverts.`,
    },
  },
};
