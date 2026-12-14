import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const PARTIAL_DERIVATIVES_COURSE: HandwrittenSheet = {
  notion: "partial-derivatives",
  kind: "course",
  content: {
    intro: r`Dériver une fonction de plusieurs variables par rapport à l'une d'elles, c'est figer les autres et dériver comme en une variable. Ces dérivées partielles mesurent la variation de la fonction le long des axes ; lorsqu'elles sont continues, elles décrivent sa variation dans toutes les directions.`,
    definitions: [
      {
        term: "Dérivée partielle",
        statement: r`Soit $U$ un ouvert de $\mathbb{R}^n$, $f : U \to \mathbb{R}$, $a \in U$ et $(e_1, \dots, e_n)$ la base canonique. On dit que $f$ admet une **dérivée partielle par rapport à $x_i$** en $a$ si la limite
$$\frac{\partial f}{\partial x_i}(a) = \lim_{t \to 0} \frac{f(a + t e_i) - f(a)}{t}$$
existe et est finie. C'est la dérivée en $a_i$ de la $i$-ème application partielle $t \mapsto f(a_1, \dots, t, \dots, a_n)$. On la note aussi $\partial_i f(a)$. Pour $n = 2$ : $\dfrac{\partial f}{\partial x}(a, b) = \displaystyle\lim_{t \to 0} \dfrac{f(a + t, b) - f(a, b)}{t}$.`,
      },
      {
        term: "Dérivée selon un vecteur",
        statement: r`Pour $v \in \mathbb{R}^n$, la **dérivée de $f$ en $a$ selon $v$** est, si elle existe, $D_v f(a) = \displaystyle\lim_{t \to 0} \dfrac{f(a + tv) - f(a)}{t}$ : c'est la dérivée en $0$ de $t \mapsto f(a + tv)$. Les dérivées partielles sont les dérivées selon les vecteurs de la base canonique : $\dfrac{\partial f}{\partial x_i}(a) = D_{e_i} f(a)$.`,
      },
      {
        term: "Classe C¹, dérivées partielles secondes",
        statement: r`$f$ est **de classe $C^1$** sur $U$ si ses $n$ dérivées partielles existent en tout point de $U$ et sont continues sur $U$. Si $\dfrac{\partial f}{\partial x_j}$ admet elle-même une dérivée partielle par rapport à $x_i$, on la note $\dfrac{\partial^2 f}{\partial x_i \partial x_j}$ ; $f$ est de classe $C^2$ si toutes ces dérivées secondes existent et sont continues. Le théorème de Schwarz dit qu'alors l'ordre de dérivation n'importe pas.`,
      },
    ],
    theorems: [
      {
        name: "Règles de calcul",
        statement: r`Si $f$ et $g$ admettent des dérivées partielles par rapport à $x_i$ en $a$, alors $f + g$, $\lambda f$, $fg$ et, si $g(a) \neq 0$, $\dfrac{f}{g}$ aussi, avec les formules habituelles : $\partial_i(fg) = (\partial_i f)\, g + f\, (\partial_i g)$, $\partial_i\!\left(\dfrac{f}{g}\right) = \dfrac{(\partial_i f)\, g - f\, (\partial_i g)}{g^2}$. Si $\varphi$ est une fonction d'une variable dérivable en $f(a)$, alors $\partial_i(\varphi \circ f)(a) = \varphi'(f(a))\, \partial_i f(a)$. En conséquence, sommes, produits, quotients et composées de ce type de fonctions de classe $C^1$ sont de classe $C^1$ ; les fonctions polynomiales le sont sur $\mathbb{R}^n$.`,
        proofIdea: r`Ce sont les règles de dérivation d'une variable, appliquées à la $i$-ème application partielle.`,
      },
      {
        name: "Développement limité à l'ordre 1 d'une fonction de classe C¹",
        statement: r`Si $f$ est de classe $C^1$ sur l'ouvert $U$, alors pour tout $a \in U$, quand $h = (h_1, \dots, h_n) \to 0$ :
$$f(a + h) = f(a) + \sum_{i=1}^{n} \frac{\partial f}{\partial x_i}(a)\, h_i + o(\|h\|).$$
En particulier, $f$ est continue sur $U$ et admet en tout point une dérivée selon tout vecteur $v = (v_1, \dots, v_n)$ :
$$D_v f(a) = \sum_{i=1}^{n} v_i\, \frac{\partial f}{\partial x_i}(a).$$`,
        proofIdea: r`Pour $n = 2$, écrire $f(a + h) - f(a) = \big[f(a_1 + h_1, a_2 + h_2) - f(a_1, a_2 + h_2)\big] + \big[f(a_1, a_2 + h_2) - f(a_1, a_2)\big]$ et appliquer à chaque crochet le théorème des accroissements finis, dans une seule variable. On obtient $h_1\, \partial_1 f(c) + h_2\, \partial_2 f(c')$ avec $c$ et $c'$ à distance au plus $\|h\|$ de $a$, et la continuité des dérivées partielles en $a$ permet de remplacer $c$ et $c'$ par $a$ au prix d'un $o(\|h\|)$.`,
      },
      {
        name: "Dérivée le long d'un chemin (règle de la chaîne)",
        statement: r`Soit $f$ de classe $C^1$ sur $U$, $I$ un intervalle et $x_1, \dots, x_n : I \to \mathbb{R}$ des fonctions dérivables telles que $\gamma(t) = (x_1(t), \dots, x_n(t)) \in U$ pour tout $t \in I$. Alors $g = f \circ \gamma$ est dérivable sur $I$ et
$$g'(t) = \sum_{i=1}^{n} \frac{\partial f}{\partial x_i}(\gamma(t))\, x_i'(t).$$
Pour $n = 2$ : $\dfrac{d}{dt} f(x(t), y(t)) = \dfrac{\partial f}{\partial x}(x(t), y(t))\, x'(t) + \dfrac{\partial f}{\partial y}(x(t), y(t))\, y'(t)$.`,
        proofIdea: r`Reporter $\gamma(t + s) = \gamma(t) + s\gamma'(t) + o(s)$ dans le développement limité de $f$ au point $\gamma(t)$, avec $h = \gamma(t + s) - \gamma(t)$, puis diviser par $s$.`,
      },
      {
        name: "Dérivées partielles nulles",
        statement: r`Soit $U$ un ouvert **convexe** de $\mathbb{R}^n$ (une boule, un pavé ouvert, $\mathbb{R}^n$…) et $f$ de classe $C^1$ sur $U$. Si toutes les dérivées partielles de $f$ sont nulles sur $U$, alors $f$ est constante. De même, si seule $\dfrac{\partial f}{\partial x_i}$ est nulle sur $U$, alors $f$ ne dépend pas de la variable $x_i$.`,
        proofIdea: r`Pour $a, b \in U$, le segment $[a, b]$ est dans $U$ et $g(t) = f(a + t(b - a))$ a une dérivée nulle sur $[0, 1]$ par la règle de la chaîne : $f(b) = g(1) = g(0) = f(a)$. Pour le second point, appliquer le résultat d'une variable sur les segments parallèles à $e_i$, contenus dans $U$ par convexité.`,
      },
    ],
    examples: [
      {
        statement: r`$f(x, y) = x^2 y + \sin(xy)$ sur $\mathbb{R}^2$.`,
        explanation: r`En figeant $y$ : $\dfrac{\partial f}{\partial x}(x, y) = 2xy + y\cos(xy)$. En figeant $x$ : $\dfrac{\partial f}{\partial y}(x, y) = x^2 + x\cos(xy)$. Ces deux fonctions sont continues : $f$ est de classe $C^1$ sur $\mathbb{R}^2$.`,
      },
      {
        statement: r`$f(x, y) = \dfrac{xy}{x^2 + y^2}$ si $(x, y) \neq (0, 0)$, $f(0, 0) = 0$ : des dérivées partielles sans continuité.`,
        explanation: r`$f(t, 0) = 0$ et $f(0, t) = 0$ pour tout $t$, donc $\dfrac{\partial f}{\partial x}(0, 0) = \dfrac{\partial f}{\partial y}(0, 0) = 0$. Pourtant $f$ n'est pas continue en $(0, 0)$, puisque $f(t, t) = \dfrac{1}{2}$ pour $t \neq 0$. L'existence des dérivées partielles en un point n'entraîne donc pas la continuité : elles ne renseignent que sur les axes. Cette fonction n'est pas de classe $C^1$ sur $\mathbb{R}^2$.`,
      },
      {
        statement: r`La norme euclidienne $N(x, y) = \sqrt{x^2 + y^2}$.`,
        explanation: r`Pour $(x, y) \neq (0, 0)$ : $\dfrac{\partial N}{\partial x}(x, y) = \dfrac{x}{\sqrt{x^2 + y^2}}$ et $\dfrac{\partial N}{\partial y}(x, y) = \dfrac{y}{\sqrt{x^2 + y^2}}$, et $N$ est de classe $C^1$ sur $\mathbb{R}^2 \setminus \{(0, 0)\}$. En $(0, 0)$, $\dfrac{N(t, 0) - N(0, 0)}{t} = \dfrac{|t|}{t}$ n'a pas de limite quand $t \to 0$ : $N$ est continue en $(0, 0)$ mais n'y a pas de dérivées partielles.`,
      },
    ],
  },
};

export const PARTIAL_DERIVATIVES_METHOD: HandwrittenSheet = {
  notion: "partial-derivatives",
  kind: "method",
  content: {
    goal: r`Étudier l'existence des dérivées partielles et le caractère $C^1$ d'une fonction de deux variables définie par une formule en dehors d'un point et par une valeur particulière en ce point.`,
    whenToUse: r`La fonction est donnée par un quotient pour $(x, y) \neq (0, 0)$ et par $f(0, 0) = 0$ (ou une situation analogue : valeur absolue, racine carrée, définition par cas), et on demande si elle admet des dérivées partielles, si elle est de classe $C^1$.`,
    steps: [
      {
        title: "En dehors du point : règles de calcul",
        detail: r`Sur l'ouvert où la formule est valable, $f$ est de classe $C^1$ par opérations. Calculer $\dfrac{\partial f}{\partial x}$ et $\dfrac{\partial f}{\partial y}$ avec les règles usuelles, en figeant l'autre variable.`,
      },
      {
        title: "Au point particulier : revenir à la définition",
        detail: r`La formule n'y est pas valable. Former les taux d'accroissement
$$\frac{f(t, 0) - f(0, 0)}{t} \qquad\text{et}\qquad \frac{f(0, t) - f(0, 0)}{t}$$
et chercher leur limite quand $t \to 0$. Si elle existe et est finie, c'est la dérivée partielle.`,
      },
      {
        title: "Étudier la continuité des dérivées partielles au point",
        detail: r`C'est une question de limite d'une fonction de deux variables : comparer $\displaystyle\lim_{(x, y) \to (0, 0)} \dfrac{\partial f}{\partial x}(x, y)$ à la valeur $\dfrac{\partial f}{\partial x}(0, 0)$ trouvée à l'étape précédente. Une majoration par une quantité qui tend vers $0$ prouve la continuité ; un chemin, par exemple $y = x$, le long duquel la limite n'est pas la bonne la réfute.`,
      },
      {
        title: "Conclure",
        detail: r`Si les deux dérivées partielles sont continues au point, $f$ est de classe $C^1$ sur tout l'ouvert. Si l'une ne l'est pas, $f$ n'est pas de classe $C^1$, même si elle possède des dérivées partielles partout. On peut repérer ce défaut plus vite : si $f$ n'est pas continue, ou si une dérivée $D_v f$ ne vaut pas $\sum v_i\, \partial_i f$, alors $f$ n'est pas $C^1$.`,
      },
    ],
    pitfalls: [
      {
        statement: r`Calculer la dérivée partielle au point particulier comme limite de la dérivée partielle calculée ailleurs. Si cette limite n'existe pas, on ne peut rien en déduire : la dérivée partielle peut exister quand même.`,
        counterexample: r`$f(x, y) = x^2 \sin\dfrac{1}{x}$ si $x \neq 0$, $f(0, y) = 0$. Le taux $\dfrac{f(t, y) - f(0, y)}{t} = t\sin\dfrac{1}{t}$ tend vers $0$, donc $\dfrac{\partial f}{\partial x}(0, y) = 0$. Pourtant, pour $x \neq 0$, $\dfrac{\partial f}{\partial x}(x, y) = 2x\sin\dfrac{1}{x} - \cos\dfrac{1}{x}$ n'a pas de limite quand $x \to 0$.`,
      },
      {
        statement: r`Croire qu'une fonction qui a des dérivées partielles en un point y est continue.`,
        counterexample: r`$f(x, y) = \dfrac{xy}{x^2 + y^2}$, $f(0, 0) = 0$ : les deux dérivées partielles en $(0, 0)$ existent et sont nulles, mais $f(t, t) = \dfrac{1}{2}$.`,
      },
      {
        statement: r`Appliquer la formule $D_v f(a) = \sum v_i\, \partial_i f(a)$ ou la règle de la chaîne à une fonction qui n'est pas de classe $C^1$ au voisinage du point.`,
        counterexample: r`Pour la fonction de l'exemple ci-dessous, $\dfrac{\partial f}{\partial x}(0, 0) = \dfrac{\partial f}{\partial y}(0, 0) = 0$, mais la dérivée selon $v = (1, 1)$ vaut $\dfrac{1}{2}$ et non $0$.`,
      },
    ],
    workedExample: {
      statement: r`Soit $f(x, y) = \dfrac{x^2 y}{x^2 + y^2}$ pour $(x, y) \neq (0, 0)$ et $f(0, 0) = 0$. Montrer que $f$ est continue sur $\mathbb{R}^2$ et admet des dérivées partielles en tout point. Est-elle de classe $C^1$ sur $\mathbb{R}^2$ ?`,
      solution: r`**En dehors de l'origine.** Sur l'ouvert $\mathbb{R}^2 \setminus \{(0, 0)\}$, $f$ est un quotient de polynômes dont le dénominateur ne s'annule pas : elle y est de classe $C^1$, donc continue, et
$$\frac{\partial f}{\partial x}(x, y) = \frac{2xy(x^2 + y^2) - x^2 y \cdot 2x}{(x^2 + y^2)^2} = \frac{2xy^3}{(x^2 + y^2)^2}, \qquad \frac{\partial f}{\partial y}(x, y) = \frac{x^2(x^2 + y^2) - x^2 y \cdot 2y}{(x^2 + y^2)^2} = \frac{x^2(x^2 - y^2)}{(x^2 + y^2)^2}.$$

**Continuité en $(0, 0)$.** Comme $x^2 \le x^2 + y^2$, on a $|f(x, y)| \le |y|$, qui tend vers $0 = f(0, 0)$ : $f$ est continue en $(0, 0)$.

**Dérivées partielles en $(0, 0)$.** $f(t, 0) = 0$ et $f(0, t) = 0$ pour tout $t$, donc les deux taux d'accroissement sont nuls :
$$\frac{\partial f}{\partial x}(0, 0) = 0, \qquad \frac{\partial f}{\partial y}(0, 0) = 0.$$
Ainsi $f$ admet des dérivées partielles en tout point de $\mathbb{R}^2$.

**Classe $C^1$ ?** Pour $t \neq 0$, $\dfrac{\partial f}{\partial x}(t, t) = \dfrac{2t^4}{4t^4} = \dfrac{1}{2}$, qui ne tend pas vers $\dfrac{\partial f}{\partial x}(0, 0) = 0$ quand $t \to 0$. Donc $\dfrac{\partial f}{\partial x}$ n'est pas continue en $(0, 0)$ : $f$ n'est pas de classe $C^1$ sur $\mathbb{R}^2$ (elle l'est seulement sur $\mathbb{R}^2 \setminus \{(0, 0)\}$).

**Recoupement.** Selon $v = (1, 1)$ : $\dfrac{f(t, t) - f(0, 0)}{t} = \dfrac{1}{t} \cdot \dfrac{t^3}{2t^2} = \dfrac{1}{2}$, donc $D_v f(0, 0) = \dfrac{1}{2}$. Si $f$ était de classe $C^1$ au voisinage de l'origine, on aurait $D_v f(0, 0) = 1 \times 0 + 1 \times 0 = 0$ : c'est une seconde preuve.`,
    },
  },
};
