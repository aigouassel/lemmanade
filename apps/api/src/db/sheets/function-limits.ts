import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const FUNCTION_LIMITS_COURSE: HandwrittenSheet = {
  notion: "function-limits",
  kind: "course",
  content: {
    intro: r`La limite d'une fonction en un point décrit le comportement de $f(x)$ quand $x$ s'approche de ce point, qu'elle y soit définie ou non. La définition reprend celle des suites, avec un $\delta$ à la place du rang $N$, et un théorème permet de passer de l'une à l'autre. C'est sur cette notion que reposent la continuité et la dérivabilité.`,
    definitions: [
      {
        term: "Limite finie en un point",
        statement: r`Soit $I$ un intervalle non réduit à un point, $a$ un point de $I$ ou une extrémité réelle de $I$, et $f$ une fonction définie sur $D = I$ ou sur $D = I \setminus \{a\}$. On dit que $f$ **tend vers le réel** $\ell$ **en** $a$ si

$$\forall \varepsilon > 0, \quad \exists \delta > 0, \quad \forall x \in D, \quad |x - a| \le \delta \implies |f(x) - \ell| \le \varepsilon.$$

On note $\lim_{x \to a} f(x) = \ell$. Avec cette convention (celle des programmes français), si $f$ est définie en $a$, le choix $x = a$ est permis : la seule limite possible est alors $\ell = f(a)$.`,
      },
      {
        term: "Limites infinies, limites à l'infini",
        statement: r`Avec les mêmes notations, $f$ **tend vers** $+\infty$ **en** $a$ si : $\forall M \in \mathbb{R}, \ \exists \delta > 0, \ \forall x \in D, \ |x - a| \le \delta \implies f(x) \ge M$. Si $D$ n'est pas majoré, $f$ **tend vers** $\ell$ **en** $+\infty$ si : $\forall \varepsilon > 0, \ \exists A \in \mathbb{R}, \ \forall x \in D, \ x \ge A \implies |f(x) - \ell| \le \varepsilon$. Les autres cas (limite $-\infty$, limite en $-\infty$, limite infinie à l'infini) s'écrivent sur le même modèle.`,
      },
      {
        term: "Limite à droite, à gauche, limite épointée",
        statement: r`La **limite à droite** de $f$ en $a$, notée $\lim_{x \to a^+} f(x)$, est la limite en $a$ de la restriction de $f$ à $D \, \cap \, ]a, +\infty[$ ; la **limite à gauche**, notée $\lim_{x \to a^-} f(x)$, celle de la restriction à $D \, \cap \, ]-\infty, a[$. La limite de la restriction à $D \setminus \{a\}$ se note $\lim_{x \to a,\, x \ne a} f(x)$. Si $a$ est intérieur à $I$ : $f$ tend vers $\ell$ en $a$ si et seulement si ses limites à droite et à gauche en $a$ valent toutes deux $\ell$, et de plus $f(a) = \ell$ lorsque $f$ est définie en $a$.`,
      },
    ],
    theorems: [
      {
        name: "Unicité de la limite",
        statement: r`Si $f$ admet une limite en $a$ (finie ou infinie, $a$ réel ou infini), cette limite est unique. Si la limite est finie, $f$ est bornée au voisinage de $a$.`,
      },
      {
        name: "Caractérisation séquentielle",
        statement: r`Soit $a$ et $\ell$ finis ou infinis. La fonction $f$ tend vers $\ell$ en $a$ si et seulement si, pour **toute** suite $(x_n)$ d'éléments de $D$ qui tend vers $a$, la suite $(f(x_n))$ tend vers $\ell$.`,
        proofIdea: r`Cas $a$ et $\ell$ réels. Sens direct : pour $\varepsilon > 0$, prendre le $\delta$ de la définition ; comme $x_n \to a$, on a $|x_n - a| \le \delta$ à partir d'un certain rang, donc $|f(x_n) - \ell| \le \varepsilon$. Réciproque par contraposée : si $f$ ne tend pas vers $\ell$, il existe $\varepsilon > 0$ tel que, pour chaque $n \ge 1$, un point $x_n \in D$ vérifie $|x_n - a| \le \frac{1}{n}$ et $|f(x_n) - \ell| > \varepsilon$. Alors $x_n \to a$ mais $(f(x_n))$ ne tend pas vers $\ell$.`,
      },
      {
        name: "Opérations et composition",
        statement: r`Si $f \to \ell$ et $g \to \ell'$ en $a$ (limites finies), alors $f + g \to \ell + \ell'$, $fg \to \ell\ell'$, et $\frac{f}{g} \to \frac{\ell}{\ell'}$ si $\ell' \ne 0$. **Composition** : si $f$ tend vers $b$ en $a$, si $f$ est à valeurs dans le domaine de $g$ et si $g$ tend vers $\ell$ en $b$, alors $g \circ f$ tend vers $\ell$ en $a$ (avec $a$, $b$, $\ell$ finis ou infinis).`,
        proofIdea: r`Par la caractérisation séquentielle, tout se ramène aux suites. Pour la composition : si $x_n \to a$, alors $f(x_n) \to b$, donc $g(f(x_n)) \to \ell$.`,
      },
      {
        name: "Comparaison et encadrement",
        statement: r`Si $f \le g$ au voisinage de $a$ et si $f$ et $g$ ont des limites finies $\ell$ et $\ell'$ en $a$, alors $\ell \le \ell'$. Si $f \le g \le h$ au voisinage de $a$ et si $f$ et $h$ tendent vers la **même** limite finie $\ell$ en $a$, alors $g$ tend vers $\ell$ en $a$. Si $f \le g$ au voisinage de $a$ et $f \to +\infty$, alors $g \to +\infty$.`,
        proofIdea: r`Ce sont les théorèmes correspondants sur les suites, transportés par la caractérisation séquentielle. Comme pour les suites, les inégalités strictes deviennent larges à la limite.`,
      },
      {
        name: "Théorème de la limite monotone",
        statement: r`Soit $f$ **croissante** sur $]a, b[$, avec $a < b$ finis ou infinis. Alors $f$ a une limite en $b$ : c'est $\sup_{]a, b[} f$ si $f$ est majorée, et $+\infty$ sinon. De même en $a$ : la limite est $\inf_{]a, b[} f$ si $f$ est minorée, $-\infty$ sinon. En tout point $c \in \, ]a, b[$, $f$ admet une limite à gauche et une limite à droite finies, avec

$$\lim_{x \to c^-} f(x) \le f(c) \le \lim_{x \to c^+} f(x).$$`,
        proofIdea: r`Cas majoré, en $b$ : soit $s = \sup_{]a,b[} f$ et $\varepsilon > 0$. Il existe $x_0$ tel que $f(x_0) > s - \varepsilon$, et par croissance $s - \varepsilon < f(x) \le s$ pour tout $x \in [x_0, b[$. En un point $c$ intérieur, appliquer ce résultat sur $]a, c[$, où $f$ est majorée par $f(c)$, et sur $]c, b[$, où elle est minorée par $f(c)$.`,
      },
    ],
    examples: [
      {
        statement: r`$x \mapsto \sin\frac{1}{x}$ n'a pas de limite en $0$.`,
        explanation: r`Les suites $x_n = \frac{1}{n\pi}$ (pour $n \ge 1$) et $y_n = \frac{1}{\frac{\pi}{2} + 2n\pi}$ tendent vers $0$, mais $\sin\frac{1}{x_n} = \sin(n\pi) = 0$ et $\sin\frac{1}{y_n} = 1$. Par la caractérisation séquentielle, une limite devrait valoir à la fois $0$ et $1$.`,
      },
      {
        statement: r`$x \mapsto x \sin\frac{1}{x}$ tend vers $0$ en $0$.`,
        explanation: r`Pour tout $x \ne 0$, $-|x| \le x \sin\frac{1}{x} \le |x|$, et $|x| \to 0$ en $0$ : le théorème d'encadrement conclut. L'oscillation de $\sin\frac{1}{x}$ est écrasée par le facteur $x$.`,
      },
      {
        statement: r`La partie entière a des limites à gauche et à droite différentes en chaque entier.`,
        explanation: r`Soit $p \in \mathbb{Z}$. Sur $[p - 1, p[$, $\lfloor x \rfloor = p - 1$, donc $\lim_{x \to p^-} \lfloor x \rfloor = p - 1$. Sur $]p, p + 1[$, $\lfloor x \rfloor = p$, donc $\lim_{x \to p^+} \lfloor x \rfloor = p$. Les deux diffèrent : la partie entière n'a pas de limite en $p$. Elle est croissante, ce qui illustre l'encadrement $p - 1 \le \lfloor p \rfloor \le p$ du théorème de la limite monotone.`,
      },
    ],
  },
};

export const FUNCTION_LIMITS_METHOD: HandwrittenSheet = {
  notion: "function-limits",
  kind: "method",
  content: {
    goal: r`Calculer la limite d'une fonction en un point ou à l'infini en levant une forme indéterminée, ou démontrer qu'une limite n'existe pas.`,
    whenToUse: r`On demande $\lim_{x \to a} f(x)$ et le calcul direct donne « $\frac{0}{0}$ », « $\frac{\infty}{\infty}$ », « $\infty - \infty$ » ou « $0 \times \infty$ » ; ou bien l'expression contient un terme oscillant ($\sin$, $\cos$, partie entière) dont on soupçonne qu'il empêche l'existence d'une limite.`,
    steps: [
      {
        title: "Essayer les opérations",
        detail: r`Déterminer la limite de chaque morceau, puis appliquer somme, produit, quotient, composition. S'il n'y a pas de forme indéterminée, c'est fini. Sinon, la nommer : elle indique la transformation à tenter.`,
      },
      {
        title: "À l'infini : factoriser par le terme dominant",
        detail: r`Mettre en facteur le terme qui croît le plus vite, au numérateur comme au dénominateur ; sous une racine, $\sqrt{x^2 + \dots} = |x| \sqrt{1 + \dots}$, en faisant attention au signe de $x$. Pour une différence de racines, utiliser la quantité conjuguée.`,
      },
      {
        title: "En un point fini : faire apparaître le facteur qui s'annule",
        detail: r`Pour « $\frac{0}{0}$ » en $a$ : factoriser numérateur et dénominateur par $(x - a)$ et simplifier, ou multiplier par la quantité conjuguée, ou poser $x = a + h$ pour se ramener en $0$. Reconnaître aussi les limites de référence en $0$ : $\frac{\sin x}{x} \to 1$, $\frac{e^x - 1}{x} \to 1$, $\frac{\ln(1 + x)}{x} \to 1$.`,
      },
      {
        title: "Terme borné ou oscillant : encadrer",
        detail: r`Encadrer le terme gênant ($-1 \le \sin u \le 1$, $u - 1 < \lfloor u \rfloor \le u$), multiplier l'encadrement par le reste **en surveillant son signe**, puis appliquer le théorème d'encadrement. Traiter séparément $x > a$ et $x < a$ si le signe change.`,
      },
      {
        title: "Pour montrer qu'il n'y a pas de limite",
        detail: r`Trouver deux suites $(x_n)$ et $(y_n)$ tendant vers $a$ telles que $f(x_n)$ et $f(y_n)$ aient des limites différentes ; ou montrer que les limites à droite et à gauche diffèrent.`,
      },
    ],
    pitfalls: [
      {
        statement: r`Passer à la limite dans une partie seulement de l'expression, en remplaçant un morceau par « ce qu'il vaut à peu près ».`,
        counterexample: r`Dans $\sqrt{x^2 + x} - x$ en $+\infty$, remplacer $\sqrt{x^2 + x}$ par $x$ donnerait $0$. Or $\sqrt{x^2 + x} - x = \frac{x}{\sqrt{x^2 + x} + x} = \frac{1}{\sqrt{1 + \frac{1}{x}} + 1} \to \frac{1}{2}$.`,
      },
      {
        statement: r`Conclure à l'existence d'une limite à partir d'**une** suite : la caractérisation séquentielle demande toutes les suites. Une seule suite ne peut servir qu'à identifier le candidat, ou à réfuter.`,
        counterexample: r`Pour $f(x) = \sin(\pi x)$, on a $f(n) = 0$ pour tout entier $n$, mais $f\!\left(2n + \frac{1}{2}\right) = 1$ : $f$ n'a pas de limite en $+\infty$.`,
      },
      {
        statement: r`Oublier la valeur en $a$ quand $f$ y est définie : des limites à droite et à gauche égales ne suffisent pas.`,
        counterexample: r`Soit $f(0) = 1$ et $f(x) = 0$ pour $x \ne 0$. Les limites à droite et à gauche en $0$ valent $0$, donc $\lim_{x \to 0,\, x \ne 0} f(x) = 0$ ; mais $f(0) = 1 \ne 0$, et $f$ n'a pas de limite en $0$ au sens de la définition, qui autorise $x = 0$.`,
      },
    ],
    workedExample: {
      statement: r`1. Soit $f(x) = \sqrt{x^2 + x + 1} - x$. Déterminer les limites de $f$ en $+\infty$ et en $-\infty$.

2. Soit $g(x) = x \left\lfloor \dfrac{1}{x} \right\rfloor$ pour $x \ne 0$. Montrer que $g$ a une limite en $0$ et la déterminer.`,
      solution: r`**1.** Le trinôme $x^2 + x + 1$ a un discriminant $-3 < 0$ : il est strictement positif, et $f$ est définie sur $\mathbb{R}$.

*En $+\infty$* : forme « $\infty - \infty$ ». Pour $x > 0$, avec la quantité conjuguée puis en factorisant par $x$ (on a $\sqrt{x^2} = x$ car $x > 0$) :

$$f(x) = \frac{(x^2 + x + 1) - x^2}{\sqrt{x^2 + x + 1} + x} = \frac{x + 1}{x\sqrt{1 + \frac{1}{x} + \frac{1}{x^2}} + x} = \frac{1 + \frac{1}{x}}{\sqrt{1 + \frac{1}{x} + \frac{1}{x^2}} + 1}.$$

Quand $x \to +\infty$, $1 + \frac{1}{x} + \frac{1}{x^2} \to 1$, donc par composition avec la racine carrée (qui tend vers $1$ en $1$) le dénominateur tend vers $2$. Ainsi $\lim_{x \to +\infty} f(x) = \frac{1}{2}$.

*En $-\infty$* : il n'y a pas de forme indéterminée. $\sqrt{x^2 + x + 1} \to +\infty$ et $-x \to +\infty$, donc par somme $\lim_{x \to -\infty} f(x) = +\infty$. La quantité conjuguée était inutile ici : on vérifie toujours la forme avant de transformer.

**2.** Pour tout réel $u$, $u - 1 < \lfloor u \rfloor \le u$. Avec $u = \frac{1}{x}$ :

$$\frac{1}{x} - 1 < \left\lfloor \frac{1}{x} \right\rfloor \le \frac{1}{x}.$$

*Pour $x > 0$*, multiplier par $x$ conserve le sens : $1 - x < g(x) \le 1$. Comme $1 - x \to 1$ quand $x \to 0^+$, le théorème d'encadrement donne $\lim_{x \to 0^+} g(x) = 1$.

*Pour $x < 0$*, multiplier par $x$ renverse le sens : $1 \le g(x) < 1 - x$. De même, $\lim_{x \to 0^-} g(x) = 1$.

Les limites à droite et à gauche sont égales, et $g$ n'est pas définie en $0$ : donc $\lim_{x \to 0} g(x) = 1$. La partie entière, discontinue en une infinité de points près de $0$, n'empêche pas l'existence de la limite : l'encadrement suffit.`,
    },
  },
};
