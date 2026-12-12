import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const GCD_BEZOUT_COURSE: HandwrittenSheet = {
  notion: "gcd-bezout",
  kind: "course",
  content: {
    intro: r`Le PGCD de deux entiers se calcule par divisions euclidiennes successives, sans connaître leur décomposition en facteurs premiers. En remontant ces divisions, on l'écrit comme combinaison entière des deux nombres : c'est l'identité de Bézout, l'outil de base de toute l'arithmétique des entiers.`,
    definitions: [
      {
        term: "PGCD",
        statement: r`Soient $a, b \in \mathbb{Z}$ non tous deux nuls. Leur **plus grand commun diviseur**, noté $a \wedge b$ ou $\operatorname{pgcd}(a, b)$, est le plus grand entier $d \geq 1$ qui divise à la fois $a$ et $b$. Par convention, $0 \wedge 0 = 0$. On a $a \wedge b = |a| \wedge |b|$ et $a \wedge 0 = |a|$.`,
      },
      {
        term: "Entiers premiers entre eux",
        statement: r`$a$ et $b$ sont **premiers entre eux** si $a \wedge b = 1$, c'est-à-dire si leurs seuls diviseurs communs sont $1$ et $-1$.`,
      },
      {
        term: "Coefficients de Bézout",
        statement: r`Des entiers $u, v \in \mathbb{Z}$ tels que $au + bv = a \wedge b$ sont appelés **coefficients de Bézout** de $a$ et $b$. Ils ne sont jamais uniques : si $d = a \wedge b \neq 0$, les couples $\left(u + k\frac{b}{d},\ v - k\frac{a}{d}\right)$, $k \in \mathbb{Z}$, conviennent aussi.`,
      },
    ],
    theorems: [
      {
        name: "Invariance du PGCD par division",
        statement: r`Si $b \neq 0$ et $a = bq + r$ avec $q, r \in \mathbb{Z}$, alors $a \wedge b = b \wedge r$.`,
        proofIdea: r`Les diviseurs communs de $a$ et $b$ sont exactement ceux de $b$ et $r$ : si $d$ divise $a$ et $b$, il divise $r = a - bq$ ; si $d$ divise $b$ et $r$, il divise $a = bq + r$.`,
      },
      {
        name: "Algorithme d'Euclide",
        statement: r`Pour $a, b \geq 1$, on pose $r_0 = a$, $r_1 = b$ et, tant que $r_k \neq 0$, $r_{k+1}$ est le reste de la division euclidienne de $r_{k-1}$ par $r_k$. La suite s'arrête, et le dernier reste non nul est $a \wedge b$.`,
        proofIdea: r`Les restes forment une suite d'entiers naturels strictement décroissante : elle atteint $0$ en un nombre fini d'étapes. Par le lemme précédent, $r_{k-1} \wedge r_k$ ne change pas d'une étape à l'autre, et vaut $r_n \wedge 0 = r_n$ à la fin.`,
      },
      {
        name: "Théorème de Bézout",
        statement: r`Pour tous $a, b \in \mathbb{Z}$, il existe $u, v \in \mathbb{Z}$ tels que $au + bv = a \wedge b$. De plus, $a\mathbb{Z} + b\mathbb{Z} = (a \wedge b)\mathbb{Z}$ : les entiers de la forme $au + bv$ sont exactement les multiples de $a \wedge b$.`,
        proofIdea: r`Chaque reste de l'algorithme d'Euclide est une combinaison entière du précédent et de celui d'avant, donc, de proche en proche, de $a$ et $b$ ; c'est vrai en particulier du dernier reste non nul. Autre preuve : $a\mathbb{Z} + b\mathbb{Z}$ est un sous-groupe de $\mathbb{Z}$, donc de la forme $d\mathbb{Z}$ ; on vérifie que son générateur positif $d$ est $a \wedge b$.`,
      },
      {
        name: "Caractérisation des entiers premiers entre eux",
        statement: r`$a \wedge b = 1$ si et seulement s'il existe $u, v \in \mathbb{Z}$ tels que $au + bv = 1$.`,
        proofIdea: r`Le sens direct est le théorème de Bézout. Réciproquement, tout diviseur commun de $a$ et $b$ divise $au + bv = 1$. Attention : une relation $au + bv = d$ avec $d > 1$ montre seulement que $a \wedge b$ divise $d$.`,
      },
      {
        name: "Diviseurs communs",
        statement: r`Les diviseurs communs de $a$ et $b$ sont exactement les diviseurs de $a \wedge b$.`,
        proofIdea: r`Un diviseur de $a \wedge b$ divise $a$ et $b$. Réciproquement, un diviseur commun de $a$ et $b$ divise $au + bv = a \wedge b$.`,
      },
    ],
    examples: [
      {
        statement: r`Calcul de $252 \wedge 198$ et d'une relation de Bézout.`,
        explanation: r`$252 = 1 \times 198 + 54$, $198 = 3 \times 54 + 36$, $54 = 1 \times 36 + 18$, $36 = 2 \times 18$ : le dernier reste non nul est $18$. En remontant : $18 = 54 - 36 = 54 - (198 - 3 \times 54) = 4 \times 54 - 198 = 4 \times (252 - 198) - 198 = 4 \times 252 - 5 \times 198$.`,
      },
      {
        statement: r`Pour tout $n \in \mathbb{Z}$, $2n + 1$ et $3n + 1$ sont premiers entre eux.`,
        explanation: r`$3(2n + 1) - 2(3n + 1) = 1$ : c'est une relation de Bézout égale à $1$, ce qui suffit.`,
      },
      {
        statement: r`Un PGCD qui dépend d'un paramètre : $(n^2 + 1) \wedge (n + 1)$.`,
        explanation: r`$n^2 + 1 = (n + 1)(n - 1) + 2$, donc $(n^2 + 1) \wedge (n + 1) = (n + 1) \wedge 2$ : il vaut $2$ si $n$ est impair, $1$ si $n$ est pair.`,
      },
    ],
  },
};

export const GCD_BEZOUT_METHOD: HandwrittenSheet = {
  notion: "gcd-bezout",
  kind: "method",
  content: {
    goal: r`Calculer le PGCD de deux entiers et des coefficients de Bézout, par l'algorithme d'Euclide étendu, puis décrire tous les couples de coefficients.`,
    whenToUse: r`On demande un PGCD, un inverse modulo $n$ (un $u$ tel que $au \equiv 1 \pmod n$), une solution particulière d'une équation $ax + by = c$, ou de montrer que deux expressions entières sont premières entre elles.`,
    steps: [
      {
        title: "Enchaîner les divisions euclidiennes",
        detail: r`Écrire $r_{k-1} = q_k r_k + r_{k+1}$ avec $0 \leq r_{k+1} < r_k$, en partant de $r_0 = a$ et $r_1 = b$ (supposés $\geq 1$ : quitte à changer les signes de $u$ et $v$ à la fin, on se ramène à ce cas), jusqu'au reste nul. Le dernier reste non nul est $d = a \wedge b$.`,
      },
      {
        title: "Remonter les divisions",
        detail: r`Partir de l'avant-dernière égalité, $d = r_{n-2} - q_{n-1} r_{n-1}$, et remplacer à chaque étape le plus petit reste par son expression en fonction des deux précédents, jusqu'à n'avoir plus que $a$ et $b$. Pour un calcul plus systématique, tenir un tableau de couples $(u_k, v_k)$ avec $r_k = a u_k + b v_k$ : $(u_0, v_0) = (1, 0)$, $(u_1, v_1) = (0, 1)$ et $(u_{k+1}, v_{k+1}) = (u_{k-1} - q_k u_k,\ v_{k-1} - q_k v_k)$.`,
      },
      {
        title: "Vérifier",
        detail: r`Calculer $au + bv$ : il doit valoir exactement $d$. Une erreur de signe dans la remontée est fréquente, et ce contrôle la détecte immédiatement.`,
      },
      {
        title: "Décrire tous les coefficients",
        detail: r`Si $au_0 + bv_0 = d$ avec $d \neq 0$, les couples $(u, v)$ tels que $au + bv = d$ sont exactement les $\left(u_0 + k\frac{b}{d},\ v_0 - k\frac{a}{d}\right)$, $k \in \mathbb{Z}$ : par différence, $\frac{a}{d}(u - u_0) = -\frac{b}{d}(v - v_0)$, et $\frac{a}{d}$, $\frac{b}{d}$ sont premiers entre eux, donc le lemme de Gauss conclut.`,
      },
    ],
    pitfalls: [
      {
        statement: r`Conclure $a \wedge b = d$ d'une relation $au + bv = d$ avec $d > 1$.`,
        counterexample: r`$4 \times 5 + 6 \times (-2) = 8$, mais $4 \wedge 6 = 2$. Une relation $au + bv = d$ prouve seulement que $a \wedge b$ divise $d$ ; elle ne caractérise le PGCD que si $d = 1$, ou si l'on sait par ailleurs que $d$ divise $a$ et $b$.`,
      },
      {
        statement: r`Parler « des » coefficients de Bézout comme s'ils étaient uniques.`,
        counterexample: r`$3 \times 2 + 5 \times (-1) = 1$ et $3 \times (-3) + 5 \times 2 = 1$ : deux couples différents pour le même PGCD. Un énoncé qui demande « les » coefficients attend en général un couple particulier, ou leur description complète.`,
      },
      {
        statement: r`Pour un PGCD d'expressions en $n$, s'arrêter à un reste constant sans discuter selon $n$.`,
        counterexample: r`$(n^2 + 1) \wedge (n + 1) = 2 \wedge (n + 1)$ ne vaut pas toujours $1$ : il vaut $2$ dès que $n$ est impair.`,
      },
    ],
    workedExample: {
      statement: r`Calculer $d = 1071 \wedge 462$, trouver $u, v \in \mathbb{Z}$ tels que $1071u + 462v = d$, puis décrire tous ces couples.`,
      solution: r`Divisions successives :

$$1071 = 2 \times 462 + 147, \qquad 462 = 3 \times 147 + 21, \qquad 147 = 7 \times 21.$$

Le dernier reste non nul est $d = 21$. En remontant :

$$21 = 462 - 3 \times 147 = 462 - 3 \times (1071 - 2 \times 462) = 7 \times 462 - 3 \times 1071.$$

Donc $(u_0, v_0) = (-3, 7)$ ; contrôle : $7 \times 462 - 3 \times 1071 = 3234 - 3213 = 21$.

Comme $\frac{1071}{21} = 51$ et $\frac{462}{21} = 22$, tous les couples sont $(u, v) = (-3 + 22k,\ 7 - 51k)$, $k \in \mathbb{Z}$.`,
    },
  },
};
