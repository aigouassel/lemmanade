import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const SEQUENCE_LIMITS_COURSE: HandwrittenSheet = {
  notion: "sequence-limits",
  kind: "course",
  content: {
    intro: r`Dire qu'une suite réelle $(u_n)$ tend vers $\ell$, c'est dire que ses termes finissent par rester aussi près de $\ell$ qu'on le souhaite. La définition avec $\varepsilon$ rend cette idée précise ; les théorèmes d'opérations, de comparaison et d'encadrement permettent ensuite de calculer des limites sans y revenir à chaque fois.`,
    definitions: [
      {
        term: "Suite convergente",
        statement: r`Une suite réelle $(u_n)$ **converge vers** le réel $\ell$ si

$$\forall \varepsilon > 0, \quad \exists N \in \mathbb{N}, \quad \forall n \ge N, \quad |u_n - \ell| \le \varepsilon.$$

On note $u_n \to \ell$ ou $\lim u_n = \ell$. Une suite qui ne converge vers aucun réel est dite **divergente**. On obtient une définition équivalente en remplaçant $\le \varepsilon$ par $< \varepsilon$.`,
      },
      {
        term: "Limite infinie",
        statement: r`$(u_n)$ **tend vers** $+\infty$ si

$$\forall A \in \mathbb{R}, \quad \exists N \in \mathbb{N}, \quad \forall n \ge N, \quad u_n \ge A,$$

et vers $-\infty$ si $(-u_n)$ tend vers $+\infty$. Une telle suite est divergente : « convergente » signifie « de limite **finie** ».`,
      },
      {
        term: "Suite majorée, minorée, bornée",
        statement: r`$(u_n)$ est **majorée** s'il existe $M$ tel que $u_n \le M$ pour tout $n$, **minorée** s'il existe $m$ tel que $u_n \ge m$ pour tout $n$, **bornée** si elle est les deux, c'est-à-dire s'il existe $K$ tel que $|u_n| \le K$ pour tout $n$. Une propriété est vraie **à partir d'un certain rang** s'il existe $N$ tel qu'elle soit vraie pour tout $n \ge N$.`,
      },
    ],
    theorems: [
      {
        name: "Unicité de la limite",
        statement: r`Si une suite converge, sa limite est unique. Plus généralement, une suite a au plus une limite dans $\mathbb{R} \cup \{-\infty, +\infty\}$.`,
        proofIdea: r`Si $u_n \to \ell$ et $u_n \to \ell'$ avec $\ell \ne \ell'$, prendre $\varepsilon = \frac{|\ell - \ell'|}{3}$ : pour $n$ assez grand, $|\ell - \ell'| \le |\ell - u_n| + |u_n - \ell'| \le 2\varepsilon < |\ell - \ell'|$, ce qui est absurde.`,
      },
      {
        name: "Toute suite convergente est bornée",
        statement: r`Si $(u_n)$ converge, alors $(u_n)$ est bornée. La réciproque est fausse.`,
        proofIdea: r`Avec $\varepsilon = 1$ : à partir d'un rang $N$, $|u_n| \le |\ell| + 1$. Les termes précédents sont en nombre fini : $K = \max(|u_0|, \dots, |u_{N-1}|, |\ell| + 1)$ convient. La suite $((-1)^n)$ est bornée et divergente.`,
      },
      {
        name: "Opérations sur les limites",
        statement: r`Si $u_n \to \ell$ et $v_n \to \ell'$ (limites finies), alors $u_n + v_n \to \ell + \ell'$, $\lambda u_n \to \lambda \ell$ pour tout réel $\lambda$, et $u_n v_n \to \ell \ell'$. Si de plus $\ell' \ne 0$, alors $v_n \ne 0$ à partir d'un certain rang et $\frac{u_n}{v_n} \to \frac{\ell}{\ell'}$. Enfin, le produit d'une suite **bornée** par une suite qui tend vers $0$ tend vers $0$.`,
        proofIdea: r`Pour le produit, écrire $u_n v_n - \ell \ell' = (u_n - \ell)\,v_n + \ell\,(v_n - \ell')$ : $(v_n)$ est bornée car convergente, et chaque terme tend vers $0$. Pour le quotient, $|v_n| \ge \frac{|\ell'|}{2} > 0$ à partir d'un certain rang, ce qui permet de majorer $\left| \frac{1}{v_n} - \frac{1}{\ell'} \right| = \frac{|v_n - \ell'|}{|v_n|\,|\ell'|}$.`,
      },
      {
        name: "Passage à la limite dans une inégalité",
        statement: r`Si $u_n \le v_n$ à partir d'un certain rang, et si $u_n \to \ell$ et $v_n \to \ell'$, alors $\ell \le \ell'$. Les inégalités **strictes** deviennent **larges** à la limite.`,
        proofIdea: r`Par l'absurde : si $\ell > \ell'$, prendre $\varepsilon = \frac{\ell - \ell'}{3}$. Pour $n$ assez grand, $u_n \ge \ell - \varepsilon > \ell' + \varepsilon \ge v_n$, ce qui contredit $u_n \le v_n$. Pour le caractère large : $\frac{1}{n + 1} > 0$ pour tout $n$, mais la limite est $0$.`,
      },
      {
        name: "Théorème d'encadrement (des gendarmes)",
        statement: r`Si $u_n \le v_n \le w_n$ à partir d'un certain rang, et si $(u_n)$ et $(w_n)$ convergent vers la **même** limite $\ell$, alors $(v_n)$ converge et sa limite est $\ell$. Version infinie : si $u_n \le v_n$ à partir d'un certain rang et $u_n \to +\infty$, alors $v_n \to +\infty$.`,
        proofIdea: r`Pour $n$ assez grand, $\ell - \varepsilon \le u_n \le v_n \le w_n \le \ell + \varepsilon$. Contrairement au théorème précédent, la convergence de $(v_n)$ n'est pas une hypothèse : c'est une conclusion.`,
      },
    ],
    examples: [
      {
        statement: r`$\frac{1}{n} \to 0$, par la définition.`,
        explanation: r`Soit $\varepsilon > 0$. Par la propriété d'Archimède, il existe un entier $N \ge 1$ tel que $N > \frac{1}{\varepsilon}$. Pour tout $n \ge N$, $\left| \frac{1}{n} - 0 \right| = \frac{1}{n} \le \frac{1}{N} < \varepsilon$.`,
      },
      {
        statement: r`La suite $((-1)^n)$ est bornée mais n'a pas de limite.`,
        explanation: r`Si elle convergeait vers $\ell$, on aurait pour $n$ assez grand $|u_n - \ell| \le \frac{1}{2}$ et $|u_{n+1} - \ell| \le \frac{1}{2}$, donc $|u_{n+1} - u_n| \le 1$. Or $|u_{n+1} - u_n| = 2$ pour tout $n$. Elle ne tend pas non plus vers $\pm\infty$, puisqu'elle est bornée.`,
      },
      {
        statement: r`Suite géométrique $(q^n)$ : elle tend vers $0$ si $|q| < 1$, vers $1$ si $q = 1$, vers $+\infty$ si $q > 1$, et n'a pas de limite si $q \le -1$.`,
        explanation: r`L'inégalité de Bernoulli donne $(1 + h)^n \ge 1 + nh$ pour $h > 0$. Si $q > 1$, écrire $q = 1 + h$ : $q^n \ge 1 + nh \to +\infty$. Si $0 < |q| < 1$, écrire $\frac{1}{|q|} = 1 + h$ : $|q^n| \le \frac{1}{1 + nh} \to 0$. Si $q \le -1$, $|q^{n+1} - q^n| = |q|^n\,|q - 1| \ge 2$, donc la suite ne converge pas, et elle change de signe à chaque rang, donc ne tend ni vers $+\infty$ ni vers $-\infty$.`,
      },
    ],
  },
};

export const SEQUENCE_LIMITS_METHOD: HandwrittenSheet = {
  notion: "sequence-limits",
  kind: "method",
  content: {
    goal: r`Déterminer la limite d'une suite donnée par une formule explicite, ou démontrer une convergence en revenant à la définition avec $\varepsilon$.`,
    whenToUse: r`La suite est donnée par une expression en $n$ (quotient de polynômes, racines, puissances, termes oscillants comme $(-1)^n$ ou $\sin n$) et on demande sa limite ; ou l'énoncé impose « en utilisant la définition ».`,
    steps: [
      {
        title: "Tenter les opérations, repérer la forme indéterminée",
        detail: r`Chercher la limite de chaque morceau. Si les théorèmes d'opérations s'appliquent, conclure. Sinon, nommer la forme indéterminée rencontrée : « $\infty - \infty$ », « $0 \times \infty$ », « $\frac{\infty}{\infty}$ » ou « $\frac{0}{0}$ ».`,
      },
      {
        title: "Lever l'indétermination en transformant l'expression",
        detail: r`Dans un quotient ou une somme, **factoriser par le terme dominant** au numérateur et au dénominateur. Pour une différence de racines, multiplier et diviser par la **quantité conjuguée** : $\sqrt{a} - \sqrt{b} = \frac{a - b}{\sqrt{a} + \sqrt{b}}$.`,
      },
      {
        title: "Encadrer les termes qui oscillent",
        detail: r`Un terme borné sans limite ($(-1)^n$, $\sin n$, une partie entière) ne se traite pas par opérations : on l'encadre, puis on applique le théorème des gendarmes, ou « bornée $\times$ tend vers $0$ ».`,
      },
      {
        title: "Avec la définition : majorer l'écart, puis résoudre",
        detail: r`Calculer $|u_n - \ell|$ et le majorer par une expression **simple** $\alpha_n$ qui tend vers $0$ (par exemple $\frac{C}{n}$). Fixer $\varepsilon > 0$, résoudre $\alpha_n \le \varepsilon$, et en déduire un rang $N$ explicite. On n'a pas à trouver le plus petit $N$ possible : n'importe quel rang qui convient suffit.`,
      },
    ],
    pitfalls: [
      {
        statement: r`Passer à la limite dans une égalité ou une inégalité avant d'avoir prouvé que la limite existe.`,
        counterexample: r`Pour $u_n = (-1)^n$, on a $u_{n+1} = -u_n$. Écrire « à la limite, $\ell = -\ell$ donc $\ell = 0$ » est faux : la suite n'a pas de limite.`,
      },
      {
        statement: r`Croire que $u_{n+1} - u_n \to 0$ entraîne la convergence de $(u_n)$.`,
        counterexample: r`$u_n = \sqrt{n}$ vérifie $u_{n+1} - u_n = \frac{1}{\sqrt{n + 1} + \sqrt{n}} \to 0$, et pourtant $u_n \to +\infty$.`,
      },
      {
        statement: r`Conclure sur une forme indéterminée « à vue » : « $\infty - \infty$ » peut donner n'importe quoi.`,
        counterexample: r`$(n + 1) - n \to 1$, $n^2 - n \to +\infty$, $n - n^2 \to -\infty$, et $(n + (-1)^n) - n$ n'a pas de limite : quatre différences de suites qui tendent vers $+\infty$.`,
      },
    ],
    workedExample: {
      statement: r`1. Déterminer la limite de $u_n = \sqrt{n^2 + 3n} - n$.

2. Montrer, en revenant à la définition, que $v_n = \dfrac{2n + (-1)^n}{n + 3}$ converge vers $2$.`,
      solution: r`**1.** C'est une forme « $\infty - \infty$ ». Avec la quantité conjuguée, pour $n \ge 1$ :

$$u_n = \frac{(n^2 + 3n) - n^2}{\sqrt{n^2 + 3n} + n} = \frac{3n}{n\sqrt{1 + \frac{3}{n}} + n} = \frac{3}{\sqrt{1 + \frac{3}{n}} + 1}.$$

Reste à voir que $\sqrt{1 + \frac{3}{n}} \to 1$. Pour tout réel $x \ge 1$, $1 \le \sqrt{x} \le x$, donc

$$1 \le \sqrt{1 + \frac{3}{n}} \le 1 + \frac{3}{n},$$

et le théorème d'encadrement donne $\sqrt{1 + \frac{3}{n}} \to 1$. Par opérations (le dénominateur tend vers $2 \ne 0$) : $u_n \to \frac{3}{2}$.

**2.** Calculons l'écart à la limite annoncée :

$$|v_n - 2| = \left| \frac{2n + (-1)^n - 2(n + 3)}{n + 3} \right| = \frac{|(-1)^n - 6|}{n + 3} \le \frac{7}{n + 3} \le \frac{7}{n} \quad (n \ge 1).$$

Soit $\varepsilon > 0$. Par la propriété d'Archimède, il existe un entier $N \ge 1$ tel que $N \ge \frac{7}{\varepsilon}$. Pour tout $n \ge N$ :

$$|v_n - 2| \le \frac{7}{n} \le \frac{7}{N} \le \varepsilon.$$

Donc $v_n \to 2$. On a majoré largement ($|(-1)^n - 6| \le 7$, puis $n + 3 \ge n$) : cela ne coûte rien, puisque seul compte le fait de trouver **un** rang $N$.`,
    },
  },
};
