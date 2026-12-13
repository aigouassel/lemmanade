import { useState, type ReactNode } from "react";
import preview from "../../../.storybook/preview.tsx";
import { Card } from "../Card/Card.tsx";
import { DataTable } from "../DataTable/DataTable.tsx";
import { Page, PageTitle } from "../Page/Page.tsx";
import { Prose } from "../Prose/Prose.tsx";
import { SectionTitle } from "../SectionTitle/SectionTitle.tsx";
import { Tag } from "../Tag/Tag.tsx";
import { placeOf, one } from "./TerraMap.fixtures.ts";
import { TerraMap } from "./TerraMap.tsx";
import { REVEAL, SHEET_ZOOM } from "./zoom.ts";
import styles from "./TerraMap.guide.module.css";

/*
 * The "Carte" section's guide: what the map shows and what the reader lives through, as the
 * "Terra incognita" direction (Claude Design canvas, issue #34) describes it; the TerraMap
 * stories show each state and effect. Built with the design system itself, like the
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
    text: "À portée : ses prérequis sont connus. Elle porte un anneau en tirets autour d’un « ? », son nom en italique, et un chemin en tirets y mène.",
  },
  {
    title: "Brume",
    text: "Pas encore à portée : il lui manque un prérequis. Elle dort sous la brume hachurée, visible mais effacée : le même anneau et le même « ? » qu’en lisière, son nom en gris, des chemins pâles. Un domaine tout entier dans la brume s’annonce « terra incognita ».",
  },
];

/**
 * The three levels of view. Their names are the product's (a cartographer's, to match Terra
 * incognita); the code keeps agnostic names (MapLevel in zoom.ts), the app speaks of domains and
 * notions.
 */
type Level = { name: string; code: string; zoom: string; shows: string; gesture: string; text: string };

/** A zoom factor as the guide writes it: French decimal comma. */
const z = (value: number) => value.toLocaleString("fr");

const LEVELS: Level[] = [
  {
    name: "Continent",
    code: "groups",
    zoom: `moins de ${z(REVEAL.from)}`,
    shows: "Les domaines",
    gesture: "À l’ouverture, ou en dézoomant",
    text: "Les domaines, en capitales au centre de leur case, chacun avec son avancement (« 18 / 33 explorées ») ou la mention « terra incognita ». La brume couvre ce qui n’est pas exploré ; ni notion ni lien n’est dessiné.",
  },
  {
    name: "Région",
    code: "nodes",
    zoom: `de ${z(REVEAL.from)} à ${z(SHEET_ZOOM)}`,
    shows: "Les notions d’un ou plusieurs domaines",
    gesture: "Si je zoome, je vois les notions",
    text: "Les noms de domaine glissent dans le coin de leur case, les notions apparaissent avec leurs libellés et les chemins qui les relient. Les notions en lisière portent un « ? ». Dès ce niveau, survoler une notion ouvre sa fiche.",
  },
  {
    name: "Lieu",
    code: "sheet",
    zoom: `${z(SHEET_ZOOM)} et plus`,
    shows: "Une notion et sa fiche",
    gesture: "Si je choisis une notion, la caméra s’y pose",
    text: "Au clic, la caméra se pose à côté de la notion et sa fiche reste ouverte : son nom, son niveau, et un lien vers sa page, dans un nouvel onglet pour que la carte reste où on l’a laissée. Pas de bouton de fermeture : Échap ou un clic sur la carte relâchent la notion.",
  },
];

/**
 * Each level as it looks, on a single domain so it reads at a glance: frozen, the zoom held within
 * the level (`initialLevel`). Lieu keeps one interaction: choosing another notion opens its sheet.
 */
function LevelView({ code }: { code: string }) {
  const [selected, setSelected] = useState<string | null>("characteristic-polynomial");
  const label = "Carte des notions, un domaine";
  if (code === "groups") return <TerraMap {...one} initialLevel="groups" frozen aria-label={label} />;
  if (code === "nodes") return <TerraMap {...one} initialLevel="nodes" frozen placeOf={placeOf} aria-label={label} />;
  return (
    <TerraMap
      {...one}
      initialLevel="nodes"
      frozen
      selected={selected}
      onSelect={setSelected}
      placeOf={placeOf}
      aria-label={label}
    />
  );
}

const EFFECTS: { title: string; when: string; text: ReactNode; rhythm: string; reduced: string }[] = [
  {
    title: "La brume se lève",
    when: "Continent → Région",
    text: "En zoomant, la brume se troue autour des notions et les titres de domaine s’estompent.",
    rhythm: `Lié au zoom, pas au temps : rayon des trouées et opacité des titres interpolés entre ${z(REVEAL.from)} et ${z(REVEAL.to)}.`,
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
    when: "Région → Lieu",
    text: "Dès la Région, au survol d’une notion, sa fiche s’ouvre depuis le point, comme une page de carnet qu’on déplie : elle glisse et grandit à partir de l’anneau. Sur le Continent, rien ne s’ouvre.",
    rhythm: "La fiche part de 0,6 d’échelle et 0 d’opacité, en 260 ms ; quand la notion est choisie (clic), la carte derrière se voile de 8 %.",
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
            lisière, le reste dort sous la brume. Les stories <code>TerraMap</code> montrent chaque état et chaque
            effet décrits ici.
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

      <Section
        title="Trois niveaux de vue"
        intro="Continent, Région, Lieu : ce que la personne voit selon le zoom, et ce qui l’y amène. Ces noms servent dans la doc, les maquettes et les échanges ; le code garde des noms agnostiques."
      >
        <ol className={styles.steps}>
          {LEVELS.map(({ name, code, zoom, gesture, text }) => (
            <li key={name}>
              <Card as="article">
                <SectionTitle as="h3">{name}</SectionTitle>
                <Prose>
                  <p>
                    <em>{gesture}.</em> {text}
                  </p>
                  <p>
                    <strong>Quand.</strong> Zoom {zoom} : <code>levelAt</code> renvoie <code>"{code}"</code>, posé
                    sur la carte en <code>data-level</code>.
                  </p>
                </Prose>
                <div className={styles.levelMap}>
                  <LevelView code={code} />
                </div>
              </Card>
            </li>
          ))}
        </ol>
        <DataTable
          caption="Les niveaux de vue : nom, contenu, seuil de zoom et nom dans le code"
          rowKey={(level) => level.code}
          rows={LEVELS}
          columns={[
            { key: "name", header: "Niveau", cell: (level) => level.name, rowHeader: true, width: "20%" },
            { key: "shows", header: "Ce qu’il montre", cell: (level) => level.shows, width: "35%" },
            { key: "zoom", header: "Zoom", cell: (level) => level.zoom, width: "20%" },
            { key: "code", header: "Dans le code", cell: (level) => <code>{level.code}</code>, width: "25%" },
          ]}
        />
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
