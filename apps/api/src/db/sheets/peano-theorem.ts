import type { HandwrittenSheet } from "./define.ts";

export const PEANO_THEOREM_COURSE: HandwrittenSheet = {
  notion: "peano-theorem",
  kind: "course",
  content: {
    intro: String.raw`En dimension finie, la seule continuité du second membre suffit à l'existence locale d'une solution de $x' = f(t, x)$, $x(t_0) = x_0$ : c'est le théorème de Cauchy-Peano, obtenu par compacité (Ascoli) et non par point fixe. Le prix à payer est la perte de l'unicité, que seule une hypothèse supplémentaire (Lipschitz, par exemple) restaure.`,
    definitions: [
      {
        term: "Problème de Cauchy, solution",
        statement: String.raw`Soit $U$ un ouvert de $\mathbb{R} \times \mathbb{R}^n$, $f : U \to \mathbb{R}^n$ **continue** et $(t_0, x_0) \in U$. Une **solution** du problème de Cauchy
$$x' = f(t, x), \qquad x(t_0) = x_0$$
est un couple $(J, x)$ où $J$ est un intervalle d'intérieur non vide contenant $t_0$ et $x : J \to \mathbb{R}^n$ une fonction dérivable telle que $(t, x(t)) \in U$ et $x'(t) = f(t, x(t))$ pour tout $t \in J$, avec $x(t_0) = x_0$. Il revient au même de demander que $x$ soit continue, à graphe dans $U$, et vérifie la **forme intégrale** $x(t) = x_0 + \int_{t_0}^{t} f(s, x(s))\, ds$ sur $J$.`,
      },
      {
        term: "Cylindre de sécurité",
        statement: String.raw`Soit $a > 0$ et $r > 0$ tels que $C = [t_0 - a, t_0 + a] \times B_f(x_0, r) \subset U$. Comme $C$ est compact, $M = \sup_C \|f\|$ est fini. On pose $T = \min\big(a, \frac{r}{M}\big)$ (et $T = a$ si $M = 0$). Le cylindre $[t_0 - T, t_0 + T] \times B_f(x_0, r)$ est un **cylindre de sécurité** : une courbe issue de $x_0$ à l'instant $t_0$ et de vitesse majorée par $M$ ne sort pas de la boule $B_f(x_0, r)$ pendant la durée $T$.`,
      },
      {
        term: "Solution maximale, unicité locale",
        statement: String.raw`Une solution $(J, x)$ est **maximale** si elle n'admet aucun prolongement strict : toute solution $(\tilde{J}, \tilde{x})$ avec $J \subset \tilde{J}$ et $\tilde{x} = x$ sur $J$ vérifie $\tilde{J} = J$. Il y a **unicité locale** en $(t_0, x_0)$ si deux solutions quelconques du problème de Cauchy en $(t_0, x_0)$ coïncident sur un voisinage de $t_0$ dans l'intersection de leurs intervalles.`,
      },
    ],
    theorems: [
      {
        name: "Théorème de Cauchy-Peano (Cauchy-Peano-Arzelà)",
        statement: String.raw`Soit $U$ un ouvert de $\mathbb{R} \times \mathbb{R}^n$, $f : U \to \mathbb{R}^n$ continue et $(t_0, x_0) \in U$. Avec les notations $a$, $r$, $M$, $T$ du cylindre de sécurité, le problème de Cauchy $x' = f(t, x)$, $x(t_0) = x_0$ admet au moins une solution définie sur $[t_0 - T, t_0 + T]$, à valeurs dans $B_f(x_0, r)$.

Aucune unicité n'est affirmée.`,
        proofIdea: String.raw`On construit des solutions approchées sur $[t_0, t_0 + T]$ (même chose à gauche), par exemple avec retard : $x_k(t) = x_0$ sur $[t_0, t_0 + \frac{T}{k}]$, puis $x_k(t) = x_0 + \int_{t_0}^{t - T/k} f(s, x_k(s))\, ds$, ce qui définit $x_k$ de proche en proche. Chaque $x_k$ est à valeurs dans $B_f(x_0, r)$ et $M$-lipschitzienne : la suite $(x_k)$ est bornée et équicontinue, donc par Ascoli une sous-suite converge uniformément vers une fonction continue $x$. Comme $f$ est uniformément continue sur le compact $C$, $f(s, x_k(s)) \to f(s, x(s))$ uniformément, et le terme de retard est majoré par $M \frac{T}{k}$ : à la limite, $x$ vérifie la forme intégrale. On peut aussi utiliser les lignes polygonales d'Euler.`,
      },
      {
        name: "Solutions maximales et sortie de tout compact",
        statement: String.raw`Soit $f : U \to \mathbb{R}^n$ continue sur un ouvert $U$ de $\mathbb{R} \times \mathbb{R}^n$.

1. Toute solution se prolonge en une solution maximale (non unique en général), et l'intervalle d'une solution maximale est ouvert : $J = \,]\alpha, \beta[$.
2. Si $x : \,]\alpha, \beta[ \,\to \mathbb{R}^n$ est maximale, alors pour tout compact $K \subset U$ il existe $t_K < \beta$ tel que $(t, x(t)) \notin K$ pour tout $t \in \,]t_K, \beta[$ (et de même en $\alpha$).

En particulier, si $U = I \times \mathbb{R}^n$ avec $I$ un intervalle ouvert et si $\beta < \sup I$, alors $\|x(t)\| \to +\infty$ quand $t \to \beta$.`,
        proofIdea: String.raw`Le point 1 s'obtient par le lemme de Zorn appliqué à l'ensemble des prolongements, ordonné par prolongement ; si $J$ contenait sa borne $\beta$, Peano appliqué en $(\beta, x(\beta))$ prolongerait la solution. Pour le point 2, sinon il existe $t_k \to \beta$ avec $(t_k, x(t_k)) \to (\beta, x^*) \in K \subset U$. Sur un cylindre compact autour de $(\beta, x^*)$ contenu dans $U$, $\|f\| \le M$ : pour $k$ grand, la solution issue de $(t_k, x(t_k))$ n'a pas le temps de quitter ce cylindre avant $\beta$, donc $x$ est $M$-lipschitzienne près de $\beta$ et tend vers $x^*$. Prolongée par $x^*$ en $\beta$, elle reste solution (forme intégrale), et Peano en $(\beta, x^*)$ la prolonge au-delà : contradiction avec la maximalité.`,
      },
      {
        name: "Équation scalaire autonome : unicité hors des zéros",
        statement: String.raw`Soit $g : I \to \mathbb{R}$ continue sur un intervalle ouvert $I$ et $x_0 \in I$ tel que $g(x_0) \neq 0$. Alors il y a unicité locale pour $x' = g(x)$, $x(t_0) = x_0$, sans aucune hypothèse de Lipschitz : au voisinage de $t_0$, toute solution vérifie
$$\int_{x_0}^{x(t)} \frac{du}{g(u)} = t - t_0.$$`,
        proofIdea: String.raw`Par continuité, $g$ ne s'annule pas sur un intervalle ouvert $V$ contenant $x_0$, et $G(y) = \int_{x_0}^{y} \frac{du}{g(u)}$ est un $C^1$-difféomorphisme de $V$ sur son image. Une solution $x$ reste dans $V$ près de $t_0$ et $(G \circ x)'(t) = \frac{x'(t)}{g(x(t))} = 1$, donc $G(x(t)) = t - t_0$ et $x(t) = G^{-1}(t - t_0)$ : la solution est imposée.`,
      },
      {
        name: "La dimension finie est indispensable",
        statement: String.raw`Le théorème de Cauchy-Peano est faux en dimension infinie. Dans l'espace de Banach $c_0$ des suites réelles de limite nulle, muni de $\|\cdot\|_\infty$, l'application
$$f : c_0 \to c_0, \qquad f(x) = \Big(\sqrt{|x_n|} + \frac{1}{n + 1}\Big)_{n \in \mathbb{N}}$$
est continue, mais le problème $x' = f(x)$, $x(0) = 0$ n'a de solution sur aucun intervalle d'intérieur non vide contenant $0$ (exemple de Dieudonné).`,
        proofIdea: String.raw`$f$ est continue car $\big|\sqrt{|a|} - \sqrt{|b|}\big| \le \sqrt{|a - b|}$, d'où $\|f(x) - f(y)\|_\infty \le \sqrt{\|x - y\|_\infty}$. Si $x$ était une solution, chaque coordonnée vérifierait $x_n' = \sqrt{|x_n|} + \frac{1}{n + 1} > 0$ et $x_n(0) = 0$ : pour $t > 0$, $x_n(t) > 0$ et $(\sqrt{x_n})' = \frac{x_n'}{2\sqrt{x_n}} \ge \frac{1}{2}$, donc $x_n(t) \ge \frac{t^2}{4}$ pour tout $n$ ; le même calcul appliqué à $-x_n$ en remontant le temps donne $|x_n(t)| \ge \frac{t^2}{4}$ pour $t < 0$. Alors $x(t) \notin c_0$ dès que $t \neq 0$. La preuve de Peano échoue parce que les boules fermées de $c_0$ ne sont pas compactes : Ascoli ne s'applique plus.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Non-unicité : $x' = \sqrt{|x|}$, $x(0) = 0$ a une infinité de solutions sur $\mathbb{R}$.`,
        explanation: String.raw`$x \mapsto \sqrt{|x|}$ est continue sur $\mathbb{R}$, mais pas lipschitzienne au voisinage de $0$ ($\frac{\sqrt{h}}{h} \to +\infty$ quand $h \to 0^+$). La fonction nulle est solution, et pour tout $c \ge 0$ la fonction
$$x_c(t) = 0 \ \text{ si } t \le c, \qquad x_c(t) = \frac{(t - c)^2}{4} \ \text{ si } t \ge c$$
aussi : elle est $C^1$ (dérivée nulle au raccord) et, pour $t \ge c$, $x_c'(t) = \frac{t - c}{2} = \sqrt{x_c(t)}$. De même, $t \mapsto -\frac{(t - b)^2}{4}$ pour $t \le b$, prolongée par $0$, convient pour tout $b \le 0$.`,
      },
      {
        statement: String.raw`Unicité locale sans unicité globale : $x' = \sqrt{|x|}$, $x(0) = 1$.`,
        explanation: String.raw`Ici $g(x_0) = 1 \neq 0$ : il y a unicité locale, et $2\sqrt{x(t)} - 2 = t$ donne $x(t) = \frac{(t + 2)^2}{4}$ tant que $x > 0$, c'est-à-dire sur $]-2, +\infty[$. Mais en $t = -2$ la solution atteint le zéro $0$ de $g$, où l'unicité est perdue : on peut la prolonger à gauche par $0$, ou par $0$ sur $[b, -2]$ puis $-\frac{(t - b)^2}{4}$ pour $t \le b$, avec $b \le -2$ quelconque. Le problème a une infinité de solutions maximales.`,
      },
      {
        statement: String.raw`La continuité est indispensable : $f(x) = -1$ si $x \ge 0$, $f(x) = 1$ si $x < 0$.`,
        explanation: String.raw`Le problème $x' = f(x)$, $x(0) = 0$ n'a aucune solution sur un intervalle $[0, \delta[$ avec $\delta > 0$. En effet, on aurait $x'(0) = -1$, donc $x(t_1) < 0$ pour un $t_1 \in \,]0, \delta[$. Soit $s = \sup\{t \in [0, t_1] : x(t) \ge 0\}$ : par continuité $x(s) = 0$, et $x < 0$ sur $]s, t_1]$, donc $x' = 1$ sur $]s, t_1]$ et, par les accroissements finis, $x(t_1) = x(s) + (t_1 - s) > 0$ : contradiction.`,
      },
    ],
  },
};

export const PEANO_THEOREM_METHOD: HandwrittenSheet = {
  notion: "peano-theorem",
  kind: "method",
  content: {
    goal: String.raw`Établir l'existence de solutions d'un problème de Cauchy dont le second membre est seulement continu, décider s'il y a unicité, et, quand elle est en défaut, décrire toutes les solutions.`,
    whenToUse: String.raw`Le second membre contient une racine, une puissance $|x|^{\alpha}$ avec $0 < \alpha < 1$, ou toute expression continue mais non localement lipschitzienne en $x$ ; l'énoncé demande « existe-t-il une solution ? », « est-elle unique ? » ou « trouver toutes les solutions ».`,
    steps: [
      {
        title: "Vérifier la continuité et obtenir l'existence",
        detail: String.raw`Montrer que $f$ est continue sur un ouvert $U$ de $\mathbb{R} \times \mathbb{R}^n$ contenant $(t_0, x_0)$ : Cauchy-Peano donne une solution locale. Si un temps d'existence est demandé, choisir un cylindre $[t_0 - a, t_0 + a] \times B_f(x_0, r) \subset U$, majorer $\|f\|$ par $M$ sur ce cylindre et prendre $T = \min\big(a, \frac{r}{M}\big)$.`,
      },
      {
        title: "Localiser les points où Lipschitz est en défaut",
        detail: String.raw`Là où $f$ est localement lipschitzienne en $x$ (par exemple de classe $C^1$), Cauchy-Lipschitz donne l'unicité locale et il n'y a rien de plus à faire. Repérer les points restants : typiquement les zéros de l'expression sous la racine. Pour prouver que $f$ n'y est pas lipschitzienne, montrer qu'un taux d'accroissement $\frac{|f(t, x) - f(t, y)|}{|x - y|}$ n'est pas borné.`,
      },
      {
        title: "Équation scalaire autonome : séparer les variables",
        detail: String.raw`Pour $x' = g(x)$ avec $g$ continue : tant que $g(x(t)) \neq 0$, la solution est imposée par $\int_{x_0}^{x(t)} \frac{du}{g(u)} = t - t_0$. En un zéro $x_0$ de $g$, la constante $x_0$ est solution ; si de plus $g > 0$ sur $]x_0, x_0 + \eta]$, il existe une solution issue de $x_0$ à l'instant $t_0$ qui prend une valeur $> x_0$ à un instant $t > t_0$ si et seulement si $\int_{x_0}^{x_0 + \eta} \frac{du}{g(u)}$ converge : c'est le temps mis pour quitter l'équilibre, qui doit être fini.`,
      },
      {
        title: "Recoller les morceaux",
        detail: String.raw`Les solutions s'obtiennent en raccordant une solution constante (sur un zéro de $g$) et des branches données par la séparation des variables. À chaque raccord, vérifier que la fonction obtenue est dérivable et que l'équation y est satisfaite : les dérivées à gauche et à droite doivent coïncider avec $f(t, x(t))$. Chaque instant de raccord est un paramètre libre : c'est ainsi qu'apparaît une infinité de solutions.`,
      },
      {
        title: "Étudier le prolongement",
        detail: String.raw`Pour montrer qu'une solution maximale est globale sur $U = I \times \mathbb{R}^n$, utiliser la sortie de tout compact : il suffit de borner $\|x(t)\|$ sur tout segment de $I$ (par exemple par le lemme de Gronwall si $\|f(t, x)\| \le A + B\|x\|$). Cet argument reste valable sans unicité.`,
      },
    ],
    pitfalls: [
      {
        statement: "Déduire l'unicité de la seule continuité du second membre.",
        counterexample: String.raw`$x' = \sqrt{|x|}$, $x(0) = 0$ : la fonction nulle et $t \mapsto \frac{t^2}{4}\mathbf{1}_{t \ge 0}$ sont deux solutions distinctes sur $\mathbb{R}$.`,
      },
      {
        statement: "Recoller des formules sans vérifier l'équation sur chaque morceau, signes compris.",
        counterexample: String.raw`$t \mapsto \frac{t^2}{4}$ n'est **pas** solution de $x' = \sqrt{|x|}$ sur $\mathbb{R}$ : pour $t < 0$, $x'(t) = \frac{t}{2} < 0$ alors que $\sqrt{|x(t)|} = \frac{|t|}{2} > 0$. Une solution de cette équation est nécessairement croissante.`,
      },
      {
        statement: "Confondre unicité locale au point de départ et unicité de la solution maximale.",
        counterexample: String.raw`Pour $x' = \sqrt{|x|}$, $x(0) = 1$, la solution est unique sur $]-2, +\infty[$ où elle vaut $\frac{(t + 2)^2}{4}$, mais elle se prolonge d'une infinité de façons pour $t \le -2$.`,
      },
      {
        statement: "Appliquer Cauchy-Peano dans un espace de Banach de dimension infinie.",
        counterexample: String.raw`Dans $c_0$, le problème $x_n' = \sqrt{|x_n|} + \frac{1}{n + 1}$, $x_n(0) = 0$ pour tout $n$ a un second membre continu et aucune solution : on aurait $|x_n(t)| \ge \frac{t^2}{4}$ pour tout $n$.`,
      },
    ],
    workedExample: {
      statement: String.raw`On considère l'équation $(E)$ : $x' = 3|x|^{2/3}$ sur $\mathbb{R}$.

1. Justifier que tout problème de Cauchy pour $(E)$ admet une solution locale. Peut-on appliquer le théorème de Cauchy-Lipschitz en $(t_0, 0)$ ?
2. Déterminer toutes les solutions de $(E)$ définies sur $\mathbb{R}$ telles que $x(0) = 0$.
3. Déterminer toutes les solutions de $(E)$ définies sur $\mathbb{R}$ telles que $x(0) = 1$. Y a-t-il unicité locale ? unicité globale ?`,
      solution: String.raw`**1.** La fonction $g : x \mapsto 3|x|^{2/3}$ est continue sur $\mathbb{R}$ : le théorème de Cauchy-Peano donne une solution locale pour toute donnée $(t_0, x_0)$. Elle est $C^1$ sur $\mathbb{R}^*$, donc localement lipschitzienne en dehors de $0$, mais pas au voisinage de $0$ : $\frac{g(h) - g(0)}{h} = 3h^{-1/3} \to +\infty$ quand $h \to 0^+$. Cauchy-Lipschitz ne s'applique donc pas en $(t_0, 0)$.

**2.** *Analyse.* Soit $x$ une solution sur $\mathbb{R}$ avec $x(0) = 0$. Comme $x' = 3|x|^{2/3} \ge 0$, $x$ est croissante. L'ensemble $Z = \{t : x(t) = 0\}$ est fermé (continuité), contient $0$, et c'est un intervalle (croissance) : $Z = \{t \in \mathbb{R} : a \le t \le b\}$ avec $-\infty \le a \le 0 \le b \le +\infty$.

Supposons $b < +\infty$. Sur $]b, +\infty[$, $x > 0$, donc $y = x^{1/3}$ est dérivable et
$$y' = \frac{x'}{3x^{2/3}} = 1.$$
Ainsi $y(t) = t + c$ sur $]b, +\infty[$, et $y(t) \to x(b)^{1/3} = 0$ quand $t \to b^+$ impose $c = -b$ : $x(t) = (t - b)^3$ pour $t \ge b$.

Supposons $a > -\infty$. Sur $]-\infty, a[$, $x < 0$ ; avec $y = -(-x)^{1/3}$ (la racine cubique réelle de $x$), on a $y^3 = x$, donc $3y^2 y' = x' = 3|x|^{2/3} = 3y^2$ et $y' = 1$ puisque $y \neq 0$. Comme $y(t) \to 0$ quand $t \to a^-$, $y(t) = t - a$ et $x(t) = (t - a)^3$ pour $t \le a$.

*Synthèse.* Pour $-\infty \le a \le 0 \le b \le +\infty$, posons
$$x_{a,b}(t) = (t - a)^3 \ \text{ si } t \le a, \qquad x_{a,b}(t) = 0 \ \text{ si } a \le t \le b, \qquad x_{a,b}(t) = (t - b)^3 \ \text{ si } t \ge b.$$
Pour tout réel $c$, $t \mapsto (t - c)^3$ a pour dérivée $3(t - c)^2 = 3\big|(t - c)^3\big|^{2/3}$ : chaque morceau vérifie $(E)$. Aux raccords $t = a$ et $t = b$, les dérivées à gauche et à droite sont nulles, et $3|0|^{2/3} = 0$ : $x_{a,b}$ est dérivable sur $\mathbb{R}$ et solution de $(E)$, avec $x_{a,b}(0) = 0$.

Les solutions cherchées sont donc exactement les $x_{a,b}$ : il y en a une infinité (dont la fonction nulle, pour $a = -\infty$ et $b = +\infty$, et $t \mapsto t^3$, pour $a = b = 0$).

**3.** Soit $x$ une solution sur $\mathbb{R}$ avec $x(0) = 1$. Elle est croissante, donc $x \ge 1 > 0$ sur $[0, +\infty[$. Soit $]c, +\infty[$ le plus grand intervalle ouvert contenant $0$ sur lequel $x > 0$. Comme en 2, $y = x^{1/3}$ y vérifie $y' = 1$ et $y(0) = 1$, donc $x(t) = (t + 1)^3$ sur $]c, +\infty[$. Cette expression doit rester strictement positive : $c \ge -1$. Si l'on avait $c > -1$, alors par continuité $x(c) = (c + 1)^3 > 0$ et $x$ serait strictement positive sur un voisinage de $c$, ce qui contredit la maximalité de l'intervalle. Donc $c = -1$, $x(t) = (t + 1)^3$ pour $t \ge -1$, et $x(-1) = 0$.

L'équation étant autonome, $\tilde{x} : t \mapsto x(t - 1)$ est une solution sur $\mathbb{R}$ avec $\tilde{x}(0) = 0$ : d'après 2, $\tilde{x} = x_{a,b}$, et comme $\tilde{x}(t) = t^3 > 0$ pour $t > 0$, on a $b = 0$. Réciproquement tout $t \mapsto x_{a,0}(t + 1)$ convient. Les solutions sont donc les fonctions
$$x(t) = (t + 1)^3 \ \text{ si } t \ge -1, \qquad x(t) = 0 \ \text{ si } a - 1 \le t \le -1, \qquad x(t) = (t + 1 - a)^3 \ \text{ si } t \le a - 1,$$
avec $-\infty \le a \le 0$.

Il y a **unicité locale** en $(0, 1)$ : toutes les solutions valent $(t + 1)^3$ sur $[-1, +\infty[$ (ce que donnait déjà Cauchy-Lipschitz, $g$ étant $C^1$ près de $1$). Il n'y a **pas unicité globale** : la solution atteint l'équilibre $0$ à l'instant $-1$, où l'unicité est perdue, et le paramètre $a$ est libre.`,
    },
  },
};
