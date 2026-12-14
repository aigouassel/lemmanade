import type { HandwrittenSheet } from "./define.ts";

export const SPECTRAL_THEOREM_COMPACT_COURSE: HandwrittenSheet = {
  notion: "spectral-theorem-compact",
  kind: "course",
  content: {
    intro: String.raw`Un opérateur compact autoadjoint d'un espace de Hilbert se diagonalise dans une base hilbertienne de vecteurs propres, avec des valeurs propres réelles qui tendent vers $0$ : c'est la généralisation en dimension infinie du théorème spectral des endomorphismes symétriques. Il fournit les bases hilbertiennes de fonctions propres des opérateurs à noyau symétrique et des problèmes de Sturm-Liouville.`,
    definitions: [
      {
        term: "Opérateur autoadjoint",
        statement: String.raw`Soit $H$ un espace de Hilbert sur $\mathbb{K} = \mathbb{R}$ ou $\mathbb{C}$. Un opérateur borné $T \in \mathcal{L}(H)$ est **autoadjoint** (symétrique si $\mathbb{K} = \mathbb{R}$, hermitien si $\mathbb{K} = \mathbb{C}$) si $T^* = T$, c'est-à-dire
$$\forall x, y \in H, \quad \langle Tx, y \rangle = \langle x, Ty \rangle.$$
Dans ce cas, $\langle Tx, x \rangle$ est réel pour tout $x \in H$.`,
      },
      {
        term: "Opérateur positif",
        statement: String.raw`Un opérateur autoadjoint $T$ est **positif** si $\langle Tx, x \rangle \ge 0$ pour tout $x \in H$. Ses valeurs propres sont alors positives : si $Tx = \lambda x$ avec $x \neq 0$, alors $\lambda \|x\|^2 = \langle Tx, x \rangle \ge 0$.`,
      },
      {
        term: "Opérateur diagonal",
        statement: String.raw`Soit $(e_n)_{n \in \mathbb{N}}$ une base hilbertienne de $H$ et $(\lambda_n)$ une suite **bornée** de scalaires. L'**opérateur diagonal** associé est
$$Tx = \sum_{n=0}^{+\infty} \lambda_n \langle x, e_n \rangle \, e_n.$$
La série converge dans $H$ car $\sum |\lambda_n|^2 |\langle x, e_n \rangle|^2 \le \sup_n |\lambda_n|^2 \, \|x\|^2$, et $T e_n = \lambda_n e_n$.`,
      },
    ],
    theorems: [
      {
        name: "Propriétés spectrales d'un opérateur autoadjoint",
        statement: String.raw`Soit $T \in \mathcal{L}(H)$ autoadjoint. Alors :

- les valeurs propres de $T$ sont réelles ;
- les sous-espaces propres associés à deux valeurs propres distinctes sont orthogonaux ;
- si un sous-espace $F$ est stable par $T$, alors $F^\perp$ est stable par $T$ ;
- $\displaystyle \|T\| = \sup_{\|x\| = 1} |\langle Tx, x \rangle|$.`,
        proofIdea: String.raw`Si $Tx = \lambda x$ avec $x \neq 0$, alors $\lambda \|x\|^2 = \langle Tx, x \rangle$ est réel. Si de plus $Ty = \mu y$ avec $\mu \neq \lambda$, alors $\lambda \langle x, y \rangle = \langle Tx, y \rangle = \langle x, Ty \rangle = \mu \langle x, y \rangle$ ($\mu$ est réel), donc $\langle x, y \rangle = 0$. Si $x \in F^\perp$ et $y \in F$, alors $\langle Tx, y \rangle = \langle x, Ty \rangle = 0$ car $Ty \in F$. Pour la norme, notons $M$ le sup : $M \le \|T\|$ par Cauchy-Schwarz. Inversement, $4 \operatorname{Re} \langle Tx, y \rangle = \langle T(x + y), x + y \rangle - \langle T(x - y), x - y \rangle \le M (\|x + y\|^2 + \|x - y\|^2) = 2M (\|x\|^2 + \|y\|^2)$ ; avec $\|x\| = 1$, $Tx \neq 0$ et $y = Tx / \|Tx\|$, on obtient $\|Tx\| \le M$.`,
      },
      {
        name: "Existence d'une valeur propre",
        statement: String.raw`Soit $H \neq \{0\}$ un espace de Hilbert et $T \in \mathcal{L}(H)$ **compact** et **autoadjoint**. Alors $\|T\|$ ou $-\|T\|$ est valeur propre de $T$.`,
        proofIdea: String.raw`Si $T = 0$, c'est clair. Sinon, par la formule de la norme, il existe des vecteurs unitaires $x_n$ tels que $\langle Tx_n, x_n \rangle \to \lambda$ avec $\lambda \in \{\|T\|, -\|T\|\}$. Alors
$$\|Tx_n - \lambda x_n\|^2 = \|Tx_n\|^2 - 2\lambda \langle Tx_n, x_n \rangle + \lambda^2 \le 2\lambda^2 - 2\lambda \langle Tx_n, x_n \rangle \longrightarrow 0.$$
Par compacité, quitte à extraire, $Tx_n \to y$ ; donc $x_n \to x = y / \lambda$ (ici $\lambda \neq 0$), $\|x\| = 1$, et par continuité $Tx = \lambda x$.`,
      },
      {
        name: "Théorème spectral",
        statement: String.raw`Soit $H$ un espace de Hilbert et $T \in \mathcal{L}(H)$ compact et autoadjoint. Notons $E_\lambda = \ker(T - \lambda \, \mathrm{Id})$.

- Les valeurs propres non nulles de $T$ sont réelles et forment un ensemble fini ou une suite qui tend vers $0$ ; pour $\lambda \neq 0$, $E_\lambda$ est de dimension finie.
- $H$ est la somme hilbertienne de ses sous-espaces propres : les $E_\lambda$ sont deux à deux orthogonaux et
$$H = \ker T \ \overset{\perp}{\oplus} \ \overline{\bigoplus_{\lambda \neq 0} E_\lambda}.$$
- Si $H$ est séparable de dimension infinie, il existe une base hilbertienne $(e_n)_{n \in \mathbb{N}}$ de $H$ formée de vecteurs propres de $T$, $T e_n = \lambda_n e_n$, avec $\lambda_n \in \mathbb{R}$ et $\lambda_n \to 0$, et pour tout $x \in H$ :
$$Tx = \sum_{n=0}^{+\infty} \lambda_n \langle x, e_n \rangle \, e_n.$$`,
        proofIdea: String.raw`Soit $F$ l'adhérence de la somme de tous les sous-espaces propres (noyau compris). $F$ est stable par $T$, donc $F^\perp$ aussi, et la restriction de $T$ à $F^\perp$ est encore compacte et autoadjointe. Si $F^\perp \neq \{0\}$, elle aurait une valeur propre par le théorème précédent, donc un vecteur propre de $T$ dans $F^\perp$, non nul et orthogonal à lui-même : absurde. Donc $F = H$. Pour $\varepsilon > 0$, la somme des $E_\lambda$ avec $|\lambda| \ge \varepsilon$ est de dimension finie : sinon elle contiendrait une suite orthonormée $(u_k)$ de vecteurs propres, $Tu_k = \mu_k u_k$ avec $|\mu_k| \ge \varepsilon$, et $\|Tu_k - Tu_l\|^2 = \mu_k^2 + \mu_l^2 \ge 2\varepsilon^2$ interdirait toute sous-suite convergente de $(Tu_k)$. D'où la finitude des dimensions et la convergence vers $0$. On obtient la base en réunissant une base orthonormée de chaque $E_\lambda$, $\lambda \neq 0$, et une base hilbertienne de $\ker T$ ; la formule vient de $x = \sum \langle x, e_n \rangle e_n$ et de la continuité de $T$.`,
      },
      {
        name: "Réciproque : compacité d'un opérateur diagonal",
        statement: String.raw`Soit $(e_n)_{n \in \mathbb{N}}$ une base hilbertienne de $H$, $(\lambda_n)$ une suite bornée de **réels** et $T$ l'opérateur diagonal associé. Alors $T$ est borné, autoadjoint, $\|T\| = \sup_n |\lambda_n|$, et
$$T \text{ est compact} \iff \lambda_n \to 0.$$`,
        proofIdea: String.raw`Par Parseval, $\|Tx\|^2 = \sum \lambda_n^2 |\langle x, e_n \rangle|^2 \le \sup_n \lambda_n^2 \, \|x\|^2$, et $\|T e_n\| = |\lambda_n|$ ; l'égalité $\langle Tx, y \rangle = \sum \lambda_n \langle x, e_n \rangle \overline{\langle y, e_n \rangle} = \langle x, Ty \rangle$ utilise que les $\lambda_n$ sont réels. Si $\lambda_n \to 0$, l'opérateur de rang fini $T_N x = \sum_{n \le N} \lambda_n \langle x, e_n \rangle e_n$ vérifie $\|T - T_N\| = \sup_{n > N} |\lambda_n| \to 0$ : $T$ est limite en norme d'opérateurs de rang fini, donc compact. Sinon, il existe $\varepsilon > 0$ et une extraction avec $|\lambda_{n_k}| \ge \varepsilon$ ; alors $\|T e_{n_k} - T e_{n_l}\|^2 \ge 2\varepsilon^2$ pour $k \neq l$, et la suite bornée $(e_{n_k})$ a une image sans sous-suite convergente.`,
      },
      {
        name: "Caractérisation variationnelle des valeurs propres",
        statement: String.raw`Soit $T \neq 0$ compact, autoadjoint et **positif**. On range ses valeurs propres strictement positives en une suite décroissante $\lambda_0 \ge \lambda_1 \ge \dots > 0$ (finie ou non), chacune répétée selon sa multiplicité, et on note $(e_n)$ une famille orthonormée de vecteurs propres associés. Alors $\lambda_0 = \|T\|$ et, pour tout $n$ tel que $\lambda_n$ soit défini,
$$\lambda_n = \max \big\{ \langle Tx, x \rangle : \|x\| = 1,\ x \perp e_0, \dots, e_{n-1} \big\},$$
le maximum étant atteint en $x = e_n$.`,
        proofIdea: String.raw`Par le théorème spectral, tout $x$ s'écrit $x = x_0 + \sum_k \langle x, e_k \rangle e_k$ avec $x_0 \in \ker T$, d'où $\langle Tx, x \rangle = \sum_k \lambda_k |\langle x, e_k \rangle|^2$. Si $x \perp e_0, \dots, e_{n-1}$, la somme ne porte que sur $k \ge n$ et $\langle Tx, x \rangle \le \lambda_n \sum_{k \ge n} |\langle x, e_k \rangle|^2 \le \lambda_n \|x\|^2$, avec égalité pour $x = e_n$. Le cas $n = 0$ et la formule $\|T\| = \sup_{\|x\| = 1} |\langle Tx, x \rangle|$ donnent $\lambda_0 = \|T\|$.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Sur $\ell^2(\mathbb{N})$, l'opérateur $T(x_n)_{n} = \big( \frac{x_n}{n+1} \big)_{n}$ est compact autoadjoint ; $0$ est dans son spectre sans être valeur propre.`,
        explanation: String.raw`C'est l'opérateur diagonal de la base canonique pour $\lambda_n = \frac{1}{n+1}$, réel et de limite nulle : il est compact et autoadjoint, de valeurs propres $\frac{1}{n+1}$, toutes simples, et $\|T\| = 1$. Il est injectif, donc $0$ n'est pas valeur propre. Mais il n'est pas surjectif : $y = \big( \frac{1}{n+1} \big)_n \in \ell^2$ n'a pour seul antécédent possible que la suite constante égale à $1$, qui n'est pas dans $\ell^2$. Donc $0 \in \sigma(T)$ : en dimension infinie, le spectre d'un opérateur compact contient toujours $0$.`,
      },
      {
        statement: String.raw`Opérateur de rang un : pour $a \in H$ non nul, $Tx = \langle x, a \rangle \, a$.`,
        explanation: String.raw`$T$ est de rang fini donc compact, et autoadjoint : $\langle Tx, y \rangle = \langle x, a \rangle \langle a, y \rangle = \langle x, Ty \rangle$. Comme $Ta = \|a\|^2 a$, la seule valeur propre non nulle est $\|a\|^2$, de sous-espace propre $\mathrm{Vect}(a)$, et $\ker T = a^\perp$. La décomposition spectrale est $H = a^\perp \overset{\perp}{\oplus} \mathrm{Vect}(a)$ : si $H$ est de dimension infinie, presque toute la base hilbertienne de vecteurs propres vient du noyau.`,
      },
      {
        statement: String.raw`Sans « autoadjoint », le théorème est faux : l'opérateur de Volterra $Vf(x) = \int_0^x f(t) \, \mathrm{d}t$ sur $L^2([0, 1])$ est compact et n'a aucune valeur propre.`,
        explanation: String.raw`$V$ est compact : par Cauchy-Schwarz, $|Vf(x) - Vf(x')| \le \sqrt{|x - x'|} \, \|f\|_2$, donc l'image de la boule unité est bornée et équicontinue dans $C([0, 1])$, et le théorème d'Ascoli s'applique. Si $Vf = 0$, alors $\int_a^b f = 0$ pour tous $a < b$, donc $f = 0$ presque partout. Si $Vf = \lambda f$ avec $\lambda \neq 0$, alors $f = Vf / \lambda$ est continue, donc de classe $C^1$, avec $\lambda f' = f$ et $f(0) = 0$ : $f = 0$. Il n'y a aucun vecteur propre, alors que $V \neq 0$ : $V$ n'est pas autoadjoint (son adjoint est $V^* f(x) = \int_x^1 f(t) \, \mathrm{d}t$).`,
      },
      {
        statement: String.raw`Sans « compact », le théorème est faux : l'opérateur $Mf(x) = x f(x)$ sur $L^2([0, 1])$ est autoadjoint et n'a aucune valeur propre.`,
        explanation: String.raw`$M$ est borné ($\|Mf\|_2 \le \|f\|_2$) et autoadjoint, puisque $x$ est réel : $\langle Mf, g \rangle = \int_0^1 x f(x) \overline{g(x)} \, \mathrm{d}x = \langle f, Mg \rangle$. Si $Mf = \lambda f$, alors $(x - \lambda) f(x) = 0$ pour presque tout $x$, donc $f = 0$ presque partout. Aucune base de vecteurs propres n'existe. En particulier $M$, qui est non nul, n'est pas compact, sans quoi $\|M\|$ ou $-\|M\|$ serait valeur propre.`,
      },
    ],
  },
};

export const SPECTRAL_THEOREM_COMPACT_METHOD: HandwrittenSheet = {
  notion: "spectral-theorem-compact",
  kind: "method",
  content: {
    goal: String.raw`Diagonaliser un opérateur compact autoadjoint : trouver ses valeurs propres et une base hilbertienne de vecteurs propres, puis s'en servir pour calculer sa norme, résoudre une équation $(T - \mu \, \mathrm{Id}) x = y$ ou montrer qu'une famille de fonctions est une base hilbertienne.`,
    whenToUse: String.raw`L'opérateur est donné par un noyau symétrique, $Tf(x) = \int K(x, y) f(y) \, \mathrm{d}y$ avec $K(y, x) = \overline{K(x, y)}$, ou par une formule diagonale dans une base hilbertienne ; l'énoncé demande le spectre, la norme, ou de prouver qu'une famille orthonormée explicite (sinus, cosinus, fonctions propres d'un problème aux limites) est totale.`,
    steps: [
      {
        title: "Vérifier les deux hypothèses",
        detail: String.raw`**Autoadjoint** : calculer $\langle Tx, y \rangle$ et le comparer à $\langle x, Ty \rangle$ (pour un opérateur à noyau, c'est le théorème de Fubini et la symétrie du noyau). **Compact** : limite en norme d'opérateurs de rang fini, opérateur à noyau de carré intégrable, ou théorème d'Ascoli appliqué à l'image de la boule unité. Aucune des deux hypothèses n'est facultative.`,
      },
      {
        title: "Résoudre l'équation aux valeurs propres",
        detail: String.raw`Chercher les réels $\lambda$ et les $x \neq 0$ tels que $Tx = \lambda x$, en traitant à part le noyau ($\lambda = 0$). Pour un opérateur intégral avec $\lambda \neq 0$, l'égalité $f = \frac{1}{\lambda} Tf$ donne de la régularité à $f$ : on dérive pour obtenir une équation différentielle, **avec ses conditions aux limites**, lues sur les formules de $Tf$ et de $(Tf)'$.`,
      },
      {
        title: "Faire la réciproque et normaliser",
        detail: String.raw`Les conditions obtenues sont nécessaires : vérifier que les candidats sont bien vecteurs propres. Des vecteurs propres associés à des valeurs propres distinctes sont automatiquement orthogonaux ; il reste à les normer, et à orthonormaliser à l'intérieur d'un sous-espace propre de dimension au moins $2$.`,
      },
      {
        title: "Conclure avec le théorème spectral",
        detail: String.raw`La réunion des bases orthonormées des $E_\lambda$, $\lambda \neq 0$, et d'une base hilbertienne de $\ker T$ est une base hilbertienne de $H$. Si $T$ est injectif, les vecteurs propres trouvés forment à eux seuls une base hilbertienne : c'est ainsi que l'on prouve la totalité d'une famille de fonctions propres sans aucun calcul d'approximation.`,
      },
      {
        title: "Exploiter la diagonalisation",
        detail: String.raw`Dans la base $(e_n)$ : $\|T\| = \max_n |\lambda_n|$, et $\|Tx\|^2 = \sum \lambda_n^2 |\langle x, e_n \rangle|^2$. Si $\mu \neq 0$ n'est pas valeur propre, alors $\inf_n |\lambda_n - \mu| > 0$ (car $\lambda_n \to 0$) et l'équation $(T - \mu \, \mathrm{Id}) x = y$ a pour unique solution
$$x = \sum_{n=0}^{+\infty} \frac{\langle y, e_n \rangle}{\lambda_n - \mu} \, e_n.$$`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Oublier le noyau : les vecteurs propres associés aux valeurs propres non nulles ne forment une base hilbertienne que de $\overline{\operatorname{Im} T} = (\ker T)^\perp$.`,
        counterexample: String.raw`Dans $\ell^2(\mathbb{N})$, $Tx = \langle x, e_0 \rangle e_0$ est compact autoadjoint, de seule valeur propre non nulle $1$, avec $E_1 = \mathrm{Vect}(e_0)$. La famille $(e_0)$ n'est pas totale : il manque $\ker T = e_0^\perp$, de dimension infinie.`,
      },
      {
        statement: String.raw`Appliquer le théorème à un opérateur compact qui n'est pas autoadjoint.`,
        counterexample: String.raw`Sur $\ell^2(\mathbb{N})$, le décalage à poids $S(x_0, x_1, x_2, \dots) = \big( 0, x_0, \frac{x_1}{2}, \frac{x_2}{3}, \dots \big)$ est compact (limite en norme de ses troncatures de rang fini). Il n'a aucune valeur propre : $Sx = 0$ impose $x = 0$, et $Sx = \lambda x$ avec $\lambda \neq 0$ donne $\lambda x_0 = 0$ puis $\lambda x_{n+1} = \frac{x_n}{n+1}$, donc $x = 0$ par récurrence.`,
      },
      {
        statement: String.raw`Utiliser $\|T\| = \sup_{\|x\| = 1} |\langle Tx, x \rangle|$ sans que $T$ soit autoadjoint.`,
        counterexample: String.raw`Dans $\mathbb{R}^2$ euclidien, la rotation d'angle $\frac{\pi}{2}$, $R(x_1, x_2) = (-x_2, x_1)$, vérifie $\langle Rx, x \rangle = 0$ pour tout $x$, alors que $\|R\| = 1$.`,
      },
      {
        statement: String.raw`Croire que $0$ est valeur propre parce que $0$ est dans le spectre.`,
        counterexample: String.raw`L'opérateur diagonal $T(x_n) = \big( \frac{x_n}{n+1} \big)$ sur $\ell^2(\mathbb{N})$ est injectif, et pourtant $0 \in \sigma(T)$ : $0$ est seulement limite des valeurs propres $\frac{1}{n+1}$.`,
      },
    ],
    workedExample: {
      statement: String.raw`Sur $H = L^2([0, 1])$ (fonctions à valeurs réelles), on pose, pour $f \in H$ et $x \in [0, 1]$,
$$Tf(x) = \int_0^1 \min(x, y) \, f(y) \, \mathrm{d}y.$$

1. Montrer que $T$ est un opérateur compact autoadjoint de $H$.
2. Déterminer ses valeurs propres et ses vecteurs propres.
3. En déduire une base hilbertienne de $H$ et la valeur de $\|T\|$.`,
      solution: String.raw`**1.** Soit $f \in H$. Comme $0 \le \min(x, y) \le 1$ et $|\min(x, y) - \min(x', y)| \le |x - x'|$, l'inégalité de Cauchy-Schwarz ($\|f\|_1 \le \|f\|_2$ sur $[0, 1]$) donne
$$|Tf(x)| \le \|f\|_2, \qquad |Tf(x) - Tf(x')| \le |x - x'| \, \|f\|_2.$$
Donc $Tf$ est continue, $\|Tf\|_2 \le \|Tf\|_\infty \le \|f\|_2$ : $T \in \mathcal{L}(H)$. De plus, l'image par $T$ de la boule unité de $H$ est une partie de $C([0, 1])$ bornée et équicontinue (ses éléments sont $1$-lipschitziens). Par le théorème d'Ascoli, elle est relativement compacte dans $(C([0, 1]), \|\cdot\|_\infty)$, donc dans $H$ puisque $\|\cdot\|_2 \le \|\cdot\|_\infty$ : $T$ est **compact**. Enfin, le noyau est borné et symétrique, donc par Fubini
$$\langle Tf, g \rangle = \int_0^1 \!\! \int_0^1 \min(x, y) \, f(y) \, g(x) \, \mathrm{d}y \, \mathrm{d}x = \langle f, Tg \rangle,$$
et $T$ est **autoadjoint**.

**2.** *Une autre écriture de $T$.* Pour $x, y \in [0, 1]$, $\min(x, y) = \int_0^x \mathbf{1}_{t \le y} \, \mathrm{d}t$. Par Fubini,
$$Tf(x) = \int_0^x F(t) \, \mathrm{d}t, \qquad \text{où } F(t) = \int_t^1 f(y) \, \mathrm{d}y.$$
Comme $F$ est continue, $Tf$ est de classe $C^1$, avec $Tf(0) = 0$, $(Tf)' = F$ et $(Tf)'(1) = F(1) = 0$.

*Noyau.* Si $Tf = 0$, alors $F = (Tf)' = 0$, donc $\int_a^b f = F(a) - F(b) = 0$ pour tous $a < b$ : $f$ est orthogonale aux fonctions en escalier, qui sont denses dans $H$, donc $f = 0$. Ainsi $T$ est injectif et $0$ n'est pas valeur propre.

*Valeurs propres non nulles.* Soit $\lambda \neq 0$ et $f \neq 0$ avec $Tf = \lambda f$. Alors $f = \frac{1}{\lambda} Tf$ est (presque partout égale à une fonction) de classe $C^1$. Donc $F$ est de classe $C^1$ avec $F' = -f$, puis $Tf$ est de classe $C^2$, et $f$ aussi. En dérivant $\lambda f = Tf$ une fois puis deux fois : $\lambda f' = F$ et $\lambda f'' = -f$. Avec les valeurs au bord de $Tf$ et de $F$, on obtient
$$\lambda f'' + f = 0, \qquad f(0) = 0, \qquad f'(1) = 0.$$
*Signe de $\lambda$.* En intégrant par parties, le crochet étant nul grâce aux conditions aux limites,
$$\int_0^1 f^2 = -\lambda \int_0^1 f'' f = -\lambda \big[ f' f \big]_0^1 + \lambda \int_0^1 f'^2 = \lambda \int_0^1 f'^2.$$
Comme $f \neq 0$, le membre de gauche est strictement positif, donc $\lambda > 0$.

*Résolution.* Posons $\omega = \frac{1}{\sqrt{\lambda}} > 0$. Les solutions de $f'' + \omega^2 f = 0$ sont $f(x) = A \sin(\omega x) + B \cos(\omega x)$. La condition $f(0) = 0$ donne $B = 0$, puis $f'(1) = A \omega \cos \omega = 0$ avec $A \neq 0$ impose $\cos \omega = 0$, soit $\omega = \big( n + \frac{1}{2} \big) \pi$ avec $n \in \mathbb{N}$.

*Réciproque.* Soit $\omega_n = \big( n + \frac{1}{2} \big) \pi$ et $f(x) = \sin(\omega_n x)$. Alors $F(t) = \int_t^1 \sin(\omega_n y) \, \mathrm{d}y = \frac{\cos(\omega_n t) - \cos \omega_n}{\omega_n} = \frac{\cos(\omega_n t)}{\omega_n}$, puis $Tf(x) = \int_0^x \frac{\cos(\omega_n t)}{\omega_n} \, \mathrm{d}t = \frac{\sin(\omega_n x)}{\omega_n^2}$. Les valeurs propres de $T$ sont donc exactement
$$\lambda_n = \frac{1}{\omega_n^2} = \frac{4}{(2n + 1)^2 \pi^2}, \quad n \in \mathbb{N},$$
chacune de sous-espace propre la droite engendrée par $x \mapsto \sin\big( \big( n + \frac{1}{2} \big) \pi x \big)$.

**3.** On norme : $\int_0^1 \sin^2(\omega_n x) \, \mathrm{d}x = \frac{1}{2} - \frac{\sin(2\omega_n)}{4\omega_n} = \frac{1}{2}$, car $2\omega_n = (2n + 1)\pi$. Posons $e_n(x) = \sqrt{2} \, \sin\big( \big( n + \frac{1}{2} \big) \pi x \big)$. Par le théorème spectral, $H$ est la somme hilbertienne de $\ker T = \{0\}$ et des droites propres $\mathrm{Vect}(e_n)$ : la famille $(e_n)_{n \in \mathbb{N}}$ est une **base hilbertienne** de $L^2([0, 1])$, et $Tf = \sum_n \lambda_n \langle f, e_n \rangle e_n$. Enfin, $\|T\|$ est la plus grande des $|\lambda_n|$ :
$$\|T\| = \lambda_0 = \frac{4}{\pi^2}.$$`,
    },
  },
};
