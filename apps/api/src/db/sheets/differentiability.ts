import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const DIFFERENTIABILITY_COURSE: HandwrittenSheet = {
  notion: "differentiability",
  kind: "course",
  content: {
    intro: r`Dériver, c'est mesurer la vitesse de variation d'une fonction en un point : la pente de la tangente à sa courbe. Une fonction dérivable en $a$ est celle qui ressemble, près de $a$, à une fonction affine. Dans toute la fiche, $I$ est un intervalle de $\mathbb{R}$ non réduit à un point.`,
    definitions: [
      {
        term: "Nombre dérivé, tangente",
        statement: r`Soit $f : I \to \mathbb{R}$ et $a \in I$. $f$ est **dérivable en $a$** si le taux d'accroissement

$$\frac{f(x) - f(a)}{x - a} \qquad (x \in I, \ x \ne a)$$

admet une limite **finie** quand $x \to a$. Cette limite est le **nombre dérivé** $f'(a)$. La droite d'équation $y = f(a) + f'(a)(x - a)$ est la **tangente** à la courbe de $f$ au point d'abscisse $a$. $f$ est dérivable sur $I$ si elle l'est en tout point de $I$ ; $f' : x \mapsto f'(x)$ est sa **fonction dérivée**.`,
      },
      {
        term: "Dérivées à gauche et à droite",
        statement: r`$f$ est **dérivable à droite** en $a$ si le taux d'accroissement a une limite finie quand $x \to a$ avec $x > a$ ; cette limite est notée $f'_d(a)$. De même à gauche, avec $x < a$ et $f'_g(a)$. En un point $a$ intérieur à $I$, $f$ est dérivable si et seulement si $f'_g(a)$ et $f'_d(a)$ existent et sont **égales**.`,
      },
      {
        term: r`Dérivées successives, classe $\mathcal{C}^k$`,
        statement: r`On pose $f^{(0)} = f$ et, si $f^{(k)}$ est dérivable sur $I$, $f^{(k+1)} = \left(f^{(k)}\right)'$. $f$ est de **classe $\mathcal{C}^k$** sur $I$ si elle est $k$ fois dérivable sur $I$ et si $f^{(k)}$ est continue sur $I$ ; de **classe $\mathcal{C}^\infty$** si elle est indéfiniment dérivable.`,
      },
    ],
    theorems: [
      {
        name: "Approximation affine ; dérivable implique continue",
        statement: r`$f$ est dérivable en $a$ si et seulement s'il existe un réel $\ell$ et une fonction $\varepsilon$ de limite nulle en $0$ tels que, pour tout $h$ avec $a + h \in I$ :

$$f(a + h) = f(a) + \ell\, h + h\, \varepsilon(h).$$

Alors $\ell = f'(a)$. En particulier, **si $f$ est dérivable en $a$, elle est continue en $a$**.`,
        proofIdea: r`Poser $\varepsilon(h) = \frac{f(a + h) - f(a)}{h} - \ell$ pour $h \ne 0$ et $\varepsilon(0) = 0$ : dire que $\varepsilon(h) \to 0$, c'est dire que le taux d'accroissement tend vers $\ell$. Pour la continuité : le membre de droite tend vers $f(a)$ quand $h \to 0$.`,
      },
      {
        name: "Opérations",
        statement: r`Si $f$ et $g$ sont dérivables en $a$ et $\lambda \in \mathbb{R}$, alors $f + g$, $\lambda f$ et $fg$ sont dérivables en $a$, ainsi que $\frac{f}{g}$ si $g(a) \ne 0$, avec

$$(f + g)' = f' + g', \qquad (\lambda f)' = \lambda f', \qquad (fg)' = f'g + fg', \qquad \left(\frac{f}{g}\right)' = \frac{f'g - fg'}{g^2},$$

toutes ces égalités étant prises au point $a$.`,
        proofIdea: r`Pour le produit, écrire $f(x)g(x) - f(a)g(a) = \big(f(x) - f(a)\big)\, g(x) + f(a)\, \big(g(x) - g(a)\big)$, diviser par $x - a$ et passer à la limite : $g(x) \to g(a)$ car $g$, dérivable en $a$, y est continue.`,
      },
      {
        name: "Dérivée d'une composée",
        statement: r`Soit $f : I \to J$ dérivable en $a$ et $g : J \to \mathbb{R}$ dérivable en $f(a)$, où $J$ est un intervalle. Alors $g \circ f$ est dérivable en $a$ et

$$(g \circ f)'(a) = g'\big(f(a)\big) \cdot f'(a).$$`,
        proofIdea: r`Écrire $g(b + k) = g(b) + g'(b)\, k + k\, \varepsilon(k)$ avec $b = f(a)$, puis remplacer $k$ par $f(a + h) - f(a)$, qui tend vers $0$ et vaut $f'(a)\, h + h\, \varepsilon_1(h)$. On évite ainsi de diviser par $f(x) - f(a)$, qui peut s'annuler pour des $x$ arbitrairement proches de $a$.`,
      },
      {
        name: "Dérivée d'une fonction réciproque",
        statement: r`Soit $f : I \to J$ continue, strictement monotone, bijective de l'intervalle $I$ sur l'intervalle $J$, et dérivable en $a \in I$. Si $f'(a) \ne 0$, alors $f^{-1}$ est dérivable en $b = f(a)$ et

$$\left(f^{-1}\right)'(b) = \frac{1}{f'(a)} = \frac{1}{f'\big(f^{-1}(b)\big)}.$$

Si $f'(a) = 0$, $f^{-1}$ n'est pas dérivable en $b$.`,
        proofIdea: r`Pour $y \ne b$, poser $x = f^{-1}(y) \ne a$ : le taux d'accroissement de $f^{-1}$ en $b$ vaut $\frac{x - a}{f(x) - f(a)}$, l'inverse de celui de $f$. Quand $y \to b$, $x \to a$ car $f^{-1}$ est continue (réciproque d'une bijection continue strictement monotone entre intervalles). Si $f'(a) = 0$, ce taux tend vers l'infini en valeur absolue : tangente verticale.`,
      },
      {
        name: "Formule de Leibniz",
        statement: r`Si $f$ et $g$ sont $n$ fois dérivables sur $I$, alors $fg$ l'est aussi et

$$(fg)^{(n)} = \sum_{k=0}^{n} \binom{n}{k} f^{(k)}\, g^{(n-k)}.$$`,
        proofIdea: r`Récurrence sur $n$, en dérivant chaque terme comme un produit et en regroupant grâce à la relation de Pascal $\binom{n}{k-1} + \binom{n}{k} = \binom{n+1}{k}$ : c'est la preuve de la formule du binôme.`,
      },
    ],
    examples: [
      {
        statement: r`$x \mapsto |x|$ est continue en $0$ mais n'y est pas dérivable.`,
        explanation: r`Le taux d'accroissement en $0$ est $\frac{|x|}{x}$ : il vaut $1$ pour $x > 0$ et $-1$ pour $x < 0$. Les dérivées à droite et à gauche existent ($1$ et $-1$) mais diffèrent : la courbe présente un point anguleux. La continuité n'entraîne donc pas la dérivabilité.`,
      },
      {
        statement: r`La fonction $f$ définie par $f(x) = x^2 \sin\frac{1}{x}$ si $x \ne 0$ et $f(0) = 0$ est dérivable sur $\mathbb{R}$ sans être de classe $\mathcal{C}^1$.`,
        explanation: r`En $0$ : $\left|\frac{f(x) - f(0)}{x}\right| = \left|x \sin\frac{1}{x}\right| \le |x| \to 0$, donc $f'(0) = 0$. Pour $x \ne 0$, $f'(x) = 2x \sin\frac{1}{x} - \cos\frac{1}{x}$ : le premier terme tend vers $0$, mais $\cos\frac{1}{x}$ n'a pas de limite en $0$. Ainsi $f'$ existe partout mais n'est pas continue en $0$.`,
      },
      {
        statement: r`La racine cubique est dérivable sur $\mathbb{R}^*$ et ne l'est pas en $0$.`,
        explanation: r`$f : x \mapsto x^3$ est une bijection continue strictement croissante de $\mathbb{R}$ sur $\mathbb{R}$, avec $f'(a) = 3a^2$. Pour $b = a^3 \ne 0$, on a $a \ne 0$, donc $f'(a) \ne 0$ et $\left(\sqrt[3]{\cdot}\right)'(b) = \frac{1}{3a^2} = \frac{1}{3\left(\sqrt[3]{b}\right)^2}$. En $b = 0$, $f'(0) = 0$ : le taux d'accroissement $\frac{\sqrt[3]{y}}{y} = \frac{1}{\left(\sqrt[3]{y}\right)^2}$ tend vers $+\infty$, la courbe a une tangente verticale.`,
      },
    ],
  },
};

export const DIFFERENTIABILITY_METHOD: HandwrittenSheet = {
  notion: "differentiability",
  kind: "method",
  content: {
    goal: r`Déterminer où une fonction est dérivable et calculer sa dérivée, en traitant à part les points où les formules de dérivation ne s'appliquent pas (raccord, valeur absolue, racine).`,
    whenToUse: r`La fonction contient une racine ou une valeur absolue dont l'intérieur s'annule, est définie par morceaux, ou a été prolongée par continuité : en ces points, on ne peut pas dériver la formule, il faut revenir à la définition.`,
    steps: [
      {
        title: "Dériver là où les théorèmes s'appliquent",
        detail: r`Repérer les intervalles ouverts où $f$ est somme, produit, quotient ou composée de fonctions dérivables : $\sqrt{u}$ est dérivable là où $u$ est dérivable et $u > 0$, $|u|$ là où $u$ est dérivable et $u \ne 0$. Y calculer $f'$ par les formules. Ces conditions sont **suffisantes** : elles ne disent rien des points exclus.`,
      },
      {
        title: "Aux points restants, former le taux d'accroissement",
        detail: r`En un tel point $a$, vérifier d'abord que $f$ est continue en $a$ (sinon elle n'est pas dérivable). Puis écrire $\frac{f(x) - f(a)}{x - a}$, le simplifier, et chercher sa limite à gauche et à droite de $a$.`,
      },
      {
        title: "Conclure selon les limites trouvées",
        detail: r`Même limite finie des deux côtés : $f$ est dérivable en $a$ et cette limite est $f'(a)$. Limites finies différentes : dérivées à gauche et à droite distinctes, point anguleux. Limite infinie : pas de dérivabilité, tangente verticale.`,
      },
      {
        title: r`Si on demande la classe $\mathcal{C}^1$`,
        detail: r`Une fois $f'(a)$ obtenu par le taux d'accroissement, comparer $f'(a)$ à la limite de $f'(x)$ quand $x \to a$ : $f'$ est continue en $a$ si et seulement si $f'(x) \to f'(a)$.`,
      },
    ],
    pitfalls: [
      {
        statement: r`Affirmer que $|u|$ ou $\sqrt{u}$ n'est pas dérivable là où $u$ s'annule : rien ne le garantit, il faut étudier le taux d'accroissement.`,
        counterexample: r`$f(x) = x\,|x|$ : en $0$, le taux d'accroissement vaut $\frac{x\,|x|}{x} = |x| \to 0$. $f$ est dérivable en $0$, avec $f'(0) = 0$.`,
      },
      {
        statement: r`Conclure que $f$ n'est pas dérivable en $a$ parce que $f'(x)$ n'a pas de limite quand $x \to a$.`,
        counterexample: r`$f(x) = x^2 \sin\frac{1}{x}$, prolongée par $f(0) = 0$ : $f'(x) = 2x \sin\frac{1}{x} - \cos\frac{1}{x}$ n'a pas de limite en $0$, et pourtant $f'(0) = 0$ par le taux d'accroissement.`,
      },
      {
        statement: r`Dériver chaque formule d'une fonction définie par morceaux et comparer les deux résultats au point de raccord, sans avoir vérifié la continuité.`,
        counterexample: r`$f(x) = x^2$ pour $x \le 0$ et $f(x) = x^2 + 1$ pour $x > 0$ : les deux formules ont pour dérivée $2x$, nulle en $0$. Mais $f$ n'est pas continue en $0$, donc pas dérivable : pour $x > 0$, $\frac{f(x) - f(0)}{x} = x + \frac{1}{x} \to +\infty$.`,
      },
    ],
    workedExample: {
      statement: r`Soit $f$ définie sur $[-1, +\infty[$ par $f(x) = \sqrt{x^3 + x^2}$.

1. Sur quel ensemble les théorèmes d'opérations assurent-ils la dérivabilité de $f$ ? Y calculer $f'$.
2. Étudier la dérivabilité de $f$ en $0$ et en $-1$.
3. La fonction $g : x \mapsto x f(x)$ est-elle dérivable en $0$ ?`,
      solution: r`**1.** Posons $u(x) = x^3 + x^2 = x^2 (x + 1)$. $u$ est dérivable sur $\mathbb{R}$ et $u(x) > 0$ si et seulement si $x > -1$ et $x \ne 0$. Par composition avec la racine carrée, dérivable sur $]0, +\infty[$, $f$ est dérivable sur $]-1, 0[ \, \cup \, ]0, +\infty[$ et

$$f'(x) = \frac{u'(x)}{2\sqrt{u(x)}} = \frac{3x^2 + 2x}{2\sqrt{x^3 + x^2}}.$$

Restent les points $0$ et $-1$, où $u$ s'annule. On remarque que $f(x) = |x| \sqrt{x + 1}$, et que $f(0) = f(-1) = 0$.

**2.** *En $0$.* Pour $x \ne 0$ proche de $0$ :

$$\frac{f(x) - f(0)}{x - 0} = \frac{|x|}{x} \sqrt{x + 1}.$$

Quand $x \to 0^+$, ce taux tend vers $1$ ; quand $x \to 0^-$, il tend vers $-1$. Donc $f'_d(0) = 1$ et $f'_g(0) = -1$ : $f$ n'est pas dérivable en $0$, sa courbe y a un point anguleux.

*En $-1$.* Pour $x \in \, ]-1, 0[$ :

$$\frac{f(x) - f(-1)}{x - (-1)} = \frac{|x| \sqrt{x + 1}}{x + 1} = \frac{|x|}{\sqrt{x + 1}}.$$

Quand $x \to -1^+$, le numérateur tend vers $1$ et le dénominateur vers $0^+$ : le taux tend vers $+\infty$. $f$ n'est pas dérivable en $-1$, sa courbe y a une tangente verticale.

**3.** Pour $x \ne 0$ :

$$\frac{g(x) - g(0)}{x - 0} = \frac{x f(x)}{x} = f(x) \xrightarrow[x \to 0]{} f(0) = 0,$$

car $f$ est continue en $0$. Donc $g$ est dérivable en $0$ et $g'(0) = 0$ : le produit par $x$ a effacé le point anguleux. Dire « $f$ n'est pas dérivable en $0$, donc $g$ non plus » aurait été faux.`,
    },
  },
};
