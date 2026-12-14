import type { HandwrittenSheet } from "./define.ts";

export const OPERATOR_SPECTRUM_COURSE: HandwrittenSheet = {
  notion: "operator-spectrum",
  kind: "course",
  content: {
    intro: String.raw`Le spectre d'un opérateur borné $T$ est l'ensemble des scalaires $\lambda$ pour lesquels $T - \lambda I$ n'est pas inversible. Il généralise l'ensemble des valeurs propres d'une matrice, mais en dimension infinie il peut contenir bien plus que les valeurs propres : c'est lui qui gouverne la résolution des équations $Tx - \lambda x = y$ et le comportement des puissances $T^n$.`,
    definitions: [
      {
        term: "Ensemble résolvant, résolvante, spectre",
        statement: String.raw`Soit $E$ un espace de Banach complexe et $T \in \mathcal{L}(E)$ un opérateur borné. L'**ensemble résolvant** de $T$ est
$$\rho(T) = \{\lambda \in \mathbb{C} : T - \lambda I \text{ est bijectif de } E \text{ sur } E\}.$$
Pour $\lambda \in \rho(T)$, l'inverse $R_\lambda(T) = (T - \lambda I)^{-1}$ est automatiquement continu (théorème d'isomorphisme de Banach) : c'est la **résolvante** de $T$ en $\lambda$. Le **spectre** de $T$ est $\sigma(T) = \mathbb{C} \setminus \rho(T)$.`,
      },
      {
        term: "Valeur propre, spectre ponctuel, valeur propre approchée",
        statement: String.raw`$\lambda$ est une **valeur propre** de $T$ si $T - \lambda I$ n'est pas injectif ; l'ensemble $\sigma_p(T)$ des valeurs propres est le **spectre ponctuel**. On a $\sigma_p(T) \subset \sigma(T)$, avec égalité en dimension finie (injectif équivaut alors à bijectif), mais l'inclusion peut être stricte en dimension infinie.

$\lambda$ est une **valeur propre approchée** s'il existe une suite $(x_n)$ de vecteurs de norme $1$ telle que $\|Tx_n - \lambda x_n\| \to 0$. Une valeur propre approchée est dans le spectre : sinon $1 = \|x_n\| \le \|R_\lambda(T)\| \, \|(T - \lambda I)x_n\| \to 0$.`,
      },
      {
        term: "Rayon spectral",
        statement: String.raw`Si $E \neq \{0\}$, le **rayon spectral** de $T$ est
$$r(T) = \sup\{|\lambda| : \lambda \in \sigma(T)\}.$$
C'est le rayon du plus petit disque fermé centré en $0$ qui contient le spectre (lequel est compact et non vide, voir plus bas).`,
      },
    ],
    theorems: [
      {
        name: "Série de Neumann",
        statement: String.raw`Soit $E$ un espace de Banach et $A \in \mathcal{L}(E)$ avec $\|A\| < 1$. Alors $I - A$ est inversible dans $\mathcal{L}(E)$ et
$$(I - A)^{-1} = \sum_{n=0}^{+\infty} A^n, \qquad \|(I - A)^{-1}\| \le \frac{1}{1 - \|A\|}.$$
Conséquence : si $S \in \mathcal{L}(E)$ est inversible et $\|S' - S\| < \frac{1}{\|S^{-1}\|}$, alors $S'$ est inversible. L'ensemble des opérateurs inversibles est un ouvert de $\mathcal{L}(E)$.`,
        proofIdea: String.raw`Comme $\|A^n\| \le \|A\|^n$, la série $\sum A^n$ converge absolument dans $\mathcal{L}(E)$, qui est complet ; sa somme $B$ vérifie $(I - A)B = B(I - A) = \lim_N (I - A^{N+1}) = I$. Pour la conséquence, écrire $S' = S\big(I - S^{-1}(S - S')\big)$ avec $\|S^{-1}(S - S')\| < 1$.`,
      },
      {
        name: "Le spectre est un compact non vide",
        statement: String.raw`Soit $E$ un espace de Banach complexe et $T \in \mathcal{L}(E)$. Alors $\sigma(T)$ est une partie compacte de $\mathbb{C}$, contenue dans le disque fermé $\{\lambda : |\lambda| \le \|T\|\}$. Si de plus $E \neq \{0\}$, alors $\sigma(T) \neq \emptyset$.`,
        proofIdea: String.raw`Si $|\lambda| > \|T\|$, alors $T - \lambda I = -\lambda\big(I - \frac{T}{\lambda}\big)$ est inversible par la série de Neumann : le spectre est borné. $\rho(T)$ est ouvert, comme image réciproque de l'ouvert des inversibles par $\lambda \mapsto T - \lambda I$, continue : le spectre est fermé. Pour la non-vacuité, l'identité $R_\lambda - R_\mu = (\lambda - \mu) R_\lambda R_\mu$ montre que $\lambda \mapsto R_\lambda(T)$ est holomorphe sur $\rho(T)$, et $\|R_\lambda(T)\| \le \frac{1}{|\lambda| - \|T\|} \to 0$ quand $|\lambda| \to +\infty$. Si $\sigma(T)$ était vide, pour toute forme linéaire continue $\varphi$ sur $\mathcal{L}(E)$, la fonction $\lambda \mapsto \varphi(R_\lambda(T))$ serait entière et de limite nulle à l'infini, donc nulle (Liouville) ; par Hahn-Banach, $R_\lambda(T) = 0$, ce qui est absurde pour un inverse dans $E \neq \{0\}$.`,
      },
      {
        name: "Formule du rayon spectral",
        statement: String.raw`Soit $E \neq \{0\}$ un espace de Banach complexe et $T \in \mathcal{L}(E)$. La suite $\big(\|T^n\|^{1/n}\big)_{n \ge 1}$ converge et
$$r(T) = \lim_{n \to +\infty} \|T^n\|^{1/n} = \inf_{n \ge 1} \|T^n\|^{1/n}.$$
En particulier $r(T) \le \|T\|$, et l'inégalité peut être stricte.`,
        proofIdea: String.raw`Si $|\lambda|^n > \|T^n\|$, alors $T^n - \lambda^n I$ est inversible (Neumann) ; or $T^n - \lambda^n I = (T - \lambda I)Q(T)$ où $Q(T) = \sum_{k=0}^{n-1} \lambda^{n-1-k} T^k$ commute avec $T - \lambda I$, donc $T - \lambda I$ est inversible. D'où $r(T) \le \inf_n \|T^n\|^{1/n}$. Inversement, pour $|\lambda| > \|T\|$ on a $R_\lambda(T) = -\sum_{n \ge 0} \frac{T^n}{\lambda^{n+1}}$ ; la résolvante étant holomorphe sur $\{|\lambda| > r(T)\}$, l'unicité du développement de Laurent montre que, pour toute forme linéaire continue $\varphi$ sur $\mathcal{L}(E)$, la série $\sum \frac{\varphi(T^n)}{\lambda^{n+1}}$ converge dès que $|\lambda| > r(T)$. Ses termes sont donc bornés pour chaque $\varphi$, et Banach-Steinhaus donne $\sup_n \frac{\|T^n\|}{|\lambda|^{n+1}} < +\infty$, d'où $\limsup \|T^n\|^{1/n} \le |\lambda|$, puis $\limsup \|T^n\|^{1/n} \le r(T)$.`,
      },
      {
        name: "Spectre d'un polynôme en $T$, spectre de l'inverse",
        statement: String.raw`Soit $E$ un espace de Banach complexe, $T \in \mathcal{L}(E)$ et $P \in \mathbb{C}[X]$ non constant. Alors
$$\sigma(P(T)) = P(\sigma(T)) = \{P(\lambda) : \lambda \in \sigma(T)\}.$$
En particulier, si $P(T) = 0$, tout élément du spectre de $T$ est une racine de $P$. Si $T$ est inversible, alors $0 \notin \sigma(T)$ et $\sigma(T^{-1}) = \{\lambda^{-1} : \lambda \in \sigma(T)\}$.`,
        proofIdea: String.raw`Fixons $\mu \in \mathbb{C}$ et factorisons $P(X) - \mu = c \prod_{i=1}^{d} (X - \lambda_i)$ avec $c \neq 0$, de sorte que $P(T) - \mu I = c \prod_i (T - \lambda_i I)$. Un produit d'opérateurs qui commutent deux à deux est inversible si et seulement si chaque facteur l'est. Donc $\mu \in \sigma(P(T))$ si et seulement si l'une des racines $\lambda_i$ de $P - \mu$ est dans $\sigma(T)$, c'est-à-dire $\mu \in P(\sigma(T))$. Pour l'inverse, si $\lambda \neq 0$ : $T^{-1} - \lambda^{-1} I = -\lambda^{-1} T^{-1}(T - \lambda I)$.`,
      },
      {
        name: "Critère d'inversibilité",
        statement: String.raw`Soit $E$ un espace de Banach, $T \in \mathcal{L}(E)$ et $\lambda$ un scalaire. Alors $\lambda \notin \sigma(T)$ si et seulement si les deux conditions suivantes sont réalisées :

- il existe $c > 0$ tel que $\|Tx - \lambda x\| \ge c \|x\|$ pour tout $x \in E$ (autrement dit, $\lambda$ n'est pas valeur propre approchée) ;
- l'image de $T - \lambda I$ est dense dans $E$.`,
        proofIdea: String.raw`Si $T - \lambda I$ est inversible, $c = \|R_\lambda(T)\|^{-1}$ convient et l'image est $E$. Réciproquement, la minoration donne l'injectivité, et montre que l'image est fermée : si $(T - \lambda I)x_n \to y$, la suite $(x_n)$ est de Cauchy car $\|x_n - x_m\| \le \frac{1}{c} \|(T - \lambda I)(x_n - x_m)\|$, elle converge vers un $x$ et $(T - \lambda I)x = y$. Une image fermée et dense est égale à $E$.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Le décalage à droite $S$ sur $\ell^2(\mathbb{N})$, $S(x_0, x_1, \dots) = (0, x_0, x_1, \dots)$, n'a aucune valeur propre, et pourtant $\sigma(S) = \{\lambda \in \mathbb{C} : |\lambda| \le 1\}$.`,
        explanation: String.raw`Si $Sx = \lambda x$, alors $\lambda x_0 = 0$ et $x_{n-1} = \lambda x_n$ pour $n \ge 1$ : pour $\lambda = 0$ on lit $x = 0$ directement, et pour $\lambda \neq 0$ on obtient $x_0 = 0$ puis $x_n = 0$ par récurrence. Donc $\sigma_p(S) = \emptyset$. Comme $\|S\| = 1$, $\sigma(S)$ est dans le disque unité fermé. Soit $|\lambda| < 1$ et $\varphi(x) = \sum_{n \ge 0} \lambda^n x_n$, forme linéaire continue sur $\ell^2$ (Cauchy-Schwarz). Alors $\varphi(Sx - \lambda x) = \sum_{n \ge 1} \lambda^n x_{n-1} - \lambda \sum_{n \ge 0} \lambda^n x_n = 0$ pour tout $x$, alors que $\varphi(e_0) = 1$ : $e_0$ n'est pas dans l'image de $S - \lambda I$, donc $\lambda \in \sigma(S)$. Le spectre contient le disque ouvert et il est fermé : c'est le disque fermé.`,
      },
      {
        statement: String.raw`Sur $E = C([0, 1], \mathbb{C})$ muni de $\|\cdot\|_\infty$, l'opérateur de multiplication $(Mf)(t) = t f(t)$ a pour spectre $\sigma(M) = [0, 1]$, sans aucune valeur propre.`,
        explanation: String.raw`Si $\lambda \notin [0, 1]$, la fonction $t \mapsto \frac{1}{t - \lambda}$ est continue sur $[0, 1]$ et $g \mapsto \frac{g}{t - \lambda}$ est l'inverse de $M - \lambda I$. Si $\lambda \in [0, 1]$, toute fonction de l'image de $M - \lambda I$ s'annule en $\lambda$ : la fonction constante $1$ n'est pas atteinte, donc $\lambda \in \sigma(M)$. Enfin, si $(t - \lambda) f(t) = 0$ pour tout $t$, alors $f$ est nulle hors de $\lambda$, donc partout par continuité : pas de valeur propre.`,
      },
      {
        statement: String.raw`Cas limite $r(T) < \|T\|$ : sur $\mathbb{C}^2$ euclidien, $N = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ vérifie $\|N\| = 1$ et $r(N) = 0$.`,
        explanation: String.raw`$N(x, y) = (y, 0)$, donc $\|N(x, y)\| = |y| \le \|(x, y)\|$ avec égalité pour $(0, 1)$ : $\|N\| = 1$. Mais $N^2 = 0$, donc $\|N^n\|^{1/n} = 0$ pour $n \ge 2$ et $\sigma(N) = \{0\}$. Le rayon spectral ne voit que le comportement asymptotique des puissances, pas la taille de $T$.`,
      },
      {
        statement: String.raw`Le corps $\mathbb{C}$ est indispensable pour la non-vacuité : la rotation $R(x, y) = (-y, x)$ de $\mathbb{R}^2$ n'a aucun $\lambda$ réel dans son spectre.`,
        explanation: String.raw`Pour $\lambda \in \mathbb{R}$, $\det(R - \lambda I) = \lambda^2 + 1 > 0$, donc $R - \lambda I$ est inversible pour tout réel $\lambda$. Vu comme opérateur de $\mathbb{C}^2$, $R$ a pour spectre $\{i, -i\}$. C'est pourquoi la théorie spectrale se fait sur des espaces complexes.`,
      },
    ],
  },
};

export const OPERATOR_SPECTRUM_METHOD: HandwrittenSheet = {
  notion: "operator-spectrum",
  kind: "method",
  content: {
    goal: String.raw`Déterminer le spectre d'un opérateur borné $T$ sur un espace de Banach complexe : ses valeurs propres, les autres points du spectre, et son rayon spectral.`,
    whenToUse: String.raw`L'énoncé demande le spectre ou le rayon spectral d'un opérateur explicite (décalage, multiplication, opérateur intégral, opérateur diagonal), ou demande pour quels $\lambda$ l'équation $Tx - \lambda x = y$ a une unique solution pour tout second membre $y$.`,
    steps: [
      {
        title: "Localiser le spectre",
        detail: String.raw`Calculer ou majorer $\|T\|$ : $\sigma(T) \subset \{|\lambda| \le \|T\|\}$. Mieux, majorer $\|T^n\|$ pour obtenir $r(T) = \lim \|T^n\|^{1/n}$. Si $T$ annule un polynôme $P$ (projecteur, symétrie, nilpotent), le spectre est inclus dans l'ensemble des racines de $P$.`,
      },
      {
        title: "Chercher les valeurs propres",
        detail: String.raw`Résoudre $Tx = \lambda x$ formellement (récurrence sur les coordonnées, équation différentielle, équation fonctionnelle), puis **vérifier que la solution non nulle trouvée appartient à l'espace** : sommabilité, continuité, conditions au bord. C'est cette vérification qui sélectionne les $\lambda$.`,
      },
      {
        title: "Traiter les autres valeurs de $\\lambda$",
        detail: String.raw`Résoudre $(T - \lambda I)x = y$ pour $y$ quelconque. Si l'on trouve une unique solution $x \in E$ pour tout $y \in E$, alors $\lambda \in \rho(T)$ (la continuité de l'inverse est automatique dans un Banach). Sinon, prouver que $\lambda \in \sigma(T)$ par l'un des moyens suivants : exhiber un $y$ non atteint ; trouver une forme linéaire continue non nulle qui s'annule sur l'image de $T - \lambda I$ ; construire des vecteurs $x_n$ de norme $1$ avec $\|Tx_n - \lambda x_n\| \to 0$.`,
      },
      {
        title: "Conclure avec la fermeture",
        detail: String.raw`Le spectre est fermé : il contient l'adhérence de l'ensemble des points déjà trouvés. Comparer avec la localisation de la première étape ; souvent les deux inclusions se rejoignent et l'on évite de traiter le bord à la main.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Croire que le spectre se réduit aux valeurs propres, ou qu'un opérateur injectif est inversible, comme en dimension finie.`,
        counterexample: String.raw`Le décalage à droite $S$ sur $\ell^2(\mathbb{N})$ est injectif (c'est même une isométrie) mais pas surjectif, car $e_0 \notin \operatorname{Im} S$ : $0 \in \sigma(S)$ sans être valeur propre. En fait $\sigma_p(S) = \emptyset$ alors que $\sigma(S)$ est le disque unité fermé.`,
      },
      {
        statement: String.raw`Résoudre $Tx = \lambda x$ formellement et oublier de vérifier que la solution est dans l'espace.`,
        counterexample: String.raw`Pour le décalage à gauche $L(x_0, x_1, \dots) = (x_1, x_2, \dots)$ sur $\ell^2(\mathbb{N})$, l'équation $Lx = \lambda x$ donne $x_n = \lambda^n x_0$ pour tout $\lambda \in \mathbb{C}$. Mais la suite $(\lambda^n)_n$ n'est dans $\ell^2$ que si $|\lambda| < 1$ : $\sigma_p(L)$ est le disque unité ouvert, pas $\mathbb{C}$ tout entier.`,
      },
      {
        statement: String.raw`Confondre le rayon spectral et la norme : on a seulement $r(T) \le \|T\|$.`,
        counterexample: String.raw`$N = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ sur $\mathbb{C}^2$ euclidien : $\|N\| = 1$ mais $N^2 = 0$, donc $r(N) = 0$.`,
      },
    ],
    workedExample: {
      statement: String.raw`Sur $E = C([0, 1], \mathbb{C})$ muni de $\|\cdot\|_\infty$, on considère l'opérateur de Volterra
$$(Vf)(x) = \int_0^x f(t) \, dt.$$
1. Montrer que $\|V^n\| = \frac{1}{n!}$ pour tout $n \in \mathbb{N}$, et en déduire $r(V)$.
2. Déterminer $\sigma(V)$ et $\sigma_p(V)$.`,
      solution: String.raw`$V$ est linéaire, à valeurs dans $E$, et $|Vf(x)| \le x \|f\|_\infty \le \|f\|_\infty$ : $V \in \mathcal{L}(E)$.

**1.** Montrons par récurrence sur $n$ que, pour tout $f \in E$ et tout $x \in [0, 1]$,
$$|(V^n f)(x)| \le \frac{x^n}{n!} \|f\|_\infty.$$
Pour $n = 0$, c'est $|f(x)| \le \|f\|_\infty$. Si l'inégalité est vraie au rang $n$, alors
$$|(V^{n+1} f)(x)| = \left| \int_0^x (V^n f)(t) \, dt \right| \le \int_0^x \frac{t^n}{n!} \|f\|_\infty \, dt = \frac{x^{n+1}}{(n+1)!} \|f\|_\infty.$$
En prenant le sup sur $x \in [0, 1]$ : $\|V^n f\|_\infty \le \frac{1}{n!} \|f\|_\infty$, donc $\|V^n\| \le \frac{1}{n!}$. Pour la fonction constante $f = 1$, de norme $1$, une récurrence immédiate donne $(V^n 1)(x) = \frac{x^n}{n!}$, de norme $\frac{1}{n!}$ : d'où $\|V^n\| = \frac{1}{n!}$.

Par la formule du rayon spectral, $r(V) = \lim (n!)^{-1/n}$. Or $n!$ est minoré par le produit de ses facteurs supérieurs ou égaux à $\frac{n}{2}$, qui sont au moins $\frac{n}{2}$ : $n! \ge \big(\frac{n}{2}\big)^{n/2}$, donc $(n!)^{1/n} \ge \sqrt{n/2} \to +\infty$. Ainsi $r(V) = 0$.

**2.** Comme $r(V) = 0$, on a $\sigma(V) \subset \{0\}$. De plus $0 \in \sigma(V)$ : toute fonction de l'image de $V$ s'annule en $0$, donc la fonction constante $1$ n'est pas atteinte et $V$ n'est pas surjectif. (On pouvait aussi invoquer la non-vacuité du spectre.) Donc
$$\sigma(V) = \{0\}.$$

$0$ n'est pas valeur propre : si $Vf = 0$, alors en dérivant la fonction $x \mapsto \int_0^x f(t) \, dt$, de classe $C^1$ et de dérivée $f$, on obtient $f = 0$. Donc $V$ est injectif et $\sigma_p(V) = \emptyset$.

**Bilan.** $V$ est non nul, n'est pas nilpotent ($\|V^n\| = \frac{1}{n!} \neq 0$), son spectre est réduit à $\{0\}$ et ne contient aucune valeur propre. Pour tout $\lambda \neq 0$ et tout $g \in E$, l'équation $Vf - \lambda f = g$ a donc une unique solution, donnée par la série de Neumann $f = -\sum_{n \ge 0} \frac{V^n g}{\lambda^{n+1}}$, qui converge normalement puisque $\sum \frac{1}{n! \, |\lambda|^{n+1}} < +\infty$.`,
    },
  },
};
