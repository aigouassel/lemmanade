import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const ROOTS_OF_UNITY_COURSE: HandwrittenSheet = {
  notion: "roots-of-unity",
  kind: "course",
  content: {
    intro: r`Dans $\mathbb{C}$, l'équation $z^n = 1$ a exactement $n$ solutions, toutes de module $1$ : les racines $n$-ièmes de l'unité. Elles forment un groupe fini pour la multiplication, et elles donnent d'un coup toutes les racines $n$-ièmes de n'importe quel complexe non nul.`,
    definitions: [
      {
        term: "Racine n-ième de l'unité",
        statement: r`Soit $n \ge 1$ un entier. Une **racine $n$-ième de l'unité** est un complexe $z$ tel que $z^n = 1$. Leur ensemble est noté $\mathbb{U}_n$. Il est contenu dans $\mathbb{U} = \{z \in \mathbb{C} \mid |z| = 1\}$, car $|z|^n = 1$ avec $|z| \ge 0$ impose $|z| = 1$.`,
      },
      {
        term: "Racine primitive",
        statement: r`Une racine $n$-ième de l'unité $\zeta$ est **primitive** si $\zeta^k \neq 1$ pour tout entier $k$ tel que $1 \le k < n$. Cela revient à dire que ses puissances $1, \zeta, \zeta^2, \dots, \zeta^{n-1}$ décrivent $\mathbb{U}_n$ tout entier.`,
      },
      {
        term: "Racine n-ième d'un complexe",
        statement: r`Pour $a \in \mathbb{C}$, une **racine $n$-ième** de $a$ est un complexe $z$ tel que $z^n = a$. La notation $\sqrt[n]{\ }$ reste réservée aux réels positifs : un complexe non nul a $n$ racines $n$-ièmes, dont aucune n'est privilégiée.`,
      },
    ],
    theorems: [
      {
        name: "Description de l'ensemble des racines n-ièmes de l'unité",
        statement: r`Soit $\omega = e^{2i\pi/n}$. Alors $\mathbb{U}_n$ a exactement $n$ éléments :
$$\mathbb{U}_n = \left\{ e^{2ik\pi/n} \mid 0 \le k \le n - 1 \right\} = \{1, \omega, \omega^2, \dots, \omega^{n-1}\}.$$
De plus, $\omega^k = \omega^{l}$ si et seulement si $k \equiv l \ [n]$. L'ensemble $\mathbb{U}_n$ est stable par produit et par passage à l'inverse : c'est un sous-groupe de $(\mathbb{U}, \times)$, et l'inverse de $z \in \mathbb{U}_n$ est $\bar{z} = z^{n-1}$.`,
        proofIdea: r`Écrire $z = \rho e^{i\theta}$ avec $\rho > 0$ : $z^n = 1$ équivaut à $\rho^n = 1$ et $n\theta \equiv 0 \ [2\pi]$, c'est-à-dire $\rho = 1$ et $\theta = \dfrac{2k\pi}{n}$ avec $k \in \mathbb{Z}$. Deux entiers $k$ et $l$ donnent le même complexe si et seulement si $\dfrac{2(k - l)\pi}{n}$ est un multiple de $2\pi$, soit $n \mid k - l$ : les valeurs $k = 0, \dots, n - 1$ donnent donc $n$ racines distinctes, et toutes les racines.`,
      },
      {
        name: "Factorisation, somme et produit",
        statement: r`Avec $\omega = e^{2i\pi/n}$ :
$$X^n - 1 = \prod_{k=0}^{n-1} \left(X - \omega^k\right), \qquad 1 + X + \dots + X^{n-1} = \prod_{k=1}^{n-1} \left(X - \omega^k\right).$$
Si $n \ge 2$, la somme des racines $n$-ièmes de l'unité est nulle : $1 + \omega + \dots + \omega^{n-1} = 0$. Plus généralement, pour $p \in \mathbb{Z}$, $\displaystyle\sum_{k=0}^{n-1} \omega^{kp}$ vaut $n$ si $n \mid p$ et $0$ sinon. Le produit des racines $n$-ièmes de l'unité vaut $(-1)^{n-1}$.`,
        proofIdea: r`$X^n - 1$ est unitaire de degré $n$ et a $n$ racines distinctes, d'où la factorisation ; la seconde s'obtient en divisant par $X - 1$. Si $n \nmid p$, alors $\omega^p \neq 1$ et la somme géométrique vaut $\dfrac{(\omega^p)^n - 1}{\omega^p - 1} = 0$ ; si $n \mid p$, chaque terme vaut $1$. Pour le produit : $\omega^{0 + 1 + \dots + (n-1)} = e^{\frac{2i\pi}{n} \cdot \frac{n(n-1)}{2}} = e^{i\pi(n-1)}$.`,
      },
      {
        name: "Racines primitives",
        statement: r`Pour $k \in \mathbb{Z}$, la racine $\omega^k = e^{2ik\pi/n}$ est primitive si et seulement si $k \wedge n = 1$. Il y a donc autant de racines primitives $n$-ièmes que d'entiers de $\{1, \dots, n\}$ premiers avec $n$ (ce nombre est l'indicatrice d'Euler $\varphi(n)$). Si $n$ est premier, toutes les racines $n$-ièmes autres que $1$ sont primitives.`,
        proofIdea: r`$(\omega^k)^m = 1$ équivaut à $n \mid km$. Si $k \wedge n = 1$, le lemme de Gauss donne $n \mid m$ : aucune puissance d'exposant $1 \le m < n$ ne vaut $1$. Si $d = k \wedge n > 1$, alors $m = \dfrac{n}{d} < n$ convient, car $km = \dfrac{k}{d}\, n$ est un multiple de $n$.`,
      },
      {
        name: "Racines n-ièmes d'un complexe non nul",
        statement: r`Soit $a = \rho e^{i\alpha}$ avec $\rho > 0$. L'équation $z^n = a$ a exactement $n$ solutions :
$$z_k = \sqrt[n]{\rho}\; e^{i\left(\frac{\alpha}{n} + \frac{2k\pi}{n}\right)}, \qquad 0 \le k \le n - 1.$$
Si $z_0$ est l'une d'elles, les solutions sont les $z_0\,\zeta$ avec $\zeta \in \mathbb{U}_n$. Pour $n \ge 2$, leur somme est nulle.`,
        proofIdea: r`$z_0 = \sqrt[n]{\rho}\, e^{i\alpha/n}$ vérifie $z_0^n = a$ et $z_0 \neq 0$. Alors $z^n = a$ équivaut à $\left(\dfrac{z}{z_0}\right)^n = 1$, c'est-à-dire $\dfrac{z}{z_0} \in \mathbb{U}_n$.`,
      },
    ],
    examples: [
      {
        statement: r`Les racines cubiques de l'unité : $\mathbb{U}_3 = \{1, j, j^2\}$ avec $j = e^{2i\pi/3}$.`,
        explanation: r`$j = -\dfrac{1}{2} + i\dfrac{\sqrt{3}}{2}$ et $j^2 = e^{4i\pi/3} = -\dfrac{1}{2} - i\dfrac{\sqrt{3}}{2} = \bar{j} = \dfrac{1}{j}$. Les deux relations à retenir sont $j^3 = 1$ et $1 + j + j^2 = 0$. Les racines $j$ et $j^2$ sont primitives ($3$ est premier).`,
      },
      {
        statement: r`$\mathbb{U}_4$ et $\mathbb{U}_6$ : quelles racines sont primitives ?`,
        explanation: r`$\mathbb{U}_4 = \{1, i, -1, -i\}$ : les primitives sont $i$ et $-i$ ($k = 1, 3$), alors que $-1 = i^2$ vérifie déjà $(-1)^2 = 1$. Dans $\mathbb{U}_6$, les entiers de $\{1, \dots, 6\}$ premiers avec $6$ sont $1$ et $5$ : les primitives sont $e^{i\pi/3}$ et $e^{5i\pi/3} = e^{-i\pi/3}$. Les autres sont déjà dans $\mathbb{U}_1$, $\mathbb{U}_2$ ou $\mathbb{U}_3$.`,
      },
      {
        statement: r`Les racines cubiques de $8i$.`,
        explanation: r`$8i = 8e^{i\pi/2}$, donc les solutions de $z^3 = 8i$ sont $2e^{i\left(\frac{\pi}{6} + \frac{2k\pi}{3}\right)}$ pour $k = 0, 1, 2$ : $2e^{i\pi/6} = \sqrt{3} + i$, $2e^{5i\pi/6} = -\sqrt{3} + i$ et $2e^{3i\pi/2} = -2i$. Leur somme est bien nulle, et l'on passe de l'une à la suivante en multipliant par $j$.`,
      },
    ],
  },
};

export const ROOTS_OF_UNITY_METHOD: HandwrittenSheet = {
  notion: "roots-of-unity",
  kind: "method",
  content: {
    goal: r`Résoudre dans $\mathbb{C}$ une équation qui se ramène à $Z^n = a$, en donnant toutes ses solutions sous une forme simplifiée.`,
    whenToUse: r`L'équation est de la forme $z^n = a$, ou le devient après un changement d'inconnue : $(z + 1)^n = (z - 1)^n$, $\left(\dfrac{z - i}{z + i}\right)^n = 1$, $z^{2n} + z^n + 1 = 0$ (poser $Z = z^n$)… On reconnaît deux puissances $n$-ièmes égales, ou un polynôme en $z^n$.`,
    steps: [
      {
        title: r`Se ramener à une équation $Z^n = a$`,
        detail: r`Pour $A^n = B^n$ : vérifier d'abord si $B = 0$ peut fournir une solution, puis, là où $B \neq 0$, poser $Z = \dfrac{A}{B}$ et résoudre $Z^n = 1$. Noter les valeurs de $z$ exclues par cette division.`,
      },
      {
        title: "Écrire le second membre sous forme trigonométrique",
        detail: r`$a = \rho e^{i\alpha}$ avec $\rho > 0$. Si $a = 1$, il n'y a rien à faire : les solutions sont les éléments de $\mathbb{U}_n$.`,
      },
      {
        title: r`Écrire les $n$ solutions en $Z$`,
        detail: r`$Z_k = \sqrt[n]{\rho}\, e^{i\left(\frac{\alpha}{n} + \frac{2k\pi}{n}\right)}$ pour $k = 0, \dots, n - 1$. Il en faut $n$, deux à deux distinctes : c'est le terme $\dfrac{2k\pi}{n}$ qui les fournit.`,
      },
      {
        title: r`Revenir à $z$`,
        detail: r`Pour chaque $k$, résoudre $\dfrac{A}{B} = Z_k$. Certaines valeurs de $k$ peuvent ne donner aucune solution (équation impossible, valeur exclue) : les écarter explicitement.`,
      },
      {
        title: "Simplifier et contrôler",
        detail: r`Simplifier les quotients du type $\dfrac{e^{i\theta} + 1}{e^{i\theta} - 1}$ par l'angle moitié. Contrôler le nombre de solutions : une équation polynomiale de degré $d$ a au plus $d$ solutions.`,
      },
    ],
    pitfalls: [
      {
        statement: r`Ne donner que les racines réelles, ou une seule racine, en raisonnant comme dans $\mathbb{R}$.`,
        counterexample: r`$z^4 = 16$ n'a pas pour seules solutions $2$ et $-2$ : il y a aussi $2i$ et $-2i$. De même $z^3 = 8$ a pour solutions $2$, $2j$ et $2j^2$.`,
      },
      {
        statement: r`Diviser l'argument par $n$ en oubliant le $2k\pi$ : de $n\theta \equiv \alpha \ [2\pi]$ on tire $\theta \equiv \dfrac{\alpha}{n} \ \left[\dfrac{2\pi}{n}\right]$, et non $\theta \equiv \dfrac{\alpha}{n} \ [2\pi]$.`,
      },
      {
        statement: r`Croire que toute racine $n$-ième de l'unité différente de $1$ est primitive : ce n'est vrai que si $n$ est premier.`,
        counterexample: r`Dans $\mathbb{U}_4$, le nombre $-1$ vérifie $(-1)^2 = 1$ : ses puissances ne donnent que $1$ et $-1$, pas $i$.`,
      },
      {
        statement: r`Garder toutes les valeurs de $k$ au retour à $z$, alors que l'une d'elles conduit à une équation sans solution (voir $k = 0$ dans l'exemple ci-dessous).`,
      },
    ],
    workedExample: {
      statement: r`Soit $n \ge 2$ un entier. Résoudre dans $\mathbb{C}$ l'équation $(z + 1)^n = (z - 1)^n$.`,
      solution: r`**Réduction.** $z = 1$ n'est pas solution, car $2^n \neq 0$. Pour $z \neq 1$, l'équation équivaut à $Z^n = 1$ avec $Z = \dfrac{z + 1}{z - 1}$, c'est-à-dire à
$$\frac{z + 1}{z - 1} = e^{i\theta_k}, \qquad \theta_k = \frac{2k\pi}{n}, \quad k \in \{0, \dots, n - 1\}.$$

**Retour à $z$.** Pour $k = 0$, on obtient $z + 1 = z - 1$, qui est impossible. Pour $1 \le k \le n - 1$, on a $e^{i\theta_k} \neq 1$ et l'égalité $z + 1 = e^{i\theta_k}(z - 1)$ donne
$$z = \frac{e^{i\theta_k} + 1}{e^{i\theta_k} - 1}$$
(cette valeur est bien différente de $1$).

**Simplification.** En factorisant par l'angle moitié, $e^{i\theta} + 1 = 2\cos\dfrac{\theta}{2}\, e^{i\theta/2}$ et $e^{i\theta} - 1 = 2i\sin\dfrac{\theta}{2}\, e^{i\theta/2}$, donc
$$z = \frac{\cos(\theta_k/2)}{i\sin(\theta_k/2)} = -i\,\frac{\cos(k\pi/n)}{\sin(k\pi/n)}.$$

**Conclusion.** Les solutions sont les $n - 1$ nombres imaginaires purs
$$z_k = -i\,\frac{\cos(k\pi/n)}{\sin(k\pi/n)}, \qquad 1 \le k \le n - 1,$$
deux à deux distincts, car $t \mapsto \dfrac{\cos t}{\sin t}$ est strictement décroissante sur $]0, \pi[$.

**Contrôle.** En développant, les termes en $z^n$ se simplifient et il reste une équation de degré $n - 1$ (le coefficient de $z^{n-1}$ est $2n$) : on attend au plus $n - 1$ solutions. Pour $n = 2$, l'équation se réduit à $4z = 0$, et la formule donne bien $z_1 = -i\,\dfrac{\cos(\pi/2)}{\sin(\pi/2)} = 0$.`,
    },
  },
};
