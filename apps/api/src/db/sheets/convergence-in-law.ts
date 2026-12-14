import type { HandwrittenSheet } from "./define.ts";

export const CONVERGENCE_IN_LAW_COURSE: HandwrittenSheet = {
  notion: "convergence-in-law",
  kind: "course",
  content: {
    intro: String.raw`La convergence en loi ne compare pas les variables aléatoires elles-mêmes mais leurs lois : $X_n$ converge en loi vers $X$ si la loi de $X_n$ s'approche de celle de $X$. C'est le mode de convergence le plus faible, celui du théorème central limite et de toutes les approximations d'une loi par une autre.`,
    definitions: [
      {
        term: "Convergence en loi",
        statement: String.raw`Soit $(X_n)$ une suite de variables aléatoires à valeurs dans $\mathbb{R}^d$ et $X$ une variable aléatoire à valeurs dans $\mathbb{R}^d$. On dit que $(X_n)$ **converge en loi** vers $X$, et on note $X_n \xrightarrow{\ \text{loi}\ } X$, si pour toute fonction $h : \mathbb{R}^d \to \mathbb{R}$ continue et bornée,
$$E[h(X_n)] \xrightarrow[n \to +\infty]{} E[h(X)].$$

Cette définition ne fait intervenir que les lois $P_{X_n}$ et $P_X$ (on dit aussi que $P_{X_n}$ converge **étroitement** vers $P_X$) : les variables n'ont pas besoin d'être définies sur le même espace probabilisé, et la limite n'est unique qu'en loi. On écrit aussi $X_n \xrightarrow{\ \text{loi}\ } \mu$ pour une loi $\mu$.`,
      },
      {
        term: "Suite tendue",
        statement: String.raw`Une suite $(X_n)$ de variables aléatoires à valeurs dans $\mathbb{R}^d$ est **tendue** si, pour tout $\varepsilon > 0$, il existe $R > 0$ tel que
$$\sup_{n \in \mathbb{N}} P(\|X_n\| > R) \le \varepsilon.$$

Aucune masse ne part à l'infini. Une suite qui converge en loi est tendue ; réciproquement (théorème de Prokhorov), toute suite tendue admet une sous-suite qui converge en loi.`,
      },
    ],
    theorems: [
      {
        name: "Théorème porte-manteau",
        statement: String.raw`Pour des variables aléatoires $X_n$, $X$ à valeurs dans $\mathbb{R}^d$, les propriétés suivantes sont équivalentes :

1. $X_n \xrightarrow{\ \text{loi}\ } X$ ;
2. $E[h(X_n)] \to E[h(X)]$ pour toute fonction $h$ lipschitzienne bornée ;
3. $\limsup_n P(X_n \in F) \le P(X \in F)$ pour tout fermé $F$ ;
4. $\liminf_n P(X_n \in O) \ge P(X \in O)$ pour tout ouvert $O$ ;
5. $P(X_n \in A) \to P(X \in A)$ pour tout borélien $A$ tel que $P(X \in \partial A) = 0$.`,
        proofIdea: String.raw`$1 \Rightarrow 2$ est immédiat. $2 \Rightarrow 3$ : les fonctions $h_k(x) = \max(0, 1 - k\,d(x, F))$ sont lipschitziennes, bornées, et décroissent vers $\mathbf{1}_F$ ; donc $\limsup_n P(X_n \in F) \le E[h_k(X)]$, qui tend vers $P(X \in F)$ par convergence dominée. $3 \Leftrightarrow 4$ par passage au complémentaire. $3$ et $4 \Rightarrow 5$ : on encadre $A$ entre son intérieur et son adhérence, qui ont la même probabilité sous $P_X$. $5 \Rightarrow 1$ : pour $h$ continue à valeurs dans $[0, M]$, $E[h(X_n)] = \int_0^M P(h(X_n) > t)\,dt$ ; la frontière de $\{h > t\}$ est contenue dans $\{h = t\}$, de probabilité nulle sous $P_X$ sauf pour un ensemble dénombrable de $t$, et on conclut par convergence dominée.`,
      },
      {
        name: "Caractérisation par les fonctions de répartition",
        statement: String.raw`Soit $X_n$, $X$ des variables aléatoires **réelles**, de fonctions de répartition $F_n$ et $F$. Alors $X_n \xrightarrow{\ \text{loi}\ } X$ si et seulement si
$$F_n(x) \xrightarrow[n \to +\infty]{} F(x) \quad \text{en tout point } x \text{ où } F \text{ est continue.}$$`,
        proofIdea: String.raw`Sens direct : $A = \,]-\infty, x]$ a pour frontière $\{x\}$, et $P(X = x) = 0$ exactement quand $F$ est continue en $x$ ; c'est le point 5 du théorème porte-manteau. Réciproque : les points de discontinuité de $F$ sont en nombre dénombrable, donc les points de continuité sont denses. Pour un intervalle $]a, b[$ et des points de continuité $a < a' < b' < b$, $P(X_n \in \,]a, b[) \ge F_n(b') - F_n(a') \to F(b') - F(a')$, d'où $\liminf_n P(X_n \in \,]a, b[) \ge P(X \in \,]a, b[)$ en faisant tendre $a' \to a$ et $b' \to b$. Un ouvert de $\mathbb{R}$ est réunion dénombrable d'intervalles ouverts disjoints : le lemme de Fatou pour les séries donne le point 4.`,
      },
      {
        name: "Théorème de continuité de Lévy",
        statement: String.raw`Soit $X_n$, $X$ des variables aléatoires à valeurs dans $\mathbb{R}^d$, de fonctions caractéristiques $\varphi_{X_n}$ et $\varphi_X$, où $\varphi_X(t) = E\big[e^{i \langle t, X \rangle}\big]$. Alors
$$X_n \xrightarrow{\ \text{loi}\ } X \iff \forall t \in \mathbb{R}^d,\ \varphi_{X_n}(t) \xrightarrow[n \to +\infty]{} \varphi_X(t).$$`,
        proofIdea: String.raw`Sens direct : les parties réelle et imaginaire de $x \mapsto e^{i \langle t, x \rangle}$ sont continues et bornées. Réciproque (pour $d = 1$) : l'inégalité $P(|X_n| \ge 2/u) \le \frac{1}{u} \int_{-u}^{u} \big(1 - \varphi_{X_n}(t)\big)\,dt$, la convergence dominée et la continuité de $\varphi_X$ en $0$ montrent que la suite est tendue. Par le théorème de Prokhorov, de toute sous-suite on extrait une sous-suite qui converge en loi ; sa limite a pour fonction caractéristique $\varphi_X$ (sens direct), donc a la loi de $X$, car la fonction caractéristique caractérise la loi. Une suite réelle $(E[h(X_n)])$ dont toute sous-suite a une sous-suite convergeant vers $E[h(X)]$ converge vers $E[h(X)]$.`,
      },
      {
        name: "Lien avec la convergence en probabilité",
        statement: String.raw`Soit $X_n$, $X$ des variables aléatoires à valeurs dans $\mathbb{R}^d$ définies sur le même espace probabilisé.

- Si $X_n \to X$ en probabilité (en particulier presque sûrement, ou dans $L^p$), alors $X_n \xrightarrow{\ \text{loi}\ } X$.
- La réciproque est fausse en général, mais vraie quand la limite est constante : si $X_n \xrightarrow{\ \text{loi}\ } c$ avec $c \in \mathbb{R}^d$, alors $X_n \to c$ en probabilité.`,
        proofIdea: String.raw`Soit $h$ continue bornée. De toute sous-suite de $(X_n)$ on extrait une sous-suite qui converge presque sûrement vers $X$ ; le long de celle-ci, $E[h(X_{n_k})] \to E[h(X)]$ par convergence dominée (domination par $\|h\|_\infty$). Donc toute la suite $(E[h(X_n)])$ converge vers $E[h(X)]$. Pour la limite constante : $F = \{x : \|x - c\| \ge \varepsilon\}$ est fermé et ne contient pas $c$, donc $\limsup_n P(\|X_n - c\| \ge \varepsilon) \le P(c \in F) = 0$ par le théorème porte-manteau.`,
      },
      {
        name: "Image continue et lemme de Slutsky",
        statement: String.raw`Soit $X_n \xrightarrow{\ \text{loi}\ } X$ dans $\mathbb{R}^d$.

- **Image continue.** Si $g : \mathbb{R}^d \to \mathbb{R}^k$ est borélienne et si l'ensemble $D_g$ de ses points de discontinuité vérifie $P(X \in D_g) = 0$ (par exemple si $g$ est continue), alors $g(X_n) \xrightarrow{\ \text{loi}\ } g(X)$.
- **Slutsky.** Si de plus $Y_n$, définie sur le même espace que $X_n$ et à valeurs dans $\mathbb{R}^k$, converge en probabilité vers une **constante** $c$, alors $(X_n, Y_n) \xrightarrow{\ \text{loi}\ } (X, c)$. En particulier $X_n + Y_n \xrightarrow{\ \text{loi}\ } X + c$ (si $k = d$) et $Y_n X_n \xrightarrow{\ \text{loi}\ } cX$ (si $k = 1$).`,
        proofIdea: String.raw`Image continue : si $g$ est continue, $h \circ g$ est continue bornée dès que $h$ l'est. En général, pour $F$ fermé, $\overline{g^{-1}(F)} \subset g^{-1}(F) \cup D_g$, donc $\limsup_n P(g(X_n) \in F) \le P\big(X \in \overline{g^{-1}(F)}\big) \le P(g(X) \in F)$. Slutsky : pour $h$ bornée et $L$-lipschitzienne sur $\mathbb{R}^d \times \mathbb{R}^k$, $|E[h(X_n, Y_n)] - E[h(X_n, c)]| \le L\varepsilon + 2\|h\|_\infty P(\|Y_n - c\| > \varepsilon)$, et $E[h(X_n, c)] \to E[h(X, c)]$ car $x \mapsto h(x, c)$ est continue bornée ; le point 2 du théorème porte-manteau conclut. Les cas particuliers sont des images continues du couple.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Cas limite : $X_n = \frac{1}{n}$ (déterministe) converge en loi vers $0$, mais $F_n(0)$ ne tend pas vers $F(0)$.`,
        explanation: String.raw`Pour $h$ continue, $E[h(X_n)] = h(1/n) \to h(0)$. Pourtant $F_n(0) = P(1/n \le 0) = 0$ pour tout $n \ge 1$, alors que $F(0) = P(0 \le 0) = 1$. Aucune contradiction : $F = \mathbf{1}_{[0, +\infty[}$ est discontinue en $0$, et en tout $x \neq 0$ on a bien $F_n(x) \to F(x)$. C'est pour cela que la caractérisation ne porte que sur les points de continuité de $F$.`,
      },
      {
        statement: String.raw`Contre-exemple : la convergence en loi n'entraîne pas la convergence en probabilité. Soit $X$ de loi $\mathcal{N}(0, 1)$ et $X_n = -X$ pour tout $n$.`,
        explanation: String.raw`Par symétrie, $-X$ a la même loi que $X$ : $E[h(X_n)] = E[h(X)]$ pour tout $n$, donc $X_n \xrightarrow{\ \text{loi}\ } X$. Mais $|X_n - X| = 2|X|$, donc $P(|X_n - X| \ge 1) = P(|X| \ge \frac{1}{2}) > 0$ ne dépend pas de $n$ et ne tend pas vers $0$. La convergence en loi ne dit rien de la proximité de $X_n$ et de $X$ en tant que fonctions sur $\Omega$.`,
      },
      {
        statement: String.raw`Une loi discrète peut converger vers une loi à densité : si $X_n$ suit la loi uniforme sur $\big\{\frac{1}{n}, \frac{2}{n}, \dots, \frac{n}{n}\big\}$, alors $X_n$ converge en loi vers la loi uniforme sur $[0, 1]$.`,
        explanation: String.raw`Pour $x \in [0, 1]$, $F_n(x) = \frac{\lfloor nx \rfloor}{n}$, et $nx - 1 < \lfloor nx \rfloor \le nx$ donne $F_n(x) \to x$ ; pour $x < 0$ et $x > 1$, $F_n(x)$ vaut $0$ et $1$. Si $U$ est uniforme sur $[0, 1]$, on a pourtant $P(X_n \in \mathbb{Q}) = 1$ pour tout $n$ et $P(U \in \mathbb{Q}) = 0$ : le point 5 du théorème porte-manteau ne s'applique pas à $A = \mathbb{Q}$, dont la frontière $\mathbb{R}$ est de probabilité $1$ sous la loi de $U$.`,
      },
      {
        statement: String.raw`Perte de masse : si $X_n$ suit la loi $\mathcal{N}(0, n)$ (variance $n$, $n \ge 1$), la suite $(X_n)$ ne converge pas en loi.`,
        explanation: String.raw`$X_n$ a la loi de $\sqrt{n}\,Z$ avec $Z$ de loi $\mathcal{N}(0, 1)$, donc $F_n(x) = \Phi\big(\frac{x}{\sqrt{n}}\big) \to \Phi(0) = \frac{1}{2}$ pour tout réel $x$. Si $(X_n)$ convergeait en loi vers $X$, on aurait $F_X(x) = \frac{1}{2}$ en tout point de continuité de $F_X$, donc sur une partie dense de $\mathbb{R}$, ce qui contredit $F_X(x) \to 1$ en $+\infty$. Les fonctions de répartition convergent simplement, mais leur limite n'est pas une fonction de répartition : la suite n'est pas tendue, la masse s'échappe à l'infini.`,
      },
    ],
  },
};

export const CONVERGENCE_IN_LAW_METHOD: HandwrittenSheet = {
  notion: "convergence-in-law",
  kind: "method",
  content: {
    goal: String.raw`Montrer qu'une suite de variables aléatoires converge en loi et identifier la loi limite, puis transférer cette convergence à des fonctions de la suite (image continue, Slutsky).`,
    whenToUse: String.raw`L'énoncé demande « la limite en loi » d'une suite renormalisée (maximum, minimum, somme de variables indépendantes, loi dépendant d'un paramètre $n$), ou une approximation de $P(X_n \in A)$ pour $n$ grand. Les variables ne sont pas forcément définies sur le même espace : seule leur loi compte.`,
    steps: [
      {
        title: "Choisir l'outil selon la structure de la suite",
        detail: String.raw`**Fonction de répartition** pour un maximum ou un minimum de variables indépendantes ($P(\max_i X_i \le x) = \prod_i P(X_i \le x)$), ou pour une loi dont la fonction de répartition est explicite. **Fonction caractéristique** pour une somme de variables indépendantes ($\varphi_{X + Y} = \varphi_X \varphi_Y$). **Probabilités ponctuelles** pour des variables à valeurs dans $\mathbb{N}$ : $X_n \xrightarrow{\ \text{loi}\ } X$ équivaut alors à $P(X_n = k) \to P(X = k)$ pour tout $k \in \mathbb{N}$ (ainsi $\mathcal{B}(n, \lambda/n)$ converge en loi vers $\mathcal{P}(\lambda)$).`,
      },
      {
        title: "Calculer à $x$ (ou $t$) fixé, puis faire tendre $n$ vers l'infini",
        detail: String.raw`Fixer $x \in \mathbb{R}$, écrire $F_n(x) = P(X_n \le x)$ pour $n$ assez grand (le rang peut dépendre de $x$ : c'est une convergence simple), et calculer la limite. La limite utile est presque toujours $\big(1 + \frac{a_n}{n}\big)^n \to e^a$ dès que $a_n \to a$.`,
      },
      {
        title: "Reconnaître la limite et vérifier que c'est bien une loi",
        detail: String.raw`Identifier la limite $F$ comme la fonction de répartition d'une loi connue, ou vérifier qu'elle est croissante, continue à droite, de limites $0$ en $-\infty$ et $1$ en $+\infty$. Il suffit d'avoir $F_n(x) \to F(x)$ aux points de continuité de $F$. Avec les fonctions caractéristiques, reconnaître la fonction caractéristique d'une loi connue et invoquer le théorème de Lévy.`,
      },
      {
        title: "Transférer la convergence",
        detail: String.raw`Si $g$ est continue, $g(X_n) \xrightarrow{\ \text{loi}\ } g(X)$. Pour une suite de la forme $a_n X_n + b_n$ avec $a_n \to a$ et $b_n \to b$ (déterministes, ou convergeant en probabilité vers des constantes), utiliser le lemme de Slutsky : la limite en loi est $aX + b$. Si la limite obtenue est une constante, la convergence a lieu aussi en probabilité.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Additionner deux convergences en loi : $X_n \xrightarrow{\ \text{loi}\ } X$ et $Y_n \xrightarrow{\ \text{loi}\ } Y$ n'entraînent pas $X_n + Y_n \xrightarrow{\ \text{loi}\ } X + Y$. Slutsky exige qu'une des deux limites soit constante (ou alors il faut la convergence en loi du couple).`,
        counterexample: String.raw`Soit $X$ de loi $\mathcal{N}(0, 1)$, $X_n = X$ et $Y_n = -X$. Alors $X_n \xrightarrow{\ \text{loi}\ } X$ et $Y_n \xrightarrow{\ \text{loi}\ } X$ (car $-X$ a la loi de $X$), mais $X_n + Y_n = 0$ ne converge pas en loi vers $X + X = 2X$, de loi $\mathcal{N}(0, 4)$.`,
      },
      {
        statement: String.raw`Croire que la limite simple des fonctions de répartition est toujours une fonction de répartition.`,
        counterexample: String.raw`Si $X_n$ est uniforme sur $[-n, n]$, $F_n(x) = \frac{x + n}{2n} \to \frac{1}{2}$ pour tout $x$ : la limite n'est pas une fonction de répartition et $(X_n)$ ne converge pas en loi.`,
      },
      {
        statement: String.raw`Passer à la limite dans $E[X_n]$ : la convergence en loi ne donne $E[h(X_n)] \to E[h(X)]$ que pour $h$ continue **bornée**, et $h(x) = x$ ne l'est pas.`,
        counterexample: String.raw`Soit $X_n$ valant $n$ avec probabilité $\frac{1}{n}$ et $0$ sinon ($n \ge 1$). Pour $h$ continue bornée, $E[h(X_n)] = \big(1 - \frac{1}{n}\big) h(0) + \frac{1}{n} h(n) \to h(0)$, donc $X_n \xrightarrow{\ \text{loi}\ } 0$ ; pourtant $E[X_n] = 1$ pour tout $n$.`,
      },
      {
        statement: String.raw`Exiger la convergence de $F_n(x)$ en tout point $x$, ou conclure à la non-convergence parce qu'elle échoue en un point de discontinuité de $F$.`,
        counterexample: String.raw`$X_n = \frac{1}{n}$ converge en loi vers $0$, alors que $F_n(0) = 0$ ne tend pas vers $F(0) = 1$.`,
      },
    ],
    workedExample: {
      statement: String.raw`Soit $(X_i)_{i \ge 1}$ des variables aléatoires indépendantes de loi exponentielle de paramètre $1$, et $M_n = \max(X_1, \dots, X_n)$.

1. Montrer que $M_n - \ln n$ converge en loi vers une loi dont on donnera la fonction de répartition.
2. En déduire que $\frac{M_n}{\ln n} \to 1$ en probabilité.`,
      solution: String.raw`**1.** Pour $t \ge 0$, $P(X_i \le t) = 1 - e^{-t}$, et par indépendance $P(M_n \le t) = P(X_1 \le t, \dots, X_n \le t) = (1 - e^{-t})^n$.

Fixons $x \in \mathbb{R}$. Dès que $n \ge e^{-x}$, on a $x + \ln n \ge 0$, donc
$$P(M_n - \ln n \le x) = P(M_n \le x + \ln n) = \big(1 - e^{-x - \ln n}\big)^n = \Big(1 - \frac{e^{-x}}{n}\Big)^n.$$

Or $n \ln\big(1 - \frac{e^{-x}}{n}\big) \to -e^{-x}$ quand $n \to +\infty$, donc
$$P(M_n - \ln n \le x) \xrightarrow[n \to +\infty]{} G(x) = \exp\big(-e^{-x}\big).$$

La fonction $G$ est continue, strictement croissante (composée de deux fonctions strictement décroissantes), de limite $0$ en $-\infty$ (car $e^{-x} \to +\infty$) et $1$ en $+\infty$ (car $e^{-x} \to 0$) : c'est la fonction de répartition d'une loi de probabilité, la **loi de Gumbel**. La convergence a lieu en tout $x \in \mathbb{R}$, donc en tout point de continuité de $G$ : si $Z$ suit la loi de Gumbel,
$$M_n - \ln n \xrightarrow{\ \text{loi}\ } Z.$$

Par exemple, en $x = 0$ : $P(M_n \le \ln n) \to e^{-1}$.

**2.** Pour $n \ge 2$, $\ln n > 0$ et
$$\frac{M_n}{\ln n} - 1 = \frac{1}{\ln n}\,(M_n - \ln n).$$

La suite déterministe $\frac{1}{\ln n}$ tend vers $0$, donc converge en probabilité vers la constante $0$, et $M_n - \ln n \xrightarrow{\ \text{loi}\ } Z$. Par le lemme de Slutsky, le produit converge en loi vers $0 \times Z = 0$. La limite étant constante, la convergence a lieu en probabilité : $\frac{M_n}{\ln n} - 1 \to 0$ en probabilité, c'est-à-dire
$$\frac{M_n}{\ln n} \xrightarrow[n \to +\infty]{} 1 \quad \text{en probabilité.}$$

On ne pouvait pas conclure directement à partir de $M_n - \ln n \xrightarrow{\ \text{loi}\ } Z$ en « divisant par $\ln n$ » sans Slutsky : c'est lui qui justifie le produit d'une suite convergeant en loi par une suite tendant vers une constante.`,
    },
  },
};
