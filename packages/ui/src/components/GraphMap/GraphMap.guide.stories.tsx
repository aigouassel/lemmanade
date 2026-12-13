import type { ReactNode } from "react";
import preview from "../../../.storybook/preview.tsx";
import { Card } from "../Card/Card.tsx";
import { Page, PageTitle } from "../Page/Page.tsx";
import { Prose } from "../Prose/Prose.tsx";
import { SectionTitle } from "../SectionTitle/SectionTitle.tsx";
import { Tag } from "../Tag/Tag.tsx";
import styles from "./GraphMap.guide.module.css";

/*
 * The "Carte" section's guide: what the map shows and what the reader lives through, as the
 * "Terra incognita" direction (Claude Design canvas, issue #34) describes it. It is the target:
 * the GraphMap stories show what is built today. Built with the design system itself, like the
 * Introduction, so it follows the theme toolbar and goes through axe.
 */
const meta = preview.meta({
  title: "Carte/Guide",
  tags: ["!autodocs"],
  parameters: { layout: "fullscreen" },
});

const STATES: { title: string; text: string }[] = [
  {
    title: "Explorée",
    text: "Une notion travaillée dans les quiz : nette, à l’encre bleue.",
  },
  {
    title: "En lisière",
    text: "À portée : ses prérequis sont connus. Elle porte un anneau et attend d’être explorée.",
  },
  {
    title: "Brume",
    text: "Le reste dort sous une brume hachurée. Un domaine sans aucune notion explorée s’annonce « terra incognita ».",
  },
];

const LEVELS: { title: string; gesture: string; text: string }[] = [
  {
    title: "Vue d’ensemble",
    gesture: "À l’ouverture, zoom arrière",
    text: "Les domaines, en capitales, chacun avec son avancement (« 18 / 33 explorées ») ou la mention « terra incognita ». Un encart résume l’exploration : notions explorées sur le total, et la légende explorée · en lisière · brume.",
  },
  {
    title: "Notions",
    gesture: "Si je zoome, je vois les notions",
    text: "Les titres de domaine s’effacent, les notions apparaissent avec leurs libellés et les chemins pointillés qui les relient. Les notions en lisière portent un « ? ».",
  },
  {
    title: "Détail",
    gesture: "Si je choisis une notion, sa fiche s’ouvre",
    text: "La caméra se pose à côté de la notion et sa fiche s’ouvre : son état et son domaine, pourquoi elle est accessible (« Tu connais déjà ses trois prérequis »), des ressources (cours, méthode) et « Explorer : 3 questions ».",
  },
];

const EFFECTS: { title: string; when: string; text: ReactNode; rhythm: string; reduced: string }[] = [
  {
    title: "La brume se lève",
    when: "Vue d’ensemble → notions",
    text: "En zoomant, la brume se troue autour des notions et les titres de domaine s’estompent.",
    rhythm: "Lié au zoom, pas au temps : rayon des trouées et opacité des titres interpolés entre 0,75 et 0,95.",
    reduced: "Aucun mouvement propre : l’état final s’affiche dès le seuil franchi.",
  },
  {
    title: "Une notion conquise",
    when: "Après une bonne réponse, au retour sur la carte",
    text: "La notion passe de la lisière aux terres explorées. Une onde part d’elle : la brume recule en cercle, son point passe au bleu de l’encre, et des chemins pointillés se tracent vers ce qu’elle débloque, qui reçoit à son tour l’anneau de lisière. C’est la récompense visible du travail fait dans les quiz.",
    rhythm: "Onde de 700 ms en ease-out, puis tracé des chemins (stroke-dashoffset) en 400 ms, décalés de 80 ms l’un après l’autre.",
    reduced: "La brume disparaît d’un coup : un court fondu de 150 ms suffit.",
  },
  {
    title: "Le carnet s’ouvre",
    when: "Notions → détail",
    text: "La fiche s’ouvre depuis le point, comme une page de carnet qu’on déplie : elle glisse et grandit à partir de l’anneau de lisière.",
    rhythm: "La fiche part de 0,6 d’échelle et 0 d’opacité, en 260 ms ; la carte derrière se voile de 8 %.",
    reduced: "La fiche apparaît en fondu, sans échelle.",
  },
];

function Section({ title, intro, children }: { title: string; intro: ReactNode; children: ReactNode }) {
  return (
    <section className={styles.section}>
      <SectionTitle>{title}</SectionTitle>
      <Prose>
        <p>{intro}</p>
      </Prose>
      {children}
    </section>
  );
}

export const Guide = meta.story({
  render: () => (
    <Page width="wide">
      <header className={styles.header}>
        <Tag>Direction « Terra incognita »</Tag>
        <PageTitle size="hero">La carte des notions</PageTitle>
        <Prose>
          <p>
            La carte se découvre au fil du travail. Ce qui a été exploré est net, ce qui est à portée se tient en
            lisière, le reste dort sous la brume. Cette page décrit la cible ; les stories <code>GraphMap</code> montrent
            ce qui est construit aujourd’hui.
          </p>
        </Prose>
      </header>

      <Section title="Trois états" intro="Chaque notion est dans l’un de ces états, porté par la forme et pas seulement par la couleur.">
        <div className={styles.grid}>
          {STATES.map(({ title, text }) => (
            <Card key={title} as="article">
              <SectionTitle as="h3">{title}</SectionTitle>
              <Prose>
                <p>{text}</p>
              </Prose>
            </Card>
          ))}
        </div>
      </Section>

      <Section title="Trois niveaux d’affichage" intro="Ce que la personne voit selon le zoom, et ce qui l’y amène.">
        <ol className={styles.steps}>
          {LEVELS.map(({ title, gesture, text }) => (
            <li key={title}>
              <Card as="article">
                <SectionTitle as="h3">{title}</SectionTitle>
                <Prose>
                  <p>
                    <em>{gesture}.</em> {text}
                  </p>
                </Prose>
              </Card>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        title="Trois effets"
        intro="Les effets racontent le passage d’un niveau à l’autre. Chacun a sa version « moins d’animations » (prefers-reduced-motion)."
      >
        <div className={styles.stack}>
          {EFFECTS.map(({ title, when, text, rhythm, reduced }) => (
            <Card key={title} as="article">
              <SectionTitle as="h3">{title}</SectionTitle>
              <Prose>
                <p>
                  <em>{when}.</em> {text}
                </p>
                <p>
                  <strong>Rythme.</strong> {rhythm}
                </p>
                <p>
                  <strong>Moins d’animations.</strong> {reduced}
                </p>
              </Prose>
            </Card>
          ))}
        </div>
      </Section>
    </Page>
  ),
});
