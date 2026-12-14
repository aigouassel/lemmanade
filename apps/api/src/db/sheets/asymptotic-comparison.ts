import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const ASYMPTOTIC_COMPARISON_COURSE: HandwrittenSheet = {
  notion: "asymptotic-comparison",
  kind: "course",
  content: {
    intro: r`Comparer deux fonctions au voisinage d'un point, c'est dire laquelle l'emporte : l'une est négligeable devant l'autre, dominée par elle, ou lui est équivalente. Ces relations remplacent une expression compliquée par une plus simple qui a le même comportement, et lèvent la plupart des formes indéterminées. Dans la fiche, $a$ est un réel, $+\infty$ ou $-\infty$ ; $f$, $g$, $h$ sont définies au voisinage de $a$ (sauf peut-être en $a$) et **$g$ ne s'annule pas au voisinage de $a$** (sauf peut-être en $a$). Tout s'adapte aux suites, avec $n \to +\infty$.`,
    definitions: [
      {
        term: r`Négligeabilité : petit $o$`,
        statement: r`$f$ est **négligeable** devant $g$ au voisinage de $a$, noté $f = o(g)$ ou $f(x) \underset{x \to a}{=} o\big(g(x)\big)$, si

$$\frac{f(x)}{g(x)} \xrightarrow[x \to a]{} 0.$$

Sans hypothèse sur $g$, la définition générale est : $f = \varepsilon\, g$ au voisinage de $a$, avec $\varepsilon(x) \to 0$. En particulier, $f = o(1)$ signifie $f(x) \to 0$.`,
      },
      {
        term: r`Domination : grand $O$`,
        statement: r`$f$ est **dominée** par $g$ au voisinage de $a$, noté $f = O(g)$, si le quotient $\frac{f}{g}$ est **borné** au voisinage de $a$ : il existe $M \ge 0$ tel que $|f(x)| \le M\, |g(x)|$ pour $x$ assez proche de $a$. En particulier, $f = O(1)$ signifie que $f$ est bornée au voisinage de $a$.`,
      },
      {
        term: "Équivalence",
        statement: r`$f$ est **équivalente** à $g$ au voisinage de $a$, noté $f \sim g$ ou $f(x) \underset{x \to a}{\sim} g(x)$, si

$$\frac{f(x)}{g(x)} \xrightarrow[x \to a]{} 1,$$

ce qui revient à $f - g = o(g)$, ou encore $f = g + o(g)$. C'est une relation d'équivalence (réflexive, symétrique, transitive). Ces trois relations dépendent du point $a$ : il faut toujours le préciser.`,
      },
    ],
    theorems: [
      {
        name: "Croissances comparées",
        statement: r`Pour tous réels $\alpha > 0$ et $\beta > 0$ :

$$(\ln x)^\beta \underset{x \to +\infty}{=} o\left(x^\alpha\right), \qquad x^\alpha \underset{x \to +\infty}{=} o\left(e^{\beta x}\right), \qquad |\ln x|^\beta \underset{x \to 0^+}{=} o\left(\frac{1}{x^\alpha}\right).$$

Autrement dit : $\frac{(\ln x)^\beta}{x^\alpha} \to 0$ et $\frac{x^\alpha}{e^{\beta x}} \to 0$ en $+\infty$, et $x^\alpha\, |\ln x|^\beta \to 0$ en $0^+$.`,
        proofIdea: r`Une étude de fonction donne $e^t \ge \frac{t^2}{2}$ pour $t \ge 0$, donc $\frac{t}{e^t} \le \frac{2}{t} \to 0$. On en déduit $\frac{x^\alpha}{e^{\beta x}} = \left( \frac{x}{e^{\beta x / \alpha}} \right)^\alpha \to 0$ en posant $t = \frac{\beta x}{\alpha}$. Le cas du logarithme s'y ramène par $x = e^t$, et le cas de $0^+$ par $x = \frac{1}{y}$.`,
      },
      {
        name: "Ce qu'un équivalent conserve",
        statement: r`Si $f \sim g$ au voisinage de $a$ :

- si $g$ a une limite $\ell$ en $a$ (finie ou infinie), alors $f$ a la même limite $\ell$ ;
- $f(x)$ et $g(x)$ ont le même signe strict pour $x$ assez proche de $a$.

De plus, pour un réel $\ell \ne 0$ : $f(x) \to \ell$ si et seulement si $f \sim \ell$.`,
        proofIdea: r`Écrire $f = g \cdot \frac{f}{g}$ avec $\frac{f}{g} \to 1$ : le produit a la limite de $g$, et $\frac{f}{g} > 0$ près de $a$ donne le signe. La dernière équivalence est la définition : $\frac{f}{\ell} \to 1$.`,
      },
      {
        name: "Opérations sur les équivalents",
        statement: r`Si $f_1 \sim g_1$ et $f_2 \sim g_2$ au voisinage de $a$, alors :

- **produit** : $f_1 f_2 \sim g_1 g_2$ ;
- **quotient** : $\dfrac{f_1}{f_2} \sim \dfrac{g_1}{g_2}$ ;
- **puissance fixe** : $f_1^{\,\alpha} \sim g_1^{\,\alpha}$ pour tout réel $\alpha$ fixé, si $f_1$ et $g_1$ sont strictement positives près de $a$ ;
- **substitution** : si $u(t) \to a$ quand $t \to t_0$, avec $u(t) \ne a$ pour $t$ proche de $t_0$, alors $f_1\big(u(t)\big) \underset{t \to t_0}{\sim} g_1\big(u(t)\big)$.

Il n'y a **pas** de règle pour la somme, ni pour la composition à gauche ($\ln f$, $e^f$).`,
        proofIdea: r`Chaque règle se lit sur les quotients : $\frac{f_1 f_2}{g_1 g_2} = \frac{f_1}{g_1} \cdot \frac{f_2}{g_2} \to 1$, $\left( \frac{f_1}{g_1} \right)^\alpha \to 1^\alpha = 1$, et $\frac{f_1(u(t))}{g_1(u(t))} \to 1$ par composition des limites.`,
      },
      {
        name: r`Règles de calcul sur les $o$ et les $O$`,
        statement: r`Au voisinage d'un même point $a$ :

- si $f = o(g)$, alors $f = O(g)$ ;
- si $f_1 = o(g)$ et $f_2 = o(g)$, alors $f_1 + f_2 = o(g)$ et $\lambda f_1 = o(g)$ pour tout réel $\lambda$ ;
- si $f = o(g)$, alors $hf = o(hg)$ ; si $f_1 = o(g_1)$ et $f_2 = o(g_2)$, alors $f_1 f_2 = o(g_1 g_2)$ ;
- **transitivité** : si $f = o(g)$ et $g = O(h)$, alors $f = o(h)$ ;
- si $g \sim h$, alors $f = o(g)$ équivaut à $f = o(h)$.

L'écriture $f = o(g)$ n'est pas une vraie égalité : elle se lit « $f$ est **une** fonction négligeable devant $g$ », de gauche à droite seulement.`,
        proofIdea: r`Avec la définition générale : si $f_1 = \varepsilon_1 g$ et $f_2 = \varepsilon_2 g$, alors $f_1 + f_2 = (\varepsilon_1 + \varepsilon_2)\, g$ avec $\varepsilon_1 + \varepsilon_2 \to 0$. Pour la transitivité : $f = \varepsilon g$ et $g = B h$ avec $B$ bornée donnent $f = (\varepsilon B)\, h$, et $\varepsilon B \to 0$.`,
      },
    ],
    examples: [
      {
        statement: r`Équivalents usuels en $0$ : $\sin x \sim x$, $\tan x \sim x$, $\ln(1 + x) \sim x$, $e^x - 1 \sim x$, $(1 + x)^\alpha - 1 \sim \alpha x$ (pour $\alpha \ne 0$), et $1 - \cos x \sim \dfrac{x^2}{2}$.`,
        explanation: r`Les cinq premiers viennent d'un nombre dérivé : si $\varphi$ est dérivable en $0$ avec $\varphi'(0) \ne 0$, alors $\frac{\varphi(x) - \varphi(0)}{x} \to \varphi'(0)$, c'est-à-dire $\varphi(x) - \varphi(0) \sim \varphi'(0)\, x$. Pour le dernier : $1 - \cos x = 2 \sin^2 \frac{x}{2} \sim 2 \left( \frac{x}{2} \right)^2 = \frac{x^2}{2}$, par substitution et produit.`,
      },
      {
        statement: r`Un polynôme est équivalent en $\pm\infty$ à son terme de plus haut degré, et en $0$ à son terme non nul de plus bas degré.`,
        explanation: r`Pour $P(x) = 3x^4 - x^2$ : en $+\infty$, $\frac{P(x)}{3x^4} = 1 - \frac{1}{3x^2} \to 1$, donc $P(x) \sim 3x^4$. En $0$, $\frac{P(x)}{-x^2} = 1 - 3x^2 \to 1$, donc $P(x) \sim -x^2$. La même fonction a des équivalents différents selon le point.`,
      },
      {
        statement: r`Échelle de comparaison pour les suites : pour $\alpha > 0$ et $q > 1$, quand $n \to +\infty$,

$$\ln n = o\left(n^\alpha\right), \qquad n^\alpha = o\left(q^n\right), \qquad q^n = o(n!), \qquad n! = o\left(n^n\right).$$`,
        explanation: r`Les deux premières sont les croissances comparées, avec $q^n = e^{n \ln q}$. Pour la troisième, $u_n = \frac{q^n}{n!}$ vérifie $\frac{u_{n+1}}{u_n} = \frac{q}{n + 1} \le \frac{1}{2}$ dès que $n \ge 2q - 1$ : la suite est alors majorée par une suite géométrique de raison $\frac{1}{2}$ et tend vers $0$. Pour la dernière, $\frac{n!}{n^n} = \frac{1}{n} \cdot \frac{2}{n} \cdots \frac{n}{n} \le \frac{1}{n}$.`,
      },
    ],
  },
};

export const ASYMPTOTIC_COMPARISON_METHOD: HandwrittenSheet = {
  notion: "asymptotic-comparison",
  kind: "method",
  content: {
    goal: r`Trouver un équivalent simple d'une expression au voisinage d'un point, et en déduire sa limite ou son signe.`,
    whenToUse: r`Une limite se présente sous forme indéterminée et l'expression est faite de produits, de quotients et de puissances ; ou l'on veut l'ordre de grandeur d'une fonction ou d'une suite (pour une nature de série ou d'intégrale, par exemple).`,
    steps: [
      {
        title: "Fixer le point et ce qui y tend vers quoi",
        detail: r`Écrire en quel point on travaille ($0$, $+\infty$, un réel $a$) et repérer, pour chaque morceau, s'il tend vers $0$, vers l'infini ou vers une limite finie non nulle. Un facteur de limite $\ell \ne 0$ finie se remplace par $\ell$.`,
      },
      {
        title: "Dans chaque somme, factoriser le terme dominant",
        detail: r`Identifier le terme devant lequel les autres sont négligeables (croissances comparées, puissances) et écrire la somme sous la forme $g\,(1 + o(1))$ : elle est équivalente à $g$. C'est la seule manière sûre de traiter une somme.`,
      },
      {
        title: "Remplacer facteur par facteur",
        detail: r`Dans un produit, un quotient ou une puissance d'exposant fixe, remplacer chaque facteur par son équivalent. Pour un équivalent usuel en $0$ appliqué à $u(x)$, vérifier d'abord que $u(x) \to 0$ : c'est la substitution.`,
      },
      {
        title: "Pour un logarithme ou une exponentielle, revenir aux limites",
        detail: r`On ne compose pas un équivalent à gauche. Pour $u^v$, écrire $u^v = e^{v \ln u}$, chercher la **limite** de l'exposant $v \ln u$ par équivalents, puis conclure par continuité de l'exponentielle. À retenir : $e^f \sim e^g$ si et seulement si $f - g \to 0$.`,
      },
      {
        title: "Simplifier et conclure",
        detail: r`L'équivalent final donne la limite et le signe au voisinage du point. Si les termes dominants d'une somme se compensent, les équivalents ne suffisent plus : il faut un développement limité.`,
      },
    ],
    pitfalls: [
      {
        statement: "Ajouter ou soustraire des équivalents.",
        counterexample: r`En $+\infty$, $\sqrt{x^2 + x} \sim x$ et $-x \sim -x$, mais $\sqrt{x^2 + x} - x = \dfrac{x}{\sqrt{x^2 + x} + x} \to \dfrac{1}{2}$ : la différence n'est pas « équivalente à $0$ ». D'ailleurs, $f \sim 0$ voudrait dire que $f$ est nulle au voisinage du point : on ne l'écrit jamais.`,
      },
      {
        statement: "Composer un équivalent par une exponentielle ou un logarithme.",
        counterexample: r`En $+\infty$, $x + 1 \sim x$, mais $\frac{e^{x+1}}{e^x} = e \ne 1$ : $e^{x+1}$ n'est pas équivalent à $e^x$. En $0$, $1 + x \sim 1 + x^2$ (les deux tendent vers $1$), mais $\ln(1 + x) \sim x$ et $\ln(1 + x^2) \sim x^2$ ne sont pas équivalents.`,
      },
      {
        statement: r`Croire que $f \sim g$ entraîne $f - g \to 0$ : l'équivalence dit seulement que $f - g$ est négligeable devant $g$.`,
        counterexample: r`En $+\infty$, $x^2 + x \sim x^2$, alors que la différence $x$ tend vers $+\infty$.`,
      },
    ],
    workedExample: {
      statement: r`1. Déterminer un équivalent simple en $+\infty$ de $\displaystyle f(x) = \frac{(x^2 + x \ln x)\, \sin\frac{1}{x}}{\sqrt{4x^2 + 3}}$, et en déduire sa limite.
2. Déterminer la limite en $+\infty$ de $\displaystyle g(x) = \left( 1 + \frac{2}{x} \right)^x$.`,
      solution: r`On travaille en $+\infty$, avec $x > 0$.

**1.** *Numérateur, premier facteur.* $\frac{x \ln x}{x^2} = \frac{\ln x}{x} \to 0$ par croissances comparées, donc $x \ln x = o(x^2)$ et

$$x^2 + x \ln x = x^2\,(1 + o(1)) \sim x^2.$$

*Second facteur.* $\frac{1}{x} \to 0$ sans s'annuler et $\sin u \underset{u \to 0}{\sim} u$ : par substitution, $\sin\frac{1}{x} \sim \frac{1}{x}$.

*Dénominateur.* $4x^2 + 3 \sim 4x^2$, et par puissance d'exposant $\frac{1}{2}$ : $\sqrt{4x^2 + 3} \sim \sqrt{4x^2} = 2x$.

Par produit et quotient :

$$f(x) \sim \frac{x^2 \cdot \frac{1}{x}}{2x} = \frac{1}{2}.$$

Donc $f(x) \to \frac{1}{2}$.

**2.** Pour $x > 0$, $1 + \frac{2}{x} > 0$ et $g(x) = \exp\left( x \ln\left(1 + \frac{2}{x}\right) \right)$. On cherche la limite de l'exposant. Comme $\frac{2}{x} \to 0$ sans s'annuler et $\ln(1 + u) \underset{u \to 0}{\sim} u$ :

$$\ln\left(1 + \frac{2}{x}\right) \sim \frac{2}{x}, \qquad \text{donc} \qquad x \ln\left(1 + \frac{2}{x}\right) \sim x \cdot \frac{2}{x} = 2.$$

L'exposant tend vers $2$. Par continuité de l'exponentielle en $2$, $g(x) \to e^2$.

On n'a pas « pris l'exponentielle d'un équivalent » : on est passé par la limite de l'exposant. Remplacer d'emblée $1 + \frac{2}{x}$ par son équivalent $1$ aurait donné $1^x = 1$, ce qui est faux.`,
    },
  },
};
