import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const BOLZANO_WEIERSTRASS_COURSE: HandwrittenSheet = {
  notion: "bolzano-weierstrass",
  kind: "course",
  content: {
    intro: r`Extraire une sous-suite, c'est ne garder que certains termes d'une suite, sans changer leur ordre. Les sous-suites servent à prouver qu'une suite diverge, et le théorème de Bolzano-Weierstrass affirme qu'une suite bornée, même divergente, contient toujours une sous-suite convergente : c'est l'outil d'existence derrière les grands théorèmes sur les fonctions continues sur un segment.`,
    definitions: [
      {
        term: "Suite extraite (sous-suite)",
        statement: r`Une **suite extraite** (ou **sous-suite**) de $(u_n)$ est une suite de la forme $(u_{\varphi(n)})$, où $\varphi : \mathbb{N} \to \mathbb{N}$ est **strictement croissante**. L'application $\varphi$ s'appelle une **extractrice**. Exemples : $(u_{2n})$, $(u_{2n+1})$, $(u_{n^2})$. Une extractrice vérifie $\varphi(n) \ge n$ pour tout $n$ (récurrence immédiate).`,
      },
      {
        term: "Valeur d'adhérence",
        statement: r`Un réel $a$ est une **valeur d'adhérence** de $(u_n)$ s'il existe une sous-suite de $(u_n)$ qui converge vers $a$.`,
      },
    ],
    theorems: [
      {
        name: "Sous-suites d'une suite qui a une limite",
        statement: r`Si $(u_n)$ tend vers $\ell$ (réel, $+\infty$ ou $-\infty$), alors **toute** sous-suite de $(u_n)$ tend vers $\ell$. Par contraposée : si deux sous-suites ont des limites différentes, ou si une sous-suite n'a pas de limite, alors $(u_n)$ n'a pas de limite.`,
        proofIdea: r`Pour $\ell$ réel : soit $\varepsilon > 0$ et $N$ tel que $|u_n - \ell| \le \varepsilon$ pour $n \ge N$. Si $n \ge N$, alors $\varphi(n) \ge n \ge N$, donc $|u_{\varphi(n)} - \ell| \le \varepsilon$. Même raisonnement pour une limite infinie.`,
      },
      {
        name: "Termes pairs et impairs",
        statement: r`Si $(u_{2n})$ et $(u_{2n+1})$ tendent vers la **même** limite $\ell$, alors $(u_n)$ tend vers $\ell$.`,
        proofIdea: r`Soit $\varepsilon > 0$, $N_1$ tel que $|u_{2n} - \ell| \le \varepsilon$ pour $n \ge N_1$, et $N_2$ tel que $|u_{2n+1} - \ell| \le \varepsilon$ pour $n \ge N_2$. Tout entier $p \ge \max(2N_1, 2N_2 + 1)$ est de la forme $2n$ avec $n \ge N_1$ ou $2n + 1$ avec $n \ge N_2$ : donc $|u_p - \ell| \le \varepsilon$. L'argument marche parce que les indices pairs et impairs recouvrent **tous** les entiers.`,
      },
      {
        name: "Théorème de Bolzano-Weierstrass",
        statement: r`Toute suite réelle **bornée** admet une sous-suite convergente. Autrement dit : toute suite réelle bornée a au moins une valeur d'adhérence.`,
        proofIdea: r`Par dichotomie. La suite est à valeurs dans un segment $[a_0, b_0]$. On le coupe en son milieu : l'une au moins des deux moitiés contient $u_n$ pour une infinité d'indices $n$ ; on la note $[a_1, b_1]$, et on recommence. Les suites $(a_k)$ et $(b_k)$ sont adjacentes, car $b_k - a_k = \frac{b_0 - a_0}{2^k}$ : elles ont une limite commune $\ell$. Comme chaque $[a_k, b_k]$ contient des termes d'indices arbitrairement grands, on choisit de proche en proche $\varphi(k) > \varphi(k - 1)$ tel que $u_{\varphi(k)} \in [a_k, b_k]$. Par encadrement, $u_{\varphi(k)} \to \ell$. Autre preuve : toute suite réelle admet une sous-suite monotone, qui converge si la suite est bornée.`,
      },
      {
        name: "Suite bornée à une seule valeur d'adhérence",
        statement: r`Une suite réelle **bornée** qui possède une unique valeur d'adhérence $\ell$ converge vers $\ell$.`,
        proofIdea: r`Par l'absurde : si $(u_n)$ ne converge pas vers $\ell$, il existe $\varepsilon > 0$ tel que $|u_n - \ell| > \varepsilon$ pour une infinité d'indices, ce qui fournit une sous-suite $(u_{\varphi(n)})$ restant à distance $> \varepsilon$ de $\ell$. Elle est bornée : Bolzano-Weierstrass en extrait une sous-suite convergente, de limite $\ell'$ avec $|\ell' - \ell| \ge \varepsilon$. C'est une seconde valeur d'adhérence de $(u_n)$ : contradiction.`,
      },
    ],
    examples: [
      {
        statement: r`$u_n = (-1)^n$ a exactement deux valeurs d'adhérence, $1$ et $-1$, et diverge.`,
        explanation: r`$u_{2n} = 1 \to 1$ et $u_{2n+1} = -1 \to -1$ : deux sous-suites de limites différentes, donc $(u_n)$ n'a pas de limite. Il n'y a pas d'autre valeur d'adhérence : une sous-suite convergente ne prend que les valeurs $\pm 1$, et si elle converge elle est constante à partir d'un certain rang.`,
      },
      {
        statement: r`L'hypothèse « bornée » est nécessaire dans Bolzano-Weierstrass.`,
        explanation: r`$u_n = n$ n'a aucune sous-suite convergente : pour toute extractrice, $u_{\varphi(n)} = \varphi(n) \ge n$, donc toute sous-suite tend vers $+\infty$.`,
      },
      {
        statement: r`Une suite non bornée peut avoir une seule valeur d'adhérence sans converger.`,
        explanation: r`Soit $u_n = n$ si $n$ est pair et $u_n = 0$ si $n$ est impair. La sous-suite $(u_{2n+1})$ est nulle, donc $0$ est valeur d'adhérence. Une sous-suite convergente est bornée, donc ne contient qu'un nombre fini de termes d'indice pair : elle est nulle à partir d'un certain rang, et sa limite est $0$. Ainsi $0$ est la seule valeur d'adhérence, mais $(u_n)$ diverge puisque $u_{2n} \to +\infty$.`,
      },
    ],
  },
};

export const BOLZANO_WEIERSTRASS_METHOD: HandwrittenSheet = {
  notion: "bolzano-weierstrass",
  kind: "method",
  content: {
    goal: r`Utiliser des sous-suites pour prouver qu'une suite diverge, ou au contraire qu'elle converge, et manipuler correctement les extractions.`,
    whenToUse: r`Le terme général dépend de la parité de $n$ ou d'un motif périodique ($(-1)^n$, $\cos\frac{n\pi}{3}$, reste de $n$ modulo $k$) ; l'énoncé donne des informations sur certaines sous-suites ($(u_{2n})$, $(u_{3n})$…) ; ou bien on doit prouver une existence à partir d'une suite seulement **bornée**.`,
    steps: [
      {
        title: "Écrire les sous-suites naturelles",
        detail: r`Calculer $u_{2n}$ et $u_{2n+1}$, ou plus généralement $u_{kn + r}$ pour $r = 0, \dots, k - 1$ quand le motif est de période $k$. Ces expressions n'oscillent plus : on calcule leur limite par les techniques habituelles.`,
      },
      {
        title: "Pour prouver la divergence",
        detail: r`Exhiber **deux** sous-suites de limites différentes, ou **une** sous-suite divergente (par exemple non bornée). La contraposée du théorème sur les sous-suites conclut.`,
      },
      {
        title: "Pour prouver la convergence",
        detail: r`Montrer que des sous-suites dont les indices **recouvrent tous les entiers** (à partir d'un certain rang) ont la même limite : $(u_{2n})$ et $(u_{2n+1})$, ou les $k$ suites $(u_{kn+r})$. Si l'on ne connaît que des sous-suites qui ne recouvrent pas tout, on les relie en cherchant des sous-suites **communes** : $(u_{6n})$ est extraite à la fois de $(u_{2n})$ et de $(u_{3n})$.`,
      },
      {
        title: "Pour une existence : extraire par Bolzano-Weierstrass",
        detail: r`Si $(u_n)$ est bornée, on écrit : « il existe une extractrice $\varphi$ et un réel $\ell$ tels que $u_{\varphi(n)} \to \ell$ », puis on passe à la limite dans les relations vérifiées par $u_{\varphi(n)}$. Pour deux suites bornées $(u_n)$ et $(v_n)$, on extrait **successivement** : d'abord $\varphi$ pour $(u_n)$, puis on extrait de $(v_{\varphi(n)})$, qui est encore bornée.`,
      },
    ],
    pitfalls: [
      {
        statement: r`Conclure à la convergence parce que $(u_{2n})$ et $(u_{2n+1})$ convergent, sans vérifier que leurs limites sont **égales**.`,
        counterexample: r`Pour $u_n = (-1)^n$, les deux sous-suites sont constantes, donc convergentes, et la suite diverge.`,
      },
      {
        statement: r`Conclure à la convergence à partir de sous-suites de même limite qui ne recouvrent pas tous les indices.`,
        counterexample: r`Soit $u_n = 1$ si $n - 1$ est multiple de $6$, et $u_n = 0$ sinon. Un indice $2n$ ou $3n$ n'est jamais de la forme $6k + 1$, donc $u_{2n} = 0$ et $u_{3n} = 0$ pour tout $n$ : ces deux sous-suites tendent vers $0$. Mais $u_{6n+1} = 1$ : la suite diverge.`,
      },
      {
        statement: r`Extraire séparément de deux suites et utiliser les deux résultats ensemble : si $u_{\varphi(n)} \to \ell$ et $v_{\psi(n)} \to \ell'$ avec $\varphi \ne \psi$, on ne peut rien dire de $u_{\varphi(n)} + v_{\varphi(n)}$. Il faut une extractrice **commune**, obtenue par extractions successives.`,
      },
    ],
    workedExample: {
      statement: r`Soit $(u_n)$ une suite réelle telle que les trois sous-suites $(u_{2n})$, $(u_{2n+1})$ et $(u_{3n})$ convergent. Montrer que $(u_n)$ converge.`,
      solution: r`Notons $a$, $b$ et $c$ les limites respectives de $(u_{2n})$, $(u_{2n+1})$ et $(u_{3n})$. Il suffit de montrer que $a = b$ : le théorème sur les termes pairs et impairs donnera alors la convergence de $(u_n)$. L'idée est d'utiliser $(u_{3n})$ comme intermédiaire, car elle contient à la fois des termes d'indice pair et des termes d'indice impair.

**Montrons $a = c$.** On a $u_{6n} = u_{2 \cdot (3n)}$ : la suite $(u_{6n})$ est extraite de $(u_{2n})$, par l'extractrice $n \mapsto 3n$. Elle converge donc vers $a$. Mais on a aussi $u_{6n} = u_{3 \cdot (2n)}$ : $(u_{6n})$ est extraite de $(u_{3n})$, par l'extractrice $n \mapsto 2n$, et converge donc vers $c$. Par unicité de la limite, $a = c$.

**Montrons $b = c$.** On a $u_{6n+3} = u_{2(3n+1)+1}$ : la suite $(u_{6n+3})$ est extraite de $(u_{2n+1})$, par l'extractrice $n \mapsto 3n + 1$, et converge vers $b$. Et $u_{6n+3} = u_{3(2n+1)}$ : elle est extraite de $(u_{3n})$, par l'extractrice $n \mapsto 2n + 1$, et converge vers $c$. Par unicité de la limite, $b = c$.

**Conclusion.** $a = c = b$ : les sous-suites $(u_{2n})$ et $(u_{2n+1})$ convergent vers la même limite, donc $(u_n)$ converge.

Les trois hypothèses servent : avec seulement $(u_{2n})$ et $(u_{2n+1})$ convergentes, $u_n = (-1)^n$ est un contre-exemple.`,
    },
  },
};
