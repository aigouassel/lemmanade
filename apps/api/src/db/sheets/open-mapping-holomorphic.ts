import type { HandwrittenSheet } from "./define.ts";

export const OPEN_MAPPING_HOLOMORPHIC_COURSE: HandwrittenSheet = {
  notion: "open-mapping-holomorphic",
  kind: "course",
  content: {
    intro: String.raw`Une fonction holomorphe non constante sur un ouvert connexe envoie tout ouvert sur un ouvert : son image ne peut être ni une courbe, ni un fermé d'intérieur vide. Cette rigidité, propre à l'analyse complexe, donne la forme locale $z \mapsto z^m$ des fonctions holomorphes, le principe du maximum et l'holomorphie de la réciproque d'une fonction holomorphe injective.`,
    definitions: [
      {
        term: "Application ouverte",
        statement: String.raw`Une application $f : X \to Y$ entre espaces topologiques est **ouverte** si l'image $f(V)$ de tout ouvert $V$ de $X$ est un ouvert de $Y$. De façon équivalente : pour tout $x \in X$ et tout voisinage $V$ de $x$, $f(V)$ est un voisinage de $f(x)$.`,
      },
      {
        term: "Multiplicité d'une valeur en un point",
        statement: String.raw`Soit $f$ holomorphe et non constante au voisinage de $z_0$, et $w_0 = f(z_0)$. La **multiplicité** avec laquelle $f$ prend la valeur $w_0$ en $z_0$ est l'ordre $m \ge 1$ du zéro de $f - w_0$ en $z_0$ : c'est le plus petit entier $k \ge 1$ tel que $f^{(k)}(z_0) \neq 0$. On a alors $f(z) - w_0 = (z - z_0)^m g(z)$ avec $g$ holomorphe et $g(z_0) \neq 0$.`,
      },
      {
        term: "Point critique",
        statement: String.raw`Un **point critique** de $f$ est un point $z_0$ où $f'(z_0) = 0$, c'est-à-dire où la multiplicité est $m \ge 2$. Si $f$ est holomorphe non constante sur un ouvert connexe, ses points critiques sont isolés (ce sont les zéros de $f'$, qui n'est pas identiquement nulle).`,
      },
    ],
    theorems: [
      {
        name: "Théorème de l'application ouverte",
        statement: String.raw`Soit $U$ un ouvert **connexe** de $\mathbb{C}$ et $f : U \to \mathbb{C}$ holomorphe **non constante**. Alors $f$ est ouverte : pour tout ouvert $V \subset U$, $f(V)$ est un ouvert de $\mathbb{C}$. En particulier, $f(U)$ est un ouvert connexe de $\mathbb{C}$.`,
        proofIdea: String.raw`Soit $z_0 \in V$ et $w_0 = f(z_0)$. Les zéros de $f - w_0$ sont isolés : il existe $r > 0$ tel que $\overline{D}(z_0, r) \subset V$ et que $f - w_0$ ne s'annule sur ce disque fermé qu'en $z_0$. Alors $\delta = \min_{|z - z_0| = r} |f(z) - w_0| > 0$. Pour $|w - w_0| < \delta$, $f - w$ ne s'annule pas sur le cercle et, par le principe de l'argument, son nombre de zéros dans $D(z_0, r)$, comptés avec multiplicité, vaut
$$N(w) = \frac{1}{2i\pi} \int_{|z - z_0| = r} \frac{f'(z)}{f(z) - w}\, dz.$$
$N$ est continue sur le disque $D(w_0, \delta)$, connexe, et à valeurs entières : elle est constante, égale à $N(w_0) = m \ge 1$. Donc $D(w_0, \delta) \subset f(D(z_0, r)) \subset f(V)$.`,
      },
      {
        name: "Forme locale d'une fonction holomorphe",
        statement: String.raw`Soit $f$ holomorphe non constante au voisinage de $z_0$, prenant la valeur $w_0 = f(z_0)$ avec la multiplicité $m$. Il existe un voisinage ouvert $V$ de $z_0$, un réel $\rho > 0$ et un biholomorphisme $\varphi : V \to D(0, \rho)$ avec $\varphi(z_0) = 0$ tels que
$$\forall z \in V, \quad f(z) = w_0 + \varphi(z)^m.$$
En particulier, $f(V) = D(w_0, \rho^m)$ et tout $w$ tel que $0 < |w - w_0| < \rho^m$ a exactement $m$ antécédents par $f$ dans $V$, tous distincts.`,
        proofIdea: String.raw`On écrit $f(z) - w_0 = (z - z_0)^m g(z)$ avec $g(z_0) \neq 0$. Sur un disque centré en $z_0$ où $g$ ne s'annule pas, $g'/g$ a une primitive, donc $g$ a un logarithme holomorphe, puis une racine $m$-ième holomorphe $h$ : $h^m = g$. On pose $\varphi(z) = (z - z_0) h(z)$ : $\varphi(z_0) = 0$ et $\varphi'(z_0) = h(z_0) \neq 0$, donc $\varphi$ est un biholomorphisme local par inversion locale, et l'on prend $V = \varphi^{-1}(D(0, \rho))$ pour $\rho$ assez petit. Enfin, un nombre complexe non nul de module $< \rho^m$ a exactement $m$ racines $m$-ièmes, toutes dans $D(0, \rho) \setminus \{0\}$.`,
      },
      {
        name: "Fonctions holomorphes injectives",
        statement: String.raw`Soit $U$ un ouvert de $\mathbb{C}$ et $f : U \to \mathbb{C}$ holomorphe et **injective**. Alors $f'$ ne s'annule pas sur $U$, $f(U)$ est ouvert et $f^{-1} : f(U) \to U$ est holomorphe, avec
$$(f^{-1})'(w) = \frac{1}{f'(f^{-1}(w))}.$$
Autrement dit, $f$ est un biholomorphisme de $U$ sur $f(U)$.`,
        proofIdea: String.raw`$f$ injective n'est constante sur aucune composante connexe de $U$. Si $f'(z_0) = 0$, la multiplicité en $z_0$ est $m \ge 2$ et la forme locale fournit des valeurs ayant $m$ antécédents distincts : contradiction. Le théorème de l'application ouverte, appliqué sur chaque composante, montre que $f$ est ouverte, donc que $f^{-1}$ est continue. On passe alors à la limite dans le taux d'accroissement : si $w \to w_0$, alors $z = f^{-1}(w) \to z_0 = f^{-1}(w_0)$ et $\frac{z - z_0}{f(z) - f(z_0)} \to \frac{1}{f'(z_0)}$.`,
      },
      {
        name: "Corollaire : image d'intérieur vide",
        statement: String.raw`Soit $U$ un ouvert connexe non vide et $f : U \to \mathbb{C}$ holomorphe. Si $f(U)$ est d'intérieur vide dans $\mathbb{C}$ (par exemple si $f(U)$ est contenu dans une droite ou dans un cercle), alors $f$ est constante. En particulier, une fonction holomorphe sur $U$ à valeurs réelles, ou de module constant, est constante.`,
        proofIdea: String.raw`Si $f$ n'était pas constante, $f(U)$ serait un ouvert non vide de $\mathbb{C}$, donc d'intérieur non vide. Une droite et un cercle ne contiennent aucun disque ouvert.`,
      },
      {
        name: "Conséquence : principe du maximum",
        statement: String.raw`Soit $U$ un ouvert connexe et $f : U \to \mathbb{C}$ holomorphe. Si $|f|$ admet un maximum local en un point de $U$, alors $f$ est constante.`,
        proofIdea: String.raw`Supposons $f$ non constante et $|f(z)| \le |f(z_0)|$ sur un disque $D(z_0, r) \subset U$. Alors $f(D(z_0, r))$ est un ouvert contenant $f(z_0)$ : il contient un disque $D(f(z_0), \varepsilon)$ ; or ce disque contient des points de module strictement supérieur à $|f(z_0)|$ : contradiction.`,
      },
    ],
    examples: [
      {
        statement: String.raw`$f(z) = z^m$ ($m \ge 2$) est ouverte sur $\mathbb{C}$ sans être localement injective en $0$.`,
        explanation: String.raw`$f(D(0, r)) = D(0, r^m)$ et tout $w$ non nul de ce disque a exactement $m$ antécédents : c'est le modèle de la forme locale, avec $\varphi(z) = z$. Le point $0$ est critique, de multiplicité $m$. Une application ouverte n'est donc pas forcément un homéomorphisme local.`,
      },
      {
        statement: String.raw`Le théorème est faux pour les fonctions réelles, même analytiques.`,
        explanation: String.raw`$x \mapsto x^2$ est analytique, non constante sur $\mathbb{R}$, et l'image de l'ouvert $]-1, 1[$ est $[0, 1[$, qui n'est pas ouvert dans $\mathbb{R}$. De même, $z \mapsto |z|^2 = z \bar{z}$ est de classe $C^\infty$ sur $\mathbb{C}$, non constante, et son image $[0, +\infty[$ n'est pas un ouvert de $\mathbb{C}$ : elle n'est pas holomorphe.`,
      },
      {
        statement: String.raw`La connexité est indispensable.`,
        explanation: String.raw`Sur $U = D(0, 1) \cup D(3, 1)$, la fonction égale à $z$ sur $D(0, 1)$ et à $0$ sur $D(3, 1)$ est holomorphe et non constante, mais l'image de l'ouvert $D(3, 1)$ est $\{0\}$, qui n'est pas ouvert. Sur un ouvert quelconque, l'hypothèse correcte est : $f$ n'est constante sur aucune composante connexe.`,
      },
      {
        statement: String.raw`$\exp$ : dérivée jamais nulle, mais pas injective.`,
        explanation: String.raw`$\exp$ est ouverte sur $\mathbb{C}$, d'image l'ouvert $\mathbb{C}^*$, et $\exp' = \exp$ ne s'annule pas : elle est localement injective en tout point. Pourtant $\exp(z + 2i\pi) = \exp(z)$. La condition $f' \neq 0$ est nécessaire à l'injectivité, pas suffisante : elle ne donne qu'une injectivité locale.`,
      },
    ],
  },
};

export const OPEN_MAPPING_HOLOMORPHIC_METHOD: HandwrittenSheet = {
  notion: "open-mapping-holomorphic",
  kind: "method",
  content: {
    goal: String.raw`Exploiter le fait que l'image d'une fonction holomorphe non constante est ouverte : montrer qu'une fonction holomorphe soumise à une contrainte est constante, déterminer une image $f(U)$, ou compter les antécédents d'une valeur près d'un point.`,
    whenToUse: String.raw`L'énoncé impose à $f$ holomorphe de prendre ses valeurs dans un ensemble « mince » (une droite, un cercle, une courbe, $\mathbb{R}$) ; une quantité comme $|f|$, $\operatorname{Re} f$ ou $\operatorname{Im} f$ atteint un extremum en un point intérieur ; on demande si $f$ est surjective sur un ouvert donné, ou si elle est injective près d'un point.`,
    steps: [
      {
        title: "Vérifier les hypothèses",
        detail: String.raw`$U$ est un ouvert **connexe**, $f$ est holomorphe sur $U$. Le plus souvent on raisonne par l'absurde : on suppose $f$ non constante, donc ouverte, et l'on cherche une contradiction. Si $U$ n'est pas connexe, travailler composante par composante.`,
      },
      {
        title: "Traduire la contrainte en « l'image n'est pas ouverte »",
        detail: String.raw`Si $f(U) \subset A$ avec $A$ d'intérieur vide ($A$ une droite, un cercle, le graphe d'une fonction continue), alors $f$ est constante. Si la contrainte porte sur une autre quantité, composer avec une fonction holomorphe pour s'y ramener : $e^{f}$, $f^2$, $1/f$ quand $f$ ne s'annule pas.`,
      },
      {
        title: "Pour un extremum : un disque autour de la valeur",
        detail: String.raw`Si $f$ n'est pas constante, $f(U)$ contient un disque $D(f(z_0), \varepsilon)$ pour tout $z_0 \in U$. Ce disque contient des points de partie réelle, de partie imaginaire ou de module strictement plus grands que ceux de $f(z_0)$ : aucune de ces quantités ne peut être maximale en $z_0$. Pour un minimum, même argument, sauf pour le module quand $f(z_0) = 0$.`,
      },
      {
        title: "Pour déterminer une image : ouvert et fermé",
        detail: String.raw`$f(U)$ est un ouvert connexe. Si $U$ est borné et $f$ continue sur $\overline{U}$, alors $\partial f(U) \subset f(\partial U)$ : un point de la frontière de $f(U)$ est limite de $f(z_n)$, on extrait $z_n \to z \in \overline{U}$, et $z \in U$ est exclu car $f(U)$ est ouvert. Pour montrer $f(U) = \Omega$ avec $\Omega$ connexe, montrer que $f(U)$ est non vide, ouvert et fermé dans $\Omega$.`,
      },
      {
        title: "Pour une étude locale : calculer la multiplicité",
        detail: String.raw`Chercher le plus petit $m \ge 1$ tel que $f^{(m)}(z_0) \neq 0$. Alors les valeurs proches de $f(z_0)$, autres que $f(z_0)$, ont exactement $m$ antécédents près de $z_0$ : $f$ est injective au voisinage de $z_0$ si et seulement si $f'(z_0) \neq 0$.`,
      },
    ],
    pitfalls: [
      {
        statement: "Oublier la connexité de l'ouvert, ou l'hypothèse « non constante ».",
        counterexample: String.raw`Sur $U = D(0, 1) \cup D(3, 1)$, la fonction valant $z$ sur $D(0, 1)$ et $0$ sur $D(3, 1)$ est holomorphe non constante, mais $f(D(3, 1)) = \{0\}$ n'est pas ouvert.`,
      },
      {
        statement: String.raw`Appliquer le théorème à une fonction seulement différentiable au sens réel, ou à $\operatorname{Re} f$, $|f|$ vues comme fonctions à valeurs dans $\mathbb{C}$.`,
        counterexample: String.raw`$z \mapsto |z|^2$ est $C^\infty$ et non constante sur $\mathbb{C}$, d'image $[0, +\infty[$, qui n'est pas un ouvert de $\mathbb{C}$.`,
      },
      {
        statement: String.raw`Confondre « ouverte », « localement injective » et « injective ».`,
        counterexample: String.raw`$z \mapsto z^2$ est ouverte mais n'est injective sur aucun voisinage de $0$ ; $\exp$ est localement injective en tout point ($\exp' \neq 0$) mais pas injective sur $\mathbb{C}$.`,
      },
      {
        statement: String.raw`Appliquer l'argument du disque au minimum de $|f|$ sans vérifier que $f$ ne s'annule pas.`,
        counterexample: String.raw`$f(z) = z$ sur $D(0, 1)$ n'est pas constante et $|f|$ a un minimum en $0$ : le disque $D(0, \varepsilon)$ ne contient aucun point de module $< 0$.`,
      },
    ],
    workedExample: {
      statement: String.raw`Soit $D = D(0, 1)$ le disque unité ouvert et $f : \overline{D} \to \mathbb{C}$ continue, holomorphe sur $D$, non constante sur $D$, telle que $|f(z)| = 1$ pour tout $z$ de module $1$.

1. Montrer que $|f(z)| < 1$ pour tout $z \in D$.
2. Montrer que $f(D) = D$. En déduire que $f$ s'annule dans $D$.`,
      solution: String.raw`**1.** $|f|$ est continue sur le compact $\overline{D}$ : elle y atteint son maximum $M$, et $M \ge 1$ puisque $|f| = 1$ sur le cercle. Supposons que $M$ soit atteint en un point $z_1 \in D$. Comme $f$ est holomorphe non constante sur l'ouvert connexe $D$, $f(D)$ est ouvert : il existe $\varepsilon > 0$ tel que $D(f(z_1), \varepsilon) \subset f(D)$. Le point
$$w = \Big(1 + \frac{\varepsilon}{2M}\Big) f(z_1)$$
vérifie $|w - f(z_1)| = \frac{\varepsilon}{2} < \varepsilon$, donc $w \in f(D)$, et $|w| = M + \frac{\varepsilon}{2} > M$ : cela contredit la définition de $M$. Le maximum n'est donc atteint que sur le cercle unité, où $|f| = 1$. Ainsi $M = 1$ et, pour $z \in D$, $|f(z)| \le 1$ sans égalité possible : $|f(z)| < 1$.

**2.** D'après la question 1, $f(D) \subset D$. Montrons que $f(D)$ est non vide, ouvert et fermé dans $D$.

- $f(D)$ est non vide, et ouvert par le théorème de l'application ouverte.
- $f(D)$ est fermé dans $D$. Soit $w \in D$ limite d'une suite $(f(z_n))$ avec $z_n \in D$. Par compacité de $\overline{D}$, une sous-suite $(z_{n_k})$ converge vers un $z \in \overline{D}$, et par continuité de $f$ sur $\overline{D}$, $f(z) = w$. Si l'on avait $|z| = 1$, on aurait $|w| = |f(z)| = 1$, ce qui est exclu car $w \in D$. Donc $z \in D$ et $w \in f(D)$.

Comme $D$ est connexe, $f(D) = D$. En particulier $0 \in f(D)$ : $f$ s'annule dans $D$.

**Remarque.** L'hypothèse « non constante » est indispensable : la fonction constante égale à $1$ vérifie les autres hypothèses et ne s'annule pas. Les fonctions $z \mapsto z^m$ ($m \ge 1$) illustrent le résultat.`,
    },
  },
};
