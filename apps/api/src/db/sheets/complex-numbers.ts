import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const COMPLEX_NUMBERS_COURSE: HandwrittenSheet = {
  notion: "complex-numbers",
  kind: "course",
  content: {
    intro: r`Un nombre complexe s'écrit de deux façons : la forme algébrique $a + ib$, faite pour additionner, et la forme trigonométrique $r e^{i\theta}$, faite pour multiplier, diviser et élever à une puissance. Savoir passer de l'une à l'autre est la base de tout calcul dans $\mathbb{C}$.`,
    definitions: [
      {
        term: "Forme algébrique et conjugué",
        statement: r`Tout $z \in \mathbb{C}$ s'écrit de façon unique $z = a + ib$ avec $a, b \in \mathbb{R}$ et $i^2 = -1$ : $a = \operatorname{Re}(z)$ est sa **partie réelle**, $b = \operatorname{Im}(z)$ sa **partie imaginaire**. Le **conjugué** de $z$ est $\bar{z} = a - ib$. On a $\operatorname{Re}(z) = \dfrac{z + \bar{z}}{2}$ et $\operatorname{Im}(z) = \dfrac{z - \bar{z}}{2i}$.`,
      },
      {
        term: "Module",
        statement: r`Le **module** de $z = a + ib$ est le réel positif $|z| = \sqrt{a^2 + b^2}$. Il vérifie $z\bar{z} = |z|^2$ ; en particulier $|z| = 0$ si et seulement si $z = 0$, et tout $z \neq 0$ a pour inverse $\dfrac{1}{z} = \dfrac{\bar{z}}{|z|^2}$.`,
      },
      {
        term: "Argument et forme trigonométrique",
        statement: r`Pour $\theta \in \mathbb{R}$, on note $e^{i\theta} = \cos\theta + i\sin\theta$ : c'est un complexe de module $1$. Tout $z \neq 0$ s'écrit
$$z = r(\cos\theta + i\sin\theta) = r e^{i\theta}, \qquad r = |z| > 0,\ \theta \in \mathbb{R}.$$
Un tel $\theta$ est un **argument** de $z$, noté $\arg z$ ; il est défini à un multiple de $2\pi$ près. Si $z = a + ib$, alors $\cos\theta = \dfrac{a}{|z|}$ et $\sin\theta = \dfrac{b}{|z|}$. Le nombre $0$ n'a pas d'argument.`,
      },
    ],
    theorems: [
      {
        name: "Règles de calcul du conjugué et du module",
        statement: r`Pour tous $z, z' \in \mathbb{C}$ : $\overline{z + z'} = \bar{z} + \bar{z'}$, $\overline{zz'} = \bar{z}\,\bar{z'}$, $|zz'| = |z|\,|z'|$, $|\bar{z}| = |z|$ et, si $z' \neq 0$, $\left|\dfrac{z}{z'}\right| = \dfrac{|z|}{|z'|}$. De plus, $z$ est réel si et seulement si $\bar{z} = z$, et imaginaire pur si et seulement si $\bar{z} = -z$.`,
        proofIdea: r`Les règles sur le conjugué se vérifient sur les formes algébriques. Pour le module du produit : $|zz'|^2 = zz'\,\overline{zz'} = (z\bar{z})(z'\bar{z'}) = |z|^2 |z'|^2$, puis on prend la racine carrée de ces réels positifs.`,
      },
      {
        name: "Inégalité triangulaire",
        statement: r`Pour tous $z, z' \in \mathbb{C}$,
$$\big|\,|z| - |z'|\,\big| \le |z + z'| \le |z| + |z'|.$$
On a $|z + z'| = |z| + |z'|$ si et seulement si $z' = 0$ ou $z = \lambda z'$ avec $\lambda$ réel positif.`,
        proofIdea: r`$|z + z'|^2 = |z|^2 + 2\operatorname{Re}(z\bar{z'}) + |z'|^2$ et $\operatorname{Re}(w) \le |w|$ pour tout complexe $w$, avec égalité si et seulement si $w$ est un réel positif. Donc $|z + z'|^2 \le (|z| + |z'|)^2$. L'inégalité de gauche s'obtient en appliquant celle de droite à $z = (z + z') + (-z')$, puis en échangeant les rôles.`,
      },
      {
        name: "Produit en forme trigonométrique, formules de Moivre et d'Euler",
        statement: r`Pour tous réels $\theta, \theta'$ : $e^{i\theta} e^{i\theta'} = e^{i(\theta + \theta')}$ et $\dfrac{1}{e^{i\theta}} = e^{-i\theta} = \overline{e^{i\theta}}$. Ainsi, pour $z, z'$ non nuls, les modules se multiplient et les arguments s'ajoutent :
$$\arg(zz') \equiv \arg z + \arg z' \ [2\pi], \qquad \arg\frac{z}{z'} \equiv \arg z - \arg z' \ [2\pi].$$
**Moivre** : pour tout $n \in \mathbb{Z}$, $(\cos\theta + i\sin\theta)^n = \cos(n\theta) + i\sin(n\theta)$. **Euler** : $\cos\theta = \dfrac{e^{i\theta} + e^{-i\theta}}{2}$ et $\sin\theta = \dfrac{e^{i\theta} - e^{-i\theta}}{2i}$.`,
        proofIdea: r`Développer $(\cos\theta + i\sin\theta)(\cos\theta' + i\sin\theta')$ et reconnaître les formules d'addition de $\cos(\theta + \theta')$ et $\sin(\theta + \theta')$. Moivre s'en déduit par récurrence pour $n \ge 0$, puis par passage à l'inverse pour $n < 0$. Euler : ajouter et retrancher $e^{i\theta}$ et $e^{-i\theta}$.`,
      },
      {
        name: "Racines carrées et équation du second degré",
        statement: r`Tout complexe non nul a exactement deux racines carrées, opposées l'une de l'autre. Pour $a, b, c \in \mathbb{C}$ avec $a \neq 0$, soit $\Delta = b^2 - 4ac$ et $\delta$ une racine carrée de $\Delta$. Les solutions de $az^2 + bz + c = 0$ sont
$$z_1 = \frac{-b + \delta}{2a}, \qquad z_2 = \frac{-b - \delta}{2a},$$
confondues si et seulement si $\Delta = 0$. Elles vérifient $z_1 + z_2 = -\dfrac{b}{a}$ et $z_1 z_2 = \dfrac{c}{a}$.`,
        proofIdea: r`Si $\Delta = \rho e^{i\alpha}$ avec $\rho > 0$, alors $\delta = \sqrt{\rho}\, e^{i\alpha/2}$ convient, et $w^2 = \delta^2$ équivaut à $(w - \delta)(w + \delta) = 0$. Pour l'équation, la forme canonique $az^2 + bz + c = a\left[\left(z + \dfrac{b}{2a}\right)^2 - \dfrac{\delta^2}{4a^2}\right]$ se factorise comme une différence de deux carrés.`,
      },
    ],
    examples: [
      {
        statement: r`Calculer $(1 + i)^{10}$.`,
        explanation: r`$|1 + i| = \sqrt{2}$ et $1 + i = \sqrt{2}\left(\dfrac{\sqrt{2}}{2} + i\dfrac{\sqrt{2}}{2}\right) = \sqrt{2}\, e^{i\pi/4}$. Donc $(1 + i)^{10} = 2^5 e^{i 10\pi/4} = 32\, e^{i 5\pi/2} = 32\, e^{i\pi/2} = 32i$, sans développer par la formule du binôme.`,
      },
      {
        statement: r`Linéariser $\cos^3\theta$.`,
        explanation: r`Par la formule d'Euler puis celle du binôme :
$$\cos^3\theta = \left(\frac{e^{i\theta} + e^{-i\theta}}{2}\right)^3 = \frac{e^{3i\theta} + 3e^{i\theta} + 3e^{-i\theta} + e^{-3i\theta}}{8} = \frac{\cos(3\theta) + 3\cos\theta}{4}.$$
Cette écriture sans puissance sert à calculer une primitive de $\cos^3$.`,
      },
      {
        statement: r`Résoudre $z^2 - (3 + 4i)z - 1 + 5i = 0$.`,
        explanation: r`$\Delta = (3 + 4i)^2 - 4(-1 + 5i) = -7 + 24i + 4 - 20i = -3 + 4i$. On cherche $\delta = x + iy$ avec $\delta^2 = \Delta$ : $x^2 - y^2 = -3$, $2xy = 4$ et, en égalant les modules, $x^2 + y^2 = |\Delta| = 5$. D'où $x^2 = 1$, $y^2 = 4$, avec $xy > 0$ : $\delta = \pm(1 + 2i)$. Les solutions sont $\dfrac{3 + 4i \pm (1 + 2i)}{2}$, soit $2 + 3i$ et $1 + i$. Contrôle : leur produit vaut $(2 + 3i)(1 + i) = -1 + 5i$.`,
      },
    ],
  },
};

export const COMPLEX_NUMBERS_METHOD: HandwrittenSheet = {
  notion: "complex-numbers",
  kind: "method",
  content: {
    goal: r`Mettre un nombre complexe sous forme trigonométrique, puis choisir la forme adaptée pour calculer un produit, un quotient ou une puissance, et en tirer au besoin des valeurs exactes de cosinus et de sinus.`,
    whenToUse: r`On demande le module et un argument d'un complexe ; on doit calculer une grande puissance comme $(1 + i\sqrt{3})^{20}$ ; un quotient ou un produit fait intervenir des complexes dont les arguments sont des angles remarquables ; on cherche la valeur exacte de $\cos\dfrac{\pi}{12}$ ou d'un angle analogue.`,
    steps: [
      {
        title: "Calculer le module",
        detail: r`Pour $z = a + ib$ : $|z| = \sqrt{a^2 + b^2}$. Pour un produit ou un quotient, ne pas développer : le module est le produit ou le quotient des modules.`,
      },
      {
        title: "Trouver un argument par le cosinus et le sinus",
        detail: r`Factoriser le module : $z = |z|\left(\dfrac{a}{|z|} + i\dfrac{b}{|z|}\right)$, puis chercher $\theta$ tel que $\cos\theta = \dfrac{a}{|z|}$ **et** $\sin\theta = \dfrac{b}{|z|}$. Les deux conditions sont nécessaires : le cosinus seul laisse le choix entre $\theta$ et $-\theta$.`,
      },
      {
        title: "Opérer dans la bonne forme",
        detail: r`Produits, quotients, puissances : forme trigonométrique, $\left(r e^{i\theta}\right)^n = r^n e^{in\theta}$ et $\dfrac{r e^{i\theta}}{r' e^{i\theta'}} = \dfrac{r}{r'} e^{i(\theta - \theta')}$. Sommes et différences : forme algébrique. Pour un quotient en forme algébrique, multiplier numérateur et dénominateur par le conjugué du dénominateur.`,
      },
      {
        title: "Factoriser une somme de deux exponentielles par l'angle moitié",
        detail: r`Une somme n'a pas de forme trigonométrique immédiate, sauf dans ce cas :
$$e^{ia} + e^{ib} = e^{i\frac{a + b}{2}}\left(e^{i\frac{a - b}{2}} + e^{-i\frac{a - b}{2}}\right) = 2\cos\left(\frac{a - b}{2}\right) e^{i\frac{a + b}{2}}.$$
En particulier $1 + e^{i\theta} = 2\cos\dfrac{\theta}{2}\, e^{i\theta/2}$ et $1 - e^{i\theta} = -2i\sin\dfrac{\theta}{2}\, e^{i\theta/2}$.`,
      },
      {
        title: "Réduire l'argument et identifier",
        detail: r`Ramener l'argument obtenu dans $]-\pi, \pi]$ ou $[0, 2\pi[$ en retranchant un multiple de $2\pi$. Si le même complexe a été écrit sous les deux formes, identifier parties réelles et parties imaginaires.`,
      },
    ],
    pitfalls: [
      {
        statement: r`Prendre $\arctan\dfrac{b}{a}$ pour argument de $a + ib$ : ce n'est correct que si $a > 0$.`,
        counterexample: r`Pour $z = -1 - i$, $\arctan\dfrac{-1}{-1} = \dfrac{\pi}{4}$, qui est un argument de $1 + i = -z$. Ici $\cos\theta = \sin\theta = -\dfrac{\sqrt{2}}{2}$, donc $\arg z \equiv -\dfrac{3\pi}{4}\ [2\pi]$.`,
      },
      {
        statement: r`Lire un module et un argument sur une écriture $\lambda e^{i\theta}$ sans vérifier que $\lambda > 0$.`,
        counterexample: r`$1 + e^{i\theta} = 2\cos\dfrac{\theta}{2}\, e^{i\theta/2}$, mais pour $\theta = \dfrac{3\pi}{2}$ le facteur $2\cos\dfrac{3\pi}{4} = -\sqrt{2}$ est négatif : le module de $1 + e^{3i\pi/2} = 1 - i$ est $\sqrt{2}$ et un argument est $\dfrac{3\pi}{4} + \pi$, c'est-à-dire $-\dfrac{\pi}{4}$ modulo $2\pi$.`,
      },
      {
        statement: r`Écrire $|z + z'| = |z| + |z'|$ ou $\arg(z + z') = \arg z + \arg z'$ : module et argument se comportent bien avec le produit, pas avec la somme.`,
        counterexample: r`$z = 1$, $z' = i$ : $|1 + i| = \sqrt{2} \neq 2$, et $\arg(1 + i) \equiv \dfrac{\pi}{4}$ alors que $\arg 1 + \arg i \equiv \dfrac{\pi}{2}$.`,
      },
      {
        statement: r`Comparer deux complexes par une inégalité : $\mathbb{C}$ n'a pas d'ordre compatible avec ses opérations. Une inégalité ne peut porter que sur des réels (modules, parties réelles ou imaginaires).`,
      },
    ],
    workedExample: {
      statement: r`Soit $z_1 = 1 + i\sqrt{3}$, $z_2 = 1 + i$ et $Z = \dfrac{z_1}{z_2}$. Écrire $Z$ sous forme trigonométrique et sous forme algébrique. En déduire les valeurs exactes de $\cos\dfrac{\pi}{12}$ et $\sin\dfrac{\pi}{12}$, puis calculer $Z^{12}$.`,
      solution: r`**Formes trigonométriques.** $|z_1| = \sqrt{1 + 3} = 2$ et $z_1 = 2\left(\dfrac{1}{2} + i\dfrac{\sqrt{3}}{2}\right) = 2e^{i\pi/3}$. De même $|z_2| = \sqrt{2}$ et $z_2 = \sqrt{2}\left(\dfrac{\sqrt{2}}{2} + i\dfrac{\sqrt{2}}{2}\right) = \sqrt{2}\, e^{i\pi/4}$. Donc
$$Z = \frac{2}{\sqrt{2}}\, e^{i\left(\frac{\pi}{3} - \frac{\pi}{4}\right)} = \sqrt{2}\, e^{i\pi/12}.$$

**Forme algébrique.** On multiplie par le conjugué du dénominateur :
$$Z = \frac{(1 + i\sqrt{3})(1 - i)}{(1 + i)(1 - i)} = \frac{1 - i + i\sqrt{3} + \sqrt{3}}{2} = \frac{1 + \sqrt{3}}{2} + i\,\frac{\sqrt{3} - 1}{2}.$$

**Identification.** $\sqrt{2}\cos\dfrac{\pi}{12} = \dfrac{1 + \sqrt{3}}{2}$ et $\sqrt{2}\sin\dfrac{\pi}{12} = \dfrac{\sqrt{3} - 1}{2}$, d'où
$$\cos\frac{\pi}{12} = \frac{1 + \sqrt{3}}{2\sqrt{2}} = \frac{\sqrt{6} + \sqrt{2}}{4}, \qquad \sin\frac{\pi}{12} = \frac{\sqrt{6} - \sqrt{2}}{4}.$$

**Puissance.** En forme trigonométrique : $Z^{12} = \left(\sqrt{2}\right)^{12} e^{i\pi} = 2^6 \times (-1) = -64$.`,
    },
  },
};
