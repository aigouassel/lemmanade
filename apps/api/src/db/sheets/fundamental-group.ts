import type { HandwrittenSheet } from "./define.ts";

export const FUNDAMENTAL_GROUP_COURSE: HandwrittenSheet = {
  notion: "fundamental-group",
  kind: "course",
  content: {
    intro: String.raw`Le groupe fondamental mesure les « trous » d'un espace : il classe les lacets tracés dans l'espace à déformation continue près. C'est un invariant algébrique, préservé par homéomorphisme, qui permet de distinguer des espaces et de démontrer des résultats d'impossibilité (pas de rétraction du disque sur son bord, théorème de Brouwer en dimension 2).`,
    definitions: [
      {
        term: "Homotopie de chemins, lacet",
        statement: String.raw`Soit $X$ un espace topologique. Deux chemins $\gamma_0, \gamma_1 : [0, 1] \to X$ de mêmes extrémités $a$ et $b$ sont **homotopes (à extrémités fixées)** s'il existe $H : [0, 1] \times [0, 1] \to X$ continue telle que, pour tous $s, t$ :
$$H(0, t) = \gamma_0(t), \quad H(1, t) = \gamma_1(t), \quad H(s, 0) = a, \quad H(s, 1) = b.$$

C'est une relation d'équivalence ; on note $[\gamma]$ la classe de $\gamma$. Un **lacet de base $x_0$** est un chemin tel que $\gamma(0) = \gamma(1) = x_0$.`,
      },
      {
        term: "Groupe fondamental",
        statement: String.raw`Le **composé** de deux lacets $\gamma, \delta$ de base $x_0$ est le lacet $\gamma \cdot \delta$ qui parcourt $\gamma$ puis $\delta$ : $(\gamma \cdot \delta)(t) = \gamma(2t)$ si $t \le \frac{1}{2}$, et $\delta(2t - 1)$ si $t \ge \frac{1}{2}$. Le **groupe fondamental** $\pi_1(X, x_0)$ est l'ensemble des classes d'homotopie de lacets de base $x_0$, muni de la loi $[\gamma][\delta] = [\gamma \cdot \delta]$.`,
      },
      {
        term: "Morphisme induit",
        statement: String.raw`Une application continue $f : X \to Y$ induit le morphisme de groupes
$$f_* : \pi_1(X, x_0) \to \pi_1(Y, f(x_0)), \qquad f_*[\gamma] = [f \circ \gamma].$$
On a $(g \circ f)_* = g_* \circ f_*$ et $(\mathrm{id}_X)_* = \mathrm{id}$ : en particulier, un homéomorphisme induit un isomorphisme.`,
      },
      {
        term: "Espace simplement connexe, rétracte par déformation",
        statement: String.raw`Un espace $X$ est **simplement connexe** s'il est connexe par arcs (donc non vide) et si $\pi_1(X, x_0)$ est trivial pour un (donc pour tout) $x_0 \in X$.

Deux applications continues $f, g : X \to Y$ sont **homotopes** s'il existe $H : [0, 1] \times X \to Y$ continue avec $H(0, \cdot) = f$ et $H(1, \cdot) = g$. Une partie $A \subset X$ est un **rétracte par déformation** de $X$ s'il existe $r : X \to A$ continue telle que $r(a) = a$ pour tout $a \in A$ et telle que $i \circ r$ soit homotope à $\mathrm{id}_X$, où $i : A \to X$ est l'inclusion. $X$ est **contractile** si $\mathrm{id}_X$ est homotope à une application constante.`,
      },
    ],
    theorems: [
      {
        name: "Structure de groupe et changement de point base",
        statement: String.raw`La loi $[\gamma][\delta] = [\gamma \cdot \delta]$ est bien définie et fait de $\pi_1(X, x_0)$ un groupe : le neutre est la classe du lacet constant, l'inverse de $[\gamma]$ est la classe du lacet $\overline{\gamma}(t) = \gamma(1 - t)$.

Si $\alpha$ est un chemin de $x_0$ à $x_1$, alors $[\gamma] \mapsto [\overline{\alpha} \cdot \gamma \cdot \alpha]$ est un isomorphisme de $\pi_1(X, x_0)$ sur $\pi_1(X, x_1)$. Si $X$ est connexe par arcs, le groupe fondamental ne dépend donc pas, à isomorphisme près, du point base.`,
        proofIdea: String.raw`La loi passe au quotient : on met bout à bout deux homotopies. Les lacets $(\gamma \cdot \delta) \cdot \varepsilon$ et $\gamma \cdot (\delta \cdot \varepsilon)$ ne diffèrent que par un reparamétrage $\varphi : [0, 1] \to [0, 1]$ continu fixant $0$ et $1$, et $H(s, t) = \gamma\big((1 - s)t + s\varphi(t)\big)$ est une homotopie de $\gamma$ à $\gamma \circ \varphi$ ; même argument pour le neutre. Pour l'inverse, $H(s, t)$ parcourt $\gamma$ jusqu'au temps $1 - s$ puis revient. Le changement de point base est un morphisme car $\alpha \cdot \overline{\alpha}$ est homotope au lacet constant, et son inverse est donné par le chemin $\overline{\alpha}$.`,
      },
      {
        name: "Invariance par homotopie",
        statement: String.raw`Soit $f : X \to Y$ une **équivalence d'homotopie** : il existe $g : Y \to X$ continue telle que $g \circ f$ soit homotope à $\mathrm{id}_X$ et $f \circ g$ à $\mathrm{id}_Y$. Alors, pour tout $x_0 \in X$, $f_* : \pi_1(X, x_0) \to \pi_1(Y, f(x_0))$ est un isomorphisme.

En particulier : si $A$ est un rétracte par déformation de $X$, l'inclusion induit un isomorphisme $\pi_1(A, a) \simeq \pi_1(X, a)$ ; un espace contractile est simplement connexe.`,
        proofIdea: String.raw`Si $H$ est une homotopie de $f$ à $g$ et $\alpha(s) = H(s, x_0)$ le chemin décrit par l'image du point base, on vérifie que $g_* = \beta_\alpha \circ f_*$, où $\beta_\alpha$ est l'isomorphisme de changement de point base : pour un lacet $\gamma$, l'application $(s, t) \mapsto H(s, \gamma(t))$ fournit l'homotopie voulue. Appliqué à $g \circ f \simeq \mathrm{id}_X$, cela montre que $g_* \circ f_*$ est un isomorphisme de $\pi_1(X, x_0)$ sur $\pi_1(X, g(f(x_0)))$, donc que $g_* : \pi_1(Y, f(x_0)) \to \pi_1(X, g(f(x_0)))$ est surjectif ; appliqué à $f \circ g \simeq \mathrm{id}_Y$ au point base $f(x_0)$, que $f_* \circ g_*$ est un isomorphisme, donc que ce même $g_*$ est injectif. Ainsi $g_*$ est un isomorphisme, et $f_* = (g_*)^{-1} \circ (g_* \circ f_*)$ aussi.`,
      },
      {
        name: "Groupe fondamental du cercle",
        statement: String.raw`Soit $S^1 = \{z \in \mathbb{C} : |z| = 1\}$. Tout lacet $\gamma$ de base $1$ dans $S^1$ s'écrit de façon unique $\gamma(t) = e^{2i\pi\theta(t)}$ avec $\theta : [0, 1] \to \mathbb{R}$ continue et $\theta(0) = 0$ ; l'entier $\deg \gamma = \theta(1)$ est le **degré** de $\gamma$. L'application
$$\pi_1(S^1, 1) \to \mathbb{Z}, \qquad [\gamma] \mapsto \deg \gamma$$
est bien définie et c'est un isomorphisme de groupes. Le lacet $t \mapsto e^{2i\pi n t}$ est de degré $n$.`,
        proofIdea: String.raw`Tout repose sur le relèvement par $p : \mathbb{R} \to S^1$, $p(x) = e^{2i\pi x}$, qui est un homéomorphisme local : en découpant $[0, 1]$ (ou $[0, 1]^2$) en morceaux assez petits, par continuité uniforme, on relève de proche en proche les chemins et les homotopies. Une homotopie à extrémités fixées se relève en une homotopie dont l'extrémité $\theta_s(1)$ reste dans $\mathbb{Z}$ et dépend continûment de $s$ : elle est constante, donc le degré ne dépend que de la classe. Injectivité : si $\theta(1) = 0$, alors $(s, t) \mapsto e^{2i\pi(1 - s)\theta(t)}$ est une homotopie de lacets vers le lacet constant. Le relèvement de $\gamma \cdot \delta$ s'obtient en mettant bout à bout ceux de $\gamma$ et $\delta$, d'où le morphisme.`,
      },
      {
        name: "Groupe fondamental d'un produit",
        statement: String.raw`Soit $X$ et $Y$ deux espaces topologiques, $x_0 \in X$, $y_0 \in Y$. Les projections $p_X$ et $p_Y$ induisent un isomorphisme
$$\pi_1\big(X \times Y, (x_0, y_0)\big) \to \pi_1(X, x_0) \times \pi_1(Y, y_0), \qquad [\gamma] \mapsto \big([p_X \circ \gamma], [p_Y \circ \gamma]\big).$$`,
        proofIdea: String.raw`Une application à valeurs dans un produit est continue si et seulement si ses deux composantes le sont. Un lacet de $X \times Y$ est donc exactement un couple de lacets, et une homotopie de lacets dans $X \times Y$ un couple d'homotopies : cela donne à la fois la surjectivité et l'injectivité.`,
      },
      {
        name: "Non-rétraction et théorème de Brouwer en dimension 2",
        statement: String.raw`Soit $D^2 = \{z \in \mathbb{C} : |z| \le 1\}$. Il n'existe pas d'application continue $r : D^2 \to S^1$ telle que $r(z) = z$ pour tout $z \in S^1$. Par conséquent, toute application continue $f : D^2 \to D^2$ admet un point fixe.`,
        proofIdea: String.raw`Si $r$ existait, avec $i : S^1 \to D^2$ l'inclusion, on aurait $r \circ i = \mathrm{id}_{S^1}$, donc $r_* \circ i_* = \mathrm{id}$ sur $\pi_1(S^1, 1) \simeq \mathbb{Z}$. Or ce morphisme se factorise par $\pi_1(D^2, 1)$, trivial car $D^2$ est convexe : l'identité de $\mathbb{Z}$ serait nulle. Pour Brouwer : si $f$ n'avait pas de point fixe, on noterait $r(x)$ le point où la demi-droite issue de $f(x)$ et passant par $x$ recoupe $S^1$ ; $r$ serait une rétraction continue de $D^2$ sur $S^1$.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Une partie étoilée de $\mathbb{R}^n$ (en particulier une partie convexe non vide) est simplement connexe.`,
        explanation: String.raw`Si $A$ est étoilée par rapport à $a$, alors $H(s, x) = (1 - s)x + sa$ reste dans $A$ et c'est une homotopie de $\mathrm{id}_A$ à l'application constante $a$ : $A$ est contractile. Directement : tout lacet $\gamma$ de base $a$ est homotope au lacet constant par $(s, t) \mapsto (1 - s)\gamma(t) + sa$.`,
      },
      {
        statement: String.raw`$\pi_1(\mathbb{C}^*, 1) \simeq \mathbb{Z}$ et, pour le tore, $\pi_1(S^1 \times S^1) \simeq \mathbb{Z}^2$.`,
        explanation: String.raw`$S^1$ est un rétracte par déformation de $\mathbb{C}^*$ : $r(z) = \frac{z}{|z|}$ et $H(s, z) = (1 - s)z + s\frac{z}{|z|}$, qui ne s'annule pas car c'est un multiple strictement positif de $z$. Un générateur est la classe de $t \mapsto e^{2i\pi t}$, qui fait une fois le tour de l'origine. Pour le tore, on applique le théorème sur les produits.`,
      },
      {
        statement: String.raw`Cas limite : la sphère $S^n$ est simplement connexe pour $n \ge 2$, mais pas pour $n = 1$.`,
        explanation: String.raw`Un lacet de $S^n$ qui évite un point $p$ est tracé dans $S^n \setminus \{p\}$, homéomorphe à $\mathbb{R}^n$ par projection stéréographique : il est homotope à un lacet constant. Un lacet quelconque peut être surjectif, mais par continuité uniforme on le découpe en un nombre fini d'arcs contenus chacun dans une demi-sphère ouverte, et on remplace chaque arc par un arc de grand cercle de mêmes extrémités, qui lui est homotope dans cette demi-sphère (homéomorphe à une boule ouverte). Pour $n \ge 2$, une réunion finie d'arcs de grands cercles ne recouvre pas $S^n$ : on est ramené au premier cas. Pour $n = 1$ l'argument échoue, et $\pi_1(S^1) \simeq \mathbb{Z}$.`,
      },
      {
        statement: String.raw`Simplement connexe n'entraîne pas contractile, et $\pi_1$ n'est pas toujours abélien.`,
        explanation: String.raw`La sphère $S^2$ est simplement connexe mais n'est pas contractile : le groupe fondamental ne détecte pas son « trou » de dimension 2 (il faut d'autres invariants, comme l'homologie). Par ailleurs, le groupe fondamental du plan privé de deux points est le groupe libre à deux générateurs, non commutatif (résultat admis ici, conséquence du théorème de van Kampen) : l'ordre dans lequel on compose les lacets compte.`,
      },
    ],
  },
};

export const FUNDAMENTAL_GROUP_METHOD: HandwrittenSheet = {
  notion: "fundamental-group",
  kind: "method",
  content: {
    goal: String.raw`Calculer le groupe fondamental d'un espace en le ramenant à un espace connu, déterminer la classe d'un lacet, et utiliser $\pi_1$ pour montrer que deux espaces ne sont pas homéomorphes ou qu'une application continue ne peut pas exister.`,
    whenToUse: String.raw`L'énoncé demande $\pi_1$ d'un espace « à trous » (plan épointé, couronne, tore, cylindre) ; ou il s'agit de distinguer deux espaces que la connexité et la compacité ne séparent pas ; ou de prouver qu'une rétraction, une racine continue, une application sans point fixe n'existe pas.`,
    steps: [
      {
        title: "Se ramener à un espace connu par rétraction par déformation",
        detail: String.raw`Chercher une partie $A$ plus simple (un point, un cercle) et une homotopie explicite $H(s, x)$ de $\mathrm{id}_X$ à une rétraction sur $A$ ; très souvent $H(s, x) = (1 - s)x + s\,r(x)$, en vérifiant que le segment reste **dans** $X$. Alors $\pi_1(X) \simeq \pi_1(A)$. Un espace étoilé se rétracte sur un point : $\pi_1$ trivial.`,
      },
      {
        title: "Décomposer en produit",
        detail: String.raw`Si $X \simeq Y \times Z$ (homéomorphisme), alors $\pi_1(X) \simeq \pi_1(Y) \times \pi_1(Z)$. Exemples : le cylindre $S^1 \times \mathbb{R}$ donne $\mathbb{Z}$, le tore $S^1 \times S^1$ donne $\mathbb{Z}^2$, et $\mathbb{C}^* \simeq S^1 \times\, ]0, +\infty[$ redonne $\mathbb{Z}$.`,
      },
      {
        title: "Identifier la classe d'un lacet par son degré",
        detail: String.raw`Dans $S^1$ (ou, après rétraction, dans $\mathbb{C}^*$), écrire $\gamma(t) = \rho(t)e^{2i\pi\theta(t)}$ avec $\rho > 0$ et $\theta$ continue : la classe de $\gamma$ correspond à l'entier $\theta(1) - \theta(0)$. Deux relèvements continus $\theta$ d'un même lacet diffèrent d'une constante entière, car leur différence est continue à valeurs dans $\mathbb{Z}$ sur le connexe $[0, 1]$.`,
      },
      {
        title: "Exploiter la fonctorialité pour une impossibilité",
        detail: String.raw`Traduire l'hypothèse topologique en relation entre morphismes : un homéomorphisme donne un isomorphisme ; $r \circ i = \mathrm{id}_A$ donne $r_* \circ i_* = \mathrm{id}$, donc $i_*$ injectif et $r_*$ surjectif. Puis chercher une contradiction algébrique : $\mathbb{Z}$ n'est pas trivial, $\mathbb{Z}$ ne s'injecte pas dans le groupe trivial, $2d = 1$ n'a pas de solution entière. Pour comparer deux espaces dont $\pi_1$ coïncide, penser à leur retirer un point d'abord.`,
      },
    ],
    pitfalls: [
      {
        statement: "Oublier que l'homotopie de lacets fixe les extrémités : sans cette contrainte, tout chemin se déforme en un chemin constant.",
        counterexample: String.raw`Dans $S^1$, pour $\gamma(t) = e^{2i\pi t}$, l'application $H(s, t) = \gamma\big((1 - s)t\big)$ est continue, à valeurs dans $S^1$, avec $H(0, \cdot) = \gamma$ et $H(1, \cdot)$ constant égal à $1$. Pourtant $[\gamma] \neq 1$ dans $\pi_1(S^1, 1)$ : cette déformation n'est pas une homotopie de lacets, puisque $H(s, 1) = e^{2i\pi(1 - s)} \neq 1$ pour $0 < s < 1$.`,
      },
      {
        statement: String.raw`Croire que $f$ injective donne $f_*$ injectif, ou que $f$ surjective donne $f_*$ surjectif.`,
        counterexample: String.raw`L'inclusion $S^1 \to \mathbb{C}$ est injective, mais induit le morphisme nul $\mathbb{Z} \to \{1\}$. L'application $t \mapsto e^{2i\pi t}$ de $\mathbb{R}$ sur $S^1$ est surjective, mais induit le morphisme $\{1\} \to \mathbb{Z}$, non surjectif.`,
      },
      {
        statement: "Parler « du » groupe fondamental sans point base dans un espace qui n'est pas connexe par arcs.",
        counterexample: String.raw`Dans $X = S^1 \cup \{3\} \subset \mathbb{C}$, on a $\pi_1(X, 1) \simeq \mathbb{Z}$ mais $\pi_1(X, 3)$ est trivial : un lacet reste dans la composante connexe par arcs de son point base.`,
      },
      {
        statement: "Rétracter par une homotopie affine sans vérifier que les segments restent dans l'espace.",
        counterexample: String.raw`$H(s, z) = (1 - s)z + s$ ne contracte pas $\mathbb{C}^*$ sur le point $1$ : pour $z = -1$ et $s = \frac{1}{2}$, $H(s, z) = 0 \notin \mathbb{C}^*$. Aucune autre homotopie ne convient d'ailleurs, puisque $\pi_1(\mathbb{C}^*, 1) \simeq \mathbb{Z}$ n'est pas trivial.`,
      },
    ],
    workedExample: {
      statement: String.raw`On admet que $\pi_1(S^1, 1) \simeq \mathbb{Z}$ et que $S^m$ est simplement connexe pour $m \ge 2$.

1. Soit $n \ge 3$. Montrer que $\mathbb{R}^2$ et $\mathbb{R}^n$ ne sont pas homéomorphes.
2. Montrer qu'il n'existe pas d'application continue $g : S^1 \to S^1$ telle que $g(z)^2 = z$ pour tout $z \in S^1$ (pas de racine carrée continue sur le cercle).`,
      solution: String.raw`**1.** Les deux espaces sont contractiles : leur $\pi_1$ ne les distingue pas. On retire un point. Supposons qu'il existe un homéomorphisme $h : \mathbb{R}^2 \to \mathbb{R}^n$ et posons $a = h(0)$. Par restriction, $h$ induit un homéomorphisme de $\mathbb{R}^2 \setminus \{0\}$ sur $\mathbb{R}^n \setminus \{a\}$, lui-même homéomorphe à $\mathbb{R}^n \setminus \{0\}$ par la translation $x \mapsto x - a$.

Pour tout $m \ge 2$, la sphère $S^{m-1}$ est un rétracte par déformation de $\mathbb{R}^m \setminus \{0\}$ : on pose $r(x) = \frac{x}{\|x\|}$ et
$$H(s, x) = (1 - s)x + s\frac{x}{\|x\|} = \Big(1 - s + \frac{s}{\|x\|}\Big)x.$$
Le coefficient $1 - s + \frac{s}{\|x\|}$ est strictement positif pour $s \in [0, 1]$ (somme de deux termes positifs non simultanément nuls), donc $H(s, x) \neq 0$ : $H$ est continue à valeurs dans $\mathbb{R}^m \setminus \{0\}$, $H(0, \cdot) = \mathrm{id}$, $H(1, \cdot) = r$, et $r$ fixe les points de $S^{m-1}$. Par invariance par homotopie,
$$\pi_1(\mathbb{R}^2 \setminus \{0\}) \simeq \pi_1(S^1) \simeq \mathbb{Z}, \qquad \pi_1(\mathbb{R}^n \setminus \{0\}) \simeq \pi_1(S^{n-1}) = \{1\} \ \text{ car } n - 1 \ge 2.$$
(Ces espaces sont connexes par arcs : le point base n'importe pas.) Un homéomorphisme induit un isomorphisme entre groupes fondamentaux : on aurait $\mathbb{Z} \simeq \{1\}$, ce qui est absurde. Donc $\mathbb{R}^2$ et $\mathbb{R}^n$ ne sont pas homéomorphes.

**2.** Supposons qu'une telle $g$ existe et considérons le lacet $\gamma(t) = e^{2i\pi t}$, de degré $1$. Le chemin $g \circ \gamma : [0, 1] \to S^1$ est continu : par le théorème de relèvement, il existe $\theta : [0, 1] \to \mathbb{R}$ continue telle que
$$g(\gamma(t)) = e^{2i\pi\theta(t)} \quad \text{pour tout } t \in [0, 1].$$
Comme $\gamma(0) = \gamma(1) = 1$, on a $e^{2i\pi\theta(0)} = e^{2i\pi\theta(1)} = g(1)$, donc $m = \theta(1) - \theta(0) \in \mathbb{Z}$.

En élevant au carré, l'hypothèse $g(z)^2 = z$ donne
$$e^{2i\pi \cdot 2\theta(t)} = g(\gamma(t))^2 = \gamma(t) = e^{2i\pi t}.$$
Donc $t \mapsto 2\theta(t) - t$ est continue sur $[0, 1]$ et à valeurs dans $\mathbb{Z}$ : elle est constante, puisque $[0, 1]$ est connexe. En comparant ses valeurs en $t = 0$ et $t = 1$ :
$$2\theta(0) = 2\theta(1) - 1, \quad \text{soit} \quad 2m = 1,$$
ce qui est impossible avec $m$ entier. Il n'existe donc pas de racine carrée continue sur $S^1$.

En termes de groupe fondamental : l'application $q : z \mapsto z^2$ double le degré des lacets, donc l'image de $q_*$ ne contient que des classes de degré pair, alors que $q \circ g = \mathrm{id}_{S^1}$ imposerait à $q_*$ d'atteindre la classe de $\gamma$, de degré $1$.`,
    },
  },
};
