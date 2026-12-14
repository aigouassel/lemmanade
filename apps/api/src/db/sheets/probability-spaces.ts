import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const PROBABILITY_SPACES_COURSE: HandwrittenSheet = {
  notion: "probability-spaces",
  kind: "course",
  content: {
    intro: r`Un espace probabilisé est le modèle mathématique d'une expérience aléatoire : un ensemble d'issues, et une façon d'attribuer à chaque événement un nombre entre $0$ et $1$. Quand les issues sont en nombre fini ou forment une suite, tout se ramène à des poids attribués aux issues, et calculer une probabilité revient à dénombrer ou à sommer une série.`,
    definitions: [
      {
        term: "Univers, événements",
        statement: r`L'**univers** $\Omega$ est l'ensemble des issues de l'expérience. Les **événements** sont les parties de $\Omega$ auxquelles on attribue une probabilité ; ils forment une **tribu** $\mathcal{A}$ : une famille de parties qui contient $\Omega$, stable par passage au complémentaire et par réunion finie ou dénombrable. Dans toute cette fiche, $\Omega$ est fini ou dénombrable et $\mathcal{A} = \mathcal{P}(\Omega)$ : toute partie est un événement.

Vocabulaire : $\overline{A} = \Omega \setminus A$ est l'événement contraire de $A$ ; $A \cap B$ se lit « $A$ et $B$ », $A \cup B$ se lit « $A$ ou $B$ » ; $A$ et $B$ sont **incompatibles** si $A \cap B = \emptyset$.`,
      },
      {
        term: "Probabilité, espace probabilisé",
        statement: r`Une **probabilité** sur $(\Omega, \mathcal{A})$ est une application $P : \mathcal{A} \to [0, 1]$ telle que $P(\Omega) = 1$ et, pour toute suite $(A_n)_{n \in \mathbb{N}}$ d'événements deux à deux incompatibles,

$$P\Big(\bigcup_{n \in \mathbb{N}} A_n\Big) = \sum_{n = 0}^{+\infty} P(A_n) \qquad (\sigma\text{-additivité}).$$

Le triplet $(\Omega, \mathcal{A}, P)$ est un **espace probabilisé**.`,
      },
      {
        term: "Probabilité uniforme",
        statement: r`Si $\Omega$ est fini et non vide, la **probabilité uniforme** (ou équiprobabilité) est celle qui donne le même poids $\frac{1}{|\Omega|}$ à chaque issue. Alors, pour tout événement $A$,

$$P(A) = \frac{|A|}{|\Omega|} = \frac{\text{nombre de cas favorables}}{\text{nombre de cas possibles}}.$$`,
      },
    ],
    theorems: [
      {
        name: "Règles de calcul",
        statement: r`Pour tous événements $A$ et $B$ :

- $P(\emptyset) = 0$ et $P(\overline{A}) = 1 - P(A)$ ;
- si $A \cap B = \emptyset$, alors $P(A \cup B) = P(A) + P(B)$ (additivité finie) ;
- si $A \subset B$, alors $P(A) \le P(B)$ et $P(B \setminus A) = P(B) - P(A)$ ;
- $P(A \cup B) = P(A) + P(B) - P(A \cap B)$ ;
- pour toute suite d'événements, $P\big(\bigcup_n A_n\big) \le \sum_n P(A_n)$, la somme pouvant valoir $+\infty$ (sous-additivité).`,
        proofIdea: r`La $\sigma$-additivité appliquée à la suite constante égale à $\emptyset$ donne $P(\emptyset) = \sum_n P(\emptyset)$, ce qui force $P(\emptyset) = 0$ ; en complétant une famille finie par des $\emptyset$, on obtient l'additivité finie. Le reste vient de découpages en parties disjointes : $\Omega = A \cup \overline{A}$, puis $B = A \cup (B \setminus A)$ si $A \subset B$, puis $A \cup B = A \cup (B \setminus (A \cap B))$. Pour la sous-additivité, remplacer $A_n$ par $A_n \setminus (A_0 \cup \dots \cup A_{n-1})$ : ces événements sont deux à deux disjoints, de même réunion, et de probabilités plus petites.`,
      },
      {
        name: "Une probabilité est donnée par ses poids",
        statement: r`Soit $\Omega$ fini ou dénombrable.

- Si $P$ est une probabilité sur $(\Omega, \mathcal{P}(\Omega))$, les nombres $p_\omega = P(\{\omega\})$ sont positifs, de somme $\sum_{\omega \in \Omega} p_\omega = 1$, et pour tout $A \subset \Omega$ : $P(A) = \sum_{\omega \in A} p_\omega$.
- Réciproquement, pour toute famille $(p_\omega)_{\omega \in \Omega}$ de réels positifs de somme $1$, il existe une unique probabilité $P$ sur $(\Omega, \mathcal{P}(\Omega))$ telle que $P(\{\omega\}) = p_\omega$ pour tout $\omega$.`,
        proofIdea: r`Toute partie $A$ est la réunion finie ou dénombrable, disjointe, des singletons $\{\omega\}$ pour $\omega \in A$ : la $\sigma$-additivité impose $P(A) = \sum_{\omega \in A} p_\omega$, d'où le premier point et l'unicité. Pour l'existence, on pose $P(A) = \sum_{\omega \in A} p_\omega$ ; la $\sigma$-additivité est alors le regroupement par paquets d'une somme de termes positifs.`,
      },
      {
        name: "Continuité monotone",
        statement: r`Si $(A_n)$ est une suite **croissante** d'événements ($A_n \subset A_{n+1}$ pour tout $n$), alors

$$P\Big(\bigcup_{n \in \mathbb{N}} A_n\Big) = \lim_{n \to +\infty} P(A_n).$$

Si $(A_n)$ est **décroissante** ($A_{n+1} \subset A_n$ pour tout $n$), alors $P\big(\bigcap_{n \in \mathbb{N}} A_n\big) = \lim_{n \to +\infty} P(A_n)$.`,
        proofIdea: r`Cas croissant : poser $B_0 = A_0$ et $B_n = A_n \setminus A_{n-1}$ pour $n \ge 1$. Les $B_n$ sont deux à deux disjoints, $B_0 \cup \dots \cup B_n = A_n$ et $\bigcup_n B_n = \bigcup_n A_n$. Donc $P\big(\bigcup_n A_n\big) = \sum_{k=0}^{+\infty} P(B_k) = \lim_n \sum_{k=0}^{n} P(B_k) = \lim_n P(A_n)$. Le cas décroissant s'en déduit en passant aux complémentaires.`,
      },
    ],
    examples: [
      {
        statement: r`Lancer deux dés équilibrés : la somme vaut $7$ avec probabilité $\frac{1}{6}$, et $2$ avec probabilité $\frac{1}{36}$.`,
        explanation: r`On distingue les deux dés : $\Omega = \{1, \dots, 6\}^2$, muni de la probabilité uniforme, $|\Omega| = 36$. L'événement « la somme vaut $7$ » est $\{(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)\}$, de probabilité $\frac{6}{36} = \frac{1}{6}$ ; « la somme vaut $2$ » est $\{(1,1)\}$, de probabilité $\frac{1}{36}$. Les onze sommes possibles ne sont donc pas équiprobables : c'est sur les couples, pas sur les sommes, que la probabilité est uniforme.`,
      },
      {
        statement: r`Sur $\Omega = \mathbb{N}^*$, les poids $p_n = \frac{1}{n(n+1)}$ définissent une probabilité.`,
        explanation: r`Ils sont positifs et $p_n = \frac{1}{n} - \frac{1}{n+1}$ : la somme est télescopique, $\sum_{n=1}^{N} p_n = 1 - \frac{1}{N+1} \to 1$. Pour $A_N = \{n \in \mathbb{N}^* \mid n \ge N\}$, on trouve $P(A_N) = 1 - \sum_{n=1}^{N-1} p_n = \frac{1}{N}$. La suite $(A_N)$ est décroissante, d'intersection vide, et l'on a bien $P(A_N) \to 0 = P(\emptyset)$, comme l'annonce la continuité monotone.`,
      },
      {
        statement: r`Il n'existe pas de probabilité uniforme sur $\mathbb{N}$ : on ne peut pas « choisir un entier au hasard » en donnant la même chance à tous.`,
        explanation: r`Si tous les poids valaient une même constante $c \ge 0$, leur somme $\sum_{n \in \mathbb{N}} c$ vaudrait $0$ (si $c = 0$) ou $+\infty$ (si $c > 0$), jamais $1$. Sur un univers dénombrable, les poids doivent former une série convergente : ils tendent vers $0$.`,
      },
    ],
  },
};

export const PROBABILITY_SPACES_METHOD: HandwrittenSheet = {
  notion: "probability-spaces",
  kind: "method",
  content: {
    goal: r`Modéliser une expérience aléatoire par un espace probabilisé fini ou dénombrable, puis calculer la probabilité d'un événement par dénombrement ou par somme d'une série.`,
    whenToUse: r`L'énoncé décrit une expérience (lancers de dés ou de pièces, tirages dans une urne, mains de cartes, attente d'un premier succès) et demande « la probabilité que… », sans fournir de probabilités conditionnelles. Les mots « équilibré », « au hasard », « indiscernables au toucher » annoncent une équiprobabilité.`,
    steps: [
      {
        title: "Choisir l'univers et la probabilité",
        detail: r`Décrire les issues de sorte qu'elles soient **équiprobables** : distinguer les objets (dé $1$ et dé $2$, boules numérotées même si elles ont la même couleur) et écrire $\Omega$ comme un ensemble de listes (tirages successifs, avec ou sans remise) ou de parties (tirage simultané). Calculer $|\Omega|$. Si l'expérience n'a pas de durée bornée (attendre un premier succès), prendre un univers dénombrable et chercher les poids $p_n$.`,
      },
      {
        title: "Écrire l'événement comme une partie de l'univers",
        detail: r`Traduire la phrase en opérations sur des ensembles : « et » donne $\cap$, « ou » donne $\cup$, « ne… pas » donne le complémentaire. Pour « au moins un », passer à l'événement contraire « aucun », bien plus simple à compter : la probabilité d'obtenir au moins un $6$ en quatre lancers d'un dé est $1 - \frac{5^4}{6^4} = \frac{671}{1296}$.`,
      },
      {
        title: "Dénombrer, ou sommer les poids",
        detail: r`Cas uniforme : $P(A) = \frac{|A|}{|\Omega|}$, en comptant $A$ avec **la même convention** que $\Omega$ (avec ordre des deux côtés, ou sans ordre des deux côtés). Si $A$ se découpe en cas incompatibles, additionner leurs probabilités ; sinon, utiliser $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. Cas dénombrable : $P(A) = \sum_{n \in A} p_n$, le plus souvent une série géométrique.`,
      },
      {
        title: "Contrôler le résultat",
        detail: r`Le résultat est dans $[0, 1]$ ; les probabilités d'événements qui forment une partition de $\Omega$ ont pour somme $1$ ; dans le cas dénombrable, vérifier d'abord que $\sum_n p_n = 1$. Un cas particulier simple (un seul lancer, une urne à deux boules) permet de tester une formule générale.`,
      },
    ],
    pitfalls: [
      {
        statement: r`Supposer équiprobables des issues qui ne le sont pas, parce qu'on a choisi un univers trop grossier.`,
        counterexample: r`On lance deux pièces équilibrées et on compte les piles. Les résultats $0$, $1$, $2$ n'ont pas chacun la probabilité $\frac{1}{3}$ : sur $\Omega = \{PP, PF, FP, FF\}$, uniforme, « exactement un pile » est $\{PF, FP\}$, de probabilité $\frac{1}{2}$.`,
      },
      {
        statement: r`Additionner les probabilités d'événements qui ne sont pas incompatibles.`,
        counterexample: r`Probabilité d'obtenir au moins un $6$ en deux lancers d'un dé : ce n'est pas $\frac{1}{6} + \frac{1}{6} = \frac{1}{3}$, car les événements « $6$ au premier lancer » et « $6$ au second » ont l'issue $(6, 6)$ en commun. La bonne valeur est $\frac{1}{6} + \frac{1}{6} - \frac{1}{36} = \frac{11}{36}$, soit aussi $1 - \frac{25}{36}$. Avec sept lancers, la somme naïve donnerait $\frac{7}{6} > 1$.`,
      },
      {
        statement: r`Compter les cas favorables avec ordre et les cas possibles sans ordre, ou l'inverse.`,
        counterexample: r`On tire simultanément deux boules dans une urne de $2$ rouges et $2$ noires. Sans ordre : $\binom{4}{2} = 6$ tirages, un seul formé des deux rouges, probabilité $\frac{1}{6}$. Avec ordre : $4 \times 3 = 12$ couples, dont $2$ formés des deux rouges, encore $\frac{2}{12} = \frac{1}{6}$. Les mélanges donnent $\frac{2}{6}$ ou $\frac{1}{12}$, tous deux faux.`,
      },
    ],
    workedExample: {
      statement: r`Alice et Bob lancent à tour de rôle un dé équilibré, Alice en premier ; le premier qui obtient un $6$ gagne. Modéliser le rang du premier $6$ par un espace probabilisé dénombrable, puis calculer la probabilité qu'Alice gagne.`,
      solution: r`**Les poids.** Fixons $n \ge 1$. Les $n$ premiers lancers sont modélisés par $\{1, \dots, 6\}^n$ muni de la probabilité uniforme, qui compte $6^n$ issues. « Le premier $6$ apparaît au rang $n$ » signifie que les $n - 1$ premiers lancers évitent le $6$ ($5$ choix chacun) et que le $n$-ième vaut $6$ : cela fait $5^{n-1}$ issues. On pose donc

$$p_n = \frac{5^{n-1}}{6^n} = \frac{1}{6} \Big(\frac{5}{6}\Big)^{n-1}.$$

**L'univers.** Les $p_n$ sont positifs et $\sum_{n=1}^{+\infty} p_n = \frac{1}{6} \cdot \frac{1}{1 - \frac{5}{6}} = 1$ : ils définissent une probabilité $P$ sur $\Omega = \mathbb{N}^*$, où l'issue $n$ est le rang du premier $6$. La somme valant déjà $1$, il ne reste aucun poids pour l'éventualité « le $6$ ne sort jamais » : si on l'ajoutait à l'univers, elle serait de probabilité nulle.

**L'événement.** Alice joue les lancers de rang impair : elle gagne si et seulement si le rang du premier $6$ est impair. Avec $A = \{2k + 1 \mid k \in \mathbb{N}\}$,

$$P(A) = \sum_{k=0}^{+\infty} p_{2k+1} = \frac{1}{6} \sum_{k=0}^{+\infty} \Big(\frac{25}{36}\Big)^{k} = \frac{1}{6} \cdot \frac{1}{1 - \frac{25}{36}} = \frac{1}{6} \cdot \frac{36}{11} = \frac{6}{11}.$$

**Contrôle.** Bob gagne avec probabilité $\sum_{k \ge 1} p_{2k} = \frac{5}{36} \cdot \frac{36}{11} = \frac{5}{11}$, et $\frac{6}{11} + \frac{5}{11} = 1$. Jouer en premier est un avantage : $\frac{6}{11} > \frac{1}{2}$.`,
    },
  },
};
