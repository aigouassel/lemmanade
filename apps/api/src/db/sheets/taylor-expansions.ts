import type { HandwrittenSheet } from "./define.ts";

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
