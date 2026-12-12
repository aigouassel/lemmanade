import { Card, Page, PageTitle, Tag } from "@lemmanade/ui";
import styles from "./Lemon.module.css";
import {
  BERRY_HANNAY,
  DraftSwitcher,
  LEMON_WIKIPEDIA,
  LemonReferences,
  LemonSection,
  Md,
  VESICA_WIKIPEDIA,
} from "./shared.tsx";

/** /citron, draft 2: mathematical notes, impersonal, statements first. */
export function LemonNotesPage() {
  return (
    <Page className={styles.page}>
      <DraftSwitcher current="/citron/notes" />

      <PageTitle
        meta={
          <span className={styles.tags}>
            <Tag tone="geometry">géométrie différentielle</Tag>
            <Tag tone="analysis">calcul intégral</Tag>
            <Tag>topologie</Tag>
          </span>
        }
      >
        Le citron, objet mathématique
      </PageTitle>

      <LemonSection title="1. Définition">
        <Card tone="sunk">
          <Md>{String.raw`**Définition.** Le *citron* est la surface de révolution engendrée par un arc de cercle, strictement plus petit qu’un demi-cercle, tournant autour de sa corde.`}</Md>
        </Card>
        <Md>{String.raw`C’est la partie intérieure d’un **tore à fuseau** (tore dont le rayon du tube dépasse la distance de son centre à l’axe). La partie extérieure du même tore est la **pomme**.`}</Md>
      </LemonSection>

      <LemonSection title="2. Paramétrage">
        <Md>{String.raw`Soit un cercle de rayon $r$ dont le centre est à distance $a$ de l’axe, $0 \le a < r$. On pose $\ell = \sqrt{r^2 - a^2}$, demi-longueur du citron. En prenant l’axe pour axe des abscisses, le citron a pour rayon

$$\rho(x) = \sqrt{r^2 - x^2} - a, \qquad |x| \le \ell.$$

- $a = 0$ : la sphère de rayon $r$ (cas limite, l’arc est un demi-cercle).
- $0 < a < r$ : deux pointes coniques, d’angle au sommet $2\arccos(a/r)$.
- $a \to r$ : le rapport largeur / longueur $\sqrt{(r-a)/(r+a)}$ tend vers $0$ ; à longueur fixée, le citron tend vers un segment.`}</Md>
      </LemonSection>

      <LemonSection title="3. Volume">
        <Card tone="sunk">
          <Md>{String.raw`**Proposition.** $$V = \frac{2\pi}{3}\,\ell\,(2r^2 + a^2) - 2\pi a r^2 \arcsin\frac{\ell}{r}.$$`}</Md>
        </Card>
        <Md>{String.raw`*Preuve.* $V = \int_{-\ell}^{\ell} \pi \rho(x)^2\,dx$, avec $\rho^2 = r^2 + a^2 - x^2 - 2a\sqrt{r^2 - x^2}$ et $\int_{-\ell}^{\ell} \sqrt{r^2 - x^2}\,dx = a\ell + r^2 \arcsin(\ell/r)$. On conclut avec $\ell^2 = r^2 - a^2$. Pour $a = 0$, on retrouve $\frac{4}{3}\pi r^3$. $\square$`}</Md>
      </LemonSection>

      <LemonSection title="4. Courbure totale">
        <Card tone="sunk">
          <Md>{String.raw`**Proposition.** Sur la partie lisse du citron (privé de ses pointes), $$\iint K\,dA = 4\pi\,\frac{\ell}{r}.$$`}</Md>
        </Card>
        <Md>{String.raw`*Preuve.* Pour une surface de révolution dont le profil $\rho(s)$ est paramétré par l’abscisse curviligne, $\iint K\,dA = 2\pi\,\big[\rho'(s_0) - \rho'(s_1)\big]$. Aux pointes, $\rho' = \pm \sin\theta$ où $\cos\theta = a/r$, soit $\rho' = \pm \ell/r$. $\square$

Chaque pointe est un cône de défaut angulaire $2\pi(1 - \ell/r)$. Le total vaut $4\pi = 2\pi\chi(S^2)$, conformément au théorème de Gauss-Bonnet.`}</Md>
      </LemonSection>

      <LemonSection title="5. Cas particulier : la vesica piscis">
        <Md>{String.raw`Pour $a = r/2$, chaque arc du profil passe par le centre de l’autre : le profil est la **vesica piscis**. Le rapport longueur / largeur vaut $\sqrt{3}$ et les pointes forment un angle de $120^\circ$.`}</Md>
      </LemonSection>

      <LemonSection title="6. Ombilics : citron, étoile, monstar">
        <Md>{String.raw`Au voisinage d’un **ombilic** générique d’une surface (point où les courbures principales sont égales), les lignes de courbure prennent l’une de trois configurations, nommées par Berry et Hannay (1977) :

- le **citron**, d’indice $+\tfrac{1}{2}$, une seule ligne droite aboutissant à l’ombilic ;
- le **monstar**, d’indice $+\tfrac{1}{2}$, trois lignes droites ;
- l’**étoile**, d’indice $-\tfrac{1}{2}$, trois lignes droites.

La même terminologie désigne les singularités de polarisation en optique.`}</Md>
      </LemonSection>

      <LemonSection title="7. Topologie">
        <Md>{String.raw`Le citron est homéomorphe à la sphère : genre $0$. Le citron plein, percé de part en part, devient un tore plein, dont le bord est de genre $1$. Le tore à fuseau dont le citron est issu n’est pas, lui, un tore topologique : son tube se recoupe sur l’axe.`}</Md>
      </LemonSection>

      <LemonReferences title="Références" references={[BERRY_HANNAY, LEMON_WIKIPEDIA, VESICA_WIKIPEDIA]} />
    </Page>
  );
}
