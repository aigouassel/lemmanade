import { useState, type ReactNode } from "react";
import { expect, waitFor, within } from "storybook/test";
import preview from "../../../.storybook/preview.tsx";
import { Button } from "../Button/Button.tsx";
import { DataTable } from "../DataTable/DataTable.tsx";
import { Page, PageTitle } from "../Page/Page.tsx";
import { Prose } from "../Prose/Prose.tsx";
import { SectionTitle } from "../SectionTitle/SectionTitle.tsx";
import { Tag } from "../Tag/Tag.tsx";
import { one, placeOf } from "../TerraMap/TerraMap.fixtures.ts";
import { TerraMap } from "../TerraMap/TerraMap.tsx";
import { PlaceSheet } from "./PlaceSheet.tsx";
import styles from "./PlaceSheet.stories.module.css";

/*
 * The "Lieu" page of the Carte section: one page, like the guide, built with the design system.
 * A place's sheet (PlaceSheet) in the map, then its two openings, then on its own.
 */
const meta = preview.meta({
  title: "Carte/Lieu",
  // `map`: run by the Storybook tests (vitest.storybook.config.ts).
  tags: ["!autodocs", "map"],
  parameters: { layout: "fullscreen" },
});

/**
 * A notion of the single-domain sample (Algèbre linéaire), as its sheet shows it. Each sheet of
 * the page shows another notion: two landmarks with the same name could not be told apart.
 */
function sheetOf(id: string) {
  return { title: one.nodes.find((n) => n.id === id)!.label, level: placeOf(id)!.level, href: placeOf(id)!.href };
}

const PROPS: { name: string; role: string }[] = [
  { name: "title", role: "Le nom du lieu : le titre de la fiche, et son nom pour les lecteurs d’écran." },
  { name: "level", role: "Son niveau, affiché en tag à côté du nom." },
  { name: "href", role: "Sa page, ouverte dans un nouvel onglet : la carte reste où on l’a laissée." },
  { name: "action", role: "Une action sur le lieu, sous le lien (un libellé et un clic) : la carte y met « Voir ses chemins »." },
  { name: "origin", role: "D’où la fiche se déplie (un transform-origin) : le point du lieu sur la carte." },
  { name: "reducedMotion", role: "Force l’ouverture en fondu ; sinon le réglage du lecteur décide." },
  { name: "labels", role: "Les textes du lien (open, newTab), en français par défaut." },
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

/** The single-domain map, frozen, with the focus an app would keep: the sheet then shows its action. */
function PlaceMap() {
  const [focused, setFocused] = useState<string | null>(null);
  return (
    <TerraMap
      {...one}
      initialLevel="nodes"
      frozen
      placeOf={placeOf}
      focused={focused}
      onFocus={setFocused}
      aria-label="Carte des notions, un domaine"
    />
  );
}

/** The sheet's two openings side by side; "Rejouer" mounts them again, so they open again. */
function Openings() {
  const [run, setRun] = useState(0);
  return (
    <>
      <div className={styles.openings}>
        <figure className={styles.opening}>
          <PlaceSheet key={`unfold-${run}`} {...sheetOf("determinant")} reducedMotion={false} />
          <figcaption className={styles.caption}>Elle se déplie depuis son point, en 260 ms.</figcaption>
        </figure>
        <figure className={styles.opening}>
          <PlaceSheet key={`fade-${run}`} {...sheetOf("linear-maps")} reducedMotion />
          <figcaption className={styles.caption}>Moins d’animations : un fondu de 150 ms, sans échelle.</figcaption>
        </figure>
      </div>
      <div>
        <Button variant="secondary" onClick={() => setRun((n) => n + 1)}>
          Rejouer l’ouverture
        </Button>
      </div>
    </>
  );
}

export const Lieu = meta.story({
  play: async ({ canvas, canvasElement, userEvent, step }) => {
    const map = canvasElement.querySelector("[data-level]")!;
    const node = map.querySelector('[data-node="diagonalization"]')!;
    const sheet = () => canvas.queryByRole("region", { name: "Diagonalisation" });

    await step("The map opens at the Région level", async () => {
      await waitFor(() => expect(map).toHaveAttribute("data-level", "nodes"));
    });

    await step("Pointing at a notion opens its sheet, with a link to its page in a new tab", async () => {
      await userEvent.hover(node);
      const opened = await canvas.findByRole("region", { name: "Diagonalisation" });
      const link = within(opened).getByRole("link");
      await expect(link).toHaveAttribute("href", "/notions/diagonalization");
      await expect(link).toHaveAttribute("target", "_blank");
    });

    await step("From its sheet, the map focuses on the notion's paths, and leaves the focus", async () => {
      const opened = sheet()!;
      await userEvent.click(within(opened).getByRole("button", { name: "Voir ses chemins" }));
      await expect(node).toHaveAttribute("data-focused");
      await userEvent.click(within(sheet()!).getByRole("button", { name: "Quitter le focus" }));
      await expect(node).not.toHaveAttribute("data-focused");
    });

    await step("The sheet stays while it is pointed at, then closes", async () => {
      const opened = sheet()!;
      await userEvent.unhover(node);
      await userEvent.hover(opened);
      await new Promise((resolve) => setTimeout(resolve, 400));
      await expect(sheet()).not.toBeNull();
      await userEvent.unhover(opened);
      await waitFor(() => expect(sheet()).toBeNull());
    });

    await step("Replaying the opening keeps both sheets", async () => {
      await userEvent.click(canvas.getByRole("button", { name: "Rejouer l’ouverture" }));
      await expect(canvas.getByRole("region", { name: "Déterminant" })).toBeInTheDocument();
      await expect(canvas.getByRole("region", { name: "Applications linéaires" })).toBeInTheDocument();
    });
  },
  render: () => (
    <Page width="wide">
      <header className={styles.header}>
        <Tag>Niveau « Lieu »</Tag>
        <PageTitle size="hero">Le lieu</PageTitle>
        <Prose>
          <p>
            Au plus près de la carte, une notion a sa fiche (<code>PlaceSheet</code>) : son nom, son niveau, et un
            lien vers sa page, dans un nouvel onglet. Une action peut s’y ajouter : sur la carte, « Voir ses chemins »
            ne garde que les chemins de la notion.
          </p>
        </Prose>
      </header>

      <Section
        title="Dans la carte"
        intro="Dès la vue Région, survole une notion : sa fiche s’ouvre à côté d’elle et reste tant que le pointeur est sur la notion ou sur la fiche, le temps de suivre son lien ou de cliquer « Voir ses chemins », qui fait le focus sur la notion. La carte est ici figée, sur un seul domaine."
      >
        <div className={styles.map}>
          <PlaceMap />
        </div>
      </Section>

      <Section
        title="Son ouverture"
        intro="La fiche se déplie comme une page de carnet (« Le carnet s’ouvre », dans le guide). Sous « moins d’animations », elle apparaît en fondu."
      >
        <Openings />
      </Section>

      <Section
        title="La fiche"
        intro="Une carte compacte, de la taille d’une infobulle : le nom et le niveau sur une ligne, le lien dessous, puis son action s’il y en a une. Elle n’a pas de bouton de fermeture et ne prend pas le focus."
      >
        <div className={styles.frame}>
          <PlaceSheet {...sheetOf("characteristic-polynomial")} action={{ label: "Voir ses chemins", onClick: () => {} }} />
        </div>
        <DataTable
          caption="Les props de PlaceSheet"
          rowKey={(prop) => prop.name}
          rows={PROPS}
          columns={[
            { key: "name", header: "Prop", cell: (prop) => <code>{prop.name}</code>, rowHeader: true, width: "25%" },
            { key: "role", header: "Rôle", cell: (prop) => prop.role, width: "75%" },
          ]}
        />
      </Section>
    </Page>
  ),
});
