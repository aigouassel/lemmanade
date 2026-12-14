import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const RIEMANN_INTEGRAL_COURSE: HandwrittenSheet = {
  notion: "riemann-integral",
  kind: "course",
  content: {
    intro: r`L'intégrale de Riemann donne un sens précis à « l'aire sous la courbe » d'une fonction bornée sur un segment : on encadre la fonction par des fonctions en escalier, dont l'aire est une somme de rectangles, et on demande que l'encadrement puisse être rendu aussi serré qu'on veut. Dans toute la fiche, $a < b$ sont deux réels.`,
    definitions: [
      {
        term: "Fonction en escalier et son intégrale",
        statement: r`Une **subdivision** de $[a, b]$ est une suite finie $a = x_0 < x_1 < \dots < x_n = b$. Une fonction $\varphi : [a, b] \to \mathbb{R}$ est **en escalier** s'il existe une subdivision telle que $\varphi$ soit constante, de valeur $c_i$, sur chaque intervalle ouvert $]x_{i-1}, x_i[$. Son intégrale est

$$\int_a^b \varphi = \sum_{i=1}^{n} c_i\, (x_i - x_{i-1}).$$

Ce nombre ne dépend ni de la subdivision choisie, ni des valeurs de $\varphi$ aux points $x_i$.`,
      },
      {
        term: "Fonction intégrable, intégrale",
        statement: r`Soit $f : [a, b] \to \mathbb{R}$ **bornée**. On pose

$$I^-(f) = \sup \left\{ \int_a^b \varphi \ : \ \varphi \text{ en escalier}, \ \varphi \le f \right\}, \qquad I^+(f) = \inf \left\{ \int_a^b \psi \ : \ \psi \text{ en escalier}, \ \psi \ge f \right\}.$$

On a toujours $I^-(f) \le I^+(f)$. $f$ est **intégrable** (au sens de Riemann) si $I^-(f) = I^+(f)$ ; cette valeur commune est l'**intégrale** de $f$, notée $\int_a^b f$ ou $\int_a^b f(x)\, \mathrm{d}x$.`,
      },
      {
        term: "Conventions sur les bornes",
        statement: r`Pour $f$ intégrable sur $[a, b]$, on pose $\int_b^a f = -\int_a^b f$ et $\int_a^a f = 0$. Avec ces conventions, la relation de Chasles vaut quel que soit l'ordre des bornes ; les inégalités, elles, supposent les bornes **dans l'ordre croissant**.`,
      },
    ],
    theorems: [
      {
        name: "Critère d'intégrabilité",
        statement: r`Une fonction bornée $f : [a, b] \to \mathbb{R}$ est intégrable si et seulement si, pour tout $\varepsilon > 0$, il existe deux fonctions en escalier $\varphi \le f \le \psi$ telles que

$$\int_a^b (\psi - \varphi) \le \varepsilon.$$`,
        proofIdea: r`Si $\varphi \le f \le \psi$, alors $\int_a^b \varphi \le I^-(f) \le I^+(f) \le \int_a^b \psi$, donc $0 \le I^+(f) - I^-(f) \le \varepsilon$ pour tout $\varepsilon$ : les deux nombres sont égaux. Réciproquement, par définition d'une borne supérieure et d'une borne inférieure, on trouve $\varphi$ et $\psi$ dont les intégrales approchent $I^-(f)$ et $I^+(f)$ à $\frac{\varepsilon}{2}$ près.`,
      },
      {
        name: "Les fonctions continues et les fonctions monotones sont intégrables",
        statement: r`Toute fonction **continue** sur le segment $[a, b]$ est intégrable. Toute fonction **monotone** sur $[a, b]$ est intégrable. Plus généralement, toute fonction continue par morceaux sur $[a, b]$ est intégrable.`,
        proofIdea: r`*Continue.* Par le théorème de Heine, $f$ est uniformément continue : pour $\varepsilon > 0$, il existe $\delta > 0$ tel que $|x - y| < \delta$ entraîne $|f(x) - f(y)| \le \frac{\varepsilon}{b - a}$. Sur une subdivision de pas inférieur à $\delta$, prendre pour $\varphi$ le minimum et pour $\psi$ le maximum de $f$ sur chaque $[x_{i-1}, x_i]$ : $\psi - \varphi \le \frac{\varepsilon}{b - a}$, donc $\int_a^b (\psi - \varphi) \le \varepsilon$. *Croissante.* Sur la subdivision régulière à $n$ pas, prendre $\varphi = f(x_{i-1})$ et $\psi = f(x_i)$ sur $]x_{i-1}, x_i[$ : la somme est télescopique et $\int_a^b (\psi - \varphi) = \frac{(b - a)\,(f(b) - f(a))}{n}$, qui tend vers $0$.`,
      },
      {
        name: "Linéarité, croissance, relation de Chasles",
        statement: r`Soit $f$ et $g$ intégrables sur $[a, b]$ et $\lambda, \mu \in \mathbb{R}$.

- **Linéarité** : $\lambda f + \mu g$ est intégrable et $\int_a^b (\lambda f + \mu g) = \lambda \int_a^b f + \mu \int_a^b g$.
- **Croissance** : si $f \le g$ sur $[a, b]$, alors $\int_a^b f \le \int_a^b g$. En particulier, si $f \ge 0$, alors $\int_a^b f \ge 0$.
- **Inégalité triangulaire** : $|f|$ est intégrable et $\left| \int_a^b f \right| \le \int_a^b |f| \le (b - a) \sup_{[a, b]} |f|$.
- **Chasles** : pour $c \in \, ]a, b[$, $f$ est intégrable sur $[a, c]$ et sur $[c, b]$, et $\int_a^b f = \int_a^c f + \int_c^b f$.`,
        proofIdea: r`Chaque propriété est immédiate pour les fonctions en escalier (ce sont des propriétés de sommes finies), puis passe à $f$ et $g$ grâce aux encadrements du critère d'intégrabilité.`,
      },
      {
        name: "Intégrale nulle d'une fonction continue positive",
        statement: r`Soit $f$ **continue** et **positive** sur $[a, b]$. Si $\int_a^b f = 0$, alors $f$ est nulle sur $[a, b]$. Autrement dit : une fonction continue, positive et non identiquement nulle a une intégrale strictement positive.`,
        proofIdea: r`Si $f(c) > 0$ en un point $c$, la continuité donne un segment de longueur $\ell > 0$, contenu dans $[a, b]$, sur lequel $f \ge \frac{f(c)}{2}$. La fonction en escalier qui vaut $\frac{f(c)}{2}$ sur ce segment et $0$ ailleurs est inférieure à $f$, donc $\int_a^b f \ge \ell\, \frac{f(c)}{2} > 0$.`,
      },
    ],
    examples: [
      {
        statement: r`Calcul de $\int_0^1 x\, \mathrm{d}x$ à partir de la définition.`,
        explanation: r`Sur la subdivision régulière $x_i = \frac{i}{n}$, soit $\varphi_n$ valant $\frac{i-1}{n}$ et $\psi_n$ valant $\frac{i}{n}$ sur $]x_{i-1}, x_i[$ (et $x$ aux points de subdivision) : $\varphi_n \le x \le \psi_n$. Alors

$$\int_0^1 \varphi_n = \sum_{i=1}^{n} \frac{i - 1}{n} \cdot \frac{1}{n} = \frac{n - 1}{2n}, \qquad \int_0^1 \psi_n = \sum_{i=1}^{n} \frac{i}{n} \cdot \frac{1}{n} = \frac{n + 1}{2n}.$$

Comme $\frac{n-1}{2n} \le I^-(f) \le I^+(f) \le \frac{n+1}{2n}$ pour tout $n$ et que les deux bornes tendent vers $\frac{1}{2}$ : la fonction est intégrable et $\int_0^1 x\, \mathrm{d}x = \frac{1}{2}$.`,
      },
      {
        statement: r`La fonction indicatrice de $\mathbb{Q}$, restreinte à $[0, 1]$, est bornée mais n'est pas intégrable au sens de Riemann.`,
        explanation: r`Tout intervalle ouvert non vide contient un irrationnel, où $f$ vaut $0$ : une fonction en escalier $\varphi \le f$ est donc négative ou nulle sur chaque intervalle de sa subdivision, d'où $\int_0^1 \varphi \le 0$ et $I^-(f) = 0$ (atteint par $\varphi = 0$). De même, tout intervalle ouvert non vide contient un rationnel : toute $\psi \ge f$ en escalier vérifie $\int_0^1 \psi \ge 1$, et $I^+(f) = 1$. Comme $0 \ne 1$, $f$ n'est pas intégrable.`,
      },
      {
        statement: r`Sans la continuité, une fonction positive non nulle peut avoir une intégrale nulle.`,
        explanation: r`La fonction qui vaut $1$ en $\frac{1}{2}$ et $0$ ailleurs sur $[0, 1]$ est en escalier (subdivision $0 < \frac{1}{2} < 1$, valeur $0$ sur les deux intervalles ouverts) : son intégrale vaut $0$. Plus généralement, modifier une fonction intégrable en un nombre fini de points ne change ni son intégrabilité ni son intégrale.`,
      },
    ],
  },
};

export const RIEMANN_INTEGRAL_METHOD: HandwrittenSheet = {
  notion: "riemann-integral",
  kind: "method",
  content: {
    goal: r`Encadrer ou majorer une intégrale qu'on ne sait pas (ou qu'on ne veut pas) calculer, pour en déduire un signe, une limite ou la nullité d'une fonction.`,
    whenToUse: r`On étudie une suite d'intégrales $I_n = \int_a^b f_n$ (monotonie, limite, équivalent) ; on demande de comparer deux intégrales ; ou l'énoncé donne $\int_a^b f = 0$ et demande d'en tirer une information sur $f$.`,
    steps: [
      {
        title: "Vérifier le cadre",
        detail: r`L'intégrande doit être intégrable sur le segment : continue (ou continue par morceaux) suffit, et il faut le dire. Vérifier aussi que les bornes sont dans l'ordre croissant, $a \le b$ : toutes les inégalités qui suivent en dépendent.`,
      },
      {
        title: "Encadrer l'intégrande, pas l'intégrale",
        detail: r`Chercher $g \le f \le h$ valable pour **tout** $x$ du segment, avec $g$ et $h$ qu'on sait intégrer. En pratique : garder le facteur facile à intégrer (comme $x^n$) et encadrer l'autre par des constantes sur le segment.`,
      },
      {
        title: "Intégrer l'inégalité",
        detail: r`Par croissance de l'intégrale, $\int_a^b g \le \int_a^b f \le \int_a^b h$. Pour une simple majoration en valeur absolue, utiliser $\left| \int_a^b f \right| \le \int_a^b |f| \le (b - a) \sup_{[a, b]} |f|$.`,
      },
      {
        title: "Conclure",
        detail: r`Pour une limite : théorème d'encadrement sur les deux intégrales calculées. Pour la monotonie de $(I_n)$ : étudier le signe de $f_{n+1} - f_n$ sur le segment, puis intégrer. Pour la nullité : si $f$ est continue, **de signe constant** et d'intégrale nulle, alors $f = 0$.`,
      },
    ],
    pitfalls: [
      {
        statement: r`Intégrer une inégalité avec des bornes dans le mauvais ordre : si $a > b$, le sens des inégalités s'inverse.`,
        counterexample: r`On a $0 \le 1$ sur $[0, 1]$, mais $\int_1^0 1\, \mathrm{d}x = -1 < 0 = \int_1^0 0\, \mathrm{d}x$.`,
      },
      {
        statement: r`Déduire $f = 0$ de $\int_a^b f = 0$ sans hypothèse de signe.`,
        counterexample: r`$\int_{-1}^{1} x\, \mathrm{d}x = 0$ (par Chasles, les intégrales sur $[-1, 0]$ et $[0, 1]$ valent $-\frac{1}{2}$ et $\frac{1}{2}$), alors que $x \mapsto x$ n'est pas la fonction nulle.`,
      },
      {
        statement: r`Déduire $f = 0$ de $\int_a^b f = 0$ et $f \ge 0$ sans la continuité.`,
        counterexample: r`La fonction qui vaut $1$ en $\frac{1}{2}$ et $0$ ailleurs sur $[0, 1]$ est positive, non nulle, d'intégrale nulle.`,
      },
    ],
    workedExample: {
      statement: r`Pour $n \in \mathbb{N}$, on pose $\displaystyle I_n = \int_0^1 \frac{x^n}{1 + x}\, \mathrm{d}x$. On admet que $\int_0^1 x^n\, \mathrm{d}x = \frac{1}{n + 1}$.

1. Montrer que $\frac{1}{2(n + 1)} \le I_n \le \frac{1}{n + 1}$, et en déduire la limite de $(I_n)$.
2. Montrer que $(I_n)$ est décroissante.
3. Calculer $I_n + I_{n+1}$, puis déterminer la limite de $n I_n$.`,
      solution: r`Pour tout $n$, $x \mapsto \frac{x^n}{1 + x}$ est continue sur $[0, 1]$, donc intégrable, et les bornes sont dans l'ordre croissant.

**1.** Pour $x \in [0, 1]$, $1 \le 1 + x \le 2$, donc $\frac{1}{2} \le \frac{1}{1 + x} \le 1$. En multipliant par $x^n \ge 0$ :

$$\frac{x^n}{2} \le \frac{x^n}{1 + x} \le x^n.$$

Par croissance de l'intégrale :

$$\frac{1}{2(n + 1)} \le I_n \le \frac{1}{n + 1}.$$

Les deux bornes tendent vers $0$ : par encadrement, $I_n \to 0$.

**2.** Pour $x \in [0, 1]$, $x^{n+1} \le x^n$, donc $\frac{x^{n+1}}{1 + x} \le \frac{x^n}{1 + x}$. En intégrant : $I_{n+1} \le I_n$.

**3.** Par linéarité :

$$I_n + I_{n+1} = \int_0^1 \frac{x^n (1 + x)}{1 + x}\, \mathrm{d}x = \int_0^1 x^n\, \mathrm{d}x = \frac{1}{n + 1}.$$

Comme $I_{n+1} \le I_n$, on a $2 I_n \ge I_n + I_{n+1} = \frac{1}{n + 1}$. Et pour $n \ge 1$, comme $I_n \le I_{n-1}$, on a $2 I_n \le I_{n-1} + I_n = \frac{1}{n}$. Donc, pour $n \ge 1$ :

$$\frac{n}{2(n + 1)} \le n I_n \le \frac{1}{2}.$$

Par encadrement, $n I_n \to \frac{1}{2}$. L'encadrement de la question 1 donnait seulement $\frac{n}{2(n+1)} \le n I_n \le \frac{n}{n+1}$ : c'est la monotonie, jointe à la relation exacte, qui a resserré la borne supérieure.`,
    },
  },
};
