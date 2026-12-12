import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const PROBABILISTIC_METHOD_COURSE: HandwrittenSheet = {
  notion: "probabilistic-method",
  kind: "course",
  content: {
    intro: r`Pour prouver qu'un objet combinatoire ayant une propriété existe, on le tire au hasard et l'on montre que la propriété est vérifiée avec une probabilité strictement positive, ou qu'une quantité dépasse sa moyenne. La preuve est souvent courte, mais non constructive.`,
    definitions: [
      {
        term: "Principe de la méthode",
        statement: r`Soit $\Omega$ un ensemble fini d'objets muni d'une probabilité (souvent uniforme) et $A \subset \Omega$. Si $P(A) > 0$, alors $A \neq \emptyset$. Si $X$ est une variable aléatoire réelle sur $\Omega$, il existe $\omega, \omega' \in \Omega$ tels que $X(\omega) \geq E[X]$ et $X(\omega') \leq E[X]$.`,
      },
      {
        term: "Nombre de Ramsey diagonal",
        statement: r`$R(k, k)$ est le plus petit entier $n$ tel que toute coloration des arêtes du graphe complet $K_n$ en deux couleurs contienne un $K_k$ dont toutes les arêtes ont la même couleur. Il existe par le théorème de Ramsey.`,
      },
      {
        term: "Hypergraphe 2-coloriable",
        statement: r`Un hypergraphe $k$-uniforme est une famille de parties à $k$ éléments (les arêtes) d'un ensemble fini $V$. Il est **2-coloriable** s'il existe une coloration de $V$ en deux couleurs sans arête monochrome.`,
      },
    ],
    theorems: [
      {
        name: "Borne de l'union",
        statement: r`Si $B_1, \dots, B_m$ sont des événements (les « mauvais » cas) avec $\sum_{i=1}^m P(B_i) < 1$, alors $P\left(\bigcap_i \overline{B_i}\right) > 0$ : il existe un objet qui n'est dans aucun $B_i$.`,
        proofIdea: r`$P\left(\bigcup_i B_i\right) \leq \sum_i P(B_i) < 1$, et l'on passe au complémentaire.`,
      },
      {
        name: "Minoration de Ramsey (Erdős, 1947)",
        statement: r`Si $\binom{n}{k} 2^{1 - \binom{k}{2}} < 1$, alors $R(k, k) > n$. En particulier, $R(k, k) > 2^{k/2}$ pour tout $k \geq 3$.`,
        proofIdea: r`Colorier chaque arête de $K_n$ au hasard, indépendamment, chaque couleur avec probabilité $\frac{1}{2}$. Un ensemble fixé de $k$ sommets est monochrome avec probabilité $2 \cdot 2^{-\binom{k}{2}}$ ; la borne de l'union sur les $\binom{n}{k}$ ensembles donne une coloration sans $K_k$ monochrome. Pour $n = \lfloor 2^{k/2} \rfloor$, $\binom{n}{k} 2^{1 - \binom{k}{2}} < \frac{n^k}{k!} 2^{1 - \frac{k^2}{2} + \frac{k}{2}} \leq \frac{2^{1 + k/2}}{k!} < 1$ dès que $k \geq 3$.`,
      },
      {
        name: "Grande coupe",
        statement: r`Tout graphe à $m$ arêtes possède un sous-graphe biparti ayant au moins $\frac{m}{2}$ arêtes : on peut partager ses sommets en deux parties de sorte qu'au moins $\frac{m}{2}$ arêtes aillent d'une partie à l'autre.`,
        proofIdea: r`Placer chaque sommet dans l'une ou l'autre partie à pile ou face. Une arête est coupée avec probabilité $\frac{1}{2}$ ; par linéarité de l'espérance, le nombre d'arêtes coupées a pour espérance $\frac{m}{2}$, et une partition au moins atteint cette valeur.`,
      },
      {
        name: "Théorème de Caro-Wei",
        statement: r`Tout graphe $G$ de sommets $V$ possède un ensemble indépendant (sans arête entre ses sommets) de cardinal au moins $\sum_{v \in V} \frac{1}{d(v) + 1}$, où $d(v)$ est le degré de $v$.`,
        proofIdea: r`Ordonner les sommets uniformément au hasard et garder ceux qui précèdent tous leurs voisins : c'est un ensemble indépendant. Le sommet $v$ est gardé avec probabilité $\frac{1}{d(v) + 1}$, et l'on conclut par linéarité de l'espérance.`,
      },
      {
        name: "Lemme local de Lovász (forme symétrique)",
        statement: r`Soient $B_1, \dots, B_m$ des événements de probabilités $\leq p$, chacun mutuellement indépendant de l'ensemble des autres sauf d'au plus $d$ d'entre eux. Si $e\,p\,(d + 1) \leq 1$, alors $P\left(\bigcap_i \overline{B_i}\right) > 0$.`,
      },
    ],
    examples: [
      {
        statement: r`Tout hypergraphe $k$-uniforme ayant moins de $2^{k-1}$ arêtes est 2-coloriable.`,
        explanation: r`Colorier chaque sommet au hasard. Une arête fixée est monochrome avec probabilité $2 \cdot 2^{-k} = 2^{1-k}$ ; s'il y a $m < 2^{k-1}$ arêtes, la somme de ces probabilités vaut $m\,2^{1-k} < 1$, et la borne de l'union conclut.`,
      },
      {
        statement: r`Un graphe à $n$ sommets de degré moyen $\bar{d}$ a un ensemble indépendant de cardinal au moins $\frac{n}{\bar{d} + 1}$.`,
        explanation: r`C'est Caro-Wei combiné à la convexité de $t \mapsto \frac{1}{t + 1}$ : par l'inégalité de Jensen, $\frac{1}{n}\sum_v \frac{1}{d(v) + 1} \geq \frac{1}{\bar{d} + 1}$.`,
      },
    ],
  },
};

export const PROBABILISTIC_METHOD_METHOD: HandwrittenSheet = {
  notion: "probabilistic-method",
  kind: "method",
  content: {
    goal: r`Montrer qu'il existe un objet combinatoire (coloration, partition, sous-ensemble, graphe) ayant une propriété donnée, sans le construire, en le tirant au hasard.`,
    whenToUse: r`On demande de prouver une **existence** ou une **borne** (« il existe une coloration sans… », « il existe un ensemble d'au moins… », « $R(k, k) > \dots$ »), et aucune construction explicite ne se présente, alors qu'un objet « typique » semble convenir.`,
    steps: [
      {
        title: "Choisir le modèle aléatoire",
        detail: r`Coloration uniforme et indépendante, partie aléatoire où chaque élément est gardé avec probabilité $p$ (à optimiser ensuite), permutation uniforme. Le modèle doit rendre les probabilités des événements locaux faciles à calculer.`,
      },
      {
        title: "Identifier les mauvais événements ou la bonne quantité",
        detail: r`Soit on veut éviter des événements $B_i$ (une arête monochrome, un $K_k$ monochrome) : calculer chaque $P(B_i)$. Soit on veut une grande valeur d'une quantité $X$ (arêtes coupées, sommets gardés) : l'écrire comme somme d'indicatrices.`,
      },
      {
        title: "Calculer et conclure",
        detail: r`Borne de l'union : si $\sum_i P(B_i) < 1$, un objet évite tous les $B_i$. Espérance : $E[X] = \sum P(\text{indicatrice} = 1)$ par linéarité, **sans hypothèse d'indépendance**, et un objet vérifie $X \geq E[X]$. Pour $X$ à valeurs entières positives, $E[X] < 1$ entraîne $P(X = 0) > 0$.`,
      },
      {
        title: "Corriger si besoin (altération)",
        detail: r`Si l'objet aléatoire a encore quelques défauts, les supprimer un par un : on obtient une borne du type $E[X] - E[Y]$, où $Y$ compte les défauts, et l'on optimise le paramètre $p$.`,
      },
    ],
    pitfalls: [
      {
        statement: r`Se contenter de $\sum_i P(B_i) \leq 1$ : il faut une inégalité stricte.`,
        counterexample: r`Pour une pièce, les événements $B_1 = \{\text{pile}\}$ et $B_2 = \{\text{face}\}$ ont des probabilités de somme $1$, et aucun résultat n'évite les deux.`,
      },
      {
        statement: r`Déduire d'une grande espérance qu'une quantité est grande avec grande probabilité.`,
        counterexample: r`Si $X = n^2$ avec probabilité $\frac{1}{n}$ et $X = 0$ sinon, $E[X] = n$ mais $P(X > 0) = \frac{1}{n}$. L'espérance garantit seulement l'existence d'un objet avec $X \geq E[X]$ ; pour une grande probabilité, il faut un moment d'ordre $2$ (Bienaymé-Tchebychev).`,
      },
      {
        statement: r`Supposer les indicatrices indépendantes pour calculer une espérance : c'est inutile, la linéarité suffit. L'indépendance ne sert que pour des probabilités d'intersections, ou pour une variance.`,
      },
    ],
    workedExample: {
      statement: r`Soit $G$ un graphe à $n$ sommets et $m \geq \frac{n}{2}$ arêtes. Montrer que $G$ possède un ensemble indépendant d'au moins $\frac{n^2}{4m}$ sommets.`,
      solution: r`Garder chaque sommet indépendamment avec probabilité $p \in [0, 1]$. Soit $X$ le nombre de sommets gardés et $Y$ le nombre d'arêtes dont les deux extrémités sont gardées : $E[X] = pn$ et $E[Y] = p^2 m$, par linéarité.

Supprimer une extrémité de chaque arête restante : il reste un ensemble indépendant d'au moins $X - Y$ sommets. Comme $E[X - Y] = pn - p^2 m$, il existe un tirage avec $X - Y \geq pn - p^2 m$.

Ce trinôme est maximal en $p = \frac{n}{2m}$, qui est bien dans $[0, 1]$ car $m \geq \frac{n}{2}$. Il vaut alors $\frac{n^2}{2m} - \frac{n^2}{4m} = \frac{n^2}{4m}$ : $G$ a un ensemble indépendant d'au moins $\frac{n^2}{4m}$ sommets.`,
    },
  },
};
