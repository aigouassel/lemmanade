import type { HandwrittenSheet } from "./define.ts";

export const SEMIDIRECT_PRODUCTS_COURSE: HandwrittenSheet = {
  notion: "semidirect-products",
  kind: "course",
  content: {
    intro: String.raw`Le produit semi-direct généralise le produit direct : on recolle deux groupes $N$ et $H$ en laissant $H$ agir sur $N$ par automorphismes, et un seul des deux facteurs est distingué. Il sert à décrire des groupes non abéliens (diédraux, symétriques, affines) à partir de groupes plus simples, et à classifier les groupes de petit ordre.`,
    definitions: [
      {
        term: "Produit semi-direct (externe)",
        statement: String.raw`Soient $N$ et $H$ deux groupes et $\varphi : H \to \operatorname{Aut}(N)$ un morphisme de groupes (une action de $H$ sur $N$ par automorphismes). Le **produit semi-direct** $N \rtimes_\varphi H$ est l'ensemble $N \times H$ muni de la loi
$$(n, h)\,(n', h') = \big(n\,\varphi(h)(n'),\ hh'\big).$$

Lorsque $\varphi$ est le morphisme trivial, on retrouve le produit direct $N \times H$.`,
      },
      {
        term: "Produit semi-direct interne, complément",
        statement: String.raw`Soient $G$ un groupe, $N$ un sous-groupe distingué de $G$ et $H$ un sous-groupe de $G$. On dit que $G$ est **produit semi-direct (interne) de $N$ par $H$** si
$$N \cap H = \{e\} \quad \text{et} \quad NH = G.$$

On dit alors que $H$ est un **complément** de $N$ dans $G$. Tout élément de $G$ s'écrit de façon unique $g = nh$ avec $n \in N$ et $h \in H$.`,
      },
      {
        term: "Section d'un morphisme surjectif",
        statement: String.raw`Soit $p : G \to H$ un morphisme de groupes surjectif. Une **section** de $p$ est un morphisme de groupes $s : H \to G$ tel que $p \circ s = \mathrm{id}_H$. Une section est toujours injective.`,
      },
    ],
    theorems: [
      {
        name: "Structure du produit semi-direct externe",
        statement: String.raw`$G = N \rtimes_\varphi H$ est un groupe, de neutre $(e_N, e_H)$, avec $(n, h)^{-1} = \big(\varphi(h^{-1})(n^{-1}),\ h^{-1}\big)$. De plus :

- $N' = N \times \{e_H\}$ est un sous-groupe distingué de $G$ isomorphe à $N$, et $H' = \{e_N\} \times H$ est un sous-groupe de $G$ isomorphe à $H$ ;
- $N' \cap H' = \{e\}$, $N'H' = G$ et $G / N' \simeq H$ ;
- l'action $\varphi$ devient la conjugaison : $(e_N, h)\,(n, e_H)\,(e_N, h)^{-1} = (\varphi(h)(n), e_H)$.

Si $N$ et $H$ sont finis, $|N \rtimes_\varphi H| = |N|\,|H|$.`,
        proofIdea: String.raw`Associativité : les deux parenthésages de $(n, h)(n', h')(n'', h'')$ donnent $\big(n\,\varphi(h)(n')\,\varphi(hh')(n''),\ hh'h''\big)$, en utilisant que $\varphi(h)$ est un morphisme de $N$ et que $\varphi(hh') = \varphi(h) \circ \varphi(h')$. La deuxième projection $(n, h) \mapsto h$ est un morphisme surjectif de noyau $N'$, ce qui donne à la fois $N' \lhd G$ et $G/N' \simeq H$. Le reste est un calcul direct avec la loi, par exemple $(n, h) = (n, e_H)(e_N, h)$.`,
      },
      {
        name: "Du produit interne au produit externe",
        statement: String.raw`Soit $G$ un groupe, produit semi-direct interne de $N \lhd G$ par un sous-groupe $H$. Pour $h \in H$, notons $\varphi(h) : n \mapsto hnh^{-1}$, automorphisme de $N$. Alors $\varphi : H \to \operatorname{Aut}(N)$ est un morphisme et
$$N \rtimes_\varphi H \to G, \qquad (n, h) \mapsto nh$$
est un isomorphisme de groupes.`,
        proofIdea: String.raw`C'est un morphisme parce que $(nh)(n'h') = n\,(hn'h^{-1})\,hh'$ : la loi du produit semi-direct est exactement ce qu'il faut pour « faire passer $h$ à droite de $n'$ ». Il est surjectif car $NH = G$, et injectif car $nh = e$ entraîne $n = h^{-1} \in N \cap H = \{e\}$.`,
      },
      {
        name: "Critère par les sections",
        statement: String.raw`Soit $p : G \to H$ un morphisme surjectif de noyau $N$. Les assertions suivantes sont équivalentes :

1. $N$ admet un complément dans $G$ ;
2. $p$ admet une section $s : H \to G$.

Dans ce cas, $G$ est produit semi-direct interne de $N$ par $s(H)$, et $G \simeq N \rtimes_\varphi H$ avec $\varphi(h)(n) = s(h)\,n\,s(h)^{-1}$.`,
        proofIdea: String.raw`Si $s$ est une section, posons $H' = s(H)$. Un élément $s(h)$ de $N \cap H'$ vérifie $e = p(s(h)) = h$, donc $N \cap H' = \{e\}$ ; et tout $g \in G$ s'écrit $g = \big(g\,s(p(g))^{-1}\big)\,s(p(g))$, où le premier facteur est dans $\ker p = N$. Réciproquement, si $H'$ est un complément de $N$, la restriction de $p$ à $H'$ est injective (son noyau est $N \cap H'$) et surjective (car $p(G) = p(NH') = p(H')$) : son inverse est une section.`,
      },
      {
        name: "Quand le produit est-il direct ?",
        statement: String.raw`Dans $G = N \rtimes_\varphi H$, les assertions suivantes sont équivalentes :

1. $\varphi$ est trivial (la loi de $G$ est celle du produit direct) ;
2. le sous-groupe $\{e_N\} \times H$ est distingué dans $G$ ;
3. tout élément de $N \times \{e_H\}$ commute avec tout élément de $\{e_N\} \times H$.`,
        proofIdea: String.raw`$1 \Rightarrow 2$ est clair. Pour $2 \Rightarrow 3$ : si $N'$ et $H'$ sont tous deux distingués, le commutateur $xyx^{-1}y^{-1}$ de $x \in N'$ et $y \in H'$ appartient à $N'$ (car $yx^{-1}y^{-1} \in N'$) et à $H'$ (car $xyx^{-1} \in H'$), donc à $N' \cap H' = \{e\}$. Pour $3 \Rightarrow 1$ : la conjugaison par $(e_N, h)$ agit sur $N'$ par $\varphi(h)$ ; si elle est triviale, $\varphi(h) = \mathrm{id}_N$.`,
      },
      {
        name: "Actions donnant des produits isomorphes",
        statement: String.raw`Soient $\varphi, \psi : H \to \operatorname{Aut}(N)$ deux morphismes. S'il existe $\alpha \in \operatorname{Aut}(H)$ et $\beta \in \operatorname{Aut}(N)$ tels que
$$\forall h \in H, \quad \psi(h) = \beta^{-1} \circ \varphi(\alpha(h)) \circ \beta,$$
alors $(n, h) \mapsto (\beta(n), \alpha(h))$ est un isomorphisme de $N \rtimes_\psi H$ sur $N \rtimes_\varphi H$. En particulier, $N \rtimes_{\varphi \circ \alpha} H \simeq N \rtimes_\varphi H$ pour tout $\alpha \in \operatorname{Aut}(H)$.`,
        proofIdea: String.raw`L'application est bijective car $\alpha$ et $\beta$ le sont. L'image du produit $(n\,\psi(h)(n'), hh')$ est $\big(\beta(n)\,\beta(\psi(h)(n')),\ \alpha(h)\alpha(h')\big)$, et l'hypothèse s'écrit $\beta \circ \psi(h) = \varphi(\alpha(h)) \circ \beta$ : on obtient $\big(\beta(n)\,\varphi(\alpha(h))(\beta(n')),\ \alpha(h)\alpha(h')\big)$, qui est le produit des images dans $N \rtimes_\varphi H$.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Le groupe diédral $D_n$ d'ordre $2n$ ($n \ge 3$) est isomorphe à $\mathbb{Z}/n\mathbb{Z} \rtimes_\varphi \mathbb{Z}/2\mathbb{Z}$, où $\varphi(\bar 1) = -\mathrm{id}$.`,
        explanation: String.raw`Soient $r$ une rotation d'ordre $n$ et $s$ une réflexion de $D_n$. Le sous-groupe $N = \langle r \rangle$ est d'indice $2$, donc distingué ; $H = \langle s \rangle$ est d'ordre $2$ et $N \cap H = \{e\}$ puisque $s$ n'est pas une rotation. Alors $|NH| = 2n$, donc $NH = D_n$. L'action est la conjugaison $srs^{-1} = r^{-1}$, c'est-à-dire $x \mapsto -x$ sur $\mathbb{Z}/n\mathbb{Z}$. Le produit n'est pas direct : $D_n$ n'est pas abélien.`,
      },
      {
        statement: String.raw`Pour $n \ge 2$, $\mathfrak{S}_n$ est produit semi-direct de $\mathfrak{A}_n$ par $\langle \tau \rangle$, pour toute transposition $\tau$.`,
        explanation: String.raw`La signature $\varepsilon : \mathfrak{S}_n \to \{\pm 1\}$ est surjective de noyau $\mathfrak{A}_n$, et $s : \{\pm 1\} \to \mathfrak{S}_n$ définie par $s(1) = \mathrm{id}$, $s(-1) = \tau$ est un morphisme (car $\tau^2 = \mathrm{id}$) tel que $\varepsilon \circ s = \mathrm{id}$ : c'est une section. Pour $n \ge 3$ le produit n'est pas direct, car $\langle \tau \rangle$ n'est pas distingué : les conjuguées de $\tau$ sont toutes les transpositions.`,
      },
      {
        statement: String.raw`Un sous-groupe distingué n'a pas toujours de complément : $\mathbb{Z}/4\mathbb{Z}$ et le groupe des quaternions $Q_8$.`,
        explanation: String.raw`Dans $\mathbb{Z}/4\mathbb{Z}$, le sous-groupe $N = \{\bar 0, \bar 2\}$ est distingué, et un complément serait un sous-groupe d'ordre $2$ : c'est forcément $N$ lui-même, et $N \cap N \neq \{\bar 0\}$. Pourtant $(\mathbb{Z}/4\mathbb{Z})/N \simeq \mathbb{Z}/2\mathbb{Z}$ : connaître $N$ et $G/N$ ne suffit pas à reconstruire $G$. Dans $Q_8 = \{\pm 1, \pm i, \pm j, \pm k\}$, $-1$ est le seul élément d'ordre $2$, donc tout sous-groupe non trivial contient $-1$ : deux sous-groupes non triviaux ne sont jamais d'intersection triviale, et $Q_8$ n'est produit semi-direct d'aucun couple de sous-groupes propres.`,
      },
      {
        statement: String.raw`Les mêmes facteurs peuvent donner des groupes non isomorphes : $\mathbb{Z}/3\mathbb{Z} \rtimes \mathbb{Z}/2\mathbb{Z}$.`,
        explanation: String.raw`$\operatorname{Aut}(\mathbb{Z}/3\mathbb{Z}) = \{\mathrm{id}, -\mathrm{id}\}$, donc il y a deux morphismes $\mathbb{Z}/2\mathbb{Z} \to \operatorname{Aut}(\mathbb{Z}/3\mathbb{Z})$. Le morphisme trivial donne $\mathbb{Z}/3\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z} \simeq \mathbb{Z}/6\mathbb{Z}$, abélien ; celui qui envoie $\bar 1$ sur $-\mathrm{id}$ donne un groupe non abélien d'ordre $6$, isomorphe à $\mathfrak{S}_3 = \mathfrak{A}_3 \rtimes \langle (1\,2) \rangle$. La notation $N \rtimes H$ n'a donc de sens que si l'action est précisée.`,
      },
    ],
  },
};

export const SEMIDIRECT_PRODUCTS_METHOD: HandwrittenSheet = {
  notion: "semidirect-products",
  kind: "method",
  content: {
    goal: String.raw`Reconnaître qu'un groupe est un produit semi-direct de deux de ses sous-groupes, expliciter l'action, et à l'inverse construire puis comparer les produits semi-directs $N \rtimes_\varphi H$ de deux groupes donnés.`,
    whenToUse: String.raw`On dispose d'un sous-groupe distingué $N$ (noyau d'un morphisme, sous-groupe d'indice $2$, translations d'un groupe affine) et l'on veut décrire $G$ à partir de $N$ et de $G/N$ ; ou l'on veut déterminer tous les groupes d'un ordre donné, construire un groupe non abélien d'ordre fixé, calculer dans un groupe diédral ou affine.`,
    steps: [
      {
        title: "Trouver le facteur distingué",
        detail: String.raw`Chercher $N \lhd G$ : noyau d'un morphisme naturel (signature, déterminant, partie linéaire), sous-groupe d'indice $2$, ou sous-groupe stable par toutes les conjugaisons pour une raison d'ordre. C'est lui qui s'écrit à gauche dans $N \rtimes H$.`,
      },
      {
        title: "Trouver un complément",
        detail: String.raw`Chercher un sous-groupe $H$ tel que $N \cap H = \{e\}$ et $NH = G$. Dans un groupe fini, il suffit de vérifier $N \cap H = \{e\}$ et $|N|\,|H| = |G|$, puisque $|NH| = \frac{|N|\,|H|}{|N \cap H|}$ ; l'intersection est automatiquement triviale si $|N|$ et $|H|$ sont premiers entre eux. De façon équivalente, exhiber une section du morphisme $G \to G/N$.`,
      },
      {
        title: "Expliciter l'action",
        detail: String.raw`Calculer $\varphi(h) : n \mapsto hnh^{-1}$ sur des générateurs de $N$, pour $h$ parcourant des générateurs de $H$. On en déduit $G \simeq N \rtimes_\varphi H$, et le produit est direct si et seulement si $\varphi$ est trivial, c'est-à-dire si $H$ est lui aussi distingué.`,
      },
      {
        title: "Pour construire : lister les morphismes vers les automorphismes",
        detail: String.raw`Déterminer $\operatorname{Aut}(N)$ (pour $N = \mathbb{Z}/n\mathbb{Z}$, c'est $(\mathbb{Z}/n\mathbb{Z})^\times$ agissant par multiplication), puis les morphismes $\varphi : H \to \operatorname{Aut}(N)$. Si $H = \mathbb{Z}/m\mathbb{Z}$, $\varphi$ est déterminé par $u = \varphi(\bar 1)$, soumis à la seule condition $u^m = \mathrm{id}$.`,
      },
      {
        title: "Comparer les groupes obtenus",
        detail: String.raw`Deux actions qui diffèrent par un automorphisme de $H$ (ou par une conjugaison dans $\operatorname{Aut}(N)$) donnent des groupes isomorphes. Pour montrer que deux produits ne sont pas isomorphes, utiliser un invariant : commutativité, nombre d'éléments d'un ordre donné, centre.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Croire que $N \lhd G$ suffit pour écrire $G \simeq N \rtimes G/N$ : il faut un complément.`,
        counterexample: String.raw`Dans $\mathbb{Z}/4\mathbb{Z}$, $N = \{\bar 0, \bar 2\}$ n'a pas de complément ; d'ailleurs le seul produit semi-direct $\mathbb{Z}/2\mathbb{Z} \rtimes \mathbb{Z}/2\mathbb{Z}$ est le produit direct (car $\operatorname{Aut}(\mathbb{Z}/2\mathbb{Z})$ est trivial), et $\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}$ n'a pas d'élément d'ordre $4$.`,
      },
      {
        statement: String.raw`Calculer dans $N \rtimes_\varphi H$ composante par composante, comme dans un produit direct.`,
        counterexample: String.raw`Dans $\mathbb{Z}/n\mathbb{Z} \rtimes_\varphi \mathbb{Z}/2\mathbb{Z} \simeq D_n$ (avec $n \ge 3$), $(\bar 1, \bar 1)\,(\bar 1, \bar 1) = (\bar 1 - \bar 1, \bar 0) = (\bar 0, \bar 0)$ et non $(\bar 2, \bar 0)$ : cet élément est une réflexion, d'ordre $2$.`,
      },
      {
        statement: String.raw`Écrire $N \rtimes H$ sans préciser l'action, ou conclure que deux groupes sont isomorphes parce qu'ils ont les mêmes facteurs.`,
        counterexample: String.raw`$\mathbb{Z}/6\mathbb{Z}$ et $\mathfrak{S}_3$ sont tous deux des produits semi-directs de $\mathbb{Z}/3\mathbb{Z}$ par $\mathbb{Z}/2\mathbb{Z}$.`,
      },
      {
        statement: String.raw`Choisir $\varphi(\bar 1)$ sans vérifier que cela définit un morphisme $H \to \operatorname{Aut}(N)$.`,
        counterexample: String.raw`$\operatorname{Aut}(\mathbb{Z}/5\mathbb{Z}) \simeq (\mathbb{Z}/5\mathbb{Z})^\times$ est d'ordre $4$ et n'a pas d'élément d'ordre $3$ : le seul morphisme $\mathbb{Z}/3\mathbb{Z} \to \operatorname{Aut}(\mathbb{Z}/5\mathbb{Z})$ est trivial, et tout produit semi-direct $\mathbb{Z}/5\mathbb{Z} \rtimes \mathbb{Z}/3\mathbb{Z}$ est direct, isomorphe à $\mathbb{Z}/15\mathbb{Z}$.`,
      },
    ],
    workedExample: {
      statement: String.raw`On pose $N = \mathbb{Z}/7\mathbb{Z}$ et $H = \mathbb{Z}/3\mathbb{Z}$.

1. Déterminer tous les morphismes $\varphi : H \to \operatorname{Aut}(N)$.
2. Montrer que les produits semi-directs $N \rtimes_\varphi H$ forment exactement deux classes d'isomorphisme.
3. Dans celui qui n'est pas abélien, déterminer l'ordre de chaque élément.`,
      solution: String.raw`**1.** Les automorphismes de $\mathbb{Z}/7\mathbb{Z}$ sont les $m_k : x \mapsto kx$ pour $k \in (\mathbb{Z}/7\mathbb{Z})^\times$, et $m_k \circ m_l = m_{kl}$. Un morphisme $\varphi : \mathbb{Z}/3\mathbb{Z} \to \operatorname{Aut}(N)$ est déterminé par $\varphi(\bar 1) = m_k$, et un tel choix définit un morphisme si et seulement si $m_k^3 = \mathrm{id}$, c'est-à-dire $k^3 = 1$ dans $\mathbb{Z}/7\mathbb{Z}$. Or, modulo $7$ :
$$1^3 = 1, \quad 2^3 = 8 = 1, \quad 3^3 = 27 = 6, \quad 4^3 = 64 = 1, \quad 5^3 = 125 = 6, \quad 6^3 = 216 = 6.$$

Il y a donc trois morphismes $\varphi_1, \varphi_2, \varphi_4$, avec $\varphi_k(\bar h) = m_{k^h}$ (bien défini car $k^3 = 1$). Notons $G_k = N \rtimes_{\varphi_k} H$, de loi
$$(a, h)\,(b, h') = (a + k^h b,\ h + h').$$

**2.** $G_1$ est le produit direct $\mathbb{Z}/7\mathbb{Z} \times \mathbb{Z}/3\mathbb{Z}$, isomorphe à $\mathbb{Z}/21\mathbb{Z}$ par le lemme chinois : il est abélien.

$G_2$ n'est pas abélien : $(1, 0)\,(0, 1) = (1, 1)$ alors que $(0, 1)\,(1, 0) = (2, 1)$. Donc $G_2 \not\simeq G_1$.

$G_4 \simeq G_2$ : soit $\alpha : h \mapsto -h$, automorphisme de $\mathbb{Z}/3\mathbb{Z}$. On a $\varphi_2(\alpha(\bar 1)) = \varphi_2(\bar 2) = m_{2^2} = m_4 = \varphi_4(\bar 1)$, donc $\varphi_4 = \varphi_2 \circ \alpha$, et $(a, h) \mapsto (a, -h)$ est un isomorphisme de $G_4$ sur $G_2$. On le vérifie directement : l'image de $(a + 4^h b, h + h')$ est $(a + 4^h b, -h - h')$, et dans $G_2$, $(a, -h)\,(b, -h') = (a + 2^{-h} b, -h - h')$, avec $2^{-1} = 4$ dans $\mathbb{Z}/7\mathbb{Z}$ puisque $2 \times 4 = 8 = 1$.

Il y a donc exactement deux classes d'isomorphisme : celle de $\mathbb{Z}/21\mathbb{Z}$ et celle de $G_2$.

**3.** Dans $G_2$, le neutre est $(0, 0)$. Pour $a \neq 0$, $(a, 0)^m = (ma, 0)$, donc $(a, 0)$ est d'ordre $7$ : cela donne $6$ éléments d'ordre $7$. Pour $h \neq 0$,
$$(a, h)^2 = (a + 2^h a,\ 2h), \qquad (a, h)^3 = (a + 2^h a, 2h)\,(a, h) = \big(a\,(1 + 2^h + 2^{2h}),\ 3h\big).$$

Si $h = 1$, $1 + 2 + 4 = 7 = 0$ ; si $h = 2$, $1 + 4 + 16 = 21 = 0$. Dans les deux cas $(a, h)^3 = (0, 0)$, et $(a, h) \neq (0, 0)$ : les $14$ éléments $(a, h)$ avec $h \neq 0$ sont d'ordre $3$.

Bilan : $1$ élément d'ordre $1$, $6$ d'ordre $7$ et $14$ d'ordre $3$, soit $1 + 6 + 14 = 21$ éléments. En particulier $G_2$ n'a aucun élément d'ordre $21$, ce qui confirme qu'il n'est pas isomorphe à $\mathbb{Z}/21\mathbb{Z}$.`,
    },
  },
};
