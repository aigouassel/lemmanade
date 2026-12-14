import type { HandwrittenSheet } from "./define.ts";

export const PROOF_BY_INDUCTION_COURSE: HandwrittenSheet = {
  notion: "proof-by-induction",
  kind: "course",
  content: {
    intro: String.raw`Le raisonnement par récurrence sert à démontrer qu'une propriété est vraie pour tous les entiers à partir d'un certain rang : on la vérifie au premier rang, puis on montre qu'elle se transmet d'un rang au suivant. Il existe trois variantes (simple, double, forte), qui diffèrent par ce que l'on s'autorise à supposer pour passer au rang suivant.`,
    definitions: [
      {
        term: "Propriété dépendant d'un entier",
        statement: String.raw`On note $P(n)$ un énoncé qui dépend d'un entier $n$ et qui, pour chaque valeur de $n$, est vrai ou faux. Exemple : $P(n)$ : « $2^n \geq n + 1$ ». Dans $P(n)$, l'entier $n$ est **fixé** : l'énoncé ne contient pas « pour tout $n$ ».`,
      },
      {
        term: "Initialisation, hérédité",
        statement: String.raw`Soit $n_0 \in \mathbb{N}$. L'**initialisation** au rang $n_0$ est la vérification de $P(n_0)$. La propriété est **héréditaire** à partir du rang $n_0$ si, pour tout entier $n \geq n_0$, $P(n) \Rightarrow P(n + 1)$. Dans l'hérédité, l'hypothèse $P(n)$ s'appelle l'**hypothèse de récurrence**.`,
      },
      {
        term: "Propriété fondamentale de $\\mathbb{N}$",
        statement: String.raw`Toute partie non vide de $\mathbb{N}$ admet un plus petit élément. C'est sur cette propriété que reposent tous les principes de récurrence.`,
      },
    ],
    theorems: [
      {
        name: "Récurrence simple",
        statement: String.raw`Soit $n_0 \in \mathbb{N}$. Si

- $P(n_0)$ est vraie,
- pour tout entier $n \geq n_0$, $P(n) \Rightarrow P(n + 1)$,

alors $P(n)$ est vraie pour tout entier $n \geq n_0$.`,
        proofIdea: String.raw`Par l'absurde : sinon, l'ensemble des entiers $n \geq n_0$ tels que $P(n)$ est fausse est une partie non vide de $\mathbb{N}$ ; soit $m$ son plus petit élément. Comme $P(n_0)$ est vraie, $m > n_0$, donc $m - 1 \geq n_0$ et $P(m - 1)$ est vraie par minimalité de $m$. L'hérédité donne alors $P(m)$ : contradiction.`,
      },
      {
        name: "Récurrence double",
        statement: String.raw`Soit $n_0 \in \mathbb{N}$. Si

- $P(n_0)$ et $P(n_0 + 1)$ sont vraies,
- pour tout entier $n \geq n_0$, ($P(n)$ et $P(n + 1)$) $\Rightarrow P(n + 2)$,

alors $P(n)$ est vraie pour tout entier $n \geq n_0$.`,
        proofIdea: String.raw`Appliquer la récurrence simple à la propriété $Q(n)$ : « $P(n)$ et $P(n + 1)$ ». $Q(n_0)$ est l'initialisation double, et $Q(n) \Rightarrow Q(n + 1)$ car $Q(n)$ donne $P(n + 1)$ directement et $P(n + 2)$ par l'hypothèse.`,
      },
      {
        name: "Récurrence forte",
        statement: String.raw`Soit $n_0 \in \mathbb{N}$. Si

- $P(n_0)$ est vraie,
- pour tout entier $n \geq n_0$, ($P(k)$ vraie pour tout entier $k$ tel que $n_0 \leq k \leq n$) $\Rightarrow P(n + 1)$,

alors $P(n)$ est vraie pour tout entier $n \geq n_0$.`,
        proofIdea: String.raw`Appliquer la récurrence simple à $Q(n)$ : « $P(k)$ est vraie pour tout entier $k$ tel que $n_0 \leq k \leq n$ ». L'hypothèse dit exactement que $Q(n) \Rightarrow P(n + 1)$, et $Q(n)$ avec $P(n + 1)$ donne $Q(n + 1)$.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Récurrence simple : inégalité de Bernoulli. Pour tout réel $x \geq -1$ et tout $n \in \mathbb{N}$, $(1 + x)^n \geq 1 + nx$.`,
        explanation: String.raw`On fixe $x \geq -1$ et l'on note $P(n)$ : « $(1 + x)^n \geq 1 + nx$ ». Initialisation : $(1 + x)^0 = 1 = 1 + 0 \cdot x$. Hérédité : soit $n \in \mathbb{N}$ tel que $P(n)$. Comme $1 + x \geq 0$, on peut multiplier l'inégalité par $1 + x$ :
$$(1 + x)^{n+1} \geq (1 + nx)(1 + x) = 1 + (n + 1)x + nx^2 \geq 1 + (n + 1)x.$$
Donc $P(n + 1)$. L'hypothèse $x \geq -1$ sert exactement à cet endroit.`,
      },
      {
        statement: String.raw`Récurrence double : $u_0 = 2$, $u_1 = 3$ et $u_{n+2} = 3u_{n+1} - 2u_n$. Alors $u_n = 2^n + 1$ pour tout $n \in \mathbb{N}$.`,
        explanation: String.raw`Le terme $u_{n+2}$ dépend des **deux** termes précédents : il faut une récurrence double. Initialisation : $2^0 + 1 = 2 = u_0$ et $2^1 + 1 = 3 = u_1$. Hérédité : si $u_n = 2^n + 1$ et $u_{n+1} = 2^{n+1} + 1$, alors
$$u_{n+2} = 3(2^{n+1} + 1) - 2(2^n + 1) = 3 \cdot 2^{n+1} - 2^{n+1} + 1 = 2^{n+2} + 1.$$`,
      },
      {
        statement: String.raw`Récurrence forte : tout entier $n \geq 2$ est un produit de nombres premiers (éventuellement réduit à un seul facteur).`,
        explanation: String.raw`Initialisation : $2$ est premier. Hérédité : soit $n \geq 2$ tel que tout entier $k$ avec $2 \leq k \leq n$ soit un produit de nombres premiers. Si $n + 1$ est premier, c'est terminé. Sinon $n + 1 = ab$ avec $2 \leq a, b \leq n$ ; $a$ et $b$ sont des produits de nombres premiers par hypothèse, donc $n + 1$ aussi. On ne sait rien de la taille de $a$ et $b$ : l'hypothèse au seul rang $n$ ne suffirait pas.`,
      },
    ],
  },
};

export const PROOF_BY_INDUCTION_METHOD: HandwrittenSheet = {
  notion: "proof-by-induction",
  kind: "method",
  content: {
    goal: String.raw`Rédiger correctement une démonstration par récurrence, en choisissant la variante adaptée : simple, double ou forte.`,
    whenToUse: String.raw`Il faut prouver un énoncé « pour tout entier $n \geq n_0$ » et le rang $n + 1$ se ramène naturellement aux rangs précédents : formule pour une somme ou un produit de $n$ termes, suite définie par récurrence, divisibilité ou inégalité dépendant de $n$, propriété d'un objet de taille $n$. Si $u_{n+1}$ s'exprime avec $u_n$ seul : récurrence simple ; avec $u_n$ et $u_{n-1}$ : double ; avec tous les termes précédents, ou avec un rang antérieur qu'on ne contrôle pas : forte.`,
    steps: [
      {
        title: "Énoncer P(n)",
        detail: String.raw`Écrire explicitement « Pour $n \geq n_0$, on note $P(n)$ : … », avec $n$ fixé dans l'énoncé (pas de « pour tout $n$ » à l'intérieur). Les autres paramètres (un réel $x$, par exemple) sont fixés avant. Annoncer le type de récurrence.`,
      },
      {
        title: "Initialisation",
        detail: String.raw`Vérifier $P(n_0)$ par un calcul effectif, au **bon** premier rang. Pour une récurrence double, vérifier $P(n_0)$ **et** $P(n_0 + 1)$.`,
      },
      {
        title: "Hérédité",
        detail: String.raw`Écrire « Soit $n \geq n_0$ tel que $P(n)$ soit vraie » (ou la variante double, forte). Écrire au brouillon ce que dit $P(n + 1)$, puis partir de l'objet de rang $n + 1$ et y faire apparaître celui de rang $n$ : isoler le dernier terme d'une somme, utiliser la relation de récurrence, factoriser. Signaler l'endroit où l'hypothèse de récurrence est utilisée ; si elle ne sert pas, la récurrence est inutile.`,
      },
      {
        title: "Conclusion",
        detail: String.raw`Conclure : « Par récurrence, $P(n)$ est vraie pour tout entier $n \geq n_0$. » Vérifier que l'hérédité a bien été prouvée pour **tous** les $n \geq n_0$, y compris les plus petits.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Écrire « $P(n)$ : pour tout $n \in \mathbb{N}$, … » ou commencer l'hérédité par « supposons $P(n)$ pour tout $n$ » : on suppose alors exactement ce qu'il faut démontrer. L'hérédité suppose $P(n)$ pour **un** entier $n$ fixé, quelconque.`,
      },
      {
        statement: String.raw`Oublier l'initialisation : une propriété peut être héréditaire et toujours fausse.`,
        counterexample: String.raw`$P(n)$ : « $10^n + 1$ est divisible par $9$ ». Comme $10^{n+1} + 1 = 10(10^n + 1) - 9$, on a bien $P(n) \Rightarrow P(n + 1)$ pour tout $n$. Pourtant $P(n)$ est fausse pour tout $n$ : $10^n + 1$ a pour reste $2$ dans la division par $9$.`,
      },
      {
        statement: String.raw`Faire une récurrence double avec une seule initialisation.`,
        counterexample: String.raw`$u_0 = 1$, $u_1 = 2$, $u_{n+2} = 2u_{n+1} - u_n$, et $P(n)$ : « $u_n = 1$ ». On a $P(0)$, et ($P(n)$ et $P(n + 1)$) $\Rightarrow P(n + 2)$ puisque $2 \times 1 - 1 = 1$. Mais $P(1)$ est fausse, et en réalité $u_n = n + 1$.`,
      },
      {
        statement: String.raw`Croire qu'une vérification sur de nombreuses valeurs vaut une preuve.`,
        counterexample: String.raw`$n^2 + n + 41$ est un nombre premier pour tout $n$ de $0$ à $39$, mais pour $n = 40$ il vaut $1681 = 41^2$.`,
      },
    ],
    workedExample: {
      statement: String.raw`Soit $(u_n)_{n \in \mathbb{N}}$ la suite définie par $u_0 = 1$ et, pour tout $n \in \mathbb{N}$, $u_{n+1} = u_0 + u_1 + \dots + u_n$. Montrer que $u_n = 2^{n-1}$ pour tout entier $n \geq 1$.`,
      solution: String.raw`**Choix de la récurrence.** $u_{n+1}$ dépend de tous les termes précédents : on fait une récurrence forte. La formule est fausse au rang $0$ ($2^{-1} \neq 1$) : on commence au rang $1$. Pour $n \geq 1$, on note $P(n)$ : « $u_n = 2^{n-1}$ ».

**Initialisation.** $u_1 = u_0 = 1 = 2^0$ : $P(1)$ est vraie.

**Hérédité.** Soit $n \geq 1$ tel que $P(k)$ soit vraie pour tout entier $k$ avec $1 \leq k \leq n$. Alors, en mettant à part $u_0$, qui n'est pas couvert par l'hypothèse :
$$u_{n+1} = u_0 + \sum_{k=1}^{n} u_k = 1 + \sum_{k=1}^{n} 2^{k-1} = 1 + (2^n - 1) = 2^n,$$
où l'on a utilisé l'hypothèse de récurrence pour chaque $k$ de $1$ à $n$, puis la somme géométrique $1 + 2 + \dots + 2^{n-1} = 2^n - 1$. Or $2^n = 2^{(n+1)-1}$ : $P(n + 1)$ est vraie.

**Conclusion.** Par récurrence forte, $u_n = 2^{n-1}$ pour tout entier $n \geq 1$.

Contrôle : $u_2 = u_0 + u_1 = 2$, $u_3 = 1 + 1 + 2 = 4$, $u_4 = 1 + 1 + 2 + 4 = 8$.

Remarque : on peut aussi observer que, pour $n \geq 1$, $u_{n+1} = (u_0 + \dots + u_{n-1}) + u_n = 2u_n$, et conclure par une récurrence simple à partir de $u_1 = 1$.`,
    },
  },
};
