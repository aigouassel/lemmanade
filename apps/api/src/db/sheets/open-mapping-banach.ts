import type { HandwrittenSheet } from "./define.ts";

export const OPEN_MAPPING_BANACH_COURSE: HandwrittenSheet = {
  notion: "open-mapping-banach",
  kind: "course",
  content: {
    intro: String.raw`Entre deux espaces de Banach, une application linéaire continue surjective est automatiquement ouverte, et une application linéaire dont le graphe est fermé est automatiquement continue. Ces deux conséquences du théorème de Baire donnent « gratuitement » la continuité d'un inverse, l'équivalence de deux normes complètes ou la continuité d'un opérateur défini abstraitement.`,
    definitions: [
      {
        term: "Application ouverte",
        statement: String.raw`Une application $f : X \to Y$ entre espaces topologiques est **ouverte** si l'image de tout ouvert de $X$ est un ouvert de $Y$. Pour $T : E \to F$ **linéaire** entre espaces normés, cela équivaut à : il existe $r > 0$ tel que
$$B_F(0, r) \subset T\big(B_E(0, 1)\big).$$
Une application linéaire ouverte est donc surjective : son image est un sous-espace vectoriel de $F$ qui contient une boule.`,
      },
      {
        term: "Graphe, application à graphe fermé",
        statement: String.raw`Le **graphe** de $T : E \to F$ est $G(T) = \{(x, Tx) : x \in E\} \subset E \times F$, où $E \times F$ est muni de la norme $\|(x, y)\| = \|x\|_E + \|y\|_F$. On dit que $T$ est **à graphe fermé** si $G(T)$ est fermé dans $E \times F$, c'est-à-dire : pour toute suite $(x_n)$ de $E$, si $x_n \to x$ dans $E$ et $Tx_n \to y$ dans $F$, alors $y = Tx$.`,
      },
      {
        term: "Isomorphisme d'espaces normés",
        statement: String.raw`Un **isomorphisme** (topologique) de $E$ sur $F$ est une application linéaire bijective $T : E \to F$ continue et d'inverse continu. Cela équivaut à l'existence de constantes $0 < c \le C$ telles que $c\,\|x\|_E \le \|Tx\|_F \le C\,\|x\|_E$ pour tout $x \in E$.`,
      },
    ],
    theorems: [
      {
        name: "Théorème de l'application ouverte (Banach-Schauder)",
        statement: String.raw`Soient $E$ et $F$ deux espaces de Banach et $T : E \to F$ linéaire, continue et **surjective**. Alors $T$ est ouverte : il existe $r > 0$ tel que $B_F(0, r) \subset T(B_E(0, 1))$.

En particulier, il existe $C > 0$ tel que tout $y \in F$ admette un antécédent $x \in E$ avec $\|x\|_E \le C\,\|y\|_F$.`,
        proofIdea: String.raw`Posons $A = \overline{T(B_E(0, 1))}$. Par surjectivité, $F = \bigcup_{n \ge 1} nA$ : le théorème de Baire dans $F$ complet donne un $nA$, donc $A$, d'intérieur non vide. Comme $A$ est convexe et symétrique, il contient alors une boule centrée en $0$ : $B_F(0, 2r) \subset A$, d'où par homogénéité $B_F(0, r2^{-n}) \subset \overline{T(B_E(0, 2^{-n-1}))}$ pour tout $n$. Reste à enlever l'adhérence : pour $\|y\| < r$, on choisit $x_1$ avec $\|x_1\| < \frac{1}{2}$ et $\|y - Tx_1\| < \frac{r}{2}$, puis $x_2$ avec $\|x_2\| < \frac{1}{4}$ et $\|y - Tx_1 - Tx_2\| < \frac{r}{4}$, etc. La série $\sum x_n$ converge absolument, donc converge dans $E$ complet, vers un $x$ de norme $< 1$, et $Tx = y$ par continuité de $T$.`,
      },
      {
        name: "Théorème d'isomorphisme de Banach",
        statement: String.raw`Soient $E$ et $F$ deux espaces de Banach et $T : E \to F$ linéaire, continue et **bijective**. Alors $T^{-1}$ est continue : $T$ est un isomorphisme.

Conséquence : si $N_1$ et $N_2$ sont deux normes sur un même espace vectoriel $E$, toutes deux **complètes**, et s'il existe $C > 0$ tel que $N_2 \le C\,N_1$, alors $N_1$ et $N_2$ sont équivalentes.`,
        proofIdea: String.raw`$T$ est ouverte par le théorème précédent : pour tout ouvert $U$ de $E$, $(T^{-1})^{-1}(U) = T(U)$ est ouvert, ce qui est la continuité de $T^{-1}$. Pour les normes, on applique ce résultat à l'identité $(E, N_1) \to (E, N_2)$, continue et bijective entre deux espaces de Banach : son inverse est continu, donc $N_1 \le C'\,N_2$.`,
      },
      {
        name: "Théorème du graphe fermé",
        statement: String.raw`Soient $E$ et $F$ deux espaces de Banach et $T : E \to F$ **linéaire**. Alors $T$ est continue si et seulement si son graphe est fermé dans $E \times F$.`,
        proofIdea: String.raw`Si $T$ est continue, $x_n \to x$ entraîne $Tx_n \to Tx$, donc le graphe est fermé (sans hypothèse de complétude). Réciproquement, $G(T)$ est un sous-espace vectoriel fermé de l'espace de Banach $E \times F$ : c'est un espace de Banach. La projection $p : G(T) \to E$, $(x, Tx) \mapsto x$, est linéaire, continue et bijective, donc $p^{-1}$ est continue par le théorème d'isomorphisme. Alors $T = q \circ p^{-1}$, où $q : (x, y) \mapsto y$ est continue, est continue.`,
      },
      {
        name: "Supplémentaires fermés et projecteurs",
        statement: String.raw`Soit $E$ un espace de Banach et $F$, $G$ deux sous-espaces vectoriels **fermés** tels que $E = F \oplus G$. Alors le projecteur sur $F$ parallèlement à $G$ est continu.`,
        proofIdea: String.raw`$F$ et $G$ sont des espaces de Banach (fermés dans $E$ complet), donc $F \times G$ aussi. L'application $S : F \times G \to E$, $(x, y) \mapsto x + y$, est linéaire, continue ($\|x + y\| \le \|x\| + \|y\|$) et bijective : $S^{-1}$ est continue. Le projecteur est la composée de $S^{-1}$ et de $(x, y) \mapsto x$.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Sans complétude, un inverse peut ne pas être continu : $\|\cdot\|_\infty$ et $\|\cdot\|_1$ sur $C([0, 1])$.`,
        explanation: String.raw`Avec $\|f\|_1 = \int_0^1 |f(t)|\,dt \le \|f\|_\infty$, l'identité $(C([0, 1]), \|\cdot\|_\infty) \to (C([0, 1]), \|\cdot\|_1)$ est linéaire, continue et bijective. Son inverse n'est pas continu : pour $f_n(t) = t^n$, $\|f_n\|_1 = \frac{1}{n+1} \to 0$ alors que $\|f_n\|_\infty = 1$. Le théorème d'isomorphisme ne s'applique pas, et il prouve même que $(C([0, 1]), \|\cdot\|_1)$ n'est pas complet.`,
      },
      {
        statement: String.raw`Un graphe fermé sans continuité : la dérivation sur $C^1([0, 1])$ muni de $\|\cdot\|_\infty$.`,
        explanation: String.raw`Soit $D : f \mapsto f'$ de $(C^1([0, 1]), \|\cdot\|_\infty)$ dans $(C([0, 1]), \|\cdot\|_\infty)$. Son graphe est fermé : si $f_n \to f$ et $f_n' \to g$ uniformément, avec $f \in C^1([0, 1])$, alors $f' = g$ (dérivation d'une limite uniforme). Pourtant $D$ n'est pas continue : $f_n(t) = t^n$ vérifie $\|f_n\|_\infty = 1$ et $\|Df_n\|_\infty = n$. L'espace de départ n'est pas complet : $C^1([0, 1])$ est dense dans $C([0, 1])$ pour $\|\cdot\|_\infty$ sans lui être égal, donc n'y est pas fermé.`,
      },
      {
        statement: String.raw`La surjectivité est indispensable : l'opérateur diagonal $T(x_n)_{n \in \mathbb{N}} = \big(\frac{x_n}{n+1}\big)_{n \in \mathbb{N}}$ sur $\ell^2$.`,
        explanation: String.raw`$T$ est linéaire, continue ($\|Tx\|_2 \le \|x\|_2$) et injective, mais pas surjective : $y = \big(\frac{1}{n+1}\big)_n \in \ell^2$ a pour seul antécédent possible la suite constante égale à $1$, qui n'est pas dans $\ell^2$. Donc $T$ n'est pas ouverte. Son image n'est pas fermée : sinon $T$ serait une bijection continue de $\ell^2$ sur l'espace de Banach $\operatorname{Im} T$, d'inverse continu, alors que $\|e_n\|_2 = 1$ et $\|T^{-1} e_n\|_2 = n + 1$.`,
      },
    ],
  },
};

export const OPEN_MAPPING_BANACH_METHOD: HandwrittenSheet = {
  notion: "open-mapping-banach",
  kind: "method",
  content: {
    goal: String.raw`Montrer qu'une application linéaire entre espaces de Banach est continue grâce au graphe fermé, ou obtenir la continuité d'un inverse, l'équivalence de deux normes ou une estimation $\|x\| \le C\,\|Tx\|$ grâce à l'application ouverte.`,
    whenToUse: String.raw`Un opérateur linéaire est défini partout sur un espace de Banach sans formule qui permette de le majorer directement ; on demande de montrer que deux normes complètes sont équivalentes ; on veut une constante dans une inégalité « à l'envers » dont on sait seulement qu'elle a un sens (bijectivité, surjectivité).`,
    steps: [
      {
        title: "Vérifier le cadre : linéarité et complétude des deux espaces",
        detail: String.raw`L'application doit être linéaire et définie sur $E$ tout entier, et $E$ **et** $F$ doivent être des espaces de Banach. Un sous-espace fermé d'un Banach et un produit fini de Banach sont des Banach. C'est l'hypothèse qu'il faut citer explicitement.`,
      },
      {
        title: "Pour la continuité : écrire le critère séquentiel du graphe fermé",
        detail: String.raw`Prendre une suite avec $x_n \to x$ dans $E$ **et** $Tx_n \to y$ dans $F$, et montrer $y = Tx$. Par linéarité, on peut se ramener à $x = 0$ : si $x_n \to 0$ et $Tx_n \to y$, montrer $y = 0$. Le gain par rapport à une preuve directe de continuité : la convergence de $(Tx_n)$ est une hypothèse, il ne reste qu'à identifier sa limite.`,
      },
      {
        title: "Identifier la limite dans une topologie plus faible",
        detail: String.raw`Trouver un moyen de « tester » les éléments de $F$ qui soit continu à la fois le long de $x_n \to x$ et de $Tx_n \to y$ : coordonnées dans un espace de suites, évaluation en un point dans un espace de fonctions continues, convergence presque partout d'une sous-suite dans $L^p$, une famille de formes linéaires continues qui sépare les points. Les deux limites coïncident alors test par test, donc $y = Tx$.`,
      },
      {
        title: "Pour un inverse ou deux normes : appliquer le théorème d'isomorphisme",
        detail: String.raw`Si $T$ est linéaire, continue et bijective entre deux Banach, $T^{-1}$ est continue : il existe $c > 0$ avec $\|Tx\| \ge c\,\|x\|$. Pour deux normes complètes $N_1$, $N_2$, il suffit de prouver **une** inégalité $N_2 \le C\,N_1$ : l'autre est automatique. Si $T$ est seulement injective d'image fermée, on applique le théorème à $T : E \to \operatorname{Im} T$.`,
      },
      {
        title: "Exploiter la constante",
        detail: String.raw`Les théorèmes donnent l'existence d'une constante, pas sa valeur. Pour la calculer ou l'encadrer, tester l'inégalité obtenue sur des vecteurs bien choisis (vecteurs de base, fonctions pics) et la comparer à une majoration directe.`,
      },
    ],
    pitfalls: [
      {
        statement: "Oublier la complétude de l'un des deux espaces.",
        counterexample: String.raw`Sur $C([0, 1])$, $\|\cdot\|_1 \le \|\cdot\|_\infty$ mais les deux normes ne sont pas équivalentes ($\|t^n\|_1 = \frac{1}{n+1}$, $\|t^n\|_\infty = 1$) : $\|\cdot\|_1$ n'est pas complète. De même, la dérivation sur $(C^1([0, 1]), \|\cdot\|_\infty)$ a un graphe fermé sans être continue.`,
      },
      {
        statement: "Appliquer le théorème du graphe fermé à une application non linéaire.",
        counterexample: String.raw`$f : \mathbb{R} \to \mathbb{R}$ définie par $f(x) = \frac{1}{x}$ si $x \neq 0$ et $f(0) = 0$ a un graphe fermé dans $\mathbb{R}^2$ (une hyperbole et le point $(0, 0)$), mais n'est pas continue en $0$.`,
      },
      {
        statement: String.raw`Confondre « graphe fermé » et « image fermée », ou appliquer l'application ouverte sans surjectivité.`,
        counterexample: String.raw`$T : \ell^2 \to \ell^2$, $(x_n) \mapsto \big(\frac{x_n}{n+1}\big)$ est continue, donc à graphe fermé, mais son image est dense (elle contient les suites à support fini) et distincte de $\ell^2$ (elle ne contient pas $\big(\frac{1}{n+1}\big)$) : elle n'est pas fermée, et $T$ n'est pas ouverte.`,
      },
      {
        statement: String.raw`Dans la vérification du graphe fermé, supposer seulement $x_n \to x$ et chercher à prouver que $(Tx_n)$ converge : c'est la continuité elle-même que l'on tente alors de démontrer. Il faut supposer les **deux** convergences et n'identifier que la limite.`,
      },
    ],
    workedExample: {
      statement: String.raw`Soit $a = (a_n)_{n \in \mathbb{N}}$ une suite de nombres complexes telle que, pour tout $x = (x_n) \in \ell^2$, la suite $(a_n x_n)_{n \in \mathbb{N}}$ soit encore dans $\ell^2$. On pose $Tx = (a_n x_n)_{n \in \mathbb{N}}$.

1. Montrer que $T : \ell^2 \to \ell^2$ est continue.
2. En déduire que $a$ est bornée et que $\|T\| = \sup_{n} |a_n|$.`,
      solution: String.raw`**1.** Par hypothèse, $T$ est bien définie de $\ell^2$ dans $\ell^2$, et elle est linéaire. L'espace $\ell^2$ est un espace de Banach : par le théorème du graphe fermé, il suffit de montrer que le graphe de $T$ est fermé.

Soit $(x^{(k)})_{k}$ une suite de $\ell^2$ telle que $x^{(k)} \to x$ et $Tx^{(k)} \to y$ dans $\ell^2$. Fixons $n \in \mathbb{N}$. Pour tout $z \in \ell^2$, $|z_n| \le \|z\|_2$, donc la convergence dans $\ell^2$ entraîne la convergence de chaque coordonnée :
$$\big|x^{(k)}_n - x_n\big| \le \|x^{(k)} - x\|_2 \to 0, \qquad \big|a_n x^{(k)}_n - y_n\big| \le \|Tx^{(k)} - y\|_2 \to 0.$$
La première limite donne $a_n x^{(k)}_n \to a_n x_n$ quand $k \to +\infty$, la seconde $a_n x^{(k)}_n \to y_n$. Par unicité de la limite, $y_n = a_n x_n$ pour tout $n$, c'est-à-dire $y = Tx$. Le graphe de $T$ est fermé, donc $T$ est continue.

**2.** Notons $e_n$ la suite dont le terme d'indice $n$ vaut $1$ et les autres $0$ : $\|e_n\|_2 = 1$ et $Te_n = a_n e_n$. Comme $T$ est continue,
$$|a_n| = \|Te_n\|_2 \le \|T\|\,\|e_n\|_2 = \|T\|.$$
Donc $a$ est bornée et $M = \sup_n |a_n| \le \|T\|$. Réciproquement, pour tout $x \in \ell^2$,
$$\|Tx\|_2^2 = \sum_{n=0}^{+\infty} |a_n|^2 |x_n|^2 \le M^2 \sum_{n=0}^{+\infty} |x_n|^2 = M^2\,\|x\|_2^2,$$
donc $\|T\| \le M$. Finalement $\|T\| = \sup_n |a_n|$.

Le graphe fermé a fourni la continuité sans aucune majoration : l'hypothèse ne donnait que l'appartenance de $Tx$ à $\ell^2$, vecteur par vecteur, et c'est la complétude de $\ell^2$ qui la transforme en une borne uniforme.`,
    },
  },
};
