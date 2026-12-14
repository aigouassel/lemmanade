import type { HandwrittenSheet } from "./define.ts";

export const ESSENTIAL_SINGULARITIES_COURSE: HandwrittenSheet = {
  notion: "essential-singularities",
  kind: "course",
  content: {
    intro: String.raw`Une singularité isolée qui n'est ni effaçable ni un pôle est dite essentielle : au voisinage d'un tel point, la fonction a un comportement aussi sauvage que possible. Casorati-Weierstrass dit que ses valeurs sont denses dans $\mathbb{C}$, Picard qu'elle prend toutes les valeurs complexes sauf au plus une ; on en tire des résultats de rigidité sur les fonctions entières.`,
    definitions: [
      {
        term: "Singularité essentielle",
        statement: String.raw`Soit $f$ holomorphe sur un disque épointé $D(a, r) \setminus \{a\}$. Le point $a$ est une **singularité essentielle** de $f$ s'il n'est ni une singularité effaçable ni un pôle, c'est-à-dire si le développement de Laurent $f(z) = \sum_{n \in \mathbb{Z}} c_n (z - a)^n$ sur $D(a, r) \setminus \{a\}$ a une infinité de coefficients $c_n$ non nuls d'indice $n < 0$.`,
      },
      {
        term: "Singularité à l'infini",
        statement: String.raw`Soit $f$ holomorphe sur $\{z \in \mathbb{C} : |z| > R\}$. On dit que $f$ a en $\infty$ une singularité effaçable, un pôle ou une singularité essentielle si $g : w \mapsto f(1/w)$, holomorphe sur $D(0, 1/R) \setminus \{0\}$, en a une en $0$.

Pour une fonction entière $f(z) = \sum_{n \ge 0} a_n z^n$, le développement de Laurent de $g$ en $0$ est $\sum_{n \ge 0} a_n w^{-n}$ : la singularité en $\infty$ est effaçable si $f$ est constante, un pôle d'ordre $d$ si $f$ est un polynôme de degré $d \ge 1$, essentielle si $f$ n'est pas un polynôme.`,
      },
      {
        term: "Valeur exceptionnelle",
        statement: String.raw`Une **valeur exceptionnelle** (ou valeur omise) de $f$ sur un ouvert $U$ est un $w \in \mathbb{C}$ tel que l'équation $f(z) = w$ n'a aucune solution dans $U$.`,
      },
    ],
    theorems: [
      {
        name: "Classification par le comportement de |f|",
        statement: String.raw`Soit $f$ holomorphe sur $D(a, r) \setminus \{a\}$. Alors :

- $a$ est effaçable si et seulement si $f$ est bornée au voisinage de $a$ ;
- $a$ est un pôle si et seulement si $|f(z)| \to +\infty$ quand $z \to a$ ;
- $a$ est essentielle si et seulement si $|f(z)|$ n'a pas de limite dans $[0, +\infty]$ quand $z \to a$.`,
        proofIdea: String.raw`Le premier point est le théorème de prolongement de Riemann. Si $|f| \to +\infty$, alors $f$ ne s'annule pas près de $a$ et $1/f$ y est holomorphe et bornée : elle se prolonge en une fonction holomorphe $h$ avec $h(a) = 0$, zéro d'ordre fini $m \ge 1$, donc $f = 1/h$ a un pôle d'ordre $m$. Réciproquement, près d'un pôle, $f(z) = (z - a)^{-m} k(z)$ avec $k(a) \neq 0$. Le troisième point est ce qui reste : dans les deux premiers cas, $|f|$ a une limite, finie ou infinie.`,
      },
      {
        name: "Théorème de Casorati-Weierstrass",
        statement: String.raw`Soit $f$ holomorphe sur $D(a, r) \setminus \{a\}$, avec une singularité essentielle en $a$. Pour tout $\rho \in \,]0, r]$, l'image $f\big(D(a, \rho) \setminus \{a\}\big)$ est dense dans $\mathbb{C}$.

De façon équivalente : pour tout $w \in \mathbb{C}$, il existe une suite $(z_n)$ de $D(a, r) \setminus \{a\}$ qui tend vers $a$ avec $f(z_n) \to w$ ; il en existe aussi une avec $|f(z_n)| \to +\infty$.`,
        proofIdea: String.raw`Par l'absurde : si l'image de $D(a, \rho) \setminus \{a\}$ évite un disque $D(w, \varepsilon)$, alors $g = \frac{1}{f - w}$ est holomorphe sur $D(a, \rho) \setminus \{a\}$ et bornée par $1/\varepsilon$. Par Riemann, $g$ se prolonge en une fonction holomorphe en $a$, non identiquement nulle. Alors $f = w + \frac{1}{g}$ a en $a$ une singularité effaçable si $g(a) \neq 0$, un pôle si $g(a) = 0$ : contradiction. La suite avec $|f(z_n)| \to +\infty$ existe car $f$ n'est bornée sur aucun voisinage épointé de $a$.`,
      },
      {
        name: "Réciproque : la densité caractérise les singularités essentielles",
        statement: String.raw`Soit $f$ holomorphe sur $D(a, r) \setminus \{a\}$. Si $f\big(D(a, \rho) \setminus \{a\}\big)$ est dense dans $\mathbb{C}$ pour tout $\rho \in \,]0, r]$, alors $a$ est une singularité essentielle. Critère pratique, de même nature : il suffit de deux suites $(z_n)$ et $(z_n')$ tendant vers $a$ telles que $f(z_n)$ et $f(z_n')$ aient des limites différentes dans $\mathbb{C} \cup \{\infty\}$.`,
        proofIdea: String.raw`Si $a$ est effaçable, $f$ est bornée sur un $D(a, \rho) \setminus \{a\}$ ; si $a$ est un pôle, $|f| \ge 1$ sur un $D(a, \rho) \setminus \{a\}$. Dans les deux cas l'image n'est pas dense. De même, dans ces deux cas $f(z)$ a une limite dans $\mathbb{C} \cup \{\infty\}$ quand $z \to a$, ce que deux suites de limites différentes interdisent.`,
      },
      {
        name: "Grand théorème de Picard",
        statement: String.raw`Soit $f$ holomorphe sur $D(a, r) \setminus \{a\}$, avec une singularité essentielle en $a$. Alors tout nombre complexe, **sauf au plus un**, est pris par $f$ une infinité de fois dans $D(a, \rho) \setminus \{a\}$, pour tout $\rho \in \,]0, r]$.`,
        proofIdea: String.raw`Résultat profond, en général admis en M1. Idée : on prend $a = 0$ et on suppose que $f$ omet deux valeurs près de $0$, ramenées à $0$ et $1$ par une transformation affine. Les fonctions $f_n(z) = f(z / 2^n)$, définies sur une couronne fixe, omettent toutes $0$ et $1$ : par le théorème de Montel pour les familles omettant deux valeurs (le point difficile), une sous-suite converge uniformément sur les compacts, vers une fonction holomorphe ou vers $\infty$. Dans le premier cas, $f$ est bornée par une même constante sur des cercles de rayons tendant vers $0$, donc, par le principe du maximum sur les couronnes qu'ils délimitent, bornée près de $0$ : singularité effaçable. Dans le second, le même argument appliqué à $1/f$ donne une singularité effaçable ou un pôle. Enfin, une valeur prise un nombre fini de fois est omise sur un disque épointé plus petit.`,
      },
      {
        name: "Petit théorème de Picard",
        statement: String.raw`Une fonction entière non constante prend toutes les valeurs complexes, sauf au plus une.`,
        proofIdea: String.raw`Si $f$ est un polynôme non constant, elle est surjective par le théorème de d'Alembert-Gauss appliqué à $f - w$. Sinon, $f$ a une singularité essentielle en $\infty$ : le grand théorème de Picard appliqué à $w \mapsto f(1/w)$ en $0$ conclut. Avec Casorati-Weierstrass seul, on obtient déjà que l'image d'une fonction entière non polynomiale est dense, ce qui précise le théorème de Liouville.`,
      },
    ],
    examples: [
      {
        statement: String.raw`$f(z) = e^{1/z}$ a une singularité essentielle en $0$, avec exactement une valeur exceptionnelle : $0$.`,
        explanation: String.raw`Le développement de Laurent $e^{1/z} = \sum_{n \ge 0} \frac{1}{n!\, z^n}$ sur $\mathbb{C}^*$ a une infinité de termes d'indice négatif. On le voit aussi sur les limites : pour $x$ réel, $e^{1/x} \to +\infty$ quand $x \to 0^+$ et $e^{1/x} \to 0$ quand $x \to 0^-$. La valeur $0$ n'est jamais prise. Toute autre valeur $w \neq 0$ s'écrit $w = e^{c}$ avec $c \in \mathbb{C}$, et $z_k = \frac{1}{c + 2ik\pi}$ (pour $k$ entier assez grand) vérifie $f(z_k) = w$ et $z_k \to 0$ : la valeur exceptionnelle autorisée par Picard existe bel et bien.`,
      },
      {
        statement: String.raw`$f(z) = \sin(1/z)$ a une singularité essentielle en $0$ et aucune valeur exceptionnelle.`,
        explanation: String.raw`Le développement $\sin(1/z) = \sum_{n \ge 0} \frac{(-1)^n}{(2n+1)!\, z^{2n+1}}$ a une partie principale infinie. La fonction $\sin$ est surjective de $\mathbb{C}$ sur $\mathbb{C}$ : $\sin \zeta = w$ équivaut à $X^2 - 2iwX - 1 = 0$ avec $X = e^{i\zeta}$, équation dont les racines sont non nulles (leur produit vaut $-1$), donc de la forme $e^{i\zeta}$. Si $\sin \zeta_0 = w$, les points $z_k = \frac{1}{\zeta_0 + 2k\pi}$ tendent vers $0$ et $f(z_k) = w$. « Au plus une » valeur omise peut vouloir dire aucune.`,
      },
      {
        statement: String.raw`Le réel ne voit rien : $f(z) = e^{-1/z^2}$.`,
        explanation: String.raw`Sur l'axe réel, $e^{-1/x^2} \to 0$ quand $x \to 0$, et la fonction prolongée par $0$ en $0$ est même de classe $C^\infty$ sur $\mathbb{R}$. Mais sur l'axe imaginaire, $f(iy) = e^{1/y^2} \to +\infty$ quand $y \to 0$ : $|f|$ n'a pas de limite en $0$, la singularité est essentielle. Une limite le long d'une seule direction ne dit rien de la nature de la singularité.`,
      },
      {
        statement: String.raw`Cas limite : une singularité non isolée, $f(z) = \dfrac{1}{\sin(1/z)}$ en $0$.`,
        explanation: String.raw`$f$ a un pôle en chaque point $\frac{1}{k\pi}$, $k \in \mathbb{Z}^*$, et ces points s'accumulent en $0$ : $f$ n'est holomorphe sur aucun disque épointé centré en $0$. Le point $0$ n'est pas une singularité isolée ; il n'est donc ni effaçable, ni un pôle, ni une singularité essentielle au sens de cette fiche, et les théorèmes ci-dessus ne s'y appliquent pas tels quels.`,
      },
    ],
  },
};

export const ESSENTIAL_SINGULARITIES_METHOD: HandwrittenSheet = {
  notion: "essential-singularities",
  kind: "method",
  content: {
    goal: String.raw`Reconnaître une singularité essentielle (en un point ou à l'infini), puis exploiter Casorati-Weierstrass ou Picard : soit pour décrire les valeurs prises par la fonction, soit, par l'absurde, pour montrer qu'une fonction soumise à une contrainte n'a pas de singularité essentielle et est donc très rigide (polynôme, constante).`,
    whenToUse: String.raw`L'énoncé demande la nature d'une singularité isolée et le développement de Laurent a une partie principale infinie ; une fonction entière vérifie une contrainte globale (injective, image évitant un ouvert ou deux points, partie réelle bornée) et l'on veut montrer qu'elle est polynomiale ou constante ; on étudie les solutions de $f(z) = w$ près d'un point singulier.`,
    steps: [
      {
        title: "Vérifier que la singularité est isolée",
        detail: String.raw`$f$ doit être holomorphe sur tout un disque épointé $D(a, r) \setminus \{a\}$ (ou sur $\{|z| > R\}$ pour le point à l'infini). Chercher les autres points singuliers : zéros d'un dénominateur, coupure d'un logarithme. S'ils s'accumulent en $a$, ou si $f$ n'est définie que sur un disque fendu, la classification ne s'applique pas.`,
      },
      {
        title: "Identifier la nature de la singularité",
        detail: String.raw`Deux voies. **Laurent** : développer $f$ autour de $a$ et constater une infinité de coefficients non nuls d'indice négatif (composition d'une série entière de rayon infini non polynomiale avec $\frac{1}{z - a}$, par exemple). **Limites** : exhiber deux suites $z_n \to a$ et $z_n' \to a$ le long desquelles $f$ a deux limites différentes dans $\mathbb{C} \cup \{\infty\}$ ; alors $a$ n'est ni effaçable ni un pôle.`,
      },
      {
        title: "À l'infini, poser w = 1/z",
        detail: String.raw`Étudier $g(w) = f(1/w)$ en $0$. Pour $f$ entière, le résultat est immédiat : singularité essentielle en $\infty$ si et seulement si $f$ n'est pas un polynôme. Montrer qu'une fonction entière est un polynôme revient donc à exclure une singularité essentielle à l'infini.`,
      },
      {
        title: "Exploiter par l'absurde",
        detail: String.raw`Supposer la singularité essentielle et contredire la contrainte de l'énoncé. Avec Casorati-Weierstrass : l'image de tout voisinage épointé est dense, donc rencontre tout ouvert non vide (incompatible avec une image évitant un disque, une partie réelle majorée, l'injectivité). Avec Picard : au plus une valeur omise (incompatible avec deux valeurs omises), et les autres sont prises une infinité de fois.`,
      },
      {
        title: "Conclure sur la forme de f",
        detail: String.raw`Une fois la singularité essentielle exclue, il reste une singularité effaçable ou un pôle : $f$ se prolonge, ou $(z - a)^m f$ se prolonge. Pour une fonction entière, $f$ est un polynôme, et l'on termine par un argument algébrique (degré, racines, d'Alembert-Gauss) ou par Liouville.`,
      },
    ],
    pitfalls: [
      {
        statement: "Confondre « image dense » (Casorati-Weierstrass) et « surjective ».",
        counterexample: String.raw`$e^{1/z}$ a une singularité essentielle en $0$ et ne prend jamais la valeur $0$. Même Picard autorise une valeur omise.`,
      },
      {
        statement: "Conclure sur la nature de la singularité à partir d'une limite prise le long d'une seule direction.",
        counterexample: String.raw`$e^{-1/z^2} \to 0$ quand $z \to 0$ le long de l'axe réel, et pourtant $0$ n'est pas effaçable : le long de l'axe imaginaire, $e^{-1/(iy)^2} = e^{1/y^2} \to +\infty$.`,
      },
      {
        statement: "Appliquer la classification à un point qui n'est pas une singularité isolée.",
        counterexample: String.raw`La détermination principale du logarithme vérifie $|\mathrm{Log}\, z| \to +\infty$ quand $z \to 0$, mais $0$ n'est pas un pôle : $\mathrm{Log}$ n'est holomorphe sur aucun disque épointé centré en $0$.`,
      },
      {
        statement: String.raw`Étendre le petit théorème de Picard aux fonctions méromorphes sur $\mathbb{C}$ : « au plus une valeur omise » vaut pour les fonctions entières.`,
        counterexample: String.raw`$\tan$ est méromorphe sur $\mathbb{C}$, non constante, et omet les deux valeurs $i$ et $-i$ : $\tan z = \pm i$ s'écrit $\sin z = \pm i \cos z$, soit $e^{\pm i z} = 0$, impossible.`,
      },
    ],
    workedExample: {
      statement: String.raw`Soit $f : \mathbb{C} \to \mathbb{C}$ une fonction entière **injective**. Montrer qu'il existe $\alpha \in \mathbb{C}^*$ et $\beta \in \mathbb{C}$ tels que $f(z) = \alpha z + \beta$ pour tout $z$.`,
      solution: String.raw`**Étape 1 : $f$ est un polynôme.** Écrivons $f(z) = \sum_{n \ge 0} a_n z^n$ et supposons par l'absurde que $f$ n'est pas un polynôme : une infinité de $a_n$ sont non nuls. Alors $g(w) = f(1/w) = \sum_{n \ge 0} a_n w^{-n}$ est holomorphe sur $\mathbb{C}^*$, et cette écriture est son développement de Laurent en $0$ : sa partie principale est infinie, donc $0$ est une singularité essentielle de $g$.

Par Casorati-Weierstrass, $g\big(D(0, 1) \setminus \{0\}\big)$ est dense dans $\mathbb{C}$. Or
$$g\big(D(0, 1) \setminus \{0\}\big) = f\big(\{z \in \mathbb{C} : |z| > 1\}\big).$$

D'autre part, $f$ est injective, donc non constante : par le théorème de l'application ouverte, $f(D(0, 1))$ est un ouvert non vide de $\mathbb{C}$. Un ouvert non vide rencontre toute partie dense : il existe $z_1$ avec $|z_1| < 1$ et $z_2$ avec $|z_2| > 1$ tels que $f(z_1) = f(z_2)$. Comme $z_1 \neq z_2$, cela contredit l'injectivité. Donc $f$ est un polynôme.

**Étape 2 : $f$ est de degré $1$.** $f$ est injective, donc non constante : son degré est $d \ge 1$. Le polynôme $P(z) = f(z) - f(0)$ est de degré $d$ et s'annule en $0$ ; par injectivité de $f$, il ne s'annule qu'en $0$. Par le théorème de d'Alembert-Gauss, $P$ est scindé avec $0$ pour seule racine : $P(z) = \alpha z^d$ avec $\alpha \neq 0$, soit
$$f(z) = \alpha z^d + f(0).$$

Si $d \ge 2$, le nombre $\omega = e^{2i\pi/d}$ vérifie $\omega \neq 1$ et $\omega^d = 1$, d'où $f(\omega) = \alpha + f(0) = f(1)$ : contradiction avec l'injectivité. Donc $d = 1$ et $f(z) = \alpha z + \beta$ avec $\alpha \neq 0$ et $\beta = f(0)$.

**Réciproque.** Toute application $z \mapsto \alpha z + \beta$ avec $\alpha \neq 0$ est entière et injective : les fonctions entières injectives sont exactement les applications affines non constantes, qui sont donc aussi les seules bijections holomorphes de $\mathbb{C}$ sur $\mathbb{C}$.`,
    },
  },
};
