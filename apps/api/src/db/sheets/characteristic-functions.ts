import type { HandwrittenSheet } from "./define.ts";

export const CHARACTERISTIC_FUNCTIONS_COURSE: HandwrittenSheet = {
  notion: "characteristic-functions",
  kind: "course",
  content: {
    intro: String.raw`La fonction caractéristique d'une variable aléatoire est la transformée de Fourier de sa loi : elle existe toujours, elle détermine la loi, et elle transforme une somme de variables indépendantes en un produit. C'est l'outil de référence pour identifier la loi d'une somme, calculer des moments et étudier la convergence en loi.`,
    definitions: [
      {
        term: "Fonction caractéristique d'une variable aléatoire réelle",
        statement: String.raw`Soit $X$ une variable aléatoire réelle, de loi $\mathbb{P}_X$. Sa **fonction caractéristique** est la fonction $\varphi_X : \mathbb{R} \to \mathbb{C}$ définie par
$$\varphi_X(t) = \mathbb{E}\big[e^{itX}\big] = \int_{\mathbb{R}} e^{itx}\, d\mathbb{P}_X(x).$$

Elle est définie pour tout $t$, sans aucune hypothèse d'intégrabilité, puisque $|e^{itX}| = 1$. Elle ne dépend que de la loi de $X$.`,
      },
      {
        term: "Cas discret, cas à densité",
        statement: String.raw`Si $X$ est à valeurs dans une partie dénombrable $D$, alors $\varphi_X(t) = \sum_{x \in D} e^{itx}\, \mathbb{P}(X = x)$. Si $X$ a une densité $f$, alors
$$\varphi_X(t) = \int_{\mathbb{R}} e^{itx} f(x)\, dx = \hat{f}(-t),$$
avec la convention $\hat{f}(\xi) = \int_{\mathbb{R}} f(x)\, e^{-ix\xi}\, dx$ pour la transformée de Fourier.`,
      },
      {
        term: "Fonction caractéristique d'un vecteur aléatoire",
        statement: String.raw`Si $X = (X_1, \dots, X_d)$ est un vecteur aléatoire de $\mathbb{R}^d$, sa fonction caractéristique est définie sur $\mathbb{R}^d$ par
$$\varphi_X(t) = \mathbb{E}\big[e^{i \langle t, X \rangle}\big], \qquad \langle t, X \rangle = t_1 X_1 + \dots + t_d X_d.$$

Ainsi $\varphi_X(t) = \varphi_{\langle t, X \rangle}(1)$ : connaître $\varphi_X$, c'est connaître les fonctions caractéristiques de toutes les combinaisons linéaires des coordonnées.`,
      },
    ],
    theorems: [
      {
        name: "Propriétés élémentaires",
        statement: String.raw`Soit $X$ une variable aléatoire réelle. Alors $\varphi_X(0) = 1$, $|\varphi_X(t)| \le 1$ et $\varphi_X(-t) = \overline{\varphi_X(t)}$ pour tout $t$, et $\varphi_X$ est **uniformément continue** sur $\mathbb{R}$. Pour $a, b$ réels,
$$\varphi_{aX + b}(t) = e^{itb}\, \varphi_X(at).$$`,
        proofIdea: String.raw`Les trois premières propriétés viennent de $|e^{itX}| = 1$ et de $\overline{e^{itX}} = e^{-itX}$. Pour la continuité uniforme : $|\varphi_X(t + h) - \varphi_X(t)| \le \mathbb{E}\big[|e^{ihX} - 1|\big]$, majorant qui ne dépend pas de $t$ et qui tend vers $0$ quand $h \to 0$ par convergence dominée (l'intégrande tend vers $0$ et est majoré par $2$).`,
      },
      {
        name: "Injectivité et formule d'inversion",
        statement: String.raw`Deux vecteurs aléatoires de $\mathbb{R}^d$ qui ont la même fonction caractéristique ont la même loi.

De plus, si $X$ est une variable aléatoire réelle telle que $\varphi_X \in L^1(\mathbb{R})$, alors $X$ a une densité continue et bornée, donnée par
$$f(x) = \frac{1}{2\pi} \int_{\mathbb{R}} e^{-itx}\, \varphi_X(t)\, dt.$$`,
        proofIdea: String.raw`On régularise par une gaussienne. Soit $G$ de loi $\mathcal{N}(0, 1)$ indépendante de $X$ et $\sigma > 0$. La variable $X + \sigma G$ a pour densité $f_\sigma(x) = \mathbb{E}[g_\sigma(x - X)]$, où $g_\sigma$ est la densité de $\sigma G$. En écrivant $g_\sigma(y) = \frac{1}{2\pi} \int e^{-ity} e^{-\sigma^2 t^2 / 2}\, dt$ et en appliquant Fubini, on obtient
$$f_\sigma(x) = \frac{1}{2\pi} \int_{\mathbb{R}} e^{-itx}\, \varphi_X(t)\, e^{-\sigma^2 t^2 / 2}\, dt,$$
qui ne dépend que de $\varphi_X$. Or $X + \sigma G \to X$ presque sûrement quand $\sigma \to 0$, donc $\mathbb{E}[h(X)] = \lim_{\sigma \to 0} \int h f_\sigma$ pour toute $h$ continue bornée : la loi de $X$ est déterminée par $\varphi_X$. Si $\varphi_X$ est intégrable, la convergence dominée donne $f_\sigma \to f$ uniformément, d'où $\mathbb{E}[h(X)] = \int h f$ pour $h$ continue à support compact. La preuve est la même dans $\mathbb{R}^d$.`,
      },
      {
        name: "Somme et indépendance",
        statement: String.raw`Si $X$ et $Y$ sont des variables aléatoires réelles **indépendantes**, alors $\varphi_{X + Y} = \varphi_X\, \varphi_Y$.

Des variables aléatoires réelles $X_1, \dots, X_n$ sont indépendantes si et seulement si, pour tout $(t_1, \dots, t_n) \in \mathbb{R}^n$,
$$\varphi_{(X_1, \dots, X_n)}(t_1, \dots, t_n) = \varphi_{X_1}(t_1) \cdots \varphi_{X_n}(t_n).$$`,
        proofIdea: String.raw`Si $X$ et $Y$ sont indépendantes, $e^{itX}$ et $e^{itY}$ sont indépendantes et bornées, donc l'espérance du produit est le produit des espérances ; même calcul pour le sens direct du critère. Réciproquement, le membre de droite est la fonction caractéristique de la loi produit $\mathbb{P}_{X_1} \otimes \dots \otimes \mathbb{P}_{X_n}$ (Fubini) : par injectivité, la loi du vecteur $(X_1, \dots, X_n)$ est cette loi produit, ce qui est la définition de l'indépendance.`,
      },
      {
        name: "Fonction caractéristique et moments",
        statement: String.raw`Soit $n \ge 1$. Si $\mathbb{E}[|X|^n] < +\infty$, alors $\varphi_X$ est de classe $C^n$ sur $\mathbb{R}$ et, pour $0 \le k \le n$,
$$\varphi_X^{(k)}(t) = i^k\, \mathbb{E}\big[X^k e^{itX}\big], \qquad \text{en particulier} \quad \varphi_X^{(k)}(0) = i^k\, \mathbb{E}[X^k].$$
On a donc, quand $t \to 0$,
$$\varphi_X(t) = \sum_{k = 0}^{n} \frac{(it)^k}{k!}\, \mathbb{E}[X^k] + o(t^n).$$

Réciproque partielle : si $\varphi_X$ est deux fois dérivable en $0$, alors $\mathbb{E}[X^2] < +\infty$.`,
        proofIdea: String.raw`Dérivation sous l'espérance : la dérivée $k$-ième de $t \mapsto e^{itX}$ est $(iX)^k e^{itX}$, dominée par $|X|^k$, intégrable pour $k \le n$. Le développement limité est la formule de Taylor-Young. Pour la réciproque, $\frac{2 - \varphi_X(h) - \varphi_X(-h)}{h^2} = \mathbb{E}\Big[\frac{2(1 - \cos(hX))}{h^2}\Big]$ tend vers $-\varphi_X''(0)$ quand $h \to 0$ ; l'intégrande est positif et tend vers $X^2$, donc le lemme de Fatou donne $\mathbb{E}[X^2] \le -\varphi_X''(0)$.`,
      },
      {
        name: "Théorème de Lévy",
        statement: String.raw`Soit $(X_n)$ une suite de variables aléatoires réelles et $X$ une variable aléatoire réelle. Alors $X_n$ converge en loi vers $X$ si et seulement si $\varphi_{X_n}(t) \to \varphi_X(t)$ pour tout $t \in \mathbb{R}$.`,
        proofIdea: String.raw`Sens direct : $x \mapsto e^{itx}$ est continue et bornée. Réciproque : avec les notations de la preuve d'injectivité, la densité de $X_n + \sigma G$ converge en tout point vers celle de $X + \sigma G$ (convergence dominée par $e^{-\sigma^2 t^2 / 2}$), donc dans $L^1$ par le lemme de Scheffé, et $\mathbb{E}[h(X_n + \sigma G)] \to \mathbb{E}[h(X + \sigma G)]$ pour $h$ bornée. Si de plus $h$ est $L$-lipschitzienne, $|\mathbb{E}[h(X_n + \sigma G)] - \mathbb{E}[h(X_n)]| \le L \sigma\, \mathbb{E}[|G|]$, uniformément en $n$ : on conclut en faisant tendre $n$ vers l'infini puis $\sigma$ vers $0$, les fonctions lipschitziennes bornées suffisant à tester la convergence en loi.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Fonctions caractéristiques des lois usuelles.`,
        explanation: String.raw`Par calcul direct d'une somme ou d'une intégrale :

- Bernoulli $\mathcal{B}(p)$ : $1 - p + p e^{it}$ ; binomiale $\mathcal{B}(n, p)$ : $(1 - p + p e^{it})^n$ (somme de $n$ Bernoulli indépendantes) ;
- Poisson $\mathcal{P}(\lambda)$ : $\sum_{k \ge 0} e^{itk} e^{-\lambda} \frac{\lambda^k}{k!} = \exp\big(\lambda (e^{it} - 1)\big)$ ;
- uniforme sur $[-a, a]$ : $\frac{\sin(at)}{at}$ pour $t \neq 0$ ;
- exponentielle $\mathcal{E}(\lambda)$ : $\int_0^{+\infty} \lambda e^{(it - \lambda) x}\, dx = \frac{\lambda}{\lambda - it}$ ;
- normale $\mathcal{N}(m, \sigma^2)$ : $\exp\big(itm - \frac{\sigma^2 t^2}{2}\big)$.

Pour $\mathcal{N}(0, 1)$, on dérive sous l'intégrale puis on intègre par parties : $\varphi'(t) = -t\, \varphi(t)$ et $\varphi(0) = 1$, d'où $\varphi(t) = e^{-t^2 / 2}$ ; le cas général s'en déduit par $X = m + \sigma G$.`,
      },
      {
        statement: String.raw`Stabilité : si $X \sim \mathcal{P}(\lambda)$ et $Y \sim \mathcal{P}(\mu)$ sont indépendantes, alors $X + Y \sim \mathcal{P}(\lambda + \mu)$.`,
        explanation: String.raw`$\varphi_{X + Y}(t) = \exp\big(\lambda (e^{it} - 1)\big) \exp\big(\mu (e^{it} - 1)\big) = \exp\big((\lambda + \mu)(e^{it} - 1)\big)$ : on reconnaît la fonction caractéristique de $\mathcal{P}(\lambda + \mu)$ et on conclut par injectivité. De même, la somme de deux variables indépendantes de lois $\mathcal{N}(m_1, \sigma_1^2)$ et $\mathcal{N}(m_2, \sigma_2^2)$ suit la loi $\mathcal{N}(m_1 + m_2, \sigma_1^2 + \sigma_2^2)$.`,
      },
      {
        statement: String.raw`Cas limite : la loi de Cauchy, de densité $\frac{1}{\pi (1 + x^2)}$, a pour fonction caractéristique $\varphi(t) = e^{-|t|}$.`,
        explanation: String.raw`La loi de Laplace, de densité $\frac{1}{2} e^{-|x|}$, a pour fonction caractéristique $\frac{1}{1 + t^2}$, qui est intégrable : la formule d'inversion donne $\frac{1}{2} e^{-|x|} = \frac{1}{2\pi} \int \frac{e^{-itx}}{1 + t^2}\, dt$, ce qui est le résultat annoncé après échange des rôles de $x$ et $t$ (et parité). Cette fonction n'est pas dérivable en $0$ : cohérent avec le fait qu'une variable de Cauchy n'est pas intégrable. Conséquence : si $X_1, \dots, X_n$ sont indépendantes de loi de Cauchy, $\varphi_{(X_1 + \dots + X_n)/n}(t) = \big(e^{-|t|/n}\big)^n = e^{-|t|}$ ; la moyenne empirique a la même loi que $X_1$ et ne se concentre pas.`,
      },
      {
        statement: String.raw`Contre-exemple : $\varphi_{X + Y} = \varphi_X\, \varphi_Y$ n'entraîne pas l'indépendance de $X$ et $Y$.`,
        explanation: String.raw`Soit $X$ de loi de Cauchy et $Y = X$. Alors $\varphi_{X + Y}(t) = \varphi_X(2t) = e^{-2|t|} = \varphi_X(t)\, \varphi_Y(t)$, alors que $X$ et $Y$ ne sont pas indépendantes ($X$ n'est pas presque sûrement constante). Le critère d'indépendance porte sur la fonction caractéristique du **couple**, en tout $(s, t)$, et pas seulement sur la diagonale $s = t$ : ici $\varphi_{(X, Y)}(s, t) = e^{-|s + t|}$, qui diffère de $e^{-|s| - |t|}$ en $(1, -1)$.`,
      },
    ],
  },
};

export const CHARACTERISTIC_FUNCTIONS_METHOD: HandwrittenSheet = {
  notion: "characteristic-functions",
  kind: "method",
  content: {
    goal: String.raw`Calculer une fonction caractéristique et s'en servir pour identifier une loi (celle d'une somme de variables indépendantes, celle d'une limite), établir une indépendance ou calculer des moments.`,
    whenToUse: String.raw`L'énoncé fait intervenir une somme ou une combinaison linéaire de variables indépendantes, demande de reconnaître une loi sans calculer de produit de convolution, de montrer que des variables sont indépendantes, ou d'établir une convergence en loi.`,
    steps: [
      {
        title: "Calculer la fonction caractéristique",
        detail: String.raw`Par le théorème de transfert : une série si la loi est discrète, une intégrale $\int e^{itx} f(x)\, dx$ si elle a une densité. Avant tout calcul, se ramener à une loi connue par $\varphi_{aX + b}(t) = e^{itb} \varphi_X(at)$ (centrer, réduire).`,
      },
      {
        title: "Exploiter l'indépendance",
        detail: String.raw`Pour des variables indépendantes, $\varphi_{X_1 + \dots + X_n} = \varphi_{X_1} \cdots \varphi_{X_n}$, et $\varphi^n$ si elles ont de plus la même loi. Pour une combinaison linéaire, $\varphi_{aX + bY}(t) = \varphi_X(at)\, \varphi_Y(bt)$. Toujours citer l'indépendance à cet endroit.`,
      },
      {
        title: "Identifier la loi",
        detail: String.raw`Reconnaître la fonction caractéristique d'une loi usuelle et conclure par **injectivité**. Si l'on ne reconnaît rien mais que $\varphi$ est intégrable, la formule d'inversion donne la densité.`,
      },
      {
        title: "Lire les moments en zéro",
        detail: String.raw`Si $\mathbb{E}[|X|^n] < +\infty$, alors $\mathbb{E}[X^k] = i^{-k} \varphi_X^{(k)}(0)$ pour $k \le n$, et le développement limité de $\varphi_X$ en $0$ à l'ordre $n$ a pour coefficients les $\frac{i^k}{k!} \mathbb{E}[X^k]$. Dans l'autre sens, on connaît en général les moments et l'on en tire le développement limité, par exemple $\varphi_X(t) = 1 - \frac{t^2}{2} + o(t^2)$ pour $X$ centrée réduite.`,
      },
      {
        title: "Passer à la limite",
        detail: String.raw`Pour une convergence en loi, fixer $t$ et calculer la limite de $\varphi_{X_n}(t)$, souvent à l'aide du développement limité précédent ; si la limite est la fonction caractéristique d'une loi $\mu$, le théorème de Lévy donne la convergence en loi vers $\mu$. Pour comparer deux puissances de nombres complexes de module au plus $1$, utiliser $|a^n - b^n| \le n\, |a - b|$ plutôt qu'un logarithme complexe.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Déduire l'indépendance de $X$ et $Y$ de la seule égalité $\varphi_{X + Y} = \varphi_X\, \varphi_Y$.`,
        counterexample: String.raw`$X$ de loi de Cauchy et $Y = X$ : $\varphi_{X + Y}(t) = e^{-2|t|} = \varphi_X(t)\, \varphi_Y(t)$, sans indépendance. Il faut l'égalité $\varphi_{(X, Y)}(s, t) = \varphi_X(s)\, \varphi_Y(t)$ pour tout $(s, t)$.`,
      },
      {
        statement: String.raw`Écrire $\mathbb{E}[X] = -i\, \varphi_X'(0)$, ou « $\mathbb{E}[X] = 0$ par symétrie », sans avoir vérifié que $X$ est intégrable.`,
        counterexample: String.raw`La loi de Cauchy est symétrique, mais n'a pas d'espérance : $\int \frac{|x|}{\pi (1 + x^2)}\, dx = +\infty$, et $\varphi(t) = e^{-|t|}$ n'est pas dérivable en $0$.`,
      },
      {
        statement: String.raw`Croire qu'une limite simple de fonctions caractéristiques est toujours une fonction caractéristique.`,
        counterexample: String.raw`Si $X_n \sim \mathcal{N}(0, n)$, alors $\varphi_{X_n}(t) = e^{-n t^2 / 2}$ tend vers $1$ si $t = 0$ et vers $0$ sinon. La limite n'est pas continue en $0$ : ce n'est pas une fonction caractéristique, et $(X_n)$ ne converge pas en loi (la masse part à l'infini : $\mathbb{P}(|X_n| \le A) \to 0$ pour tout $A$).`,
      },
      {
        statement: String.raw`Traiter $e^{itx}$ comme une exponentielle réelle : un « changement de variable complexe » dans $\int e^{itx} e^{-x^2 / 2}\, dx$ ou un logarithme de $\varphi(t)$ demandent une justification. On passe par une équation différentielle en $t$, ou par des inégalités sur les modules.`,
      },
    ],
    workedExample: {
      statement: String.raw`Soient $X$ et $Y$ deux variables aléatoires réelles indépendantes et de même loi, avec $\mathbb{E}[X] = 0$ et $\mathbb{E}[X^2] = 1$. On suppose que $\frac{X + Y}{\sqrt{2}}$ a la même loi que $X$. Montrer que $X$ suit la loi $\mathcal{N}(0, 1)$.`,
      solution: String.raw`Notons $\varphi = \varphi_X = \varphi_Y$.

**Une équation fonctionnelle.** Par indépendance, pour tout $t \in \mathbb{R}$,
$$\varphi_{(X + Y)/\sqrt{2}}(t) = \varphi_X\Big(\frac{t}{\sqrt{2}}\Big)\, \varphi_Y\Big(\frac{t}{\sqrt{2}}\Big) = \varphi\Big(\frac{t}{\sqrt{2}}\Big)^2.$$
Comme $\frac{X + Y}{\sqrt{2}}$ a la même loi que $X$, on a donc $\varphi(t) = \varphi\big(\frac{t}{\sqrt{2}}\big)^2$ pour tout $t$. Par récurrence sur $k \ge 0$, en appliquant cette relation au point $t / 2^{k/2}$, on obtient
$$\varphi(t) = \varphi\Big(\frac{t}{\sqrt{n}}\Big)^{n} \qquad \text{pour } n = 2^k.$$

**Développement limité.** $X$ a un moment d'ordre $2$, avec $\mathbb{E}[X] = 0$ et $\mathbb{E}[X^2] = 1$ : $\varphi$ est de classe $C^2$ et $\varphi(s) = 1 - \frac{s^2}{2} + o(s^2)$ quand $s \to 0$. Fixons $t \in \mathbb{R}$ et posons, pour $n = 2^k$,
$$a_n = \varphi\Big(\frac{t}{\sqrt{n}}\Big) = 1 - \frac{t^2}{2n} + o\Big(\frac{1}{n}\Big), \qquad b_n = e^{-t^2/(2n)} = 1 - \frac{t^2}{2n} + o\Big(\frac{1}{n}\Big).$$
Ainsi $a_n - b_n = o\big(\frac{1}{n}\big)$ quand $k \to +\infty$.

**Passage à la limite.** Pour $a, b$ complexes de module au plus $1$, $a^n - b^n = (a - b) \sum_{j = 0}^{n - 1} a^j b^{n - 1 - j}$, donc $|a^n - b^n| \le n\, |a - b|$. Ici $|a_n| \le 1$ (fonction caractéristique) et $0 < b_n \le 1$, avec $a_n^n = \varphi(t)$ et $b_n^n = e^{-t^2/2}$. Donc
$$\big|\varphi(t) - e^{-t^2/2}\big| \le n\, |a_n - b_n| \xrightarrow[k \to +\infty]{} 0.$$
Le membre de gauche ne dépend pas de $k$ : $\varphi(t) = e^{-t^2/2}$.

**Conclusion.** $\varphi_X$ est la fonction caractéristique de la loi $\mathcal{N}(0, 1)$ ; par injectivité, $X \sim \mathcal{N}(0, 1)$. Réciproquement, cette loi vérifie bien l'hypothèse, puisque $e^{-t^2/4} \cdot e^{-t^2/4} = e^{-t^2/2}$.`,
    },
  },
};
