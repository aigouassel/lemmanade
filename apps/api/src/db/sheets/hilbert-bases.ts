import type { HandwrittenSheet } from "./define.ts";

export const HILBERT_BASES_COURSE: HandwrittenSheet = {
  notion: "hilbert-bases",
  kind: "course",
  content: {
    intro: String.raw`Une base hilbertienne est une famille orthonormale dont les combinaisons linéaires finies sont denses : tout vecteur s'écrit alors comme somme d'une **série** de ses composantes, et sa norme se lit sur ses coefficients (Parseval). C'est ce qui ramène tout espace de Hilbert séparable de dimension infinie à $\ell^2$, et le cadre abstrait des séries de Fourier.`,
    definitions: [
      {
        term: "Famille orthonormale, coefficients",
        statement: String.raw`Soit $E$ un espace préhilbertien sur $\mathbb{K} = \mathbb{R}$ ou $\mathbb{C}$, de produit scalaire linéaire à gauche. Une famille $(e_n)_{n \in \mathbb{N}}$ de $E$ est **orthonormale** si $\langle e_n, e_m \rangle = 0$ pour $n \neq m$ et $\|e_n\| = 1$ pour tout $n$. Les **coefficients** d'un vecteur $x$ relativement à cette famille sont les scalaires $c_n(x) = \langle x, e_n \rangle$.`,
      },
      {
        term: "Famille totale",
        statement: String.raw`Une famille $(e_n)_{n \in \mathbb{N}}$ de $E$ est **totale** si le sous-espace $\mathrm{Vect}(e_n : n \in \mathbb{N})$ de ses combinaisons linéaires **finies** est dense dans $E$ : pour tout $x \in E$ et tout $\varepsilon > 0$, il existe une combinaison linéaire finie $y$ des $e_n$ telle que $\|x - y\| \le \varepsilon$.`,
      },
      {
        term: "Base hilbertienne",
        statement: String.raw`Une **base hilbertienne** de $E$ est une famille $(e_n)_{n \in \mathbb{N}}$ à la fois orthonormale et totale. Ces deux propriétés ne dépendent pas de l'ordre des vecteurs : on parle de même de base hilbertienne indexée par un ensemble dénombrable, par exemple $\mathbb{Z}$.

En dimension infinie, ce n'est **pas** une base au sens algébrique : un vecteur est limite de combinaisons linéaires finies des $e_n$, en général sans en être une.`,
      },
    ],
    theorems: [
      {
        name: "Meilleure approximation et inégalité de Bessel",
        statement: String.raw`Soit $(e_n)_{n \in \mathbb{N}}$ une famille orthonormale d'un espace préhilbertien $E$, $x \in E$, et $S_N(x) = \sum_{n=0}^{N} \langle x, e_n \rangle e_n$. Alors $S_N(x)$ est le projeté orthogonal de $x$ sur $F_N = \mathrm{Vect}(e_0, \dots, e_N)$, et
$$d(x, F_N)^2 = \|x - S_N(x)\|^2 = \|x\|^2 - \sum_{n=0}^{N} |\langle x, e_n \rangle|^2.$$

En particulier la série $\sum |\langle x, e_n \rangle|^2$ converge et
$$\sum_{n=0}^{+\infty} |\langle x, e_n \rangle|^2 \le \|x\|^2 \quad \text{(inégalité de Bessel).}$$`,
        proofIdea: String.raw`Pour $m \le N$, $\langle x - S_N(x), e_m \rangle = \langle x, e_m \rangle - \langle x, e_m \rangle = 0$ : le vecteur $x - S_N(x)$ est orthogonal à $F_N$. Pour $y \in F_N$, Pythagore donne $\|x - y\|^2 = \|x - S_N(x)\|^2 + \|S_N(x) - y\|^2$, minimal pour $y = S_N(x)$. Le même théorème appliqué à $x = (x - S_N(x)) + S_N(x)$ donne $\|x\|^2 = \|x - S_N(x)\|^2 + \sum_{n \le N} |\langle x, e_n \rangle|^2$ ; les sommes partielles de la série à termes positifs sont donc majorées par $\|x\|^2$.`,
      },
      {
        name: "Caractérisations d'une base hilbertienne (Parseval)",
        statement: String.raw`Soit $(e_n)_{n \in \mathbb{N}}$ une famille orthonormale d'un espace préhilbertien $E$. Sont équivalentes :

1. $(e_n)$ est une base hilbertienne de $E$ ;
2. pour tout $x \in E$, $x = \sum_{n=0}^{+\infty} \langle x, e_n \rangle e_n$, la série convergeant pour la norme de $E$ ;
3. pour tout $x \in E$, $\|x\|^2 = \sum_{n=0}^{+\infty} |\langle x, e_n \rangle|^2$ (**égalité de Parseval**).

Elles entraînent : (4) le seul vecteur orthogonal à tous les $e_n$ est $0$. Si $E$ est **complet** (espace de Hilbert), (4) est équivalente aux trois autres.`,
        proofIdea: String.raw`L'identité $\|x - S_N(x)\|^2 = \|x\|^2 - \sum_{n \le N} |\langle x, e_n \rangle|^2$ montre que (2) et (3) disent la même chose. (2) entraîne (1) car $S_N(x) \in \mathrm{Vect}(e_n)$. Si (1) : une combinaison finie $y$ proche de $x$ à $\varepsilon$ près est dans un $F_{N_0}$, et pour $N \ge N_0$, $\|x - S_N(x)\| = d(x, F_N) \le d(x, F_{N_0}) \le \varepsilon$, d'où (2). (2) donne (4) aussitôt. Si $E$ est complet et (4) vraie : par Bessel, $\sum |\langle x, e_n \rangle|^2 < +\infty$, donc la série orthogonale $\sum \langle x, e_n \rangle e_n$ converge vers un $y \in E$ ; par continuité du produit scalaire, $\langle y, e_m \rangle = \langle x, e_m \rangle$ pour tout $m$, donc $x - y$ est orthogonal à tous les $e_m$ et $x = y$.`,
      },
      {
        name: String.raw`Isomorphisme avec $\ell^2$`,
        statement: String.raw`Soit $H$ un espace de Hilbert et $(e_n)_{n \in \mathbb{N}}$ une base hilbertienne de $H$. L'application
$$\Phi : H \to \ell^2(\mathbb{N}, \mathbb{K}), \qquad x \mapsto (\langle x, e_n \rangle)_{n \in \mathbb{N}}$$
est une bijection linéaire isométrique, et elle conserve le produit scalaire : pour tous $x, y \in H$,
$$\langle x, y \rangle = \sum_{n=0}^{+\infty} \langle x, e_n \rangle \overline{\langle y, e_n \rangle}.$$

Sa réciproque est $(a_n) \mapsto \sum_{n=0}^{+\infty} a_n e_n$.`,
        proofIdea: String.raw`Parseval dit que $\Phi$ est à valeurs dans $\ell^2$ et isométrique, donc injective. Surjectivité : si $(a_n) \in \ell^2$, la série de vecteurs orthogonaux $\sum a_n e_n$ converge dans $H$ **complet** puisque $\sum \|a_n e_n\|^2 = \sum |a_n|^2 < +\infty$ ; sa somme $x$ vérifie $\langle x, e_m \rangle = a_m$ par continuité du produit scalaire. La formule du produit scalaire s'obtient en passant à la limite dans $\langle S_N(x), S_N(y) \rangle = \sum_{n \le N} \langle x, e_n \rangle \overline{\langle y, e_n \rangle}$.`,
      },
      {
        name: "Existence : espaces de Hilbert séparables",
        statement: String.raw`Un espace de Hilbert de dimension infinie admet une base hilbertienne $(e_n)_{n \in \mathbb{N}}$ si et seulement s'il est **séparable** (il contient une partie dénombrable dense). Tout espace de Hilbert séparable de dimension infinie est donc isométriquement isomorphe à $\ell^2(\mathbb{N}, \mathbb{K})$.`,
        proofIdea: String.raw`Si $(a_n)$ est une suite dense, on supprime chaque $a_n$ qui est combinaison linéaire des précédents : il reste une famille libre de même espace engendré, infinie car $H$ n'est pas de dimension finie. Le procédé de Gram-Schmidt la transforme en une famille orthonormale $(e_n)$ qui engendre le même sous-espace, dense : c'est une base hilbertienne. Réciproquement, les combinaisons linéaires finies des $e_n$ à coefficients dans $\mathbb{Q}$ (ou $\mathbb{Q} + i\mathbb{Q}$) forment une partie dénombrable, dense car elle approche toute combinaison finie.`,
      },
    ],
    examples: [
      {
        statement: String.raw`La base canonique de $\ell^2(\mathbb{N})$ est une base hilbertienne, mais pas une base algébrique.`,
        explanation: String.raw`Soit $e_n$ la suite qui vaut $1$ au rang $n$ et $0$ ailleurs. La famille est orthonormale et $\langle u, e_n \rangle = u_n$ : l'égalité de Parseval $\|u\|^2 = \sum |u_n|^2$ est la définition de la norme, donc $(e_n)$ est une base hilbertienne. Pourtant $\mathrm{Vect}(e_n)$ n'est que l'espace des suites nulles à partir d'un certain rang : la suite $\big(\frac{1}{n+1}\big)_{n \in \mathbb{N}}$ est dans $\ell^2$ sans être combinaison linéaire finie des $e_n$.`,
      },
      {
        statement: String.raw`Le système trigonométrique : dans $L^2(]0, 2\pi[, \mathbb{C})$ muni de $\langle f, g \rangle = \frac{1}{2\pi} \int_0^{2\pi} f(t) \overline{g(t)}\, dt$, la famille $(e_n)_{n \in \mathbb{Z}}$, $e_n(t) = e^{int}$, est une base hilbertienne.`,
        explanation: String.raw`L'orthonormalité est un calcul : $\frac{1}{2\pi} \int_0^{2\pi} e^{i(n - m)t}\, dt$ vaut $1$ si $n = m$ et $0$ sinon. La totalité vient de la densité des fonctions continues $2\pi$-périodiques dans $L^2$ et de leur approximation uniforme par des polynômes trigonométriques (théorème de Fejér). Les coefficients $\langle f, e_n \rangle$ sont les coefficients de Fourier de $f$, et Parseval s'écrit $\frac{1}{2\pi} \int_0^{2\pi} |f|^2 = \sum_{n \in \mathbb{Z}} |c_n(f)|^2$.`,
      },
      {
        statement: String.raw`Contre-exemple : une famille orthonormale infinie qui n'est pas totale.`,
        explanation: String.raw`Dans $\ell^2(\mathbb{N})$, la famille $(e_n)_{n \ge 1}$ (la base canonique privée de $e_0$) est orthonormale, mais $e_0$ est orthogonal à tous ses vecteurs : l'adhérence de l'espace engendré est $\{u \in \ell^2 : u_0 = 0\}$. Pour $x = e_0$, l'inégalité de Bessel est stricte : $\sum_{n \ge 1} |\langle x, e_n \rangle|^2 = 0 < 1 = \|x\|^2$.`,
      },
      {
        statement: String.raw`Cas limite : sans complétude, « orthogonal réduit à $\{0\}$ » n'entraîne pas « totale ».`,
        explanation: String.raw`Dans $\ell^2(\mathbb{N})$, soit $u = \big(\frac{1}{n+1}\big)_{n \in \mathbb{N}}$ et $E = \mathrm{Vect}(u, e_1, e_2, \dots)$, préhilbertien non complet. Soit $x = \lambda u + \sum_{n=1}^{N} a_n e_n \in E$ orthogonal à tous les $e_n$, $n \ge 1$ : pour $n > N$, $\langle x, e_n \rangle = \frac{\lambda}{n+1} = 0$, donc $\lambda = 0$, puis $a_n = \langle x, e_n \rangle = 0$ : $x = 0$. Pourtant $(e_n)_{n \ge 1}$ n'est pas totale dans $E$ : tout $v \in \mathrm{Vect}(e_n : n \ge 1)$ a une coordonnée d'indice $0$ nulle, donc $\|u - v\| \ge |u_0| = 1$.`,
      },
    ],
  },
};

export const HILBERT_BASES_METHOD: HandwrittenSheet = {
  notion: "hilbert-bases",
  kind: "method",
  content: {
    goal: String.raw`Montrer qu'une famille est une base hilbertienne d'un espace de Hilbert, puis l'exploiter : développer un vecteur, calculer une somme de série par Parseval, calculer une distance à un sous-espace.`,
    whenToUse: String.raw`L'énoncé donne une famille de fonctions ou de suites deux à deux orthogonales (sinus, exponentielles, polynômes orthogonaux) dans un espace $L^2$ ou $\ell^2$ ; on demande un développement en série, la valeur d'une somme du type $\sum \frac{1}{n^2}$, ou un minimum du type $\inf \|x - y\|$ pour $y$ dans un sous-espace engendré par certains $e_n$.`,
    steps: [
      {
        title: "Vérifier l'orthonormalité",
        detail: String.raw`Calculer $\langle e_n, e_m \rangle$ pour $n \neq m$ puis $\|e_n\|^2$. Si la famille est seulement orthogonale, la normaliser en remplaçant $e_n$ par $\frac{e_n}{\|e_n\|}$ avant d'appliquer les formules.`,
      },
      {
        title: "Montrer la totalité",
        detail: String.raw`Deux voies. **Par densité** : montrer que $\mathrm{Vect}(e_n)$ est dense, en général grâce à un théorème d'approximation (Weierstrass, Fejér) combiné à la densité des fonctions continues dans $L^2$ et à une majoration $\|\cdot\|_2 \le C \|\cdot\|_\infty$. **Par l'orthogonal**, si l'espace est complet : prendre $x$ tel que $\langle x, e_n \rangle = 0$ pour tout $n$ et montrer que $x = 0$, souvent en se ramenant à une base hilbertienne déjà connue.`,
      },
      {
        title: "Calculer les coefficients",
        detail: String.raw`Pour le vecteur $x$ étudié, calculer $c_n = \langle x, e_n \rangle$ (intégration par parties, parité, somme géométrique) ainsi que $\|x\|^2$. Alors $x = \sum_{n} c_n e_n$ avec convergence **en norme**.`,
      },
      {
        title: "Exploiter Parseval ou la projection",
        detail: String.raw`Parseval $\|x\|^2 = \sum |c_n|^2$ donne la somme d'une série numérique ; la version polarisée $\langle x, y \rangle = \sum c_n(x) \overline{c_n(y)}$ donne des sommes de produits. Pour une distance : si $F = \mathrm{Vect}(e_n : n \in A)$ avec $A$ fini, le projeté de $x$ sur $F$ est $\sum_{n \in A} c_n e_n$ et $d(x, F)^2 = \|x\|^2 - \sum_{n \in A} |c_n|^2$ (cette formule ne demande que l'orthonormalité).`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Traiter une base hilbertienne comme une base algébrique : écrire un vecteur comme combinaison linéaire **finie** des $e_n$.`,
        counterexample: String.raw`Dans $\ell^2(\mathbb{N})$, $u = \big(\frac{1}{n+1}\big)$ a tous ses coefficients $\langle u, e_n \rangle = \frac{1}{n+1}$ non nuls : $u$ n'est égal à aucune combinaison finie des $e_n$, seulement à la somme de la série $\sum \frac{1}{n+1} e_n$.`,
      },
      {
        statement: String.raw`Croire qu'une famille orthonormale infinie est automatiquement totale, et lui appliquer Parseval.`,
        counterexample: String.raw`Dans $L^2(]-\pi, \pi[, \mathbb{R})$ muni de $\langle f, g \rangle = \int_{-\pi}^{\pi} f g$, la famille $s_n(t) = \frac{1}{\sqrt{\pi}} \sin(nt)$, $n \ge 1$, est orthonormale, mais la fonction constante $1$ est orthogonale à tous les $s_n$ (intégrale d'une fonction impaire) : Bessel donne $0 \le 2\pi$, et l'égalité de Parseval est fausse.`,
      },
      {
        statement: String.raw`Appliquer les formules à une famille orthogonale non normée.`,
        counterexample: String.raw`Dans $L^2(]0, \pi[)$ muni de $\langle f, g \rangle = \int_0^\pi f g$, $\|\sin(n \cdot)\|^2 = \frac{\pi}{2} \neq 1$. Pour une famille orthogonale totale $(f_n)$ de vecteurs non nuls, les formules correctes sont $x = \sum \frac{\langle x, f_n \rangle}{\|f_n\|^2} f_n$ et $\|x\|^2 = \sum \frac{|\langle x, f_n \rangle|^2}{\|f_n\|^2}$.`,
      },
      {
        statement: String.raw`Confondre la convergence en norme de $\sum \langle x, e_n \rangle e_n$ avec une convergence ponctuelle.`,
        counterexample: String.raw`Il existe une fonction continue $2\pi$-périodique dont la série de Fourier diverge en $0$ (du Bois-Reymond), alors que cette série converge vers la fonction dans $L^2$. La convergence ponctuelle relève d'autres théorèmes (Dirichlet).`,
      },
    ],
    workedExample: {
      statement: String.raw`Soit $H = L^2(]0, \pi[, \mathbb{R})$ muni de $\langle f, g \rangle = \int_0^\pi f(t) g(t)\, dt$, et, pour $n \ge 1$, $s_n(t) = \sqrt{\frac{2}{\pi}} \sin(nt)$. On admet que $(e^{int})_{n \in \mathbb{Z}}$ est une base hilbertienne de $L^2(]-\pi, \pi[, \mathbb{C})$ muni de $\langle g, h \rangle = \frac{1}{2\pi} \int_{-\pi}^{\pi} g \overline{h}$.

1. Montrer que $(s_n)_{n \ge 1}$ est une base hilbertienne de $H$.
2. Calculer les coefficients de $f : t \mapsto t$ et en déduire $\sum_{n=1}^{+\infty} \frac{1}{n^2}$.
3. Calculer la distance de $f$ à $F = \mathrm{Vect}(s_1, s_2)$.`,
      solution: String.raw`**1. Orthonormalité.** Pour $n, m \ge 1$, $\sin(nt) \sin(mt) = \frac{1}{2} \big( \cos((n - m)t) - \cos((n + m)t) \big)$. Pour tout entier $k \neq 0$, $\int_0^\pi \cos(kt)\, dt = \frac{\sin(k\pi)}{k} = 0$. Donc, si $n \neq m$, $\int_0^\pi \sin(nt) \sin(mt)\, dt = 0$, et si $n = m$, $\int_0^\pi \sin^2(nt)\, dt = \frac{1}{2}(\pi - 0) = \frac{\pi}{2}$, d'où $\|s_n\|^2 = \frac{2}{\pi} \cdot \frac{\pi}{2} = 1$.

**Totalité.** $H$ est complet : il suffit de montrer que le seul vecteur orthogonal à tous les $s_n$ est $0$. Soit $h \in H$ tel que $\int_0^\pi h(t) \sin(nt)\, dt = 0$ pour tout $n \ge 1$. On prolonge $h$ en une fonction impaire $g$ sur $]-\pi, \pi[$ : $g(t) = h(t)$ si $t > 0$, $g(t) = -h(-t)$ si $t < 0$, $g(0) = 0$ ; elle est dans $L^2(]-\pi, \pi[)$. Pour $n \in \mathbb{Z}$,
$$\frac{1}{2\pi} \int_{-\pi}^{\pi} g(t) e^{-int}\, dt = \frac{1}{2\pi} \int_{-\pi}^{\pi} g(t) \cos(nt)\, dt - \frac{i}{2\pi} \int_{-\pi}^{\pi} g(t) \sin(nt)\, dt.$$
La première intégrale est nulle ($g \cos(n \cdot)$ est impaire). La fonction $g \sin(n \cdot)$ est paire, donc la seconde vaut $2 \int_0^\pi h(t) \sin(nt)\, dt$, qui est nulle : par hypothèse si $n \ge 1$, parce que $\sin(nt) = -\sin(|n| t)$ si $n \le -1$, et trivialement si $n = 0$. Tous les coefficients de $g$ sur la base hilbertienne $(e^{int})_{n \in \mathbb{Z}}$ sont nuls, donc $g = 0$ presque partout, et $h = 0$ dans $H$. Ainsi $(s_n)_{n \ge 1}$ est une base hilbertienne de $H$.

**2.** Par intégration par parties, pour $n \ge 1$ :
$$\int_0^\pi t \sin(nt)\, dt = \Big[ -\frac{t \cos(nt)}{n} \Big]_0^\pi + \frac{1}{n} \int_0^\pi \cos(nt)\, dt = -\frac{\pi (-1)^n}{n} + 0 = \frac{(-1)^{n+1} \pi}{n}.$$
Donc $c_n = \langle f, s_n \rangle = \sqrt{\frac{2}{\pi}} \cdot \frac{(-1)^{n+1} \pi}{n}$ et $c_n^2 = \frac{2}{\pi} \cdot \frac{\pi^2}{n^2} = \frac{2\pi}{n^2}$. Par ailleurs $\|f\|^2 = \int_0^\pi t^2\, dt = \frac{\pi^3}{3}$. L'égalité de Parseval s'écrit
$$\frac{\pi^3}{3} = \sum_{n=1}^{+\infty} \frac{2\pi}{n^2}, \qquad \text{d'où} \qquad \sum_{n=1}^{+\infty} \frac{1}{n^2} = \frac{\pi^3}{3} \cdot \frac{1}{2\pi} = \frac{\pi^2}{6}.$$

**3.** Le projeté orthogonal de $f$ sur $F$ est $c_1 s_1 + c_2 s_2$, et
$$d(f, F)^2 = \|f\|^2 - c_1^2 - c_2^2 = \frac{\pi^3}{3} - 2\pi - \frac{2\pi}{4} = \frac{\pi^3}{3} - \frac{5\pi}{2}.$$
Donc $d(f, F) = \sqrt{\frac{\pi^3}{3} - \frac{5\pi}{2}} \approx 1{,}58$ (la quantité sous la racine vaut environ $2{,}48 > 0$, comme il se doit).`,
    },
  },
};
