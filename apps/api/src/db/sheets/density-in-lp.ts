import type { HandwrittenSheet } from "./define.ts";

export const DENSITY_IN_LP_COURSE: HandwrittenSheet = {
  notion: "density-in-lp",
  kind: "course",
  content: {
    intro: String.raw`Pour $1 \le p < +\infty$, toute fonction de $L^p$ est limite, en norme $\|\cdot\|_p$, de fonctions continues à support compact. On en tire un principe de démonstration : établir une propriété pour des fonctions continues à support compact, où tout est élémentaire, puis l'étendre à $L^p$ par un passage à la limite.`,
    definitions: [
      {
        term: String.raw`Support, espace $C_c(\Omega)$`,
        statement: String.raw`Soit $\Omega$ un ouvert de $\mathbb{R}^d$, muni de la mesure de Lebesgue $\lambda$. Le **support** d'une fonction continue $g : \Omega \to \mathbb{R}$ (ou $\mathbb{C}$) est l'adhérence dans $\Omega$ de $\{x \in \Omega : g(x) \neq 0\}$. On note $C_c(\Omega)$ l'espace des fonctions continues sur $\Omega$ dont le support est une partie compacte de $\Omega$.

Une telle fonction est bornée et nulle hors d'un compact, de mesure finie : elle est dans $L^p(\Omega)$ pour tout $p \in [1, +\infty]$. Deux fonctions continues égales presque partout sont égales, donc $C_c(\Omega)$ s'identifie à un sous-espace vectoriel de $L^p(\Omega)$.`,
      },
      {
        term: "Fonction étagée intégrable",
        statement: String.raw`Une **fonction étagée intégrable** est une combinaison linéaire finie $\sum_{i=1}^{n} a_i \mathbf{1}_{A_i}$ d'indicatrices de parties mesurables $A_i$ de **mesure finie**. Pour $p < +\infty$, ce sont exactement les fonctions étagées qui appartiennent à $L^p$.`,
      },
      {
        term: "Translatée",
        statement: String.raw`Pour $f : \mathbb{R}^d \to \mathbb{R}$ mesurable et $h \in \mathbb{R}^d$, la **translatée** de $f$ par $h$ est $\tau_h f : x \mapsto f(x - h)$. La mesure de Lebesgue étant invariante par translation, $\tau_h$ est une isométrie linéaire de $L^p(\mathbb{R}^d)$ : $\|\tau_h f\|_p = \|f\|_p$.`,
      },
    ],
    theorems: [
      {
        name: "Densité des fonctions étagées intégrables",
        statement: String.raw`Soit $(X, \mathcal{A}, \mu)$ un espace mesuré et $1 \le p < +\infty$. Les fonctions étagées intégrables sont denses dans $L^p(X, \mu)$.`,
        proofIdea: String.raw`En séparant parties réelle et imaginaire, puis parties positive et négative, on se ramène à $f \ge 0$. Il existe alors une suite croissante $(s_n)$ de fonctions étagées avec $0 \le s_n \le f$ et $s_n \to f$ en tout point. Comme $s_n \le f$, chaque $s_n$ est dans $L^p$, donc étagée intégrable. Enfin $|f - s_n|^p \to 0$ en tout point avec la domination $|f - s_n|^p \le f^p$, intégrable : par convergence dominée, $\|f - s_n\|_p \to 0$.`,
      },
      {
        name: String.raw`Densité de $C_c(\Omega)$ dans $L^p(\Omega)$`,
        statement: String.raw`Soit $\Omega$ un ouvert de $\mathbb{R}^d$ et $1 \le p < +\infty$. Alors $C_c(\Omega)$ est dense dans $L^p(\Omega)$ : pour tout $f \in L^p(\Omega)$ et tout $\varepsilon > 0$, il existe $g \in C_c(\Omega)$ telle que $\|f - g\|_p \le \varepsilon$.`,
        proofIdea: String.raw`Par le théorème précédent et par linéarité, il suffit d'approcher $\mathbf{1}_A$, où $A \subset \Omega$ est mesurable de mesure finie. La régularité de la mesure de Lebesgue fournit un compact $K$ et un ouvert $U$ avec $K \subset A \subset U \subset \Omega$ et $\lambda(U \setminus K) \le \varepsilon^p$. Si $K$ est vide, $g = 0$ convient. Sinon, on choisit un ouvert borné $V$ avec $K \subset V \subset U$ et $\overline{V} \subset \Omega$ (par exemple $V = U \cap \{x : d(x, K) < r\}$ avec $r > 0$ assez petit, $K$ étant un compact de l'ouvert $\Omega$) ; $V$ ne contient plus forcément $A$. La fonction
$$g(x) = \frac{d(x, \Omega \setminus V)}{d(x, K) + d(x, \Omega \setminus V)}$$
est continue sur $\Omega$, à valeurs dans $[0, 1]$, égale à $1$ sur $K$ et nulle hors de $V$ : son support est inclus dans le compact $\overline{V} \subset \Omega$, donc $g \in C_c(\Omega)$. Sur $K$, $\mathbf{1}_A = g = 1$ ; hors de $U$, $\mathbf{1}_A = g = 0$. Comme $|\mathbf{1}_A - g| \le \mathbf{1}_{U \setminus K}$, on a $\|\mathbf{1}_A - g\|_p \le \lambda(U \setminus K)^{1/p} \le \varepsilon$.`,
      },
      {
        name: String.raw`Le cas $p = +\infty$`,
        statement: String.raw`$C_c(\mathbb{R}^d)$ n'est pas dense dans $L^\infty(\mathbb{R}^d)$. Son adhérence dans $L^\infty(\mathbb{R}^d)$ est l'espace $C_0(\mathbb{R}^d)$ des (classes de) fonctions continues qui tendent vers $0$ à l'infini.`,
        proofIdea: String.raw`Pour $g$ continue, $\|g\|_\infty = \sup |g|$, car un ouvert non vide est de mesure strictement positive. Une suite de $C_c(\mathbb{R}^d)$ qui converge dans $L^\infty$ est donc de Cauchy pour la norme uniforme : elle converge uniformément vers une fonction continue, qui tend vers $0$ à l'infini comme limite uniforme de fonctions nulles hors d'un compact. Réciproquement, si $f \in C_0(\mathbb{R}^d)$ et $\chi_n(x) = \max(0, \min(1, n + 1 - \|x\|))$, alors $f \chi_n \in C_c(\mathbb{R}^d)$ et $\|f - f\chi_n\|_\infty \le \sup_{\|x\| \ge n} |f(x)| \to 0$.`,
      },
      {
        name: "Continuité des translations",
        statement: String.raw`Soit $1 \le p < +\infty$ et $f \in L^p(\mathbb{R}^d)$. Alors $\|\tau_h f - f\|_p \to 0$ quand $h \to 0$.`,
        proofIdea: String.raw`Pour $g \in C_c(\mathbb{R}^d)$ de support $K$ et $\|h\| \le 1$, la fonction $\tau_h g - g$ est nulle hors du compact $K' = K + B_f(0, 1)$, donc $\|\tau_h g - g\|_p \le \lambda(K')^{1/p} \sup |\tau_h g - g|$, qui tend vers $0$ par uniforme continuité de $g$ (Heine). Pour $f$ quelconque, on choisit $g \in C_c(\mathbb{R}^d)$ avec $\|f - g\|_p \le \varepsilon$ et, comme $\tau_h$ est une isométrie,
$$\|\tau_h f - f\|_p \le \|\tau_h (f - g)\|_p + \|\tau_h g - g\|_p + \|g - f\|_p \le 2\varepsilon + \|\tau_h g - g\|_p.$$`,
      },
      {
        name: String.raw`Séparabilité de $L^p$`,
        statement: String.raw`Pour tout ouvert $\Omega$ de $\mathbb{R}^d$ et $1 \le p < +\infty$, l'espace $L^p(\Omega)$ est séparable. L'espace $L^\infty(]0, 1[)$ ne l'est pas.`,
        proofIdea: String.raw`Dans $\mathbb{R}^d$ : une fonction $g \in C_c(\mathbb{R}^d)$, de support inclus dans $[-N, N[^d$, est uniformément continue, donc approchée uniformément à $\varepsilon$ près par une fonction constante, à valeur rationnelle, sur chaque cube dyadique de côté $2^{-k}$ de $[-N, N[^d$ ; l'erreur en norme $L^p$ est au plus $\varepsilon (2N)^{d/p}$. Ces fonctions forment une famille dénombrable, dense par densité de $C_c(\mathbb{R}^d)$. Le prolongement par $0$ identifie $L^p(\Omega)$ à une partie de $L^p(\mathbb{R}^d)$, et une partie d'un espace métrique séparable est séparable. Dans $L^\infty(]0, 1[)$, les fonctions $\mathbf{1}_{]0, t[}$, $t \in {]0, 1[}$, forment une famille non dénombrable de points deux à deux à distance $1$.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Approximation explicite de $\mathbf{1}_{[0, 1]}$ dans $L^p(\mathbb{R})$, $1 \le p < +\infty$.`,
        explanation: String.raw`Soit $g_n$ la fonction « trapèze » : égale à $1$ sur $[0, 1]$, nulle hors de $]-\frac{1}{n}, 1 + \frac{1}{n}[$, affine sur $[-\frac{1}{n}, 0]$ et sur $[1, 1 + \frac{1}{n}]$. Elle est continue à support compact et
$$\|\mathbf{1}_{[0, 1]} - g_n\|_p^p = 2 \int_0^{1/n} (1 - nt)^p \, dt = \frac{2}{n(p + 1)} \xrightarrow[n \to +\infty]{} 0.$$
C'est la preuve générale en miniature : $K = [0, 1]$, $U = {]-\frac{1}{n}, 1 + \frac{1}{n}[}$.`,
      },
      {
        statement: String.raw`Contre-exemple pour $p = +\infty$ : $\mathbf{1}_{[0, 1]}$ est à distance au moins $\frac{1}{2}$ de toute fonction continue dans $L^\infty(\mathbb{R})$.`,
        explanation: String.raw`Soit $g$ continue et $\varepsilon > 0$. Il existe $\delta > 0$ tel que $|g(x) - g(0)| \le \varepsilon$ sur $]-\delta, \delta[$. Sur $]-\delta, 0[$, $|\mathbf{1}_{[0, 1]} - g| = |g| \ge |g(0)| - \varepsilon$ ; sur $]0, \delta[$ (avec $\delta \le 1$), $|\mathbf{1}_{[0, 1]} - g| = |1 - g| \ge |1 - g(0)| - \varepsilon$. Ces deux intervalles sont de mesure non nulle, donc $\|\mathbf{1}_{[0, 1]} - g\|_\infty \ge \max(|g(0)|, |1 - g(0)|) - \varepsilon \ge \frac{1}{2} - \varepsilon$. Un saut ne s'efface pas en norme $L^\infty$.`,
      },
      {
        statement: String.raw`Les translations ne sont pas continues dans $L^\infty(\mathbb{R})$.`,
        explanation: String.raw`Pour $f = \mathbf{1}_{[0, 1]}$ et $0 < |h| < 1$, la fonction $\tau_h f - f = \mathbf{1}_{[h, 1 + h]} - \mathbf{1}_{[0, 1]}$ vaut $\pm 1$ sur un ensemble de mesure $2|h| > 0$ : $\|\tau_h f - f\|_\infty = 1$ ne tend pas vers $0$. Dans $L^p$, $p < +\infty$, on trouve au contraire $\|\tau_h f - f\|_p = (2|h|)^{1/p} \to 0$.`,
      },
      {
        statement: String.raw`Dans $L^p(]0, 1[)$, $p < +\infty$, la constante $1$ est limite de fonctions nulles au voisinage de $0$ et de $1$.`,
        explanation: String.raw`Pour $n \ge 5$, soit $g_n$ nulle sur $]0, \frac{1}{n}]$ et sur $[1 - \frac{1}{n}, 1[$, égale à $1$ sur $[\frac{2}{n}, 1 - \frac{2}{n}]$ et affine entre les deux. Alors $g_n \in C_c(]0, 1[)$ et
$$\|1 - g_n\|_p^p = 2\left(\frac{1}{n} + \int_0^{1/n} (1 - nt)^p \, dt\right) = \frac{2(p + 2)}{n(p + 1)} \to 0.$$
La condition « être nulle au bord » ne survit donc pas au passage à la limite : la valeur au bord d'un élément de $L^p$ n'a pas de sens.`,
      },
    ],
  },
};

export const DENSITY_IN_LP_METHOD: HandwrittenSheet = {
  notion: "density-in-lp",
  kind: "method",
  content: {
    goal: String.raw`Démontrer une propriété pour toutes les fonctions de $L^p$, $1 \le p < +\infty$, en la vérifiant d'abord sur les fonctions continues à support compact, puis en passant à la limite grâce à une majoration uniforme.`,
    whenToUse: String.raw`L'énoncé porte sur une fonction $f \in L^p$ quelconque (souvent $L^1$ ou $L^2$) et demande une limite ou une continuité : $T_n f \to 0$, $\|\tau_h f - f\|_p \to 0$, continuité d'une fonction définie par une intégrale. Le calcul direct est impossible, faute de régularité de $f$, mais il devient simple si $f$ est continue, bornée et nulle hors d'un compact.`,
    steps: [
      {
        title: String.raw`Vérifier le cadre : $p < +\infty$ et une quantité contrôlée par la norme`,
        detail: String.raw`Écrire la propriété sous la forme « $N(T_n f) \to 0$ », où les $T_n$ sont linéaires et $N$ est une norme (ou une valeur absolue). S'assurer que $p \neq +\infty$ : dans $L^\infty$, la densité est fausse.`,
      },
      {
        title: String.raw`Traiter le cas $g \in C_c$`,
        detail: String.raw`Utiliser ce que $g$ a de plus que $f$ : elle est bornée, uniformément continue (Heine), nulle hors d'un compact $[-R, R]^d$ de mesure finie. On majore typiquement une intégrale par (mesure du compact) $\times$ (borne uniforme de l'intégrande).`,
      },
      {
        title: String.raw`Établir une majoration uniforme en $n$`,
        detail: String.raw`Trouver une constante $M$, indépendante de $n$ (ou de $h$), telle que $N(T_n u) \le M \|u\|_p$ pour tout $u \in L^p$ : inégalité triangulaire intégrale, inégalité de Hölder, invariance par translation. C'est l'étape qui autorise le passage à la limite.`,
      },
      {
        title: String.raw`Conclure par un découpage en $\varepsilon$`,
        detail: String.raw`Fixer $\varepsilon > 0$, choisir $g \in C_c$ avec $\|f - g\|_p \le \varepsilon$, puis écrire
$$N(T_n f) \le N(T_n (f - g)) + N(T_n g) \le M \varepsilon + N(T_n g).$$
Le second terme tend vers $0$ par l'étape 2 : $\limsup_n N(T_n f) \le M \varepsilon$ pour tout $\varepsilon > 0$, donc la limite est nulle. L'ordre compte : on choisit $g$ d'abord, puis on fait tendre $n$ vers l'infini.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Appliquer le schéma dans $L^\infty$.`,
        counterexample: String.raw`Pour $f = \mathbf{1}_{[0, 1]} \in L^\infty(\mathbb{R})$, $\|\tau_h f - f\|_\infty = 1$ pour tout $h$ avec $0 < |h| < 1$, alors que $\|\tau_h g - g\|_\infty \to 0$ pour toute $g \in C_c(\mathbb{R})$ : la propriété est vraie sur $C_c$ et fausse sur $L^\infty$.`,
      },
      {
        statement: String.raw`Oublier la majoration uniforme : une propriété vraie sur une partie dense ne s'étend pas d'elle-même.`,
        counterexample: String.raw`Sur $L^1(\mathbb{R})$, posons $T_n f = n^2 \int_n^{n+1} f(x) \, dx$. Pour $g \in C_c(\mathbb{R})$, $T_n g = 0$ dès que $n$ dépasse le support de $g$. Mais pour $f = \sum_{k \ge 1} \frac{1}{k^2} \mathbf{1}_{[k, k+1[} \in L^1(\mathbb{R})$, $T_n f = 1$ pour tout $n \ge 1$. Ici la meilleure constante est $M_n = n^2$, non bornée.`,
      },
      {
        statement: String.raw`Croire qu'une propriété ponctuelle des approximantes passe à la limite : la convergence en norme $L^p$ ne contrôle ni les valeurs en un point, ni les valeurs au bord.`,
        counterexample: String.raw`Toute $g \in C_c(]0, 1[)$ est nulle au voisinage de $0$, et pourtant la constante $1$ est limite dans $L^p(]0, 1[)$ de telles fonctions.`,
      },
    ],
    workedExample: {
      statement: String.raw`(Lemme de Riemann-Lebesgue.) Soit $f \in L^1(\mathbb{R})$. Montrer que
$$I_n(f) = \int_{\mathbb{R}} f(x) \sin(nx) \, dx \xrightarrow[n \to +\infty]{} 0.$$`,
      solution: String.raw`Pour chaque $n$, $I_n$ est une forme linéaire sur $L^1(\mathbb{R})$, bien définie car $|f(x) \sin(nx)| \le |f(x)|$.

**Cas $g \in C_c(\mathbb{R})$.** Soit $R > 0$ tel que $g$ soit nulle hors de $[-R, R]$. Le changement de variable $x = y + \frac{\pi}{n}$ et l'égalité $\sin(ny + \pi) = -\sin(ny)$ donnent
$$I_n(g) = -\int_{\mathbb{R}} g\left(y + \frac{\pi}{n}\right) \sin(ny) \, dy, \qquad \text{donc} \qquad 2 I_n(g) = \int_{\mathbb{R}} \left(g(y) - g\left(y + \frac{\pi}{n}\right)\right) \sin(ny) \, dy.$$
Prenons $n \ge 4$, de sorte que $\frac{\pi}{n} \le 1$. L'intégrande est nulle si $y \notin [-R - 1, R]$, car alors ni $y$ ni $y + \frac{\pi}{n}$ n'est dans $[-R, R]$. Sur le segment $[-R - 1, R + 1]$, $g$ est uniformément continue (Heine) : en notant
$$\omega(\delta) = \sup \{|g(s) - g(t)| : s, t \in [-R - 1, R + 1],\ |s - t| \le \delta\},$$
on a $\omega(\delta) \to 0$ quand $\delta \to 0$. D'où
$$|I_n(g)| \le \frac{1}{2} \int_{-R-1}^{R} \left|g(y) - g\left(y + \frac{\pi}{n}\right)\right| dy \le \frac{2R + 1}{2} \, \omega\left(\frac{\pi}{n}\right) \xrightarrow[n \to +\infty]{} 0.$$

**Majoration uniforme.** Pour tout $u \in L^1(\mathbb{R})$ et tout $n$, $|I_n(u)| \le \int_{\mathbb{R}} |u(x)| \, dx = \|u\|_1$ : la constante $M = 1$ ne dépend pas de $n$.

**Conclusion.** Soit $\varepsilon > 0$. Par densité de $C_c(\mathbb{R})$ dans $L^1(\mathbb{R})$, il existe $g \in C_c(\mathbb{R})$ telle que $\|f - g\|_1 \le \varepsilon$. Par linéarité,
$$|I_n(f)| \le |I_n(f - g)| + |I_n(g)| \le \varepsilon + |I_n(g)|.$$
Comme $I_n(g) \to 0$, il existe $n_0$ tel que $|I_n(g)| \le \varepsilon$ pour $n \ge n_0$, et alors $|I_n(f)| \le 2\varepsilon$. Donc $I_n(f) \to 0$.

**Remarque.** La régularité de $g$ n'a servi qu'à l'étape intermédiaire : la conclusion vaut pour toute $f \in L^1(\mathbb{R})$, sans aucune hypothèse de continuité.`,
    },
  },
};
