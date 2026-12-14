import type { HandwrittenSheet } from "./define.ts";

export const ARZELA_ASCOLI_COURSE: HandwrittenSheet = {
  notion: "arzela-ascoli",
  kind: "course",
  content: {
    intro: String.raw`Le théorème d'Ascoli décrit les parties compactes des espaces de fonctions continues : sur un compact, une famille de fonctions est relativement compacte pour la convergence uniforme si et seulement si elle est équicontinue et ponctuellement relativement compacte. C'est l'outil qui permet d'extraire d'une suite de fonctions une sous-suite uniformément convergente (opérateurs compacts, théorème de Cauchy-Peano, théorème de Montel).`,
    definitions: [
      {
        term: "Famille équicontinue",
        statement: String.raw`Soit $(X, d)$ et $(Y, d)$ deux espaces métriques et $A$ une partie de l'ensemble des applications de $X$ dans $Y$. On dit que $A$ est **équicontinue en $x_0 \in X$** si
$$\forall \varepsilon > 0,\ \exists \delta > 0,\ \forall f \in A,\ \forall x \in X,\quad d(x, x_0) < \delta \implies d(f(x), f(x_0)) \le \varepsilon.$$
$A$ est **équicontinue** si elle l'est en tout point de $X$. Le même $\delta$ sert pour toutes les fonctions de $A$ : c'est une continuité uniforme par rapport à $f$.`,
      },
      {
        term: "Famille uniformément équicontinue",
        statement: String.raw`$A$ est **uniformément équicontinue** si
$$\forall \varepsilon > 0,\ \exists \delta > 0,\ \forall f \in A,\ \forall x, y \in X,\quad d(x, y) < \delta \implies d(f(x), f(y)) \le \varepsilon.$$
Exemple fondamental : une famille de fonctions toutes $k$-lipschitziennes, avec la même constante $k$ ($\delta = \varepsilon / k$ convient).`,
      },
      {
        term: "Partie relativement compacte",
        statement: String.raw`Une partie $A$ d'un espace métrique $E$ est **relativement compacte** si son adhérence $\overline{A}$ est compacte, ce qui équivaut à : toute suite de $A$ admet une sous-suite qui converge dans $E$. Une partie $A$ de $C(X, Y)$ est **ponctuellement relativement compacte** si, pour tout $x \in X$, l'ensemble $A(x) = \{f(x) : f \in A\}$ est relativement compact dans $Y$.`,
      },
      {
        term: String.raw`L'espace $C(X, Y)$`,
        statement: String.raw`Pour $X$ métrique compact et $Y$ métrique, $C(X, Y)$ désigne l'ensemble des applications continues de $X$ dans $Y$, muni de la distance de la convergence uniforme
$$d_\infty(f, g) = \sup_{x \in X} d(f(x), g(x)),$$
finie car $x \mapsto d(f(x), g(x))$ est continue sur le compact $X$. Pour $Y = \mathbb{R}^n$, c'est la distance associée à la norme $\|\cdot\|_\infty$.`,
      },
    ],
    theorems: [
      {
        name: "Sur un compact, l'équicontinuité est uniforme",
        statement: String.raw`Soit $X$ un espace métrique compact et $Y$ un espace métrique. Toute partie équicontinue de $C(X, Y)$ est uniformément équicontinue.`,
        proofIdea: String.raw`C'est la preuve du théorème de Heine, menée pour toutes les fonctions à la fois. Fixons $\varepsilon > 0$ ; chaque $x \in X$ a un $\delta_x > 0$ donné par l'équicontinuité en $x$. On extrait du recouvrement par les boules $B(x, \delta_x / 2)$ un sous-recouvrement fini, de centres $x_1, \dots, x_p$, et on pose $\delta = \min_i \delta_{x_i} / 2$. Si $d(y, z) < \delta$, alors $y \in B(x_i, \delta_{x_i} / 2)$ pour un $i$, donc $y$ et $z$ sont dans $B(x_i, \delta_{x_i})$ et $d(f(y), f(z)) \le d(f(y), f(x_i)) + d(f(x_i), f(z)) \le 2\varepsilon$ pour toute $f \in A$.`,
      },
      {
        name: "Convergence simple et équicontinuité",
        statement: String.raw`Soit $X$ un espace métrique compact, $Y$ un espace métrique et $(f_n)$ une suite équicontinue de $C(X, Y)$ qui converge simplement vers $f : X \to Y$. Alors $f$ est continue et $(f_n)$ converge **uniformément** vers $f$.`,
        proofIdea: String.raw`En passant à la limite dans $d(f_n(x), f_n(y)) \le \varepsilon$ pour $d(x, y) < \delta$ (où $\delta$ est donné par l'équicontinuité uniforme), on obtient $d(f(x), f(y)) \le \varepsilon$ : $f$ est continue. On recouvre ensuite $X$ par un nombre fini de boules $B(x_i, \delta)$ et on choisit $N$ tel que $d(f_n(x_i), f(x_i)) \le \varepsilon$ pour tout $i$ et tout $n \ge N$. Pour $x \in B(x_i, \delta)$ : $d(f_n(x), f(x)) \le d(f_n(x), f_n(x_i)) + d(f_n(x_i), f(x_i)) + d(f(x_i), f(x)) \le 3\varepsilon$.`,
      },
      {
        name: "Théorème d'Ascoli",
        statement: String.raw`Soit $X$ un espace métrique compact, $Y$ un espace métrique et $A$ une partie de $(C(X, Y), d_\infty)$. Alors $A$ est relativement compacte si et seulement si :

1. $A$ est équicontinue ;
2. pour tout $x \in X$, $A(x) = \{f(x) : f \in A\}$ est relativement compact dans $Y$.`,
        proofIdea: String.raw`Sens direct : $\overline{A}$ compact est recouvert par un nombre fini de boules $B(f_i, \varepsilon)$ ; les $f_i$, en nombre fini, sont uniformément continues avec un même $\delta$, et $d(f(x), f(y)) \le 3\varepsilon$ pour $f \in A$ et $d(x, y) < \delta$. De plus $A(x)$ est inclus dans l'image du compact $\overline{A}$ par l'évaluation $f \mapsto f(x)$, continue.

Réciproque : soit $(f_n)$ une suite de $A$ et $D$ une partie dénombrable dense de $X$ (un métrique compact est séparable). Par **extraction diagonale**, on obtient une sous-suite $(g_k)$ telle que $(g_k(a))$ converge pour tout $a \in D$. Par équicontinuité et densité de $D$, $(g_k(x))$ est de Cauchy pour tout $x \in X$ ; elle vit dans le compact $\overline{A(x)}$, donc elle converge. La convergence simple d'une suite équicontinue sur un compact est uniforme (théorème précédent) : $(g_k)$ converge dans $C(X, Y)$.`,
      },
      {
        name: String.raw`Cas des fonctions à valeurs dans $\mathbb{R}^n$`,
        statement: String.raw`Soit $X$ un espace métrique compact. Une partie $A$ de $(C(X, \mathbb{R}^n), \|\cdot\|_\infty)$ est relativement compacte si et seulement si elle est équicontinue et **ponctuellement bornée** (pour tout $x$, $\sup_{f \in A} \|f(x)\| < +\infty$) ; elle est alors bornée pour $\|\cdot\|_\infty$. Elle est compacte si et seulement si elle est fermée, bornée et équicontinue.

En particulier, toute suite bornée et équicontinue de $C(X, \mathbb{R}^n)$ admet une sous-suite uniformément convergente.`,
        proofIdea: String.raw`Dans $\mathbb{R}^n$, les parties relativement compactes sont les parties bornées : la condition 2 du théorème d'Ascoli devient « ponctuellement bornée ». Une partie relativement compacte d'un espace métrique est bornée, d'où la borne uniforme. Enfin, une partie est compacte si et seulement si elle est fermée et relativement compacte.`,
      },
      {
        name: "Application : opérateurs à noyau",
        statement: String.raw`Soit $K : [a, b]^2 \to \mathbb{R}$ continue et, pour $f \in C([a, b], \mathbb{R})$,
$$Tf(x) = \int_a^b K(x, y) f(y)\, dy.$$
L'image par $T$ de la boule unité fermée de $(C([a, b], \mathbb{R}), \|\cdot\|_\infty)$ est relativement compacte : $T$ est un opérateur compact.`,
        proofIdea: String.raw`Pour $\|f\|_\infty \le 1$ : $|Tf(x)| \le (b - a) \|K\|_\infty$, d'où la borne uniforme, et
$$|Tf(x) - Tf(x')| \le (b - a) \sup_{y \in [a, b]} |K(x, y) - K(x', y)|.$$
$K$ est uniformément continue sur le compact $[a, b]^2$ (Heine) : le majorant est $\le \varepsilon$ dès que $|x - x'| < \delta$, avec $\delta$ indépendant de $f$. La famille est bornée et équicontinue : on conclut par Ascoli.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Pour $k \ge 0$, l'ensemble $A_k$ des fonctions $f : [0, 1] \to \mathbb{R}$ qui sont $k$-lipschitziennes et vérifient $f(0) = 0$ est compact dans $(C([0, 1], \mathbb{R}), \|\cdot\|_\infty)$.`,
        explanation: String.raw`$A_k$ est équicontinue (même constante de Lipschitz), bornée ($|f(x)| = |f(x) - f(0)| \le kx \le k$) et fermée : les conditions $|f(x) - f(y)| \le k|x - y|$ et $f(0) = 0$ passent à la limite simple, donc à la limite uniforme. En particulier, une suite de fonctions $C^1$ sur $[0, 1]$ nulles en $0$, de dérivées bornées par $k$, a une sous-suite uniformément convergente ; sa limite est $k$-lipschitzienne, mais pas nécessairement $C^1$.`,
      },
      {
        statement: String.raw`Contre-exemple (bornée mais pas équicontinue) : $f_n(x) = \sin(nx)$ sur $[0, \pi]$, $n \ge 1$.`,
        explanation: String.raw`La suite est bornée par $1$, mais n'est pas équicontinue en $0$ : $f_n(0) = 0$ et $f_n\big(\frac{\pi}{2n}\big) = 1$, avec $\frac{\pi}{2n} \to 0$. Elle n'a aucune sous-suite uniformément convergente : si $(f_{n_k})$ convergeait uniformément vers $g$, alors $g$ serait continue avec $g(0) = 0$, et $\big|1 - g\big(\frac{\pi}{2n_k}\big)\big| \le \|f_{n_k} - g\|_\infty \to 0$ alors que $g\big(\frac{\pi}{2n_k}\big) \to g(0) = 0$ : contradiction. La boule unité fermée de $C([0, \pi], \mathbb{R})$ n'est donc pas compacte.`,
      },
      {
        statement: String.raw`Contre-exemple (équicontinue mais pas ponctuellement bornée) : les fonctions constantes $f_n = n$ sur $[0, 1]$.`,
        explanation: String.raw`La famille est équicontinue (chaque $f_n$ est $0$-lipschitzienne), mais $\|f_n - f_m\|_\infty = |n - m| \ge 1$ pour $n \neq m$ : aucune sous-suite n'est de Cauchy. L'hypothèse ponctuelle manque : $A(x) = \mathbb{N}$ n'est pas borné.`,
      },
      {
        statement: String.raw`Cas limite (la compacité de $X$ est indispensable) : la « bosse glissante » sur $\mathbb{R}$.`,
        explanation: String.raw`Soit $\varphi(x) = \max(0, 1 - |x|)$ et $f_n(x) = \varphi(x - n)$ pour $n \in \mathbb{N}$. Les $f_n$ sont $1$-lipschitziennes et à valeurs dans $[0, 1]$ : la famille est uniformément équicontinue et bornée. Pourtant, pour $n \neq m$, $f_n(n) = 1$ et $f_m(n) = 0$, donc $\|f_n - f_m\|_\infty = 1$ : aucune sous-suite ne converge uniformément sur $\mathbb{R}$. (La suite converge simplement vers $0$, et uniformément sur tout compact, mais pas uniformément sur $\mathbb{R}$.)`,
      },
    ],
  },
};

export const ARZELA_ASCOLI_METHOD: HandwrittenSheet = {
  notion: "arzela-ascoli",
  kind: "method",
  content: {
    goal: String.raw`Montrer qu'une famille de fonctions continues est relativement compacte pour la convergence uniforme, ou extraire d'une suite de fonctions une sous-suite uniformément convergente, puis exploiter la limite obtenue.`,
    whenToUse: String.raw`On dispose d'une suite de fonctions sur un compact avec une borne uniforme sur les fonctions et un contrôle uniforme de leurs variations (dérivées bornées, constante de Lipschitz ou de Hölder commune, borne intégrale sur les dérivées) ; on veut montrer qu'un opérateur est compact ; ou l'on cherche l'existence d'une solution comme limite de solutions approchées.`,
    steps: [
      {
        title: "Poser le cadre",
        detail: String.raw`Identifier l'espace de départ $X$, qui doit être un métrique **compact** (un segment, un fermé borné de $\mathbb{R}^d$), l'espace d'arrivée (le plus souvent $\mathbb{R}^n$ ou $\mathbb{C}$) et la famille $A \subset C(X, Y)$. Si $X$ n'est pas compact, travailler sur une suite exhaustive de compacts $K_p$ et prévoir une extraction diagonale : on n'obtiendra que la convergence uniforme sur tout compact.`,
      },
      {
        title: "Borner la famille point par point",
        detail: String.raw`Montrer que, pour tout $x$, $\sup_{f \in A} \|f(x)\| < +\infty$. Souvent une borne en un seul point $x_0$ suffit une fois l'équicontinuité acquise : $\|f(x)\| \le \|f(x_0)\| + \|f(x) - f(x_0)\|$, et le second terme se contrôle par le module de continuité commun.`,
      },
      {
        title: "Établir l'équicontinuité",
        detail: String.raw`Chercher une majoration $\|f(x) - f(y)\| \le \omega(d(x, y))$ valable **pour toute** $f \in A$, avec $\omega(t) \to 0$ quand $t \to 0$ : inégalité des accroissements finis si les dérivées sont uniformément bornées ($\omega(t) = kt$), Cauchy-Schwarz ou Hölder sur $f(x) - f(y) = \int_y^x f'$ si l'on a une borne intégrale, continuité uniforme d'un noyau pour une intégrale à paramètre.`,
      },
      {
        title: "Appliquer Ascoli et extraire",
        detail: String.raw`Conclure que $A$ est relativement compacte : toute suite de $A$ a une sous-suite qui converge uniformément vers une fonction **continue** $f$. Pour la compacité de $A$ elle-même, vérifier en plus que $A$ est fermée pour $\|\cdot\|_\infty$.`,
      },
      {
        title: "Exploiter la limite",
        detail: String.raw`Passer à la limite uniforme dans les relations vérifiées par les $f_{n_k}$ (inégalités ponctuelles, équations intégrales). Si toutes les valeurs d'adhérence de $(f_n)$ sont égales à une même $f$ (par unicité d'une solution, par exemple), alors la suite entière converge uniformément vers $f$, puisqu'elle vit dans un compact.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Croire qu'une suite bornée de $C(X, \mathbb{R})$ a toujours une sous-suite uniformément convergente : « fermé borné » ne suffit pas en dimension infinie.`,
        counterexample: String.raw`$f_n(x) = \sin(nx)$ sur $[0, \pi]$ : bornée par $1$, mais $f_n\big(\frac{\pi}{2n}\big) - f_n(0) = 1$, donc la suite n'est pas équicontinue en $0$ et aucune sous-suite ne converge uniformément.`,
      },
      {
        statement: String.raw`Confondre « chaque $f_n$ est (uniformément) continue » et « la famille est équicontinue » : le $\delta$ ne doit pas dépendre de $n$.`,
        counterexample: String.raw`$f_n(x) = x^n$ sur $[0, 1]$ : chaque $f_n$ est uniformément continue (Heine), mais $f_n(1) - f_n\big(1 - \frac{1}{n}\big) = 1 - \big(1 - \frac{1}{n}\big)^n \to 1 - e^{-1} > 0$ : pas d'équicontinuité en $1$.`,
      },
      {
        statement: String.raw`Appliquer le théorème sur un espace de départ non compact et conclure à la convergence uniforme globale.`,
        counterexample: String.raw`$f_n(x) = \max(0, 1 - |x - n|)$ sur $\mathbb{R}$ : famille bornée et $1$-lipschitzienne, mais $\|f_n - f_m\|_\infty = 1$ pour $n \neq m$.`,
      },
      {
        statement: String.raw`Affirmer que la limite de la sous-suite appartient à $A$, ou garde la régularité des $f_n$ : elle est seulement dans l'adhérence de $A$.`,
        counterexample: String.raw`$f_n(x) = \sqrt{x^2 + \frac{1}{n}}$ sur $[-1, 1]$ : fonctions $C^1$, $1$-lipschitziennes, qui convergent uniformément vers $x \mapsto |x|$, non dérivable en $0$.`,
      },
    ],
    workedExample: {
      statement: String.raw`Soit $(f_n)_{n \in \mathbb{N}}$ une suite de fonctions de classe $C^1$ de $[0, 1]$ dans $\mathbb{R}$ telle que, pour tout $n$,
$$|f_n(0)| \le 1 \quad \text{et} \quad \int_0^1 f_n'(t)^2\, dt \le 1.$$

1. Montrer que $(f_n)$ admet une sous-suite qui converge uniformément sur $[0, 1]$ vers une fonction $f$.
2. Montrer que $|f(x) - f(y)| \le \sqrt{|x - y|}$ pour tous $x, y \in [0, 1]$.
3. La limite $f$ est-elle nécessairement de classe $C^1$ ?`,
      solution: String.raw`**1.** Le cadre : $X = [0, 1]$ est compact et les $f_n$ sont dans $C([0, 1], \mathbb{R})$. Attention, les dérivées ne sont pas supposées uniformément bornées : on n'a qu'une borne intégrale.

*Équicontinuité.* Pour $0 \le y \le x \le 1$, l'inégalité de Cauchy-Schwarz donne
$$|f_n(x) - f_n(y)| = \left| \int_y^x f_n'(t)\, dt \right| \le \left( \int_y^x 1\, dt \right)^{1/2} \left( \int_y^x f_n'(t)^2\, dt \right)^{1/2} \le \sqrt{x - y}.$$
Donc, pour tout $n$ et tous $x, y \in [0, 1]$, $|f_n(x) - f_n(y)| \le \sqrt{|x - y|}$. Pour $\varepsilon > 0$, $\delta = \varepsilon^2$ convient pour toutes les $f_n$ à la fois : la suite est (uniformément) équicontinue.

*Borne.* Pour tout $x \in [0, 1]$, $|f_n(x)| \le |f_n(0)| + |f_n(x) - f_n(0)| \le 1 + \sqrt{x} \le 2$. La suite est bornée par $2$ dans $(C([0, 1], \mathbb{R}), \|\cdot\|_\infty)$.

*Conclusion.* D'après le théorème d'Ascoli, $\{f_n : n \in \mathbb{N}\}$ est relativement compacte dans $C([0, 1], \mathbb{R})$ : il existe une extraction $(n_k)$ et une fonction continue $f$ telles que $\|f_{n_k} - f\|_\infty \to 0$.

**2.** Fixons $x, y \in [0, 1]$. Pour tout $k$, $|f_{n_k}(x) - f_{n_k}(y)| \le \sqrt{|x - y|}$. La convergence uniforme entraîne la convergence simple : en faisant tendre $k$ vers $+\infty$, on obtient $|f(x) - f(y)| \le \sqrt{|x - y|}$.

**3.** Non. Posons, pour $n \ge 2$, $f_n(x) = \sqrt{\big(x - \tfrac{1}{2}\big)^2 + \tfrac{1}{n}}$ (et $f_0 = f_1 = f_2$). Ces fonctions sont $C^1$, avec
$$f_n'(x) = \frac{x - \frac{1}{2}}{\sqrt{\big(x - \frac{1}{2}\big)^2 + \frac{1}{n}}}, \qquad |f_n'(x)| \le 1,$$
donc $\int_0^1 f_n'(t)^2\, dt \le 1$, et $f_n(0) = \sqrt{\tfrac{1}{4} + \tfrac{1}{n}} \le \sqrt{\tfrac{3}{4}} \le 1$ pour $n \ge 2$. Les hypothèses sont vérifiées. Or, pour tout réel $u$ et tout $c > 0$, $0 \le \sqrt{u^2 + c} - |u| \le \sqrt{c}$ (car $\sqrt{u^2 + c} \le |u| + \sqrt{c}$), d'où
$$\left\| f_n - \big| \cdot - \tfrac{1}{2} \big| \right\|_\infty \le \frac{1}{\sqrt{n}} \longrightarrow 0.$$
La suite entière, donc toute sous-suite, converge uniformément vers $f(x) = \big|x - \tfrac{1}{2}\big|$, qui n'est pas dérivable en $\tfrac{1}{2}$. Ascoli fournit une limite continue (ici même $\tfrac{1}{2}$-höldérienne d'après la question 2), mais la régularité $C^1$ se perd : l'ensemble des fonctions vérifiant les hypothèses n'est pas fermé dans $C([0, 1], \mathbb{R})$.`,
    },
  },
};
