import type { HandwrittenSheet } from "./define.ts";

export const FOURIER_TRANSFORM_COURSE: HandwrittenSheet = {
  notion: "fourier-transform",
  kind: "course",
  content: {
    intro: String.raw`La transformée de Fourier décompose une fonction intégrable sur $\mathbb{R}$ en « fréquences » : elle échange dérivation et multiplication par un polynôme, convolution et produit. C'est l'outil de base pour résoudre des équations de convolution ou des équations différentielles linéaires, et pour étudier la régularité d'une fonction.`,
    definitions: [
      {
        term: String.raw`Transformée de Fourier sur $L^1(\mathbb{R})$`,
        statement: String.raw`Pour $f \in L^1(\mathbb{R})$ (à valeurs complexes), la **transformée de Fourier** de $f$ est la fonction $\hat{f} = \mathcal{F}f : \mathbb{R} \to \mathbb{C}$ définie par
$$\hat{f}(\xi) = \int_{\mathbb{R}} f(x)\, e^{-i x \xi}\, dx.$$

L'intégrale a un sens pour tout $\xi$, car $|f(x) e^{-ix\xi}| = |f(x)|$. **Convention** : d'autres cours posent $\int f(x) e^{-2i\pi x\xi}\, dx$ ou divisent par $\sqrt{2\pi}$ ; les énoncés sont les mêmes, seules les constantes $2\pi$ changent de place.`,
      },
      {
        term: "Transformée de Fourier inverse",
        statement: String.raw`Pour $g \in L^1(\mathbb{R})$, on pose
$$\overline{\mathcal{F}}g(x) = \frac{1}{2\pi} \int_{\mathbb{R}} g(\xi)\, e^{i x \xi}\, d\xi = \frac{1}{2\pi}\, \hat{g}(-x).$$

Le nom est justifié par le théorème d'inversion : $\overline{\mathcal{F}}\hat{f} = f$ dès que $f$ et $\hat{f}$ sont intégrables.`,
      },
      {
        term: String.raw`Transformée de Fourier-Plancherel sur $L^2(\mathbb{R})$`,
        statement: String.raw`Une fonction de $L^2(\mathbb{R})$ n'est pas forcément intégrable : l'intégrale ci-dessus peut ne pas avoir de sens. La **transformée de Fourier-Plancherel** est l'unique application linéaire continue $\mathcal{F} : L^2(\mathbb{R}) \to L^2(\mathbb{R})$ qui coïncide avec $f \mapsto \hat{f}$ sur $L^1 \cap L^2$ (théorème de Plancherel). Pour $f \in L^2$, $\mathcal{F}f$ est la limite dans $L^2$ des fonctions $\xi \mapsto \int_{-R}^{R} f(x) e^{-ix\xi}\, dx$ quand $R \to +\infty$.`,
      },
    ],
    theorems: [
      {
        name: "Lemme de Riemann-Lebesgue",
        statement: String.raw`Pour $f \in L^1(\mathbb{R})$, la fonction $\hat{f}$ est continue, bornée avec $\|\hat{f}\|_\infty \le \|f\|_1$, et $\hat{f}(\xi) \to 0$ quand $|\xi| \to +\infty$. Ainsi $\mathcal{F}$ est linéaire continue de $L^1(\mathbb{R})$ dans l'espace $C_0(\mathbb{R})$ des fonctions continues qui tendent vers $0$ à l'infini, muni de $\|\cdot\|_\infty$.`,
        proofIdea: String.raw`La majoration est immédiate, et la continuité vient du théorème de continuité sous l'intégrale avec la domination $|f(x) e^{-ix\xi}| \le |f(x)|$. Pour la limite, le changement de variable $x \mapsto x + \frac{\pi}{\xi}$ donne $\hat{f}(\xi) = -\int f\big(x + \frac{\pi}{\xi}\big) e^{-ix\xi}\, dx$, d'où
$$|\hat{f}(\xi)| \le \frac{1}{2} \int_{\mathbb{R}} \Big| f(x) - f\Big(x + \frac{\pi}{\xi}\Big) \Big|\, dx,$$
qui tend vers $0$ quand $|\xi| \to +\infty$ par continuité des translations dans $L^1$.`,
      },
      {
        name: "Dérivation et multiplication par $x$",
        statement: String.raw`1. Si $f \in L^1$ et $x \mapsto x f(x) \in L^1$, alors $\hat{f}$ est de classe $C^1$ et
$$(\hat{f})'(\xi) = \int_{\mathbb{R}} (-ix) f(x)\, e^{-ix\xi}\, dx = \widehat{(-ix f)}(\xi).$$

2. Si $f$ est de classe $C^1$ avec $f \in L^1$ et $f' \in L^1$, alors
$$\widehat{f'}(\xi) = i\xi\, \hat{f}(\xi).$$

Plus $f$ décroît vite à l'infini, plus $\hat{f}$ est régulière ; plus $f$ est régulière, plus $\hat{f}$ décroît vite.`,
        proofIdea: String.raw`1. Dérivation sous l'intégrale : la dérivée en $\xi$ de l'intégrande est $-ix f(x) e^{-ix\xi}$, dominée par $|x f(x)|$, intégrable. 2. Comme $f(x) = f(0) + \int_0^x f'(t)\, dt$ et $f' \in L^1$, $f$ a une limite en $+\infty$ et en $-\infty$ ; ces limites sont nulles, sinon $f$ ne serait pas intégrable. On intègre alors par parties sur $[-R, R]$ et on fait tendre $R$ vers $+\infty$ : le crochet disparaît.`,
      },
      {
        name: "Transformée d'une convolution",
        statement: String.raw`Pour $f, g \in L^1(\mathbb{R})$, on a $f * g \in L^1(\mathbb{R})$ et, pour tout $\xi \in \mathbb{R}$,
$$\widehat{f * g}(\xi) = \hat{f}(\xi)\, \hat{g}(\xi).$$`,
        proofIdea: String.raw`La fonction $(x, y) \mapsto f(x - y) g(y) e^{-ix\xi}$ est intégrable sur $\mathbb{R}^2$ (Tonelli : son module s'intègre en $\|f\|_1 \|g\|_1$). Par Fubini, en écrivant $e^{-ix\xi} = e^{-i(x - y)\xi} e^{-iy\xi}$ et en intégrant d'abord en $x$ (translation $x \mapsto x + y$), on obtient $\hat{f}(\xi) \int g(y) e^{-iy\xi}\, dy$.`,
      },
      {
        name: "Formule d'inversion et injectivité",
        statement: String.raw`Soit $f \in L^1(\mathbb{R})$ telle que $\hat{f} \in L^1(\mathbb{R})$. Alors, pour presque tout $x \in \mathbb{R}$,
$$f(x) = \frac{1}{2\pi} \int_{\mathbb{R}} \hat{f}(\xi)\, e^{ix\xi}\, d\xi.$$

Le membre de droite est une fonction continue de $x$ : $f$ est égale presque partout à une fonction de $C_0(\mathbb{R})$, et l'égalité a lieu en tout point si $f$ est continue. En particulier $\mathcal{F}$ est **injective** sur $L^1$ : si $\hat{f} = 0$, alors $f = 0$ presque partout.`,
        proofIdea: String.raw`On ne peut pas appliquer Fubini directement à $\iint f(y) e^{i(x - y)\xi}\, dy\, d\xi$, non intégrable sur $\mathbb{R}^2$. On insère un facteur gaussien $e^{-\varepsilon^2 \xi^2 / 2}$ : Fubini et la transformée de la gaussienne donnent
$$\frac{1}{2\pi} \int_{\mathbb{R}} \hat{f}(\xi)\, e^{ix\xi}\, e^{-\varepsilon^2 \xi^2 / 2}\, d\xi = (f * \rho_\varepsilon)(x), \qquad \rho_\varepsilon(x) = \frac{1}{\varepsilon \sqrt{2\pi}}\, e^{-x^2 / (2\varepsilon^2)}.$$
Quand $\varepsilon \to 0$, le membre de gauche tend vers $\overline{\mathcal{F}}\hat{f}(x)$ par convergence dominée (c'est là que sert $\hat{f} \in L^1$) ; $(\rho_\varepsilon)$ est une approximation de l'unité, donc $f * \rho_\varepsilon \to f$ dans $L^1$, et une sous-suite converge presque partout.`,
      },
      {
        name: "Théorème de Plancherel",
        statement: String.raw`Si $f \in L^1(\mathbb{R}) \cap L^2(\mathbb{R})$, alors $\hat{f} \in L^2(\mathbb{R})$ et
$$\int_{\mathbb{R}} |\hat{f}(\xi)|^2\, d\xi = 2\pi \int_{\mathbb{R}} |f(x)|^2\, dx.$$

L'application $f \mapsto \hat{f}$ se prolonge de façon unique en une application linéaire continue $\mathcal{F} : L^2(\mathbb{R}) \to L^2(\mathbb{R})$, qui est bijective, et $\frac{1}{\sqrt{2\pi}} \mathcal{F}$ est une isométrie de $L^2(\mathbb{R})$ sur lui-même.`,
        proofIdea: String.raw`Pour $f \in L^1 \cap L^2$, on pose $\tilde{f}(x) = \overline{f(-x)}$ et $g = f * \tilde{f}$ : $g$ est intégrable, continue et bornée, $g(0) = \|f\|_2^2$ et $\hat{g} = \hat{f}\, \overline{\hat{f}} = |\hat{f}|^2 \ge 0$. La formule régularisée de la preuve d'inversion, en $x = 0$, s'écrit $(g * \rho_\varepsilon)(0) = \frac{1}{2\pi} \int |\hat{f}(\xi)|^2 e^{-\varepsilon^2 \xi^2 / 2}\, d\xi$. Quand $\varepsilon \to 0$, la gauche tend vers $g(0)$ (continuité de $g$ en $0$), la droite vers $\frac{1}{2\pi} \|\hat{f}\|_2^2$ par convergence monotone. On prolonge ensuite par densité de $L^1 \cap L^2$ dans $L^2$, $L^2$ étant complet ; la même construction pour $\overline{\mathcal{F}}$ fournit l'inverse.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Fonction porte : pour $a > 0$ et $f = \mathbf{1}_{[-a, a]}$, on a $\hat{f}(\xi) = \dfrac{2 \sin(a\xi)}{\xi}$ si $\xi \neq 0$ et $\hat{f}(0) = 2a$. Cas limite : $\hat{f}$ n'est pas intégrable.`,
        explanation: String.raw`Pour $\xi \neq 0$, $\int_{-a}^{a} e^{-ix\xi}\, dx = \frac{e^{-ia\xi} - e^{ia\xi}}{-i\xi} = \frac{2\sin(a\xi)}{\xi}$. On retrouve Riemann-Lebesgue : $\hat{f}$ est continue et tend vers $0$. Mais $\int_{\mathbb{R}} \big|\frac{\sin(a\xi)}{\xi}\big|\, d\xi = +\infty$ : la transformée d'une fonction intégrable n'est pas toujours intégrable. C'était prévisible : si $\hat{f}$ était intégrable, $f$ serait égale presque partout à une fonction continue, ce qui est faux pour une indicatrice de segment. En revanche $f \in L^1 \cap L^2$, et Plancherel donne $\int_{\mathbb{R}} \frac{4\sin^2(a\xi)}{\xi^2}\, d\xi = 2\pi \cdot 2a$, soit $\int_{\mathbb{R}} \frac{\sin^2 t}{t^2}\, dt = \pi$.`,
      },
      {
        statement: String.raw`Pour $a > 0$ et $f(x) = e^{-a|x|}$, on a $\hat{f}(\xi) = \dfrac{2a}{a^2 + \xi^2}$. Par inversion, la transformée de $x \mapsto \dfrac{1}{1 + x^2}$ est $\xi \mapsto \pi e^{-|\xi|}$.`,
        explanation: String.raw`$\int_0^{+\infty} e^{-ax} e^{-ix\xi}\, dx = \frac{1}{a + i\xi}$ et $\int_{-\infty}^{0} e^{ax} e^{-ix\xi}\, dx = \frac{1}{a - i\xi}$, de somme $\frac{2a}{a^2 + \xi^2}$. Ici $f$ est continue et $\hat{f}$ est intégrable : la formule d'inversion vaut en tout point et donne $\int_{\mathbb{R}} \frac{e^{ix\xi}}{a^2 + \xi^2}\, d\xi = \frac{\pi}{a} e^{-a|x|}$. Pour $a = 1$, en échangeant les rôles de $x$ et $\xi$ (la fonction est paire), on obtient la transformée de $\frac{1}{1 + x^2}$. Elle n'est pas dérivable en $0$ : cela ne contredit rien, car $x \mapsto \frac{x}{1 + x^2}$ n'est pas intégrable.`,
      },
      {
        statement: String.raw`Gaussienne : pour $a > 0$, la transformée de $x \mapsto e^{-a x^2}$ est $\xi \mapsto \sqrt{\dfrac{\pi}{a}}\, e^{-\xi^2 / (4a)}$. En particulier, $x \mapsto e^{-x^2 / 2}$ est transformée en $\sqrt{2\pi}$ fois elle-même.`,
        explanation: String.raw`La fonction $g(x) = e^{-ax^2}$ vérifie $g'(x) = -2ax\, g(x)$. En prenant la transformée de Fourier des deux membres avec les deux formules de dérivation, on trouve $i\xi\, \hat{g}(\xi) = -2ai\, (\hat{g})'(\xi)$, soit $(\hat{g})'(\xi) = -\frac{\xi}{2a} \hat{g}(\xi)$. Donc $\hat{g}(\xi) = \hat{g}(0)\, e^{-\xi^2 / (4a)}$, avec $\hat{g}(0) = \int_{\mathbb{R}} e^{-ax^2}\, dx = \sqrt{\pi / a}$.`,
      },
    ],
  },
};

export const FOURIER_TRANSFORM_METHOD: HandwrittenSheet = {
  notion: "fourier-transform",
  kind: "method",
  content: {
    goal: String.raw`Calculer la transformée de Fourier d'une fonction, puis s'en servir : calculer une intégrale à paramètre ou une convolution, résoudre une équation de convolution, montrer que deux fonctions sont égales.`,
    whenToUse: String.raw`L'énoncé contient une intégrale du type $\int f(x) e^{-ix\xi}\, dx$ ou $\int f(x) \cos(x\xi)\, dx$, une convolution $f * g$, ou une équation invariante par translation (équation différentielle linéaire à coefficients constants sur $\mathbb{R}$, équation de convolution) posée dans $L^1$ ou $L^2$.`,
    steps: [
      {
        title: "Fixer le cadre et la convention",
        detail: String.raw`Vérifier que $f \in L^1(\mathbb{R})$ : alors $\hat{f}(\xi) = \int f(x) e^{-ix\xi}\, dx$ est définie en tout point, continue et tend vers $0$ à l'infini. Si $f$ est seulement dans $L^2$, on travaille avec Fourier-Plancherel, sans écrire l'intégrale. Repérer la convention de l'énoncé : elle fixe la place des constantes $2\pi$.`,
      },
      {
        title: "Se ramener à une transformée connue",
        detail: String.raw`Utiliser les transformées de référence (porte, $e^{-a|x|}$, gaussienne) et les règles de calcul, valables pour $f \in L^1$, $h, \omega \in \mathbb{R}$ et $\lambda \neq 0$ :
$$\widehat{f(\cdot - h)}(\xi) = e^{-ih\xi} \hat{f}(\xi), \qquad \widehat{e^{i\omega \cdot} f}(\xi) = \hat{f}(\xi - \omega), \qquad \widehat{f(\lambda\, \cdot)}(\xi) = \frac{1}{|\lambda|}\, \hat{f}\Big(\frac{\xi}{\lambda}\Big).$$
Si $f$ est paire, $\hat{f}(\xi) = 2 \int_0^{+\infty} f(x) \cos(x\xi)\, dx$ ; si $f$ est réelle et paire, $\hat{f}$ aussi.`,
      },
      {
        title: "Sinon, chercher une équation différentielle",
        detail: String.raw`Si $f$ vérifie une équation différentielle à coefficients polynomiaux, la transformer : dériver $f$ revient à multiplier $\hat{f}$ par $i\xi$, multiplier $f$ par $-ix$ revient à dériver $\hat{f}$. Vérifier les hypothèses ($f, f' \in L^1$ ; $xf \in L^1$), résoudre l'équation obtenue sur $\hat{f}$ et fixer la constante avec $\hat{f}(0) = \int f$.`,
      },
      {
        title: "Utiliser l'inversion pour obtenir de nouvelles transformées",
        detail: String.raw`Si $f$ est continue et si $f$ et $\hat{f}$ sont intégrables, alors $\hat{\hat{f}}(x) = 2\pi f(-x)$ pour tout $x$ : chaque transformée connue en donne une seconde, et la valeur d'une intégrale à paramètre.`,
      },
      {
        title: "Transformer le problème, puis revenir par injectivité",
        detail: String.raw`Une convolution devient un produit : $\widehat{f * g} = \hat{f} \hat{g}$. On résout le problème du côté de Fourier, puis on conclut par injectivité : deux fonctions de $L^1$ qui ont la même transformée sont égales presque partout, et partout si elles sont continues. Pour une norme $L^2$, penser à Plancherel : $\|\hat{f}\|_2^2 = 2\pi \|f\|_2^2$.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Appliquer la formule d'inversion sans vérifier que $\hat{f}$ est intégrable.`,
        counterexample: String.raw`Pour $f = \mathbf{1}_{[-1, 1]}$, $\hat{f}(\xi) = \frac{2\sin \xi}{\xi}$ n'est pas intégrable : $\int \hat{f}(\xi) e^{ix\xi}\, d\xi$ n'est pas une intégrale de Lebesgue.`,
      },
      {
        statement: String.raw`Écrire $\int f(x) e^{-ix\xi}\, dx$ pour une fonction de $L^2$ qui n'est pas intégrable, et lui appliquer les propriétés valables sur $L^1$.`,
        counterexample: String.raw`$f(x) = \frac{\sin x}{x}$ est dans $L^2$ mais pas dans $L^1$. Sa transformée de Fourier-Plancherel est $\pi\, \mathbf{1}_{[-1, 1]}$ (par inversion dans $L^2$ à partir de la fonction porte) : elle n'a pas de représentant continu, contrairement à la transformée d'une fonction intégrable.`,
      },
      {
        statement: String.raw`Dériver $\hat{f}$ sous l'intégrale sans vérifier que $x \mapsto x f(x)$ est intégrable.`,
        counterexample: String.raw`$f(x) = \frac{1}{1 + x^2}$ est intégrable, mais $x f(x)$ ne l'est pas, et $\hat{f}(\xi) = \pi e^{-|\xi|}$ n'est pas dérivable en $0$.`,
      },
      {
        statement: String.raw`Mélanger deux conventions dans un même calcul.`,
        counterexample: String.raw`Avec la convention $\int f(x) e^{-2i\pi x\xi}\, dx$, la fonction $e^{-\pi x^2}$ est sa propre transformée et la formule d'inversion n'a pas de facteur $\frac{1}{2\pi}$. Avec la convention de cette fiche, la transformée de $e^{-\pi x^2}$ est $e^{-\xi^2 / (4\pi)}$.`,
      },
    ],
    workedExample: {
      statement: String.raw`Pour $a > 0$, on note $g_a(x) = e^{-ax^2}$. On rappelle que $\int_{\mathbb{R}} e^{-ax^2}\, dx = \sqrt{\pi / a}$.

1. Calculer $\widehat{g_a}$.
2. En déduire $g_a * g_b$ pour $a, b > 0$.`,
      solution: String.raw`**1.** Les fonctions $g_a$, $x \mapsto x g_a(x)$ et $g_a' : x \mapsto -2ax\, g_a(x)$ sont intégrables, et $g_a$ est de classe $C^1$. Donc $\widehat{g_a}$ est de classe $C^1$ et
$$(\widehat{g_a})'(\xi) = \int_{\mathbb{R}} (-ix)\, g_a(x)\, e^{-ix\xi}\, dx.$$
Or $-ix\, g_a(x) = \frac{i}{2a}\, g_a'(x)$, donc, avec $\widehat{g_a'}(\xi) = i\xi\, \widehat{g_a}(\xi)$,
$$(\widehat{g_a})'(\xi) = \frac{i}{2a}\, \widehat{g_a'}(\xi) = \frac{i}{2a} \cdot i\xi\, \widehat{g_a}(\xi) = -\frac{\xi}{2a}\, \widehat{g_a}(\xi).$$
Les solutions de cette équation différentielle linéaire du premier ordre sont les $\xi \mapsto C e^{-\xi^2 / (4a)}$, et $C = \widehat{g_a}(0) = \int_{\mathbb{R}} e^{-ax^2}\, dx = \sqrt{\pi / a}$. Donc
$$\widehat{g_a}(\xi) = \sqrt{\frac{\pi}{a}}\; e^{-\xi^2 / (4a)}.$$

**2.** $g_a$ et $g_b$ sont intégrables, donc $g_a * g_b \in L^1$ et
$$\widehat{g_a * g_b}(\xi) = \widehat{g_a}(\xi)\, \widehat{g_b}(\xi) = \frac{\pi}{\sqrt{ab}}\, \exp\Big(-\frac{\xi^2}{4} \Big(\frac{1}{a} + \frac{1}{b}\Big)\Big).$$
Posons $c = \frac{ab}{a + b}$, de sorte que $\frac{1}{c} = \frac{1}{a} + \frac{1}{b}$. D'après la question 1, $\widehat{g_c}(\xi) = \sqrt{\pi / c}\; e^{-\xi^2 / (4c)}$, donc
$$\widehat{g_a * g_b} = \frac{\pi}{\sqrt{ab}} \sqrt{\frac{c}{\pi}}\; \widehat{g_c} = \sqrt{\frac{\pi c}{ab}}\; \widehat{g_c} = \sqrt{\frac{\pi}{a + b}}\; \widehat{g_c}.$$
Les fonctions $g_a * g_b$ et $\sqrt{\frac{\pi}{a + b}}\, g_c$ sont intégrables et ont la même transformée de Fourier : par injectivité, elles sont égales presque partout. Elles sont toutes deux continues ($g_a * g_b$ est la convolée d'une fonction intégrable et d'une fonction continue bornée, continue par continuité sous l'intégrale), donc égales partout :
$$(g_a * g_b)(x) = \sqrt{\frac{\pi}{a + b}}\; \exp\Big(-\frac{ab}{a + b}\, x^2\Big).$$

**Vérification** : l'intégrale du membre de gauche vaut $\int g_a \int g_b = \frac{\pi}{\sqrt{ab}}$, celle du membre de droite $\sqrt{\frac{\pi}{a + b}} \sqrt{\frac{\pi (a + b)}{ab}} = \frac{\pi}{\sqrt{ab}}$.`,
    },
  },
};
