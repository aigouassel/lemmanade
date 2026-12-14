import type { HandwrittenSheet } from "./define.ts";

export const SOBOLEV_SPACES_COURSE: HandwrittenSheet = {
  notion: "sobolev-spaces",
  kind: "course",
  content: {
    intro: String.raw`Un espace de Sobolev est formé des fonctions de $L^p$ dont les dérivées, prises en un sens faible (par intégration par parties contre des fonctions test), sont encore dans $L^p$. Ces espaces sont complets, ce que n'est pas $C^1$ pour une norme intégrale : c'est le cadre naturel des formulations variationnelles des équations aux dérivées partielles.`,
    definitions: [
      {
        term: "Dérivée faible",
        statement: String.raw`Soit $\Omega$ un ouvert de $\mathbb{R}^n$ et $u \in L^1_{\mathrm{loc}}(\Omega)$. Une fonction $g \in L^1_{\mathrm{loc}}(\Omega)$ est la **dérivée faible** de $u$ par rapport à $x_i$ si
$$\forall \varphi \in C_c^\infty(\Omega), \quad \int_\Omega u\, \partial_i \varphi\, dx = -\int_\Omega g\, \varphi\, dx.$$

Si elle existe, elle est unique presque partout ; on la note $\partial_i u$ (ou $u'$ si $n = 1$). Pour $u \in C^1(\Omega)$, c'est la dérivée usuelle, par intégration par parties.`,
      },
      {
        term: String.raw`Espaces $W^{1,p}(\Omega)$ et $H^1(\Omega)$`,
        statement: String.raw`Pour $1 \le p \le +\infty$, $W^{1,p}(\Omega)$ est l'espace des $u \in L^p(\Omega)$ qui ont des dérivées faibles $\partial_1 u, \dots, \partial_n u$ toutes dans $L^p(\Omega)$, muni de la norme
$$\|u\|_{W^{1,p}} = \|u\|_{L^p} + \sum_{i=1}^n \|\partial_i u\|_{L^p}.$$

On note $H^1(\Omega) = W^{1,2}(\Omega)$, muni du produit scalaire $\langle u, v \rangle_{H^1} = \int_\Omega u\, \overline{v}\, dx + \sum_{i=1}^n \int_\Omega \partial_i u\, \overline{\partial_i v}\, dx$, dont la norme $\|u\|_{H^1} = \big(\|u\|_{L^2}^2 + \|\nabla u\|_{L^2}^2\big)^{1/2}$ est équivalente à la précédente (avec $\|\nabla u\|_{L^2}^2 = \sum_i \|\partial_i u\|_{L^2}^2$).`,
      },
      {
        term: String.raw`Espace $H^1_0(\Omega)$`,
        statement: String.raw`$H^1_0(\Omega)$ est l'adhérence de $C_c^\infty(\Omega)$ dans $H^1(\Omega)$ : c'est un sous-espace fermé de $H^1(\Omega)$, qui traduit la condition « $u = 0$ au bord ». En dimension 1, on montre que $H^1_0(]a, b[)$ est exactement l'ensemble des $u \in H^1(]a, b[)$ dont le représentant continu s'annule en $a$ et en $b$.`,
      },
      {
        term: String.raw`Espaces $H^s(\mathbb{R})$`,
        statement: String.raw`Pour un réel $s \ge 0$, on pose, avec la convention $\hat{u}(\xi) = \int_{\mathbb{R}} u(x) e^{-ix\xi}\, dx$ prolongée à $L^2$ (Fourier-Plancherel),
$$H^s(\mathbb{R}) = \Big\{ u \in L^2(\mathbb{R}) : \int_{\mathbb{R}} (1 + \xi^2)^s\, |\hat{u}(\xi)|^2\, d\xi < +\infty \Big\}, \qquad \|u\|_{H^s}^2 = \frac{1}{2\pi} \int_{\mathbb{R}} (1 + \xi^2)^s\, |\hat{u}(\xi)|^2\, d\xi.$$

C'est un espace de Hilbert, et $H^0(\mathbb{R}) = L^2(\mathbb{R})$ avec la même norme (Plancherel). Plus $s$ est grand, plus $\hat{u}$ décroît vite à l'infini, c'est-à-dire plus $u$ est régulière.`,
      },
    ],
    theorems: [
      {
        name: "Complétude",
        statement: String.raw`Pour tout ouvert $\Omega$ de $\mathbb{R}^n$ et tout $1 \le p \le +\infty$, $W^{1,p}(\Omega)$ est un espace de Banach. En particulier, $H^1(\Omega)$ et $H^1_0(\Omega)$ sont des espaces de Hilbert.`,
        proofIdea: String.raw`Si $(u_k)$ est de Cauchy dans $W^{1,p}$, alors $(u_k)$ et chaque $(\partial_i u_k)$ sont de Cauchy dans $L^p$, complet : $u_k \to u$ et $\partial_i u_k \to g_i$ dans $L^p$. Pour $\varphi \in C_c^\infty(\Omega)$, les fonctions $\varphi$ et $\partial_i \varphi$ sont dans $L^{p'}$ : par l'inégalité de Hölder, on passe à la limite dans $\int u_k\, \partial_i \varphi = -\int \partial_i u_k\, \varphi$ et on obtient $\int u\, \partial_i \varphi = -\int g_i\, \varphi$. Donc $\partial_i u = g_i \in L^p$ et $u_k \to u$ dans $W^{1,p}$.`,
      },
      {
        name: "Dimension 1 : représentant continu",
        statement: String.raw`Soit $I = ]a, b[$ un intervalle borné, $1 \le p \le +\infty$ et $u \in W^{1,p}(I)$. Il existe une unique fonction $\tilde{u} \in C([a, b])$ égale à $u$ presque partout, et
$$\forall x, y \in [a, b], \quad \tilde{u}(y) - \tilde{u}(x) = \int_x^y u'(t)\, dt.$$

De plus, $\|\tilde{u}\|_\infty \le C\, \|u\|_{W^{1,p}}$ avec $C$ ne dépendant que de $b - a$, et, si $p > 1$, $|\tilde{u}(y) - \tilde{u}(x)| \le \|u'\|_{L^p}\, |y - x|^{1 - 1/p}$.`,
        proofIdea: String.raw`On pose $v(x) = \int_a^x u'(t)\, dt$, continue sur $[a, b]$ car $u' \in L^1(I)$. Le théorème de Fubini montre que $v$ a pour dérivée faible $u'$ : $u - v$ a donc une dérivée faible nulle. Or une fonction $f$ de dérivée faible nulle sur un intervalle est constante presque partout (toute fonction test d'intégrale nulle est la dérivée d'une fonction test, donc $\int f w = c \int w$ pour toute fonction test $w$). Ainsi $u = v + c$ presque partout. Pour la norme : $|\tilde{u}(x)| \le |\tilde{u}(y)| + \|u'\|_{L^1}$, que l'on intègre en $y$ sur $I$ ; l'estimation höldérienne est l'inégalité de Hölder appliquée à $\int_x^y u'$.`,
      },
      {
        name: "Injection compacte en dimension 1",
        statement: String.raw`Soit $I = ]a, b[$ borné. De toute suite bornée de $H^1(I)$, on peut extraire une sous-suite dont les représentants continus convergent uniformément sur $[a, b]$ : l'injection $H^1(I) \to C([a, b])$ est compacte. En particulier, l'injection $H^1(I) \to L^2(I)$ est compacte.`,
        proofIdea: String.raw`Si $\|u_k\|_{H^1} \le M$, le théorème précédent donne $\|\tilde{u}_k\|_\infty \le CM$ et $|\tilde{u}_k(y) - \tilde{u}_k(x)| \le M\, |y - x|^{1/2}$ : la suite est uniformément bornée et équicontinue sur le compact $[a, b]$. Le théorème d'Ascoli fournit une sous-suite uniformément convergente ; la convergence uniforme sur un intervalle borné entraîne la convergence dans $L^2$.`,
      },
      {
        name: "Inégalité de Poincaré",
        statement: String.raw`Soit $\Omega$ un ouvert de $\mathbb{R}^n$ contenu dans une bande $\{x : a < x_1 < b\}$ (par exemple un ouvert borné). Alors
$$\forall u \in H^1_0(\Omega), \quad \|u\|_{L^2(\Omega)} \le (b - a)\, \|\nabla u\|_{L^2(\Omega)}.$$

Par conséquent, $u \mapsto \|\nabla u\|_{L^2}$ est sur $H^1_0(\Omega)$ une norme équivalente à $\|\cdot\|_{H^1}$.`,
        proofIdea: String.raw`Pour $\varphi \in C_c^\infty(\Omega)$, prolongée par $0$, on écrit $\varphi(x_1, x') = \int_a^{x_1} \partial_1 \varphi(t, x')\, dt$. Par Cauchy-Schwarz, $|\varphi(x_1, x')|^2 \le (b - a) \int_a^b |\partial_1 \varphi(t, x')|^2\, dt$ ; on intègre en $x_1 \in ]a, b[$ puis en $x'$ : $\|\varphi\|_{L^2}^2 \le (b - a)^2\, \|\partial_1 \varphi\|_{L^2}^2$. Les deux membres étant continus pour la norme $H^1$, l'inégalité passe à l'adhérence $H^1_0(\Omega)$ de $C_c^\infty(\Omega)$.`,
      },
      {
        name: String.raw`Fourier : $H^1(\mathbb{R})$ et injection de Sobolev`,
        statement: String.raw`1. Une fonction $u \in L^2(\mathbb{R})$ est dans $H^1(\mathbb{R})$ si et seulement si $\xi \mapsto \xi\, \hat{u}(\xi)$ est dans $L^2(\mathbb{R})$ ; alors $\widehat{u'}(\xi) = i\xi\, \hat{u}(\xi)$. L'espace $W^{1,2}(\mathbb{R})$ coïncide donc avec $H^s(\mathbb{R})$ pour $s = 1$, avec la même norme.

2. Si $s > \frac{1}{2}$, tout $u \in H^s(\mathbb{R})$ a un représentant continu qui tend vers $0$ à l'infini, et $\|u\|_\infty \le C_s\, \|u\|_{H^s}$ avec $C_s$ ne dépendant que de $s$.`,
        proofIdea: String.raw`1. Si $\xi \hat{u} \in L^2$, soit $g \in L^2$ telle que $\hat{g} = i\xi\, \hat{u}$. Pour $\varphi$ test, $\widehat{\varphi'} = i\xi\, \hat{\varphi}$ et la formule de Parseval donne $\int u\, \overline{\varphi'} = \frac{1}{2\pi} \int \hat{u}\, \overline{i\xi\, \hat{\varphi}} = -\frac{1}{2\pi} \int \hat{g}\, \overline{\hat{\varphi}} = -\int g\, \overline{\varphi}$ : $g$ est la dérivée faible de $u$. Réciproquement, si $u \in H^1(\mathbb{R})$, le même calcul donne $\int h\, \overline{\hat{\varphi}} = 0$ pour toute $\varphi$ test, où $h = \widehat{u'} - i\xi\, \hat{u}$. En l'appliquant aux translatées $\varphi(\cdot - y)$, dont la transformée est $e^{-iy\xi}\, \hat{\varphi}(\xi)$, on voit que la fonction intégrable $h\, \overline{\hat{\varphi}}$ a une transformée de Fourier nulle : elle est nulle presque partout (injectivité). Or, pour tout $\eta \in \mathbb{R}$, il existe une fonction test dont la transformée ne s'annule pas près de $\eta$ : $\varphi(x) = e^{i\eta x} \theta(x)$ avec $\theta \ge 0$ test non nulle, car $\hat{\varphi}(\xi) = \hat{\theta}(\xi - \eta)$ et $\hat{\theta}(0) = \int \theta > 0$. Donc $h = 0$ presque partout. L'égalité des normes est le théorème de Plancherel.

2. Par Cauchy-Schwarz, $\int |\hat{u}| \le \big(\int (1 + \xi^2)^{-s}\, d\xi\big)^{1/2} \big(\int (1 + \xi^2)^s |\hat{u}|^2\, d\xi\big)^{1/2}$, fini car $2s > 1$. Donc $\hat{u} \in L^1$ : la formule d'inversion $u(x) = \frac{1}{2\pi} \int \hat{u}(\xi) e^{ix\xi}\, d\xi$ vaut presque partout, et son second membre est continu, tend vers $0$ à l'infini (Riemann-Lebesgue) et est majoré par $\frac{1}{2\pi} \|\hat{u}\|_{L^1}$.`,
      },
    ],
    examples: [
      {
        statement: String.raw`$u(x) = |x|$ est dans $W^{1,p}(]-1, 1[)$ pour tout $p$, de dérivée faible $u'(x) = \mathrm{sgn}(x)$.`,
        explanation: String.raw`Pour $\varphi \in C_c^\infty(]-1, 1[)$, on intègre par parties sur chaque moitié : $\int_0^1 x\, \varphi' = -\int_0^1 \varphi$ et $\int_{-1}^0 (-x)\, \varphi' = \int_{-1}^0 \varphi$, les crochets étant nuls car $\varphi(\pm 1) = 0$ et $|x|$ s'annule en $0$. Donc $\int |x|\, \varphi' = -\int \mathrm{sgn}(x)\, \varphi$. Un point anguleux ne gêne pas : c'est la continuité de $u$ en $0$ qui a fait disparaître le crochet.`,
      },
      {
        statement: String.raw`Contre-exemple : la fonction de Heaviside $H = \mathbf{1}_{]0, 1[}$ n'est dans aucun $W^{1,p}(]-1, 1[)$.`,
        explanation: String.raw`Pour $\varphi$ test, $\int H \varphi' = \int_0^1 \varphi' = -\varphi(0)$. Si $H$ avait une dérivée faible $g \in L^1_{\mathrm{loc}}$, on aurait $\int g\, \varphi = \varphi(0)$ pour toute $\varphi$. En prenant $\varphi$ à support dans $]-1, 0[$ ou dans $]0, 1[$, on trouve $g = 0$ presque partout, puis $\varphi(0) = 0$ pour toute $\varphi$ : absurde. La dérivée de $H$ est une masse de Dirac, pas une fonction. Autre argument : $H$ n'a pas de représentant continu.`,
      },
      {
        statement: String.raw`Cas limite $s = \frac{1}{2}$ : $u = \mathbf{1}_{[0, 1]}$ est dans $H^s(\mathbb{R})$ si et seulement si $s < \frac{1}{2}$.`,
        explanation: String.raw`$\hat{u}(\xi) = \frac{1 - e^{-i\xi}}{i\xi}$, donc $|\hat{u}(\xi)|^2 = \frac{4 \sin^2(\xi/2)}{\xi^2}$, borné près de $0$. Pour $|\xi| \ge 1$, $(1 + \xi^2)^s |\hat{u}(\xi)|^2 \le 2^{s + 2}\, |\xi|^{2s - 2}$, intégrable à l'infini si $s < \frac{1}{2}$. Si $s \ge \frac{1}{2}$, l'intégrande est minoré par $\frac{4 \sin^2(\xi/2)}{|\xi|} = \frac{2 - 2\cos \xi}{|\xi|}$ pour $|\xi| \ge 1$, d'intégrale infinie ($\int_1^{+\infty} \frac{\cos \xi}{\xi}\, d\xi$ converge, $\int_1^{+\infty} \frac{d\xi}{\xi}$ diverge). Une fonction discontinue peut donc être dans $H^s$ pour tout $s < \frac{1}{2}$, mais plus pour $s > \frac{1}{2}$, en accord avec l'injection de Sobolev.`,
      },
      {
        statement: String.raw`En dimension 2, une fonction de $H^1$ n'est pas forcément bornée : $u(x) = \ln\big(\ln \frac{1}{|x|}\big)$ sur le disque $\Omega = B(0, \frac{1}{e})$ de $\mathbb{R}^2$.`,
        explanation: String.raw`Hors de l'origine, $|\nabla u(x)| = \frac{1}{r\, |\ln r|}$ avec $r = |x|$, et en coordonnées polaires $\int_\Omega |\nabla u|^2 = 2\pi \int_0^{1/e} \frac{dr}{r \ln^2 r} = 2\pi \big[ -\frac{1}{\ln r} \big]_0^{1/e} = 2\pi$. De même $u \in L^2(\Omega)$. Ce gradient est bien le gradient faible : en intégrant par parties sur $\{|x| > \varepsilon\}$, le terme de bord est majoré par $\|\varphi\|_\infty \cdot 2\pi \varepsilon\, \ln\big(\ln \frac{1}{\varepsilon}\big)$, qui tend vers $0$. Donc $u \in H^1(\Omega)$, alors que $u(x) \to +\infty$ en $0$ : le représentant continu est propre à la dimension 1.`,
      },
    ],
  },
};

export const SOBOLEV_SPACES_METHOD: HandwrittenSheet = {
  notion: "sobolev-spaces",
  kind: "method",
  content: {
    goal: String.raw`Décider si une fonction donnée appartient à un espace de Sobolev ($W^{1,p}$, $H^1$, $H^1_0$, $H^s$), calculer sa dérivée faible, et établir une inégalité sur tout l'espace par densité.`,
    whenToUse: String.raw`La fonction est régulière sauf en un point, sur une interface ou au bord, et l'on demande si elle est dans $H^1$ ; on veut justifier une intégration par parties pour une fonction non $C^1$ ; on doit prouver une inégalité (Poincaré, majoration de $\|u\|_\infty$) pour tous les éléments de $H^1$ ou de $H^1_0$.`,
    steps: [
      {
        title: "Trouver le candidat",
        detail: String.raw`Calculer la dérivée usuelle là où la fonction est $C^1$, c'est-à-dire hors d'un ensemble singulier $S$ négligeable (un point, une hypersurface). Si la dérivée faible existe, elle coïncide avec cette dérivée presque partout hors de $S$ : c'est le seul candidat possible.`,
      },
      {
        title: "Tester l'intégrabilité",
        detail: String.raw`Vérifier que $u$ et le candidat sont dans $L^p$. Près d'une singularité ponctuelle de $\mathbb{R}^n$, passer en coordonnées polaires : $\int_{B(0, 1)} |x|^{-\beta}\, dx < +\infty$ si et seulement si $\beta < n$. Si le candidat n'est pas dans $L^p$, la fonction n'est pas dans $W^{1,p}$ et c'est terminé.`,
      },
      {
        title: "Vérifier l'identité contre les fonctions test",
        detail: String.raw`Fixer $\varphi \in C_c^\infty(\Omega)$, retirer un voisinage de taille $\varepsilon$ de $S$, intégrer par parties sur ce qui reste, puis faire tendre $\varepsilon$ vers $0$. Tout se joue sur le terme de bord : s'il tend vers $0$, le candidat est la dérivée faible ; s'il reste un saut, il n'y a pas de dérivée faible dans $L^1_{\mathrm{loc}}$. En dimension 1, il suffit de savoir si $u$ est continue et primitive de son candidat.`,
      },
      {
        title: String.raw`Sur $\mathbb{R}$ avec $p = 2$ : passer en Fourier`,
        detail: String.raw`Calculer $\hat{u}$ et étudier la convergence de $\int (1 + \xi^2)^s |\hat{u}(\xi)|^2\, d\xi$ : seul le comportement de $\hat{u}$ à l'infini compte, puisque $\hat{u} \in L^2$. On lit ainsi d'un coup tous les exposants $s$ pour lesquels $u \in H^s(\mathbb{R})$.`,
      },
      {
        title: "Prouver une inégalité par densité",
        detail: String.raw`L'établir d'abord pour les fonctions régulières (dans $C_c^\infty(\Omega)$ pour $H^1_0(\Omega)$), où l'on dispose de la formule $\varphi(x) = \int \varphi'$ et de Cauchy-Schwarz ; vérifier ensuite que les deux membres sont continus pour la norme de l'espace, et passer à la limite.`,
      },
    ],
    pitfalls: [
      {
        statement: "Confondre la dérivée presque partout avec la dérivée faible.",
        counterexample: String.raw`La fonction de Heaviside sur $]-1, 1[$ est dérivable hors de $0$, de dérivée nulle, donc dans tous les $L^p$ ; pourtant elle n'est dans aucun $W^{1,p}(]-1, 1[)$, car le saut en $0$ laisse le terme $-\varphi(0)$ dans l'intégration par parties.`,
      },
      {
        statement: String.raw`Appliquer l'inégalité de Poincaré dans $H^1(\Omega)$ au lieu de $H^1_0(\Omega)$.`,
        counterexample: String.raw`Sur $]0, 1[$, la fonction constante $u = 1$ est dans $H^1$, avec $\|u\|_{L^2} = 1$ et $u' = 0$ : aucune constante $C$ ne donne $\|u\|_{L^2} \le C \|u'\|_{L^2}$. Elle n'est pas dans $H^1_0(]0, 1[)$.`,
      },
      {
        statement: String.raw`Croire qu'une fonction de $H^1$ est continue ou bornée en toute dimension.`,
        counterexample: String.raw`$u(x) = |x|^{-1/4}$ est dans $H^1$ de la boule unité de $\mathbb{R}^3$ (exemple traité ci-dessous) sans être bornée. Le représentant continu n'existe qu'en dimension 1 ; dans $\mathbb{R}^n$, il faut $H^s$ avec $s > \frac{n}{2}$.`,
      },
    ],
    workedExample: {
      statement: String.raw`Soit $n \ge 2$, $\Omega = B(0, 1)$ la boule unité ouverte de $\mathbb{R}^n$, $\alpha > 0$ et $u(x) = |x|^{-\alpha}$ pour $x \neq 0$. Montrer que $u \in H^1(\Omega)$ si et seulement si $\alpha < \frac{n}{2} - 1$. Qu'en déduit-on sur l'inclusion de $H^1(\Omega)$ dans $L^\infty(\Omega)$ ?`,
      solution: String.raw`**Candidat.** Sur $\Omega \setminus \{0\}$, $u$ est de classe $C^\infty$ et
$$\partial_i u(x) = -\alpha\, x_i\, |x|^{-\alpha - 2} =: g_i(x), \qquad \sum_{i=1}^n g_i(x)^2 = \alpha^2\, |x|^{-2\alpha - 2}.$$

**Intégrabilité.** En coordonnées polaires, en notant $\omega_n$ l'aire de la sphère unité, $\int_\Omega |x|^{-\beta}\, dx = \omega_n \int_0^1 r^{n - 1 - \beta}\, dr$ est fini si et seulement si $\beta < n$. Donc $u \in L^2(\Omega)$ si et seulement si $2\alpha < n$, et les $g_i$ sont tous dans $L^2(\Omega)$ si et seulement si $2\alpha + 2 < n$, c'est-à-dire $\alpha < \frac{n}{2} - 1$ (condition qui entraîne la précédente).

**Condition suffisante.** Supposons $\alpha < \frac{n}{2} - 1$ et fixons $\varphi \in C_c^\infty(\Omega)$. Pour $0 < \varepsilon < 1$, soit $\Omega_\varepsilon = \{x : \varepsilon < |x| < 1\}$. La fonction $u$ est $C^\infty$ au voisinage de $\overline{\Omega_\varepsilon}$ et $\varphi$ est nulle près de la sphère $|x| = 1$ ; la formule de Green donne
$$\int_{\Omega_\varepsilon} u\, \partial_i \varphi\, dx = -\int_{\Omega_\varepsilon} g_i\, \varphi\, dx + \int_{|x| = \varepsilon} u\, \varphi\, \nu_i\, d\sigma,$$
où $\nu$ est la normale unitaire sortante de $\Omega_\varepsilon$. Sur la sphère de rayon $\varepsilon$, $u = \varepsilon^{-\alpha}$ et l'aire vaut $\omega_n \varepsilon^{n - 1}$, donc
$$\Big| \int_{|x| = \varepsilon} u\, \varphi\, \nu_i\, d\sigma \Big| \le \|\varphi\|_\infty\, \omega_n\, \varepsilon^{n - 1 - \alpha} \xrightarrow[\varepsilon \to 0]{} 0,$$
puisque $\alpha < \frac{n}{2} - 1 \le n - 1$. Par ailleurs $u\, \partial_i \varphi$ et $g_i\, \varphi$ sont intégrables sur $\Omega$ (car $u, g_i \in L^2(\Omega) \subset L^1(\Omega)$, $\Omega$ étant borné) : par convergence dominée, les deux intégrales sur $\Omega_\varepsilon$ tendent vers les intégrales sur $\Omega$. À la limite,
$$\int_\Omega u\, \partial_i \varphi\, dx = -\int_\Omega g_i\, \varphi\, dx.$$
Donc $u$ a pour dérivées faibles les $g_i \in L^2(\Omega)$ : $u \in H^1(\Omega)$.

**Condition nécessaire.** Supposons $u \in H^1(\Omega)$, de dérivées faibles $h_i \in L^2(\Omega)$. Pour $\varphi \in C_c^\infty(\Omega \setminus \{0\})$, la fonction $u$ est $C^\infty$ au voisinage du support de $\varphi$, et l'intégration par parties usuelle donne $\int u\, \partial_i \varphi = -\int g_i\, \varphi$. Par définition de $h_i$, on a aussi $\int u\, \partial_i \varphi = -\int h_i\, \varphi$. Donc $\int (h_i - g_i)\, \varphi = 0$ pour toute $\varphi \in C_c^\infty(\Omega \setminus \{0\})$, avec $h_i - g_i \in L^1_{\mathrm{loc}}(\Omega \setminus \{0\})$ : $h_i = g_i$ presque partout sur $\Omega \setminus \{0\}$, donc sur $\Omega$. Ainsi $\sum_i g_i^2 = \alpha^2 |x|^{-2\alpha - 2}$ est intégrable sur $\Omega$, ce qui impose $2\alpha + 2 < n$, soit $\alpha < \frac{n}{2} - 1$.

**Conclusion.** Si $n \ge 3$, on peut choisir $0 < \alpha < \frac{n}{2} - 1$ : alors $u \in H^1(\Omega)$, mais $u > M$ sur la boule $B(0, M^{-1/\alpha})$, de mesure strictement positive, pour tout $M \ge 1$. Donc $u \notin L^\infty(\Omega)$ : en dimension $n \ge 3$, $H^1(\Omega)$ n'est pas inclus dans $L^\infty(\Omega)$, contrairement à la dimension 1. Si $n = 2$, la condition s'écrit $\alpha < 0$ : aucune puissance $|x|^{-\alpha}$ avec $\alpha > 0$ n'est dans $H^1(\Omega)$, et il faut une singularité plus faible, en $\ln \ln \frac{1}{|x|}$, pour obtenir une fonction non bornée de $H^1$.`,
    },
  },
};
