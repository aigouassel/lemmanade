import type { HandwrittenSheet } from "./define.ts";

export const FUBINI_TONELLI_COURSE: HandwrittenSheet = {
  notion: "fubini-tonelli",
  kind: "course",
  content: {
    intro: String.raw`Les théorèmes de Tonelli et de Fubini permettent de calculer une intégrale double comme deux intégrales simples successives, dans l'ordre que l'on veut, et d'intervertir une somme et une intégrale ou deux sommes. Tonelli vaut sans condition pour les fonctions positives ; Fubini demande l'intégrabilité.`,
    definitions: [
      {
        term: "Mesure σ-finie",
        statement: String.raw`Une mesure $\mu$ sur $(X, \mathcal{A})$ est **σ-finie** si $X$ est réunion dénombrable de parties mesurables de mesure finie. La mesure de Lebesgue sur $\mathbb{R}^n$ et la mesure de comptage sur $\mathbb{N}$ le sont ; la mesure de comptage sur $\mathbb{R}$ ne l'est pas.`,
      },
      {
        term: "Tribu produit, mesure produit",
        statement: String.raw`La **tribu produit** $\mathcal{A} \otimes \mathcal{B}$ est la tribu sur $X \times Y$ engendrée par les pavés $A \times B$, $A \in \mathcal{A}$, $B \in \mathcal{B}$. Si $\mu$ et $\nu$ sont σ-finies, il existe une unique mesure $\mu \otimes \nu$ sur $\mathcal{A} \otimes \mathcal{B}$ telle que $(\mu \otimes \nu)(A \times B) = \mu(A)\,\nu(B)$ pour tous $A$, $B$ (avec $0 \cdot \infty = 0$).`,
      },
    ],
    theorems: [
      {
        name: "Théorème de Tonelli",
        statement: String.raw`Soit $\mu$, $\nu$ deux mesures σ-finies et $f : X \times Y \to [0, +\infty]$ mesurable pour $\mathcal{A} \otimes \mathcal{B}$. Alors $x \mapsto \int_Y f(x, y)\,d\nu(y)$ et $y \mapsto \int_X f(x, y)\,d\mu(x)$ sont mesurables, et
$$\int_{X \times Y} f\,d(\mu \otimes \nu) = \int_X \Big(\int_Y f(x, y)\,d\nu(y)\Big) d\mu(x) = \int_Y \Big(\int_X f(x, y)\,d\mu(x)\Big) d\nu(y),$$
égalités dans $[0, +\infty]$.`,
        proofIdea: String.raw`Vrai pour les indicatrices de pavés par définition, puis pour les indicatrices de parties mesurables par un argument de classe monotone (c'est là que sert la σ-finitude), puis pour les fonctions étagées positives par linéarité, et enfin pour les fonctions mesurables positives par convergence monotone.`,
      },
      {
        name: "Théorème de Fubini",
        statement: String.raw`Soit $\mu$, $\nu$ σ-finies et $f \in L^1(\mu \otimes \nu)$. Alors, pour $\mu$-presque tout $x$, $f(x, \cdot) \in L^1(\nu)$ ; la fonction $x \mapsto \int_Y f(x, y)\,d\nu(y)$, définie presque partout, est intégrable ; et
$$\int_{X \times Y} f\,d(\mu \otimes \nu) = \int_X \Big(\int_Y f(x, y)\,d\nu(y)\Big) d\mu(x) = \int_Y \Big(\int_X f(x, y)\,d\mu(x)\Big) d\nu(y).$$`,
        proofIdea: String.raw`Appliquer Tonelli à $|f|$ pour obtenir l'intégrabilité presque partout des sections, puis à $f^+$ et $f^-$ (parties réelle et imaginaire si $f$ est complexe) et soustraire.`,
      },
      {
        name: "Mode d'emploi : Fubini-Tonelli",
        statement: String.raw`Pour $f$ mesurable de signe quelconque, si l'une des intégrales itérées de $|f|$ est finie, alors $f$ est intégrable sur $X \times Y$ et les deux intégrales itérées de $f$ sont égales. Avec la mesure de comptage, cela couvre l'interversion $\int \sum = \sum \int$ et $\sum_m \sum_n = \sum_n \sum_m$.`,
        proofIdea: String.raw`Par Tonelli, l'intégrale itérée de $|f|$ vaut $\int |f|\,d(\mu \otimes \nu)$ : $f$ est intégrable, et Fubini s'applique.`,
      },
    ],
    examples: [
      {
        statement: String.raw`L'intégrale de Frullani $\displaystyle\int_0^{+\infty} \frac{e^{-ax} - e^{-bx}}{x}\,dx = \ln\frac{b}{a}$, pour $0 < a < b$.`,
        explanation: String.raw`On écrit $\frac{e^{-ax} - e^{-bx}}{x} = \int_a^b e^{-tx}\,dt$, intégrande positif. Par Tonelli,
$$\int_0^{+\infty} \int_a^b e^{-tx}\,dt\,dx = \int_a^b \int_0^{+\infty} e^{-tx}\,dx\,dt = \int_a^b \frac{dt}{t} = \ln \frac{b}{a}.$$`,
      },
      {
        statement: String.raw`Une suite double dont les deux sommes itérées diffèrent.`,
        explanation: String.raw`Pour $m, n \ge 0$, posons $a_{m,m} = 1$, $a_{m,m+1} = -1$ et $a_{m,n} = 0$ sinon. Pour chaque $m$, $\sum_n a_{m,n} = 0$, donc $\sum_m \sum_n a_{m,n} = 0$. Mais $\sum_m a_{m,0} = 1$ et $\sum_m a_{m,n} = 1 - 1 = 0$ pour $n \ge 1$, donc $\sum_n \sum_m a_{m,n} = 1$. Fubini ne s'applique pas : $\sum_{m,n} |a_{m,n}| = +\infty$.`,
      },
      {
        statement: String.raw`La σ-finitude est indispensable.`,
        explanation: String.raw`Sur $[0, 1]^2$, avec $\lambda$ la mesure de Lebesgue et $c$ la mesure de comptage, soit $f = \mathbf{1}_\Delta$ l'indicatrice de la diagonale. $\int \big(\int f(x, y)\,dc(y)\big) d\lambda(x) = \int 1\,d\lambda = 1$, mais $\int \big(\int f(x, y)\,d\lambda(x)\big) dc(y) = \int 0\,dc = 0$. Ici $c$ n'est pas σ-finie sur $[0, 1]$.`,
      },
    ],
  },
};

export const FUBINI_TONELLI_METHOD: HandwrittenSheet = {
  notion: "fubini-tonelli",
  kind: "method",
  content: {
    goal: String.raw`Intervertir deux intégrales, une somme et une intégrale, ou deux sommes, en justifiant l'interversion par Tonelli ou Fubini, pour calculer une intégrale double ou une intégrale simple « difficile ».`,
    whenToUse: String.raw`Une intégrale double sur un domaine produit ; une intégrale simple dont l'intégrande s'écrit lui-même comme une intégrale ($\frac{1}{x} = \int_0^{+\infty} e^{-tx}\,dt$, $\frac{x^b - x^a}{\ln x} = \int_a^b x^t\,dt$…) ou comme une série ($\frac{1}{1 - x} = \sum x^k$).`,
    steps: [
      {
        title: "Écrire l'intégrale double",
        detail: String.raw`Faire apparaître $\int_X \int_Y f(x, y)$, en vérifiant que $f$ est mesurable sur le produit (une fonction continue, ou continue sauf sur un ensemble négligeable, l'est) et que les mesures sont σ-finies (Lebesgue, comptage sur $\mathbb{N}$).`,
      },
      {
        title: "Si f est positive : Tonelli, sans condition",
        detail: String.raw`L'interversion est toujours permise, et le résultat peut valoir $+\infty$. Choisir l'ordre d'intégration qui rend le calcul possible.`,
      },
      {
        title: "Sinon : contrôler |f| d'abord",
        detail: String.raw`Calculer ou majorer, par Tonelli, une intégrale itérée de $|f|$, dans l'ordre le plus commode. Si elle est finie, Fubini permet d'intervertir pour $f$.`,
      },
      {
        title: "Calculer dans l'ordre choisi",
        detail: String.raw`Effectuer l'intégrale intérieure, puis l'extérieure. Si l'on intègre sur un domaine non produit (un triangle), écrire $f\,\mathbf{1}_D$ sur un produit et lire les bornes dans chaque ordre.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Intervertir sans vérifier l'intégrabilité de $|f|$ quand $f$ change de signe.`,
        counterexample: String.raw`Pour $f(x, y) = \frac{x^2 - y^2}{(x^2 + y^2)^2}$ sur $]0, 1[^2$, les deux intégrales itérées valent $\frac{\pi}{4}$ et $-\frac{\pi}{4}$ : $f$ n'est pas intégrable.`,
      },
      {
        statement: "Oublier la σ-finitude des mesures.",
        counterexample: String.raw`L'indicatrice de la diagonale de $[0, 1]^2$, pour la mesure de Lebesgue et la mesure de comptage : intégrales itérées $1$ et $0$.`,
      },
      {
        statement: String.raw`Mal lire les bornes en changeant l'ordre sur un domaine non rectangulaire : sur $\{0 \le y \le x \le 1\}$, $\int_0^1 \int_0^x \dots\,dy\,dx = \int_0^1 \int_y^1 \dots\,dx\,dy$.`,
      },
    ],
    workedExample: {
      statement: String.raw`Pour $-1 < a < b$, calculer $\displaystyle I = \int_0^1 \frac{x^b - x^a}{\ln x}\,dx$.`,
      solution: String.raw`Pour $x \in\, ]0, 1[$, $\dfrac{x^b - x^a}{\ln x} = \displaystyle\int_a^b x^t\,dt$, puisque $\frac{\partial}{\partial t} x^t = x^t \ln x$. L'intégrande $(x, t) \mapsto x^t$ est continu et **positif** sur $]0, 1[ \times [a, b]$ : Tonelli s'applique sans autre vérification.
$$I = \int_0^1 \int_a^b x^t\,dt\,dx = \int_a^b \int_0^1 x^t\,dx\,dt = \int_a^b \frac{dt}{t + 1} = \ln \frac{b + 1}{a + 1},$$
où $\int_0^1 x^t\,dx = \frac{1}{t + 1}$ est finie car $t > -1$. Par exemple, $\int_0^1 \frac{x - 1}{\ln x}\,dx = \ln 2$.`,
    },
  },
};
