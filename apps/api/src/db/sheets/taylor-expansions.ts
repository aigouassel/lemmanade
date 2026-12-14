import type { HandwrittenSheet } from "./define.ts";

export const TAYLOR_EXPANSIONS_COURSE: HandwrittenSheet = {
  notion: "taylor-expansions",
  kind: "course",
  content: {
    intro: String.raw`Un développement limité approche une fonction, au voisinage d'un point, par un polynôme, avec une erreur négligeable devant une puissance fixée de l'écart au point. C'est l'outil de calcul local par excellence : limites, équivalents, position d'une courbe. La formule de Taylor-Young en fournit, les règles de calcul ci-dessous permettent de les combiner sans dériver. Sauf mention contraire, les fonctions sont définies au voisinage de $0$.`,
    definitions: [
      {
        term: String.raw`Développement limité à l'ordre $n$`,
        statement: String.raw`Soit $n \in \mathbb{N}$ et $f$ définie au voisinage de $a \in \mathbb{R}$. $f$ admet un **développement limité à l'ordre $n$ en $a$**, noté $\mathrm{DL}_n(a)$, s'il existe des réels $a_0, \dots, a_n$ tels que, quand $h \to 0$ :

$$f(a + h) = a_0 + a_1 h + a_2 h^2 + \dots + a_n h^n + o(h^n).$$

Le polynôme $P(h) = a_0 + a_1 h + \dots + a_n h^n$ est la **partie régulière** du développement. Par le changement de variable $x = a + h$, on se ramène toujours à un développement en $0$.`,
      },
      {
        term: "Forme normalisée",
        statement: String.raw`Si la partie régulière n'est pas nulle et si $a_p$ est son premier coefficient non nul, le développement s'écrit

$$f(a + h) = h^p \left( a_p + a_{p+1} h + \dots + a_n h^{n-p} + o(h^{n-p}) \right), \qquad a_p \ne 0.$$

On y lit l'équivalent $f(a + h) \underset{h \to 0}{\sim} a_p h^p$, donc la limite et le signe de $f$ près de $a$.`,
      },
    ],
    theorems: [
      {
        name: "Unicité, troncature, parité",
        statement: String.raw`Si $f$ admet un $\mathrm{DL}_n(0)$, ses coefficients sont **uniques**. Pour tout $m \le n$, $f$ admet un $\mathrm{DL}_m(0)$, obtenu en ne gardant que les termes de degré au plus $m$. Si $f$ est paire (respectivement impaire), sa partie régulière ne contient que des puissances paires (respectivement impaires).`,
        proofIdea: String.raw`La différence de deux parties régulières est un polynôme $Q$ de degré au plus $n$ tel que $Q(x) = o(x^n)$. S'il n'était pas nul, il serait équivalent en $0$ à son terme de plus bas degré $c\, x^p$, avec $c \ne 0$ et $p \le n$, qui n'est pas négligeable devant $x^n$. Pour la parité : $f(-x)$ a pour partie régulière $P(-x)$, et l'unicité donne $P(-x) = P(x)$ ou $P(-x) = -P(x)$.`,
      },
      {
        name: "Lien avec la dérivabilité",
        statement: String.raw`Soit $f$ définie au voisinage de $a$ et en $a$.

- $f$ admet un $\mathrm{DL}_0(a)$ si et seulement si elle est continue en $a$ ; alors $a_0 = f(a)$.
- $f$ admet un $\mathrm{DL}_1(a)$ si et seulement si elle est dérivable en $a$ ; alors $a_1 = f'(a)$.
- Si $f$ est $n$ fois dérivable en $a$, elle admet un $\mathrm{DL}_n(a)$, de coefficients $a_k = \dfrac{f^{(k)}(a)}{k!}$.

Pour $n \ge 2$, la réciproque du dernier point est **fausse** : un $\mathrm{DL}_n(a)$ n'entraîne pas l'existence de $f''(a)$.`,
        proofIdea: String.raw`Les deux premiers points sont les définitions de la continuité et de la dérivabilité, écrites avec un $o$. Le troisième est exactement la formule de Taylor-Young.`,
      },
      {
        name: "Opérations",
        statement: String.raw`Soit $f$ et $g$ admettant des $\mathrm{DL}_n(0)$ de parties régulières $P$ et $Q$.

- **Somme** : $f + g$ admet un $\mathrm{DL}_n(0)$ de partie régulière $P + Q$.
- **Produit** : $fg$ admet un $\mathrm{DL}_n(0)$, dont la partie régulière est $PQ$ tronqué au degré $n$.
- **Composée** : si $f(x) \to 0$ quand $x \to 0$ (c'est-à-dire $P(0) = 0$), alors $g \circ f$ admet un $\mathrm{DL}_n(0)$, dont la partie régulière est $Q \circ P$ tronqué au degré $n$.
- **Quotient** : si $g$ a une limite non nulle en $0$ (c'est-à-dire $Q(0) \ne 0$), alors $\dfrac{f}{g}$ admet un $\mathrm{DL}_n(0)$.`,
        proofIdea: String.raw`Pour le produit : $(P + o(x^n))(Q + o(x^n)) = PQ + o(x^n)$, et les termes de $PQ$ de degré supérieur à $n$ sont eux-mêmes des $o(x^n)$. Pour le quotient, écrire $g = b_0\,(1 + u)$ avec $b_0 = Q(0)$ et $u \to 0$, puis composer avec $\frac{1}{1 + u} = 1 - u + u^2 - \dots + (-1)^n u^n + o(u^n)$.`,
      },
      {
        name: "Primitivation",
        statement: String.raw`Soit $F$ dérivable sur un intervalle $I$ contenant $0$, dont la dérivée $f = F'$ admet le développement $f(x) = a_0 + a_1 x + \dots + a_n x^n + o(x^n)$. Alors $F$ admet un $\mathrm{DL}_{n+1}(0)$, obtenu en primitivant terme à terme **sans oublier $F(0)$** :

$$F(x) = F(0) + a_0 x + \frac{a_1}{2} x^2 + \dots + \frac{a_n}{n + 1} x^{n+1} + o(x^{n+1}).$$

On ne peut pas, en général, **dériver** un développement limité ; c'est permis si l'on sait par ailleurs que $f'$ admet un $\mathrm{DL}_{n-1}(0)$, par exemple si $f$ est de classe $\mathcal{C}^n$.`,
        proofIdea: String.raw`Poser $G(x) = F(x) - F(0) - \sum_{k=0}^{n} \frac{a_k}{k + 1} x^{k+1}$ : $G(0) = 0$ et $G'(x) = f(x) - P(x) = o(x^n)$. Par les accroissements finis, $G(x) = x\, G'(c_x)$ avec $c_x$ entre $0$ et $x$, donc $|G(x)| \le |x| \cdot \varepsilon\, |c_x|^n \le \varepsilon\, |x|^{n+1}$ pour $x$ assez proche de $0$.`,
      },
      {
        name: String.raw`Développements usuels en $0$`,
        statement: String.raw`Pour tout entier $n \ge 1$ et tout réel $\alpha$ :

$$e^x = 1 + x + \frac{x^2}{2!} + \dots + \frac{x^n}{n!} + o(x^n)$$

$$\frac{1}{1 - x} = 1 + x + x^2 + \dots + x^n + o(x^n)$$

$$\ln(1 + x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \dots + (-1)^{n-1} \frac{x^n}{n} + o(x^n)$$

$$(1 + x)^\alpha = 1 + \alpha x + \frac{\alpha(\alpha - 1)}{2!} x^2 + \dots + \frac{\alpha(\alpha - 1) \cdots (\alpha - n + 1)}{n!} x^n + o(x^n)$$

$$\cos x = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \dots + (-1)^n \frac{x^{2n}}{(2n)!} + o(x^{2n+1})$$

$$\sin x = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \dots + (-1)^n \frac{x^{2n+1}}{(2n+1)!} + o(x^{2n+2})$$

$$\arctan x = x - \frac{x^3}{3} + \frac{x^5}{5} - \dots + (-1)^n \frac{x^{2n+1}}{2n+1} + o(x^{2n+2})$$`,
        proofIdea: String.raw`Taylor-Young pour $e^x$, $(1 + x)^\alpha$, $\cos$ et $\sin$, dont les dérivées en $0$ se calculent directement. Pour $\frac{1}{1 - x}$, la somme géométrique donne $\frac{1}{1 - x} - (1 + x + \dots + x^n) = \frac{x^{n+1}}{1 - x} = o(x^n)$. On en tire les développements de $\frac{1}{1 + x}$ et de $\frac{1}{1 + x^2}$, puis ceux de $\ln(1 + x)$ et de $\arctan x$ par primitivation.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Une fonction qui admet un $\mathrm{DL}_2(0)$ sans être deux fois dérivable en $0$.`,
        explanation: String.raw`Soit $f(x) = x^3 \sin\frac{1}{x}$ pour $x \ne 0$ et $f(0) = 0$. Comme $\left| \frac{f(x)}{x^2} \right| \le |x| \to 0$, on a $f(x) = o(x^2)$ : c'est un $\mathrm{DL}_2(0)$ de partie régulière nulle. Pourtant $f'(0) = 0$ et, pour $x \ne 0$, $f'(x) = 3x^2 \sin\frac{1}{x} - x \cos\frac{1}{x}$, donc $\frac{f'(x) - f'(0)}{x} = 3x \sin\frac{1}{x} - \cos\frac{1}{x}$ n'a pas de limite en $0$ : $f''(0)$ n'existe pas.`,
      },
      {
        statement: String.raw`$\tan x = x + \dfrac{x^3}{3} + o(x^3)$ en $0$.`,
        explanation: String.raw`Par quotient. D'abord $\frac{1}{\cos x} = \frac{1}{1 - u}$ avec $u = \frac{x^2}{2} + o(x^3) \to 0$, donc $\frac{1}{\cos x} = 1 + \frac{x^2}{2} + o(x^3)$ (le terme $u^2$ est déjà un $o(x^3)$). Puis

$$\tan x = \left( x - \frac{x^3}{6} + o(x^3) \right) \left( 1 + \frac{x^2}{2} + o(x^3) \right) = x + \left( \frac{1}{2} - \frac{1}{6} \right) x^3 + o(x^3) = x + \frac{x^3}{3} + o(x^3).$$

Seules des puissances impaires apparaissent : $\tan$ est impaire.`,
      },
      {
        statement: String.raw`Asymptote de $f(x) = \sqrt{x^2 + x}$ en $+\infty$, et position de la courbe.`,
        explanation: String.raw`Pour $x > 0$, $f(x) = x \sqrt{1 + \frac{1}{x}}$, et $h = \frac{1}{x} \to 0$. Avec $\sqrt{1 + h} = 1 + \frac{h}{2} - \frac{h^2}{8} + o(h^2)$ :

$$f(x) = x \left( 1 + \frac{1}{2x} - \frac{1}{8x^2} + o\left( \frac{1}{x^2} \right) \right) = x + \frac{1}{2} - \frac{1}{8x} + o\left( \frac{1}{x} \right).$$

La droite $y = x + \frac{1}{2}$ est asymptote en $+\infty$, et $f(x) - \left( x + \frac{1}{2} \right) \sim -\frac{1}{8x} < 0$ : la courbe est sous son asymptote pour $x$ assez grand.`,
      },
    ],
  },
};

export const TAYLOR_EXPANSIONS_METHOD: HandwrittenSheet = {
  notion: "taylor-expansions",
  kind: "method",
  content: {
    goal: String.raw`Calculer le développement limité d'une fonction en un point, à l'ordre utile, pour lever une forme indéterminée, trouver un équivalent ou placer une courbe par rapport à sa tangente.`,
    whenToUse: String.raw`Une limite en forme indéterminée ($0/0$, $1^\infty$, $\infty - \infty$) que les équivalents ne lèvent pas, en particulier quand deux expressions se soustraient ; un équivalent ou un signe local ; la position d'une courbe par rapport à sa tangente.`,
    steps: [
      {
        title: String.raw`Se ramener en $0$`,
        detail: String.raw`Pour un développement en $a$, poser $x = a + h$ ; en $\pm\infty$, poser $h = 1/x$. On travaille ensuite avec des développements en $h \to 0$.`,
      },
      {
        title: "Choisir l'ordre",
        detail: String.raw`Viser l'ordre du premier terme qui ne se simplifie pas. Dans un quotient $f/g$ où $g$ commence par un terme en $x^p$, il faut $f$ à l'ordre $n + p$ pour avoir le quotient à l'ordre $n$. En cas de doute, commencer à l'ordre $2$ ou $3$, et monter si tout s'annule.`,
      },
      {
        title: "Partir des développements usuels",
        detail: String.raw`$e^x$, $\ln(1 + x)$, $(1 + x)^\alpha$, $\sin x$, $\cos x$, $\arctan x$, $\frac{1}{1 - x}$ : les combiner par somme, produit (en tronquant au fur et à mesure), composition (la fonction intérieure doit tendre vers $0$) et quotient, grâce à $\frac{1}{1 - u} = 1 + u + u^2 + \dots$.`,
      },
      {
        title: "Conclure",
        detail: String.raw`Le premier terme non nul donne l'équivalent, donc la limite ou le signe. Écrire le reste $o(x^n)$ jusqu'au bout : c'est lui qui dit quels termes sont fiables.`,
      },
    ],
    pitfalls: [
      {
        statement: "Additionner des développements d'ordres différents en gardant l'ordre le plus haut.",
        counterexample: String.raw`$\left(x - \frac{x^3}{6} + o(x^3)\right) + \left(x^2 + o(x^2)\right)$ n'est connu qu'à $o(x^2)$ près : le résultat est $x + x^2 + o(x^2)$, et le terme en $x^3$ n'a plus de sens.`,
      },
      {
        statement: String.raw`Composer sans vérifier que la fonction intérieure tend vers $0$.`,
        counterexample: String.raw`Pour $e^{\cos x}$ en $0$, $\cos x \to 1$ : écrire $e^{\cos x} = e \cdot e^{\cos x - 1}$, puis développer $e^u$ avec $u = \cos x - 1 \to 0$.`,
      },
      {
        statement: "Remplacer par des équivalents dans une somme.",
        counterexample: String.raw`$\sin x \sim x$, mais $\sin x - x \sim -\frac{x^3}{6}$ et non $0$ : il faut un développement à l'ordre $3$.`,
      },
    ],
    workedExample: {
      statement: String.raw`Calculer $\displaystyle \lim_{x \to 0} \left( \frac{1}{\sin^2 x} - \frac{1}{x^2} \right)$.`,
      solution: String.raw`Au même dénominateur :

$$\frac{1}{\sin^2 x} - \frac{1}{x^2} = \frac{x^2 - \sin^2 x}{x^2 \sin^2 x}.$$

Le dénominateur est équivalent à $x^4$ : il faut le numérateur à l'ordre $4$. Avec $\sin x = x - \frac{x^3}{6} + o(x^4)$ (le terme en $x^4$ est nul), $\sin^2 x = x^2 - \frac{x^4}{3} + o(x^4)$. Le numérateur vaut $\frac{x^4}{3} + o(x^4)$, et la limite est $\frac{1}{3}$.

À l'ordre $2$, on aurait trouvé $\sin^2 x = x^2 + o(x^2)$ et un numérateur en $o(x^2)$ : rien de concluant.`,
    },
  },
};
