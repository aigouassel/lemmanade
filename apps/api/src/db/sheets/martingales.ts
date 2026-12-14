import type { HandwrittenSheet } from "./define.ts";

export const MARTINGALES_COURSE: HandwrittenSheet = {
  notion: "martingales",
  kind: "course",
  content: {
    intro: String.raw`Une martingale est un processus dont la meilleure prévision de la valeur future, connaissant le passé, est la valeur présente : c'est le modèle du jeu équitable. Théorème d'arrêt, inégalités maximales et théorèmes de convergence en font l'outil central pour étudier les marches aléatoires, les temps d'atteinte et les limites presque sûres.`,
    definitions: [
      {
        term: "Filtration, processus adapté",
        statement: String.raw`Sur un espace probabilisé $(\Omega, \mathcal{F}, \mathbb{P})$, une **filtration** est une suite croissante $(\mathcal{F}_n)_{n \in \mathbb{N}}$ de sous-tribus de $\mathcal{F}$. Un processus $(X_n)_{n \in \mathbb{N}}$ est **adapté** si $X_n$ est $\mathcal{F}_n$-mesurable pour tout $n$. La **filtration naturelle** de $(X_n)$ est $\mathcal{F}_n = \sigma(X_0, \dots, X_n)$.`,
      },
      {
        term: "Martingale, sous-martingale, surmartingale",
        statement: String.raw`Un processus réel $(M_n)_{n \in \mathbb{N}}$ est une **martingale** (pour la filtration $(\mathcal{F}_n)$) s'il est adapté, si chaque $M_n$ est intégrable et si, pour tout $n$,
$$\mathbb{E}[M_{n+1} \mid \mathcal{F}_n] = M_n \quad \text{p.s.}$$

C'est une **sous-martingale** si l'égalité est remplacée par $\ge$, une **surmartingale** si elle est remplacée par $\le$. Par récurrence, pour une martingale, $\mathbb{E}[M_m \mid \mathcal{F}_n] = M_n$ pour tous $m \ge n$.`,
      },
      {
        term: "Temps d'arrêt, processus arrêté",
        statement: String.raw`Une variable aléatoire $T : \Omega \to \mathbb{N} \cup \{+\infty\}$ est un **temps d'arrêt** si $\{T \le n\} \in \mathcal{F}_n$ pour tout $n$ (de façon équivalente : $\{T = n\} \in \mathcal{F}_n$ pour tout $n$). Le **processus arrêté** en $T$ est $(M_{T \wedge n})_{n \in \mathbb{N}}$, où $T \wedge n = \min(T, n)$. Exemple fondamental : le temps d'atteinte $T = \inf\{n \in \mathbb{N} : X_n \in B\}$ d'un borélien $B$ par un processus adapté (avec $\inf \emptyset = +\infty$).`,
      },
    ],
    theorems: [
      {
        name: "Premières propriétés",
        statement: String.raw`Soit $(M_n)$ une martingale.

- L'espérance est constante : $\mathbb{E}[M_n] = \mathbb{E}[M_0]$ pour tout $n$.
- Si $\varphi : \mathbb{R} \to \mathbb{R}$ est convexe et si $\varphi(M_n)$ est intégrable pour tout $n$, alors $(\varphi(M_n))$ est une sous-martingale. En particulier $(|M_n|)$ est une sous-martingale, ainsi que $(M_n^2)$ si les $M_n$ sont de carré intégrable.`,
        proofIdea: String.raw`On prend l'espérance dans $\mathbb{E}[M_{n+1} \mid \mathcal{F}_n] = M_n$. Pour le second point, l'inégalité de Jensen conditionnelle donne $\mathbb{E}[\varphi(M_{n+1}) \mid \mathcal{F}_n] \ge \varphi(\mathbb{E}[M_{n+1} \mid \mathcal{F}_n]) = \varphi(M_n)$.`,
      },
      {
        name: "Théorème d'arrêt de Doob",
        statement: String.raw`Soit $(M_n)$ une martingale et $T$ un temps d'arrêt.

- Le processus arrêté $(M_{T \wedge n})_n$ est une martingale ; en particulier $\mathbb{E}[M_{T \wedge n}] = \mathbb{E}[M_0]$ pour tout $n$.
- Si $T$ est **borné** ($T \le N$ p.s. pour un entier $N$), alors $\mathbb{E}[M_T] = \mathbb{E}[M_0]$.
- Si $T$ est fini p.s. et s'il existe $Y$ intégrable telle que $|M_{T \wedge n}| \le Y$ pour tout $n$, alors $M_T$ est intégrable et $\mathbb{E}[M_T] = \mathbb{E}[M_0]$.

Pour une sous-martingale (resp. une surmartingale), le processus arrêté est une sous-martingale (resp. une surmartingale) et les égalités deviennent $\ge$ (resp. $\le$).`,
        proofIdea: String.raw`On écrit $M_{T \wedge (n+1)} - M_{T \wedge n} = \mathbf{1}_{\{T > n\}} (M_{n+1} - M_n)$. Comme $\{T > n\} \in \mathcal{F}_n$, l'indicatrice sort de l'espérance conditionnelle : $\mathbb{E}[M_{T \wedge (n+1)} - M_{T \wedge n} \mid \mathcal{F}_n] = \mathbf{1}_{\{T > n\}}\, \mathbb{E}[M_{n+1} - M_n \mid \mathcal{F}_n] = 0$. Si $T \le N$, alors $M_T = M_{T \wedge N}$. Dans le troisième cas, $M_{T \wedge n} \to M_T$ p.s. puisque $T$ est fini, et la convergence dominée permet de passer à la limite dans $\mathbb{E}[M_{T \wedge n}] = \mathbb{E}[M_0]$.`,
      },
      {
        name: "Inégalités maximales de Doob",
        statement: String.raw`Soit $(X_n)$ une sous-martingale positive et $X_n^* = \max_{0 \le k \le n} X_k$. Pour tout $\lambda > 0$ et tout $n$,
$$\lambda\, \mathbb{P}(X_n^* \ge \lambda) \le \mathbb{E}\big[X_n \mathbf{1}_{\{X_n^* \ge \lambda\}}\big] \le \mathbb{E}[X_n].$$

Si $(M_n)$ est une martingale de carré intégrable, alors
$$\mathbb{E}\Big[\max_{0 \le k \le n} M_k^2\Big] \le 4\, \mathbb{E}[M_n^2].$$`,
        proofIdea: String.raw`Soit $T = \inf\{k : X_k \ge \lambda\}$, de sorte que $\{X_n^* \ge \lambda\}$ est la réunion disjointe des $\{T = k\}$, $k \le n$. Sur $\{T = k\} \in \mathcal{F}_k$, on a $X_k \ge \lambda$, et la propriété de sous-martingale donne $\mathbb{E}[X_n \mathbf{1}_{\{T = k\}}] \ge \mathbb{E}[X_k \mathbf{1}_{\{T = k\}}] \ge \lambda\, \mathbb{P}(T = k)$ ; on somme sur $k \le n$. Pour l'inégalité $L^2$, on applique ce qui précède à $X = |M|$ : par Fubini, $\mathbb{E}[(X_n^*)^2] = \int_0^{+\infty} 2\lambda\, \mathbb{P}(X_n^* \ge \lambda)\, d\lambda \le 2\, \mathbb{E}[X_n X_n^*]$, puis Cauchy-Schwarz donne $\|X_n^*\|_2^2 \le 2 \|X_n\|_2 \|X_n^*\|_2$.`,
      },
      {
        name: "Théorèmes de convergence",
        statement: String.raw`- Une sous-martingale (ou une surmartingale, ou une martingale) $(X_n)$ **bornée dans $L^1$**, c'est-à-dire telle que $\sup_n \mathbb{E}[|X_n|] < +\infty$, converge presque sûrement vers une variable $X_\infty$ intégrable. En particulier, toute surmartingale positive converge p.s.
- Une martingale $(M_n)$ **bornée dans $L^2$** ($\sup_n \mathbb{E}[M_n^2] < +\infty$) converge p.s. et dans $L^2$ vers une variable $M_\infty$, et $M_n = \mathbb{E}[M_\infty \mid \mathcal{F}_n]$ pour tout $n$.`,
        proofIdea: String.raw`Pour $a < b$, on compte les montées de la trajectoire de $a$ à $b$ avant l'instant $n$ ; l'inégalité des montées de Doob, obtenue en « achetant sous $a$ et en revendant au-dessus de $b$ », majore leur nombre moyen par $\frac{\mathbb{E}[(X_n - a)^+]}{b - a}$ pour une sous-martingale. Sous la borne $L^1$, le nombre total de montées est donc fini p.s. pour tous rationnels $a < b$, ce qui interdit $\liminf X_n < \limsup X_n$ ; le lemme de Fatou montre que la limite est intégrable, donc finie p.s. Dans le cas $L^2$, les accroissements sont orthogonaux : $\mathbb{E}[M_n^2] = \mathbb{E}[M_0^2] + \sum_{k=1}^{n} \mathbb{E}[(M_k - M_{k-1})^2]$, donc $(M_n)$ est de Cauchy dans $L^2$, et l'on passe à la limite dans $\mathbb{E}[M_m \mid \mathcal{F}_n] = M_n$ quand $m \to +\infty$.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Marche aléatoire : soit $(X_i)_{i \ge 1}$ des variables indépendantes de même loi, intégrables et centrées, $S_0 = 0$, $S_n = X_1 + \dots + X_n$, et $\mathcal{F}_n = \sigma(X_1, \dots, X_n)$. Alors $(S_n)$ est une martingale ; si de plus $\sigma^2 = \mathbb{E}[X_1^2] < +\infty$, $(S_n^2 - n\sigma^2)$ en est une aussi.`,
        explanation: String.raw`$S_n$ est $\mathcal{F}_n$-mesurable et $X_{n+1}$ est indépendante de $\mathcal{F}_n$ : $\mathbb{E}[S_{n+1} \mid \mathcal{F}_n] = S_n + \mathbb{E}[X_{n+1}] = S_n$. De même, $\mathbb{E}[S_{n+1}^2 \mid \mathcal{F}_n] = S_n^2 + 2 S_n \mathbb{E}[X_{n+1}] + \mathbb{E}[X_{n+1}^2] = S_n^2 + \sigma^2$, d'où $\mathbb{E}[S_{n+1}^2 - (n+1)\sigma^2 \mid \mathcal{F}_n] = S_n^2 - n\sigma^2$.`,
      },
      {
        statement: String.raw`Martingale fermée : si $Z$ est intégrable, $M_n = \mathbb{E}[Z \mid \mathcal{F}_n]$ définit une martingale.`,
        explanation: String.raw`$M_n$ est $\mathcal{F}_n$-mesurable et intégrable, et comme $\mathcal{F}_n \subset \mathcal{F}_{n+1}$, la propriété d'emboîtement des espérances conditionnelles donne $\mathbb{E}[M_{n+1} \mid \mathcal{F}_n] = \mathbb{E}\big[\mathbb{E}[Z \mid \mathcal{F}_{n+1}] \mid \mathcal{F}_n\big] = \mathbb{E}[Z \mid \mathcal{F}_n] = M_n$.`,
      },
      {
        statement: String.raw`Le théorème d'arrêt est faux pour un temps d'arrêt seulement fini p.s. : pour la marche simple symétrique ($\mathbb{P}(X_i = 1) = \mathbb{P}(X_i = -1) = \frac{1}{2}$) et $T = \inf\{n : S_n = 1\}$, on a $\mathbb{E}[S_T] = 1 \neq 0 = \mathbb{E}[S_0]$.`,
        explanation: String.raw`$T$ est fini p.s. : pour tout entier $a \ge 1$, la marche atteint $1$ avant $-a$ avec probabilité $\frac{a}{a+1}$ (ruine du joueur, voir la fiche méthode), donc $\mathbb{P}(T < +\infty) \ge \frac{a}{a+1}$ pour tout $a$. Alors $S_T = 1$ p.s., tandis que $\mathbb{E}[S_{T \wedge n}] = 0$ pour tout $n$. Aucune contradiction : $T$ n'est pas borné, et $(S_{T \wedge n})$ n'est pas dominée par une variable intégrable (elle est majorée par $1$ mais pas minorée).`,
      },
      {
        statement: String.raw`Convergence p.s. sans convergence $L^1$ : soit $(X_i)_{i \ge 1}$ indépendantes avec $\mathbb{P}(X_i = 0) = \mathbb{P}(X_i = 2) = \frac{1}{2}$, $M_0 = 1$ et $M_n = X_1 \cdots X_n$. Alors $(M_n)$ est une martingale positive qui converge p.s. vers $0$, alors que $\mathbb{E}[M_n] = 1$ pour tout $n$.`,
        explanation: String.raw`$\mathbb{E}[M_{n+1} \mid \mathcal{F}_n] = M_n\, \mathbb{E}[X_{n+1}] = M_n$. On a $M_n = 2^n$ avec probabilité $2^{-n}$ et $M_n = 0$ sinon ; presque sûrement l'un des $X_i$ est nul, donc $M_n$ est nulle à partir d'un certain rang. La martingale est bornée dans $L^1$ et converge p.s. vers $M_\infty = 0$, mais $\mathbb{E}[|M_n - M_\infty|] = 1$ : pas de convergence dans $L^1$, et $M_n \neq \mathbb{E}[M_\infty \mid \mathcal{F}_n]$. Elle n'est pas bornée dans $L^2$ : $\mathbb{E}[M_n^2] = 2^n$.`,
      },
    ],
  },
};

export const MARTINGALES_METHOD: HandwrittenSheet = {
  notion: "martingales",
  kind: "method",
  content: {
    goal: String.raw`Montrer qu'un processus est une martingale, puis l'arrêter à un temps d'atteinte pour calculer une probabilité de sortie ou l'espérance d'un temps d'arrêt.`,
    whenToUse: String.raw`Un processus est construit à partir de variables indépendantes (marche aléatoire, produit, jeu répété) et l'on demande la loi de la position à un instant aléatoire, la probabilité d'atteindre un niveau avant un autre, ou la durée moyenne d'un jeu.`,
    steps: [
      {
        title: "Vérifier les trois conditions",
        detail: String.raw`Fixer la filtration (en général $\mathcal{F}_n = \sigma(X_1, \dots, X_n)$), puis vérifier que $M_n$ est $\mathcal{F}_n$-mesurable, **intégrable**, et calculer $\mathbb{E}[M_{n+1} \mid \mathcal{F}_n]$ : écrire $M_{n+1}$ en fonction de $M_n$ et de la nouvelle variable $X_{n+1}$, sortir ce qui est $\mathcal{F}_n$-mesurable, et utiliser l'indépendance de $X_{n+1}$ et de $\mathcal{F}_n$ pour remplacer l'espérance conditionnelle par une espérance.`,
      },
      {
        title: "Choisir la martingale adaptée à la question",
        detail: String.raw`Pour une marche centrée : $S_n$ donne les probabilités de sortie, $S_n^2 - n\sigma^2$ donne l'espérance du temps de sortie. Pour une marche non centrée, chercher une martingale exponentielle $\prod_{i \le n} \frac{e^{\theta X_i}}{\mathbb{E}[e^{\theta X_1}]}$, ou $\rho^{S_n}$ avec $\mathbb{E}[\rho^{X_1}] = 1$.`,
      },
      {
        title: "Arrêter à un temps borné",
        detail: String.raw`Vérifier que $T$ est un temps d'arrêt ($\{T \le n\}$ ne dépend que de $X_1, \dots, X_n$), puis appliquer le théorème d'arrêt à $T \wedge n$, qui est borné : $\mathbb{E}[M_{T \wedge n}] = \mathbb{E}[M_0]$ pour tout $n$. Cette égalité est toujours vraie.`,
      },
      {
        title: "Passer à la limite",
        detail: String.raw`Montrer que $T < +\infty$ p.s., de sorte que $M_{T \wedge n} \to M_T$ p.s., puis justifier l'échange de la limite et de l'espérance : **convergence dominée** pour les termes bornés avant $T$ (la position de la marche entre deux barrières), **convergence monotone** pour les termes croissants (comme $T \wedge n$).`,
      },
      {
        title: "Exploiter l'égalité obtenue",
        detail: String.raw`$M_T$ ne prend souvent que quelques valeurs : l'égalité $\mathbb{E}[M_T] = \mathbb{E}[M_0]$, jointe à « la somme des probabilités vaut $1$ », donne un système linéaire dont les inconnues sont les probabilités cherchées.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Écrire $\mathbb{E}[M_T] = \mathbb{E}[M_0]$ pour un temps d'arrêt fini p.s. sans le justifier par une borne ou une domination.`,
        counterexample: String.raw`Pour la marche simple symétrique et $T = \inf\{n : S_n = 1\}$, $T$ est fini p.s. et $\mathbb{E}[S_T] = 1 \neq 0$.`,
      },
      {
        statement: String.raw`Croire qu'une espérance constante suffit : $\mathbb{E}[M_{n+1}] = \mathbb{E}[M_n]$ est une conséquence de la propriété de martingale, pas une caractérisation.`,
        counterexample: String.raw`Soit $\xi$ avec $\mathbb{P}(\xi = 1) = \mathbb{P}(\xi = -1) = \frac{1}{2}$, $M_n = (-1)^n \xi$ et $\mathcal{F}_n = \sigma(\xi)$ pour tout $n$. Alors $\mathbb{E}[M_n] = 0$ pour tout $n$, mais $\mathbb{E}[M_{n+1} \mid \mathcal{F}_n] = -M_n \neq M_n$.`,
      },
      {
        statement: String.raw`Appliquer le théorème d'arrêt à un instant aléatoire qui n'est pas un temps d'arrêt (dernier passage, instant du maximum) : il faut que $\{T \le n\}$ se décide au vu du passé seulement.`,
        counterexample: String.raw`Pour la marche simple symétrique, soit $\tau = 1$ si $X_1 = 1$ et $\tau = 0$ si $X_1 = -1$. Alors $\tau$ est bornée, mais $\{\tau = 0\} = \{X_1 = -1\} \notin \mathcal{F}_0$, et $\mathbb{E}[S_\tau] = \frac{1}{2} \cdot 1 + \frac{1}{2} \cdot 0 = \frac{1}{2} \neq 0$.`,
      },
      {
        statement: String.raw`Oublier l'intégrabilité de $M_n$ : sans elle, l'espérance conditionnelle n'a pas de sens en général, et c'est aussi la condition qui limite le choix du paramètre $\theta$ d'une martingale exponentielle.`,
      },
    ],
    workedExample: {
      statement: String.raw`**Ruine du joueur.** Soit $(X_i)_{i \ge 1}$ des variables indépendantes avec $\mathbb{P}(X_i = 1) = \mathbb{P}(X_i = -1) = \frac{1}{2}$, $S_0 = 0$, $S_n = X_1 + \dots + X_n$ et $\mathcal{F}_n = \sigma(X_1, \dots, X_n)$ ($\mathcal{F}_0$ triviale). Soit $a, b \ge 1$ deux entiers et $T = \inf\{n \in \mathbb{N} : S_n = -a \text{ ou } S_n = b\}$. Montrer que $T$ est fini p.s., puis calculer $\mathbb{P}(S_T = b)$ et $\mathbb{E}[T]$.`,
      solution: String.raw`**Deux martingales.** Les $X_i$ sont bornées, centrées, de variance $\mathbb{E}[X_i^2] = 1$, et $X_{n+1}$ est indépendante de $\mathcal{F}_n$. Donc $\mathbb{E}[S_{n+1} \mid \mathcal{F}_n] = S_n + \mathbb{E}[X_{n+1}] = S_n$, et
$$\mathbb{E}[S_{n+1}^2 \mid \mathcal{F}_n] = S_n^2 + 2 S_n\, \mathbb{E}[X_{n+1}] + \mathbb{E}[X_{n+1}^2] = S_n^2 + 1.$$
Ainsi $(S_n)$ et $(S_n^2 - n)$ sont des martingales, nulles en $0$.

**Temps d'arrêt.** $\{T \le n\} = \bigcup_{k \le n} \{S_k \in \{-a, b\}\} \in \mathcal{F}_n$ : $T$ est un temps d'arrêt. Avant l'instant $T$, la marche est dans $]-a, b[$, et en $T$ elle vaut $-a$ ou $b$ ; donc, pour tout $n$,
$$|S_{T \wedge n}| \le c, \quad \text{où } c = \max(a, b).$$

**$T$ est fini p.s.** Le théorème d'arrêt appliqué à $(S_n^2 - n)$ et au temps borné $T \wedge n$ donne $\mathbb{E}[S_{T \wedge n}^2 - T \wedge n] = 0$, soit
$$\mathbb{E}[T \wedge n] = \mathbb{E}[S_{T \wedge n}^2] \le c^2.$$
La suite $(T \wedge n)_n$ est positive et croît vers $T$ : par convergence monotone, $\mathbb{E}[T] \le c^2 < +\infty$. En particulier $T < +\infty$ p.s.

**Probabilité de sortie.** Comme $T$ est fini p.s., $S_{T \wedge n} \to S_T$ p.s., et $|S_{T \wedge n}| \le c$ : par convergence dominée, $\mathbb{E}[S_T] = \lim_n \mathbb{E}[S_{T \wedge n}] = 0$. Or $S_T$ ne prend que les valeurs $b$ et $-a$ ; en posant $p = \mathbb{P}(S_T = b)$,
$$0 = \mathbb{E}[S_T] = p\, b - (1 - p)\, a, \quad \text{d'où} \quad \mathbb{P}(S_T = b) = \frac{a}{a + b}, \quad \mathbb{P}(S_T = -a) = \frac{b}{a + b}.$$

**Durée moyenne.** Dans $\mathbb{E}[T \wedge n] = \mathbb{E}[S_{T \wedge n}^2]$, le membre de gauche tend vers $\mathbb{E}[T]$ (convergence monotone) et celui de droite vers $\mathbb{E}[S_T^2]$ (convergence dominée, $S_{T \wedge n}^2 \le c^2$). Donc
$$\mathbb{E}[T] = \mathbb{E}[S_T^2] = b^2 \cdot \frac{a}{a + b} + a^2 \cdot \frac{b}{a + b} = \frac{ab(a + b)}{a + b} = ab.$$

Vérification pour $a = b = 1$ : $T = 1$ et $\mathbb{P}(S_1 = 1) = \frac{1}{2}$, ce qui concorde avec $\frac{a}{a+b} = \frac{1}{2}$ et $ab = 1$.`,
    },
  },
};
