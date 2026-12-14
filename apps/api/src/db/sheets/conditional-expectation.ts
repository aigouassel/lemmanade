import type { HandwrittenSheet } from "./define.ts";

export const CONDITIONAL_EXPECTATION_COURSE: HandwrittenSheet = {
  notion: "conditional-expectation",
  kind: "course",
  content: {
    intro: String.raw`L'espérance conditionnelle $\mathbb{E}[X \mid \mathcal{G}]$ est la meilleure approximation de $X$ par une variable qui ne dépend que de l'information contenue dans la sous-tribu $\mathcal{G}$. C'est l'outil de base des martingales et des chaînes de Markov, et, dans $L^2$, c'est simplement une projection orthogonale.`,
    definitions: [
      {
        term: "Espérance conditionnelle sachant une sous-tribu",
        statement: String.raw`Soit $(\Omega, \mathcal{F}, \mathbb{P})$ un espace probabilisé, $\mathcal{G} \subset \mathcal{F}$ une sous-tribu et $X$ une variable aléatoire réelle intégrable. On appelle **espérance conditionnelle de $X$ sachant $\mathcal{G}$** toute variable aléatoire $Z$ telle que :

1. $Z$ est $\mathcal{G}$-mesurable et intégrable ;
2. pour tout $A \in \mathcal{G}$, $\mathbb{E}[Z \mathbf{1}_A] = \mathbb{E}[X \mathbf{1}_A]$.

Une telle variable existe et elle est unique à égalité presque sûre près : on la note $\mathbb{E}[X \mid \mathcal{G}]$. Toute égalité qui la fait intervenir s'entend presque sûrement.`,
      },
      {
        term: "Espérance conditionnelle sachant une variable aléatoire",
        statement: String.raw`Si $Y$ est une variable aléatoire à valeurs dans un espace mesurable $(E, \mathcal{E})$, on pose $\mathbb{E}[X \mid Y] = \mathbb{E}[X \mid \sigma(Y)]$. Comme elle est $\sigma(Y)$-mesurable, il existe une fonction mesurable $\varphi : E \to \mathbb{R}$ telle que $\mathbb{E}[X \mid Y] = \varphi(Y)$ (lemme de Doob-Dynkin). La fonction $\varphi$ est unique à égalité $\mathbb{P}_Y$-presque partout près ; on note $\varphi(y) = \mathbb{E}[X \mid Y = y]$.`,
      },
      {
        term: "Probabilité conditionnelle sachant une sous-tribu",
        statement: String.raw`Pour $B \in \mathcal{F}$, on pose $\mathbb{P}(B \mid \mathcal{G}) = \mathbb{E}[\mathbf{1}_B \mid \mathcal{G}]$. C'est une variable aléatoire $\mathcal{G}$-mesurable, à valeurs dans $[0, 1]$ presque sûrement, et non un nombre.`,
      },
    ],
    theorems: [
      {
        name: "Existence et unicité",
        statement: String.raw`Pour toute variable aléatoire réelle intégrable $X$ et toute sous-tribu $\mathcal{G}$ de $\mathcal{F}$, il existe une variable $Z$ qui est $\mathcal{G}$-mesurable, intégrable, et vérifie $\mathbb{E}[Z \mathbf{1}_A] = \mathbb{E}[X \mathbf{1}_A]$ pour tout $A \in \mathcal{G}$. Si $Z$ et $Z'$ conviennent, alors $Z = Z'$ presque sûrement.`,
        proofIdea: String.raw`Unicité : $A = \{Z > Z'\}$ est dans $\mathcal{G}$ et $\mathbb{E}[(Z - Z') \mathbf{1}_A] = 0$ avec $(Z - Z') \mathbf{1}_A \ge 0$, donc $\mathbb{P}(A) = 0$ ; de même en échangeant les rôles. Existence : si $X \in L^2$, on prend la projection orthogonale de $X$ sur $L^2(\Omega, \mathcal{G}, \mathbb{P})$, sous-espace fermé de $L^2(\Omega, \mathcal{F}, \mathbb{P})$ car complet ; l'orthogonalité de $X - Z$ aux $\mathbf{1}_A$, $A \in \mathcal{G}$, est exactement la propriété voulue, et elle montre que $X \ge 0$ entraîne $Z \ge 0$ (tester $A = \{Z < 0\}$). Si $X \ge 0$ est intégrable, les projections $Z_n$ des $\min(X, n)$ forment donc une suite croissante, et la convergence monotone montre que leur limite convient. Cas général : $X = X^+ - X^-$.`,
      },
      {
        name: "Règles de calcul",
        statement: String.raw`Soient $X, X'$ intégrables et $\mathcal{G}$ une sous-tribu de $\mathcal{F}$. Presque sûrement :

- **linéarité et positivité** : $\mathbb{E}[aX + bX' \mid \mathcal{G}] = a\,\mathbb{E}[X \mid \mathcal{G}] + b\,\mathbb{E}[X' \mid \mathcal{G}]$, et $X \le X'$ p.s. entraîne $\mathbb{E}[X \mid \mathcal{G}] \le \mathbb{E}[X' \mid \mathcal{G}]$ ;
- **espérance** : $\mathbb{E}\big[\mathbb{E}[X \mid \mathcal{G}]\big] = \mathbb{E}[X]$ ;
- **ce qui est connu sort** : si $Z$ est $\mathcal{G}$-mesurable et $ZX$ intégrable, $\mathbb{E}[ZX \mid \mathcal{G}] = Z\,\mathbb{E}[X \mid \mathcal{G}]$ ; en particulier $\mathbb{E}[X \mid \mathcal{G}] = X$ si $X$ est $\mathcal{G}$-mesurable ;
- **conditionnements emboîtés** : si $\mathcal{H} \subset \mathcal{G}$ sont deux sous-tribus, $\mathbb{E}\big[\mathbb{E}[X \mid \mathcal{G}] \mid \mathcal{H}\big] = \mathbb{E}[X \mid \mathcal{H}]$ ;
- **indépendance** : si $X$ est indépendante de $\mathcal{G}$, $\mathbb{E}[X \mid \mathcal{G}] = \mathbb{E}[X]$.`,
        proofIdea: String.raw`Chaque fois, on vérifie que le membre de droite est $\mathcal{G}$-mesurable (ou $\mathcal{H}$-mesurable), intégrable, et satisfait la propriété caractéristique, puis on conclut par unicité. Pour les tribus emboîtées, un $A \in \mathcal{H}$ est aussi dans $\mathcal{G}$, donc $\mathbb{E}\big[\mathbb{E}[X \mid \mathcal{G}] \mathbf{1}_A\big] = \mathbb{E}[X \mathbf{1}_A]$. Pour l'indépendance, $\mathbb{E}[X \mathbf{1}_A] = \mathbb{E}[X]\,\mathbb{P}(A)$. Pour sortir $Z$ : c'est la définition si $Z = \mathbf{1}_B$ avec $B \in \mathcal{G}$ (car $A \cap B \in \mathcal{G}$), puis on passe aux fonctions étagées par linéarité, à $Z \ge 0$ et $X \ge 0$ par convergence monotone, et au cas général en séparant parties positives et négatives.`,
      },
      {
        name: "Inégalité de Jensen conditionnelle",
        statement: String.raw`Soit $\varphi : \mathbb{R} \to \mathbb{R}$ convexe et $X$ une variable aléatoire réelle telle que $X$ et $\varphi(X)$ soient intégrables. Alors, presque sûrement,
$$\varphi\big(\mathbb{E}[X \mid \mathcal{G}]\big) \le \mathbb{E}[\varphi(X) \mid \mathcal{G}].$$

En particulier, pour $p \in [1, +\infty[$ et $X \in L^p$, $\big|\mathbb{E}[X \mid \mathcal{G}]\big|^p \le \mathbb{E}\big[|X|^p \mid \mathcal{G}\big]$, donc $\big\|\mathbb{E}[X \mid \mathcal{G}]\big\|_p \le \|X\|_p$ : l'espérance conditionnelle est une contraction de $L^p$.`,
        proofIdea: String.raw`Une fonction convexe sur $\mathbb{R}$ est la borne supérieure d'une famille dénombrable de fonctions affines : $\varphi(x) = \sup_n (a_n x + b_n)$. Pour chaque $n$, $a_n X + b_n \le \varphi(X)$ donne, par linéarité et positivité, $a_n \mathbb{E}[X \mid \mathcal{G}] + b_n \le \mathbb{E}[\varphi(X) \mid \mathcal{G}]$ hors d'un ensemble négligeable $N_n$. Hors de la réunion dénombrable des $N_n$, encore négligeable, on prend la borne supérieure sur $n$. La contraction s'obtient en prenant l'espérance.`,
      },
      {
        name: String.raw`Cas $L^2$ : projection orthogonale`,
        statement: String.raw`Si $X \in L^2(\Omega, \mathcal{F}, \mathbb{P})$, alors $\mathbb{E}[X \mid \mathcal{G}]$ est la projection orthogonale de $X$ sur le sous-espace fermé $L^2(\Omega, \mathcal{G}, \mathbb{P})$ : c'est l'unique élément qui minimise $\mathbb{E}\big[(X - Z)^2\big]$ parmi les $Z \in L^2(\Omega, \mathcal{G}, \mathbb{P})$. De plus,
$$\mathbb{E}[X^2] = \mathbb{E}\big[\mathbb{E}[X \mid \mathcal{G}]^2\big] + \mathbb{E}\Big[\big(X - \mathbb{E}[X \mid \mathcal{G}]\big)^2\Big].$$`,
        proofIdea: String.raw`Par Jensen, $\mathbb{E}[X \mid \mathcal{G}]$ est dans $L^2$. Pour $Z \in L^2(\mathcal{G})$, $ZX$ est intégrable et $\mathbb{E}\big[Z (X - \mathbb{E}[X \mid \mathcal{G}])\big] = \mathbb{E}\big[\mathbb{E}[ZX \mid \mathcal{G}] - Z\,\mathbb{E}[X \mid \mathcal{G}]\big] = 0$ en sortant $Z$ : $X - \mathbb{E}[X \mid \mathcal{G}]$ est orthogonal à $L^2(\mathcal{G})$, ce qui caractérise la projection orthogonale. La formule est le théorème de Pythagore.`,
      },
      {
        name: "Conditionnement et indépendance : geler la variable connue",
        statement: String.raw`Soient $X$ et $Y$ deux variables aléatoires à valeurs dans des espaces mesurables $(E, \mathcal{E})$ et $(F, \mathcal{F}')$, avec $X$ **indépendante de $\mathcal{G}$** et $Y$ **$\mathcal{G}$-mesurable**. Soit $f : E \times F \to \mathbb{R}$ mesurable telle que $f(X, Y)$ soit intégrable. Alors
$$\mathbb{E}[f(X, Y) \mid \mathcal{G}] = g(Y) \quad \text{p.s., où } g(y) = \mathbb{E}[f(X, y)],$$
la fonction $g$ étant définie pour $\mathbb{P}_Y$-presque tout $y$. Avec $\mathcal{G} = \sigma(Y)$ : si $X$ et $Y$ sont indépendantes, $\mathbb{E}[f(X, Y) \mid Y] = g(Y)$.`,
        proofIdea: String.raw`Soit $A \in \mathcal{G}$. Le couple $(Y, \mathbf{1}_A)$ est $\mathcal{G}$-mesurable, donc indépendant de $X$ : la loi de $(X, Y, \mathbf{1}_A)$ est le produit $\mathbb{P}_X \otimes \mathbb{P}_{(Y, \mathbf{1}_A)}$. Le théorème de Fubini donne alors
$$\mathbb{E}[f(X, Y) \mathbf{1}_A] = \int \Big( \int f(x, y)\, d\mathbb{P}_X(x) \Big)\, a \; d\mathbb{P}_{(Y, \mathbf{1}_A)}(y, a) = \mathbb{E}[g(Y) \mathbf{1}_A],$$
et il assure que $g$ est définie presque partout, mesurable, avec $g(Y)$ intégrable.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Tribu engendrée par une partition. Soit $(A_n)_{n \in \mathbb{N}}$ une partition mesurable de $\Omega$ avec $\mathbb{P}(A_n) > 0$ pour tout $n$, et $\mathcal{G} = \sigma(A_n,\ n \in \mathbb{N})$. Pour $X$ intégrable,
$$\mathbb{E}[X \mid \mathcal{G}] = \sum_{n \in \mathbb{N}} \frac{\mathbb{E}[X \mathbf{1}_{A_n}]}{\mathbb{P}(A_n)}\, \mathbf{1}_{A_n}.$$`,
        explanation: String.raw`Le membre de droite est constant sur chaque $A_n$, donc $\mathcal{G}$-mesurable, et intégrable car $\sum_n |\mathbb{E}[X \mathbf{1}_{A_n}]| \le \mathbb{E}[|X|]$. Les éléments de $\mathcal{G}$ sont les réunions de $A_n$ : il suffit de tester $A = A_m$, où les deux membres valent $\mathbb{E}[X \mathbf{1}_{A_m}]$, puis de sommer. On retrouve la moyenne de $X$ sur chaque atome. Cas limites : pour $\mathcal{G} = \{\emptyset, \Omega\}$, $\mathbb{E}[X \mid \mathcal{G}] = \mathbb{E}[X]$ ; pour $\mathcal{G} = \mathcal{F}$, $\mathbb{E}[X \mid \mathcal{G}] = X$.`,
      },
      {
        statement: String.raw`Couple à densité. Soit $(X, Y)$ un couple de densité $f$ sur $\mathbb{R}^2$, $f_Y(y) = \int_{\mathbb{R}} f(x, y)\, dx$ la densité de $Y$, et $h$ borélienne telle que $h(X)$ soit intégrable. Alors $\mathbb{E}[h(X) \mid Y] = \varphi(Y)$ avec
$$\varphi(y) = \frac{1}{f_Y(y)} \int_{\mathbb{R}} h(x) f(x, y)\, dx \ \text{ si } 0 < f_Y(y) < +\infty \text{ et si l'intégrale converge absolument}, \qquad \varphi(y) = 0 \text{ sinon}.$$`,
        explanation: String.raw`Par Fubini, $\int |h(x)| f(x, y)\, dx < +\infty$ pour presque tout $y$, et l'ensemble $\{f_Y = 0\}$ est négligeable pour $\mathbb{P}_Y$. Pour $g$ borélienne bornée,
$$\mathbb{E}[\varphi(Y) g(Y)] = \int_{\mathbb{R}} \varphi(y) g(y) f_Y(y)\, dy = \iint_{\mathbb{R}^2} h(x) g(y) f(x, y)\, dx\, dy = \mathbb{E}[h(X) g(Y)].$$
Avec $g = \mathbf{1}_B$, c'est la propriété caractéristique sur $\{Y \in B\}$. Ici $\mathbb{P}(Y = y) = 0$ pour tout $y$ : la formule élémentaire $\mathbb{E}[X \mathbf{1}_{Y = y}] / \mathbb{P}(Y = y)$ n'a aucun sens, et $\varphi$ n'est définie qu'à un ensemble $\mathbb{P}_Y$-négligeable près.`,
      },
      {
        statement: String.raw`Symétrie. Soient $X_1, \dots, X_n$ indépendantes, de même loi, intégrables, et $S_n = X_1 + \dots + X_n$. Alors $\mathbb{E}[X_1 \mid S_n] = \dfrac{S_n}{n}$.`,
        explanation: String.raw`Pour tout $i$, les couples $(X_i, S_n)$ et $(X_1, S_n)$ ont même loi (permuter les coordonnées ne change pas la loi du vecteur), donc $\mathbb{E}[X_i g(S_n)] = \mathbb{E}[X_1 g(S_n)]$ pour toute $g$ borélienne bornée : $\mathbb{E}[X_i \mid S_n] = \mathbb{E}[X_1 \mid S_n]$. En sommant, $n\, \mathbb{E}[X_1 \mid S_n] = \mathbb{E}[S_n \mid S_n] = S_n$. Aucun calcul de loi n'a été nécessaire.`,
      },
      {
        statement: String.raw`Contre-exemple : $\mathbb{E}[X \mid Y] = \mathbb{E}[X]$ n'entraîne pas l'indépendance de $X$ et $Y$.`,
        explanation: String.raw`Soit $Y$ de loi $\mathcal{N}(0, 1)$ et $\varepsilon$ indépendante de $Y$ avec $\mathbb{P}(\varepsilon = 1) = \mathbb{P}(\varepsilon = -1) = \frac{1}{2}$ ; posons $X = \varepsilon Y$. Alors $\mathbb{E}[X \mid Y] = Y\, \mathbb{E}[\varepsilon \mid Y] = Y\, \mathbb{E}[\varepsilon] = 0 = \mathbb{E}[X]$. Pourtant $|X| = |Y|$ : si $X$ et $Y$ étaient indépendantes, $|Y|$ serait indépendante d'elle-même, donc presque sûrement constante, ce qui est faux. Pour des variables de carré intégrable, la condition $\mathbb{E}[X \mid Y] = \mathbb{E}[X]$ est strictement intermédiaire entre l'indépendance et la non-corrélation : elle entraîne $\mathbb{E}[XY] = \mathbb{E}\big[Y\, \mathbb{E}[X \mid Y]\big] = \mathbb{E}[X]\, \mathbb{E}[Y]$, mais la réciproque est fausse, car $Y^2$ et $Y$ sont non corrélées ($\mathbb{E}[Y^3] = 0 = \mathbb{E}[Y^2]\, \mathbb{E}[Y]$) alors que $\mathbb{E}[Y^2 \mid Y] = Y^2$ n'est pas constante.`,
      },
    ],
  },
};

export const CONDITIONAL_EXPECTATION_METHOD: HandwrittenSheet = {
  notion: "conditional-expectation",
  kind: "method",
  content: {
    goal: String.raw`Calculer une espérance conditionnelle $\mathbb{E}[X \mid \mathcal{G}]$ ou $\mathbb{E}[X \mid Y]$, et justifier le résultat : soit par les règles de calcul, soit en proposant un candidat et en vérifiant la propriété caractéristique.`,
    whenToUse: String.raw`L'énoncé demande $\mathbb{E}[X \mid Y]$, une meilleure approximation en moyenne quadratique de $X$ par une fonction de $Y$, ou une propriété de martingale ; plus généralement, dès qu'il faut moyenner une partie de l'aléa en gardant le reste fixé.`,
    steps: [
      {
        title: "Fixer le cadre",
        detail: String.raw`Vérifier que $X$ est intégrable (ou positive). Identifier la tribu : pour $\mathcal{G} = \sigma(Y)$, les variables $\mathcal{G}$-mesurables sont les $\varphi(Y)$ avec $\varphi$ mesurable, et l'on cherche donc une **fonction de $Y$**. Repérer un $\pi$-système simple qui engendre $\mathcal{G}$ : les $\{Y \in B\}$, les atomes d'une partition, les pavés $\{Y_1 \in B_1, \dots, Y_k \in B_k\}$.`,
      },
      {
        title: "Essayer d'abord les règles de calcul",
        detail: String.raw`Décomposer $X$ par linéarité, puis traiter chaque morceau : sortir les facteurs $\mathcal{G}$-mesurables, remplacer par son espérance ce qui est indépendant de $\mathcal{G}$, utiliser $\mathbb{E}[f(X, Y) \mid \mathcal{G}] = g(Y)$ avec $g(y) = \mathbb{E}[f(X, y)]$ quand $X$ est indépendante de $\mathcal{G}$ et $Y$ est $\mathcal{G}$-mesurable, exploiter une symétrie, emboîter les conditionnements.`,
      },
      {
        title: "Sinon, proposer un candidat",
        detail: String.raw`Le candidat $Z = \varphi(Y)$ vient d'un calcul heuristique : moyenne sur les atomes dans le cas discret, $\varphi(y) = \int x \frac{f(x, y)}{f_Y(y)}\, dx$ pour un couple à densité, ou identification de $\varphi$ dans une égalité $\mathbb{E}[X g(Y)] = \int \varphi(y) g(y)\, d\mathbb{P}_Y(y)$ écrite pour $g$ borélienne bornée quelconque.`,
      },
      {
        title: "Vérifier la propriété caractéristique",
        detail: String.raw`Montrer que $Z$ est $\mathcal{G}$-mesurable, intégrable, et que $\mathbb{E}[Z \mathbf{1}_A] = \mathbb{E}[X \mathbf{1}_A]$ pour tout $A$ d'un $\pi$-système engendrant $\mathcal{G}$ et contenant $\Omega$ : l'égalité s'étend à $\mathcal{G}$ par le lemme des classes monotones. Pour $\mathcal{G} = \sigma(Y)$, il revient au même de montrer $\mathbb{E}[Z g(Y)] = \mathbb{E}[X g(Y)]$ pour toute $g$ borélienne bornée. Conclure par unicité.`,
      },
      {
        title: "Contrôler le résultat",
        detail: String.raw`Le résultat doit être une fonction de $Y$ seule, vérifier $\mathbb{E}[Z] = \mathbb{E}[X]$ et, si $X \in L^2$, $\mathbb{E}[Z^2] \le \mathbb{E}[X^2]$. Une erreur de constante se détecte presque toujours ainsi.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Remplacer $Y$ par $y$ et calculer $\mathbb{E}[f(X, y)]$ sans que $X$ et $Y$ soient indépendantes.`,
        counterexample: String.raw`Soit $Y$ de loi $\mathcal{N}(0, 1)$, $X = Y$ et $f(x, y) = xy$. Alors $\mathbb{E}[XY \mid Y] = \mathbb{E}[Y^2 \mid Y] = Y^2$, alors que $g(y) = \mathbb{E}[Xy] = y\, \mathbb{E}[X] = 0$ donnerait $g(Y) = 0$.`,
      },
      {
        statement: String.raw`Écrire $\mathbb{E}[XX' \mid \mathcal{G}] = \mathbb{E}[X \mid \mathcal{G}]\, \mathbb{E}[X' \mid \mathcal{G}]$ : un facteur ne sort que s'il est $\mathcal{G}$-mesurable.`,
        counterexample: String.raw`Avec $\mathcal{G} = \{\emptyset, \Omega\}$ et $X = X'$ de loi $\mathbb{P}(X = 1) = \mathbb{P}(X = -1) = \frac{1}{2}$ : $\mathbb{E}[X^2 \mid \mathcal{G}] = 1$ mais $\mathbb{E}[X \mid \mathcal{G}]^2 = \mathbb{E}[X]^2 = 0$.`,
      },
      {
        statement: String.raw`Vérifier la propriété caractéristique sur une classe d'événements qui engendre $\mathcal{G}$ mais n'est pas stable par intersection finie.`,
        counterexample: String.raw`Sur $\Omega = \{1, 2, 3, 4\}$ muni de la probabilité uniforme, soit $\mathcal{G} = \mathcal{P}(\Omega)$, engendrée par $\mathcal{C} = \{\Omega, \{1, 2\}, \{1, 3\}\}$, et $X = \mathbf{1}_{\{1\}} - \mathbf{1}_{\{2\}} - \mathbf{1}_{\{3\}} + \mathbf{1}_{\{4\}}$. La variable $Z = 0$ vérifie $\mathbb{E}[Z \mathbf{1}_A] = 0 = \mathbb{E}[X \mathbf{1}_A]$ pour tout $A \in \mathcal{C}$, et pourtant $\mathbb{E}[X \mid \mathcal{G}] = X \neq 0$.`,
      },
      {
        statement: String.raw`Traiter $\mathbb{E}[X \mid Y]$ comme un nombre, ou définir $\mathbb{E}[X \mid Y = y]$ par la formule $\mathbb{E}[X \mathbf{1}_{\{Y = y\}}] / \mathbb{P}(Y = y)$ quand $Y$ est à densité : c'est une variable aléatoire, fonction de $Y$, et $\mathbb{P}(Y = y) = 0$ pour tout $y$.`,
      },
    ],
    workedExample: {
      statement: String.raw`Soient $U$ et $V$ deux variables aléatoires indépendantes de loi uniforme sur $[0, 1]$, $M = \max(U, V)$ et $m = \min(U, V)$.

1. Calculer $\mathbb{E}[U \mid M]$.
2. En déduire $\mathbb{E}[m \mid M]$.
3. Calculer l'erreur quadratique $\mathbb{E}\big[(U - \mathbb{E}[U \mid M])^2\big]$ et la comparer à $\operatorname{Var}(U)$.`,
      solution: String.raw`**1.** $U$ est bornée, donc intégrable ; on cherche $\varphi$ borélienne telle que $\mathbb{E}[U g(M)] = \mathbb{E}[\varphi(M) g(M)]$ pour toute $g$ borélienne bornée.

*Loi de $M$.* Pour $t \in [0, 1]$, $\mathbb{P}(M \le t) = \mathbb{P}(U \le t)\, \mathbb{P}(V \le t) = t^2$ : $M$ a pour densité $2t\, \mathbf{1}_{[0, 1]}(t)$.

*Calcul de $\mathbb{E}[U g(M)]$.* Sur $\{V \le U\}$, $M = U$ ; sur $\{U < V\}$, $M = V$. Le couple $(U, V)$ ayant pour densité $\mathbf{1}_{[0, 1]^2}$, le théorème de Fubini donne
$$\mathbb{E}[U g(M)] = \int_0^1 u\, g(u) \Big( \int_0^u dv \Big) du + \int_0^1 g(v) \Big( \int_0^v u\, du \Big) dv = \int_0^1 t^2 g(t)\, dt + \int_0^1 \frac{t^2}{2} g(t)\, dt = \int_0^1 \frac{3t^2}{2}\, g(t)\, dt.$$

*Identification.* D'autre part $\mathbb{E}[\varphi(M) g(M)] = \int_0^1 \varphi(t) g(t)\, 2t\, dt$. Les deux expressions coïncident pour toute $g$ dès que $2t\, \varphi(t) = \frac{3t^2}{2}$, soit $\varphi(t) = \frac{3t}{4}$. La variable $\frac{3}{4} M$ est $\sigma(M)$-mesurable, bornée, et vérifie la propriété caractéristique (prendre $g = \mathbf{1}_B$) : par unicité,
$$\mathbb{E}[U \mid M] = \frac{3}{4} M.$$

Contrôle : $\mathbb{E}[M] = \int_0^1 2t^2\, dt = \frac{2}{3}$, donc $\mathbb{E}\big[\frac{3}{4} M\big] = \frac{1}{2} = \mathbb{E}[U]$. Le résultat se comprend bien : sachant $M = t$, avec probabilité $\frac{1}{2}$ c'est $U$ qui réalise le maximum et vaut $t$, sinon $U$ est uniforme sur $[0, t]$, de moyenne $\frac{t}{2}$ ; d'où $\frac{t}{2} + \frac{t}{4}$.

**2.** Les couples $(U, M)$ et $(V, M)$ ont même loi, car $(U, V)$ et $(V, U)$ ont même loi et $M$ est symétrique : $\mathbb{E}[V \mid M] = \frac{3}{4} M$. Comme $U + V = M + m$ et que $M$ est $\sigma(M)$-mesurable, la linéarité donne
$$\mathbb{E}[m \mid M] = \mathbb{E}[U \mid M] + \mathbb{E}[V \mid M] - M = \frac{3}{2} M - M = \frac{M}{2}.$$

**3.** $U \in L^2$, donc $\mathbb{E}[U \mid M]$ est la projection orthogonale de $U$ sur $L^2(\Omega, \sigma(M), \mathbb{P})$ et le théorème de Pythagore donne
$$\mathbb{E}\big[(U - \tfrac{3}{4} M)^2\big] = \mathbb{E}[U^2] - \frac{9}{16}\, \mathbb{E}[M^2].$$
Or $\mathbb{E}[U^2] = \int_0^1 u^2\, du = \frac{1}{3}$ et $\mathbb{E}[M^2] = \int_0^1 2t^3\, dt = \frac{1}{2}$, d'où
$$\mathbb{E}\big[(U - \tfrac{3}{4} M)^2\big] = \frac{1}{3} - \frac{9}{32} = \frac{32 - 27}{96} = \frac{5}{96}.$$

Par comparaison, $\operatorname{Var}(U) = \frac{1}{3} - \frac{1}{4} = \frac{1}{12} = \frac{8}{96}$ est l'erreur commise par la meilleure constante $\mathbb{E}[U]$. Connaître $M$ réduit donc l'erreur quadratique de $\frac{8}{96}$ à $\frac{5}{96}$, et aucune fonction de $M$ ne fait mieux que $\frac{3}{4} M$.`,
    },
  },
};
