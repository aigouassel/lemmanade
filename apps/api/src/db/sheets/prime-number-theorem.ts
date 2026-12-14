import type { HandwrittenSheet } from "./define.ts";

export const PRIME_NUMBER_THEOREM_COURSE: HandwrittenSheet = {
  notion: "prime-number-theorem",
  kind: "course",
  content: {
    intro: String.raw`Le théorème des nombres premiers décrit la répartition asymptotique des nombres premiers : il y en a environ $\frac{x}{\ln x}$ jusqu'à $x$. Il se démontre en traduisant le comptage des nombres premiers en propriétés analytiques de la fonction $\zeta$ au voisinage de la droite $\operatorname{Re}(s) = 1$, et il fournit les équivalents de la plupart des sommes portant sur les nombres premiers.`,
    definitions: [
      {
        term: String.raw`Fonction de compte $\pi$`,
        statement: String.raw`Pour $x$ réel, $\pi(x)$ est le nombre de nombres premiers $p \le x$ :
$$\pi(x) = \sum_{p \le x} 1.$$
On note $p_n$ le $n$-ième nombre premier ($p_1 = 2$, $p_2 = 3$, …), de sorte que $\pi(p_n) = n$. Dans toute la fiche, la lettre $p$ désigne un nombre premier.`,
      },
      {
        term: String.raw`Fonctions de Tchebychev $\theta$ et $\psi$`,
        statement: String.raw`Pour $x$ réel, on pose
$$\theta(x) = \sum_{p \le x} \ln p, \qquad \psi(x) = \sum_{n \le x} \Lambda(n) = \sum_{p^k \le x,\ k \ge 1} \ln p,$$
où $\Lambda$ est la **fonction de von Mangoldt** : $\Lambda(n) = \ln p$ si $n = p^k$ avec $k \ge 1$, et $\Lambda(n) = 0$ sinon. Ces sommes pondérées sont plus maniables que $\pi$, car $-\frac{\zeta'(s)}{\zeta(s)} = \sum_{n \ge 1} \frac{\Lambda(n)}{n^s}$ pour $\operatorname{Re}(s) > 1$.`,
      },
      {
        term: "Logarithme intégral",
        statement: String.raw`Pour $x \ge 2$, on pose
$$\mathrm{Li}(x) = \int_2^x \frac{\mathrm{d}t}{\ln t}.$$
Une intégration par parties donne $\mathrm{Li}(x) = \frac{x}{\ln x} - \frac{2}{\ln 2} + \int_2^x \frac{\mathrm{d}t}{\ln^2 t}$, d'où $\mathrm{Li}(x) \sim \frac{x}{\ln x}$ quand $x \to +\infty$.`,
      },
    ],
    theorems: [
      {
        name: "Encadrement de Tchebychev",
        statement: String.raw`Il existe deux constantes $0 < A < B$ telles que, pour tout réel $x \ge 2$,
$$A\,\frac{x}{\ln x} \le \pi(x) \le B\,\frac{x}{\ln x}.$$
De même, $\theta(x)$ et $\psi(x)$ sont encadrées par des multiples strictement positifs de $x$ pour $x \ge 2$.`,
        proofIdea: String.raw`Tout repose sur le coefficient $\binom{2n}{n}$, qui vérifie $\frac{4^n}{2n} \le \binom{2n}{n} \le 4^n$ pour $n \ge 1$. Majoration : le produit des nombres premiers de $]n, 2n]$ divise $\binom{2n}{n}$, donc $\theta(2n) - \theta(n) \le n \ln 4$ ; en sommant sur les puissances de $2$ on obtient $\theta(x) = O(x)$, puis $\pi(x) \le \sqrt{x} + \frac{\theta(x)}{\ln \sqrt{x}}$. Minoration : par la formule de Legendre, la puissance de $p$ qui divise exactement $\binom{2n}{n}$ est au plus $2n$, donc $\binom{2n}{n} \le (2n)^{\pi(2n)}$ et $\pi(2n) \ge \frac{n \ln 4}{\ln(2n)} - 1$.`,
      },
      {
        name: "Formes équivalentes",
        statement: String.raw`Quand $x \to +\infty$, les trois assertions suivantes sont équivalentes :
$$\pi(x) \sim \frac{x}{\ln x}, \qquad \theta(x) \sim x, \qquad \psi(x) \sim x.$$`,
        proofIdea: String.raw`D'abord $\psi(x) - \theta(x) = \sum_{k \ge 2} \theta(x^{1/k})$, somme qui n'a que $O(\ln x)$ termes non nuls, chacun majoré par $\theta(\sqrt{x}) \le \sqrt{x} \ln x$ : donc $\psi(x) - \theta(x) = O(\sqrt{x} \ln^2 x) = o(x)$. Ensuite $\theta(x) \le \pi(x) \ln x$, et pour $0 < \varepsilon < 1$, en ne gardant que les $p > x^{1 - \varepsilon}$, $\theta(x) \ge (1 - \varepsilon) \ln x \,\big(\pi(x) - x^{1 - \varepsilon}\big)$. Comme $x^{1 - \varepsilon} = o\big(\frac{x}{\ln x}\big)$, on compare les limites inférieures et supérieures de $\frac{\theta(x)}{x}$ et de $\frac{\pi(x) \ln x}{x}$, puis on fait tendre $\varepsilon$ vers $0$.`,
      },
      {
        name: String.raw`Non-annulation de $\zeta$ sur la droite $\operatorname{Re}(s) = 1$`,
        statement: String.raw`On note encore $\zeta$ le prolongement méromorphe de $\zeta$ au demi-plan $\operatorname{Re}(s) > 0$, dont le seul pôle est $s = 1$ (pôle simple). Alors, pour tout réel $t \neq 0$,
$$\zeta(1 + it) \neq 0.$$`,
        proofIdea: String.raw`Pour $\sigma > 1$, le produit eulérien donne $\ln |\zeta(\sigma + it)| = \sum_{p} \sum_{k \ge 1} \frac{\cos(k t \ln p)}{k\, p^{k\sigma}}$. L'inégalité $3 + 4\cos u + \cos 2u = 2(1 + \cos u)^2 \ge 0$ entraîne alors
$$\zeta(\sigma)^3\, |\zeta(\sigma + it)|^4\, |\zeta(\sigma + 2it)| \ge 1.$$
Si $\zeta(1 + it) = 0$, alors quand $\sigma \to 1^+$ : $\zeta(\sigma)^3 = O\big((\sigma - 1)^{-3}\big)$, $|\zeta(\sigma + it)|^4 = O\big((\sigma - 1)^4\big)$ et $\zeta(\sigma + 2it)$ reste borné. Le produit tend vers $0$ : contradiction.`,
      },
      {
        name: "Théorème des nombres premiers (Hadamard, de la Vallée Poussin, 1896)",
        statement: String.raw`Quand $x \to +\infty$,
$$\pi(x) \sim \frac{x}{\ln x}.$$
De façon équivalente : $\pi(x) \sim \mathrm{Li}(x)$, ou $\theta(x) \sim x$, ou $\psi(x) \sim x$.`,
        proofIdea: String.raw`On montre $\psi(x) \sim x$. Pour $\operatorname{Re}(s) > 1$, une sommation d'Abel donne $-\frac{\zeta'(s)}{\zeta(s)} = s \int_1^{+\infty} \frac{\psi(x)}{x^{s+1}}\,\mathrm{d}x$, donc
$$\int_1^{+\infty} \frac{\psi(x) - x}{x^{s+1}}\,\mathrm{d}x = -\frac{\zeta'(s)}{s\,\zeta(s)} - \frac{1}{s - 1}.$$
Comme $\zeta$ a un pôle simple en $1$ et ne s'annule pas sur $\operatorname{Re}(s) = 1$, le membre de droite se prolonge en une fonction holomorphe au voisinage du demi-plan fermé $\operatorname{Re}(s) \ge 1$. Un théorème taubérien (le théorème analytique de Newman), applicable car $\psi(x) = O(x)$ d'après Tchebychev, donne la convergence de $\int_1^{+\infty} \frac{\psi(x) - x}{x^2}\,\mathrm{d}x$ (le théorème de Wiener-Ikehara donnerait directement $\psi(x) \sim x$). Enfin la croissance de $\psi$ conclut : si $\psi(x) \ge \lambda x$ avec $\lambda > 1$ pour des $x$ arbitrairement grands, alors $\int_x^{\lambda x} \frac{\psi(t) - t}{t^2}\,\mathrm{d}t \ge \int_1^{\lambda} \frac{\lambda - u}{u^2}\,\mathrm{d}u > 0$, ce qui contredit le critère de Cauchy ; de même pour $\psi(x) \le \lambda x$ avec $\lambda < 1$.`,
      },
      {
        name: String.raw`Équivalent du $n$-ième nombre premier`,
        statement: String.raw`Quand $n \to +\infty$,
$$p_n \sim n \ln n.$$`,
        proofIdea: String.raw`En appliquant le théorème en $x = p_n$ : $n = \pi(p_n) \sim \frac{p_n}{\ln p_n}$. En prenant le logarithme (licite car les deux membres tendent vers $+\infty$), $\ln n = \ln p_n - \ln \ln p_n + o(1) \sim \ln p_n$. Donc $p_n \sim n \ln p_n \sim n \ln n$.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Ordres de grandeur en $x = 10^6$.`,
        explanation: String.raw`On a $\pi(10^6) = 78\,498$, alors que $\frac{10^6}{\ln 10^6} \approx 72\,382$ et $\mathrm{Li}(10^6) \approx 78\,627$. Le quotient $\frac{\pi(x) \ln x}{x}$ vaut encore environ $1{,}084$ : il tend vers $1$, mais lentement. $\mathrm{Li}(x)$ est une bien meilleure approximation de $\pi(x)$ que $\frac{x}{\ln x}$, même si les deux lui sont équivalents.`,
      },
      {
        statement: String.raw`La série des inverses des nombres premiers : $\displaystyle\sum_{p \le x} \frac{1}{p} \sim \ln \ln x$.`,
        explanation: String.raw`Par sommation d'Abel, $\sum_{p \le x} \frac{1}{p} = \frac{\pi(x)}{x} + \int_2^x \frac{\pi(t)}{t^2}\,\mathrm{d}t$. Le premier terme tend vers $0$. Dans l'intégrale, $\frac{\pi(t)}{t^2} \sim \frac{1}{t \ln t}$, fonction positive d'intégrale divergente : on peut intégrer l'équivalent, et $\int_2^x \frac{\mathrm{d}t}{t \ln t} = \ln \ln x - \ln \ln 2$. Ainsi les nombres premiers sont de densité nulle ($\frac{\pi(x)}{x} \to 0$) mais assez nombreux pour que $\sum \frac{1}{p}$ diverge.`,
      },
      {
        statement: String.raw`Nombres premiers dans $]x, (1 + \varepsilon)x]$, et cas limite des intervalles courts.`,
        explanation: String.raw`Fixons $\varepsilon > 0$. Comme $\ln\big((1 + \varepsilon)x\big) \sim \ln x$, on a $\pi\big((1 + \varepsilon)x\big) = (1 + \varepsilon)\frac{x}{\ln x} + o\big(\frac{x}{\ln x}\big)$, donc
$$\pi\big((1 + \varepsilon)x\big) - \pi(x) \sim \varepsilon\,\frac{x}{\ln x}.$$
En particulier, pour $x$ assez grand, il y a un nombre premier dans $]x, (1 + \varepsilon)x]$. En revanche, le théorème ne dit rien sur $]x, x + \sqrt{x}]$ : la différence $\pi(x + \sqrt{x}) - \pi(x)$ est seulement un $o\big(\frac{x}{\ln x}\big)$, ce qui ne garantit même pas qu'elle soit non nulle.`,
      },
    ],
  },
};

export const PRIME_NUMBER_THEOREM_METHOD: HandwrittenSheet = {
  notion: "prime-number-theorem",
  kind: "method",
  content: {
    goal: String.raw`Obtenir l'équivalent d'une quantité portant sur les nombres premiers (une somme $\sum_{p \le x} f(p)$, le $n$-ième nombre premier, un nombre de nombres premiers dans un intervalle) à partir de $\pi(x) \sim \frac{x}{\ln x}$.`,
    whenToUse: String.raw`L'énoncé demande un équivalent, et non un simple encadrement, d'une somme ou d'un produit indexé par les nombres premiers ; ou bien il faut comparer $\pi$, $\theta$, $\psi$ et $p_n$ entre eux. Pour un simple ordre de grandeur, l'encadrement de Tchebychev suffit souvent.`,
    steps: [
      {
        title: String.raw`Écrire la quantité à l'aide de $\pi$, $\theta$ ou $\psi$`,
        detail: String.raw`Une somme $\sum_{p \le x} f(p)$ se rattache à $\pi$ ; une somme $\sum_{p \le x} f(p) \ln p$ ou un produit de nombres premiers se rattache à $\theta$ (par exemple $\prod_{p \le x} p = e^{\theta(x)}$) ; une somme sur les puissances de nombres premiers, ou faisant intervenir $\Lambda$, se rattache à $\psi$.`,
      },
      {
        title: "Faire une sommation d'Abel",
        detail: String.raw`Pour $f$ de classe $C^1$ sur $[2, x]$,
$$\sum_{p \le x} f(p) = \pi(x) f(x) - \int_2^x \pi(t) f'(t)\,\mathrm{d}t.$$
La somme discrète est remplacée par un terme de bord et une intégrale où $\pi$ apparaît explicitement.`,
      },
      {
        title: "Remplacer par l'équivalent et intégrer",
        detail: String.raw`Le terme de bord se traite directement. Dans l'intégrale, on remplace $\pi(t)$ par $\frac{t}{\ln t}$ grâce à l'intégration des relations de comparaison : si $g \sim h$ en $+\infty$, avec $h$ positive et $\int_2^{+\infty} h$ divergente, alors $\int_2^x g \sim \int_2^x h$. L'intégrale obtenue s'estime par une intégration par parties, qui fait apparaître un reste négligeable.`,
      },
      {
        title: "Rassembler en surveillant les termes dominants",
        detail: String.raw`Écrire chaque morceau sous la forme $c\,u(x) + o(u(x))$ avec la même fonction de référence $u$. La somme vaut alors $(c_1 + c_2)\,u(x) + o(u(x))$, et l'on n'a un équivalent que si $c_1 + c_2 \neq 0$.`,
      },
      {
        title: String.raw`Pour passer de $\pi$ à $p_n$ : prendre le logarithme`,
        detail: String.raw`De $n = \pi(p_n) \sim \frac{p_n}{\ln p_n}$ on tire d'abord $\ln n \sim \ln p_n$ (le logarithme d'un équivalent qui tend vers $+\infty$), puis $p_n \sim n \ln n$. Le même procédé inverse toute relation du type $\pi(x) \sim \frac{x}{\ln x}$.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Soustraire deux équivalents de même terme dominant, par exemple pour compter les nombres premiers d'un intervalle court.`,
        counterexample: String.raw`De $\pi(x + 1) \sim \frac{x}{\ln x}$ et $\pi(x) \sim \frac{x}{\ln x}$ on ne peut pas déduire $\pi(x + 1) - \pi(x) \sim \frac{1}{\ln x}$ : pour tout entier impair $m \ge 3$, $m + 1$ est pair et composé, donc $\pi(m + 1) - \pi(m) = 0$.`,
      },
      {
        statement: String.raw`Passer à l'exponentielle dans un équivalent.`,
        counterexample: String.raw`$\theta(x) \sim x$ ne donne pas $\prod_{p \le x} p \sim e^x$ : il faudrait $\theta(x) - x \to 0$, ce qui est faux car $\theta(x) - x$ fait un saut de $\ln p \ge \ln 2$ en chaque nombre premier $p$. On a seulement $\prod_{p \le x} p = e^{x(1 + o(1))}$.`,
      },
      {
        statement: String.raw`Lire $\pi(x) \sim \frac{x}{\ln x}$ comme « $\pi(x) - \frac{x}{\ln x}$ est petit ».`,
        counterexample: String.raw`En $x = 10^6$, $\pi(x) - \frac{x}{\ln x} \approx 78\,498 - 72\,382 = 6\,116$. L'équivalent affirme seulement que cet écart est négligeable devant $\frac{x}{\ln x}$.`,
      },
      {
        statement: String.raw`Intégrer un équivalent sans vérifier les hypothèses : la fonction de référence doit être de signe constant et son intégrale doit diverger (dans le cas convergent, ce sont les restes que l'on compare).`,
      },
    ],
    workedExample: {
      statement: String.raw`Montrer que, quand $x \to +\infty$,
$$\sum_{p \le x} p \sim \frac{x^2}{2 \ln x},$$
et en déduire un équivalent de la moyenne arithmétique des nombres premiers inférieurs ou égaux à $x$.`,
      solution: String.raw`**Sommation d'Abel.** Avec $f(t) = t$, pour $x \ge 2$ :
$$\sum_{p \le x} p = x\,\pi(x) - \int_2^x \pi(t)\,\mathrm{d}t.$$

**Terme de bord.** Par le théorème des nombres premiers, $x\,\pi(x) = \frac{x^2}{\ln x} + o\big(\frac{x^2}{\ln x}\big)$.

**Intégrale.** Posons $I(x) = \int_2^x \frac{t}{\ln t}\,\mathrm{d}t$. La fonction $t \mapsto \frac{t}{\ln t}$ est positive sur $[2, +\infty[$ et tend vers $+\infty$, donc $I(x) \to +\infty$. Comme $\pi(t) \sim \frac{t}{\ln t}$, l'intégration des relations de comparaison donne $\int_2^x \pi(t)\,\mathrm{d}t \sim I(x)$.

Calculons un équivalent de $I(x)$ en intégrant par parties (on primitive $t$, on dérive $\frac{1}{\ln t}$, de dérivée $-\frac{1}{t \ln^2 t}$) :
$$I(x) = \left[\frac{t^2}{2 \ln t}\right]_2^x + \int_2^x \frac{t}{2 \ln^2 t}\,\mathrm{d}t = \frac{x^2}{2 \ln x} - \frac{2}{\ln 2} + \int_2^x \frac{t}{2 \ln^2 t}\,\mathrm{d}t.$$
Or $\frac{t}{2 \ln^2 t} = o\big(\frac{t}{\ln t}\big)$ et $I$ diverge, donc la dernière intégrale est un $o(I(x))$. Ainsi $I(x)\,(1 + o(1)) = \frac{x^2}{2 \ln x} - \frac{2}{\ln 2}$, d'où
$$\int_2^x \pi(t)\,\mathrm{d}t \sim I(x) \sim \frac{x^2}{2 \ln x}.$$

**Conclusion.** Les deux morceaux s'écrivent avec la même fonction de référence $\frac{x^2}{\ln x}$ :
$$\sum_{p \le x} p = \frac{x^2}{\ln x} - \frac{1}{2}\,\frac{x^2}{\ln x} + o\Big(\frac{x^2}{\ln x}\Big) = \frac{x^2}{2 \ln x} + o\Big(\frac{x^2}{\ln x}\Big).$$
Les coefficients $1$ et $\frac{1}{2}$ sont distincts : la différence est bien un équivalent, $\sum_{p \le x} p \sim \frac{x^2}{2 \ln x}$.

**Moyenne.** La moyenne des nombres premiers $p \le x$ est $\frac{1}{\pi(x)} \sum_{p \le x} p$. Par quotient d'équivalents,
$$\frac{1}{\pi(x)} \sum_{p \le x} p \sim \frac{x^2}{2 \ln x} \cdot \frac{\ln x}{x} = \frac{x}{2}.$$

**Contrôle numérique.** Pour $x = 100$ : la somme des $25$ nombres premiers inférieurs à $100$ vaut $1060$, et $\frac{100^2}{2 \ln 100} \approx 1086$.`,
    },
  },
};
