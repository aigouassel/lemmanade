import { useState, type ReactNode } from "react";
import { expect, within } from "storybook/test";
import preview from "../../../.storybook/preview.tsx";
import { DataTable } from "../DataTable/DataTable.tsx";
import { Page, PageTitle } from "../Page/Page.tsx";
import { Prose } from "../Prose/Prose.tsx";
import { SectionTitle } from "../SectionTitle/SectionTitle.tsx";
import { Tag } from "../Tag/Tag.tsx";
import { FilteredMap } from "../TerraMap/TerraMap.demo.tsx";
import type { FocusReach } from "../TerraMap/focus.ts";
import { MapFilters } from "./MapFilters.tsx";
import styles from "./MapFilters.stories.module.css";

/*
 * The "Filtres" page of the Carte section: one page, like the guide and Lieu, built with the
 * design system. The panel (MapFilters) on the map, then on its own with a focus under way.
 */
const meta = preview.meta({
  title: "Carte/Filtres",
  // `map`: run by the Storybook tests (vitest.storybook.config.ts).
  tags: ["!autodocs", "map"],
  parameters: { layout: "fullscreen" },
});

const GROUPS = [
  { id: "algebra", label: "Algèbre linéaire", tone: "algebra" },
  { id: "analysis", label: "Analyse réelle", tone: "analysis" },
  { id: "probability", label: "Probabilités", tone: "probability" },
] as const;

const LEVELS = ["L1–L2", "L3", "M1"].map((level) => ({ value: level, label: level }));

const PROPS: { name: string; role: string }[] = [
  { name: "groups, selectedGroups, onGroupsChange", role: "Les groupes de la carte, et ceux qui sont choisis. Aucun choisi : tous." },
  { name: "facets, onFacetChange", role: "Les filtres propres à l’app (« Niveau ») : un titre et des cases à cocher. Le panneau ne sait pas ce qu’ils veulent dire." },
  { name: "setAside, onSetAsideChange", role: "Ce que devient ce qui est écarté : voilé sous la brume, ou masqué." },
  { name: "focus", role: "Le focus en cours, s’il y en a un : le panneau se retourne sur sa face arrière. Le nom de la notion, la portée de ses chemins, ce que devient ce qui est hors de ces chemins, et la sortie." },
  { name: "onReset, pristine", role: "« Réinitialiser », désactivé tant que rien n’est filtré." },
  { name: "defaultOpen", role: "Ouvert ou replié à l’arrivée. Ouvert par défaut." },
  { name: "labels", role: "Tous les textes du panneau, en français par défaut." },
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

/** The panel on its own, a focus under way: the app keeps the choices, the panel shows them. */
function Alone() {
  const [chosen, setChosen] = useState<string[]>([]);
  const [levels, setLevels] = useState<string[]>([]);
  const [setAside, setSetAside] = useState<"veiled" | "hidden">("veiled");
  const [focused, setFocused] = useState(true);
  const [reach, setReach] = useState<FocusReach>("neighbours");
  const [focusSetAside, setFocusSetAside] = useState<"veiled" | "hidden">("veiled");
  return (
    <div className={styles.frame} data-alone>
      <MapFilters
        groups={GROUPS}
        selectedGroups={chosen}
        onGroupsChange={setChosen}
        facets={[{ id: "level", label: "Niveau", options: LEVELS, selected: levels }]}
        onFacetChange={(_, selected) => setLevels(selected)}
        setAside={setAside}
        onSetAsideChange={setSetAside}
        focus={
          focused
            ? {
                label: "Diagonalisation",
                reach,
                onReachChange: setReach,
                setAside: focusSetAside,
                onSetAsideChange: setFocusSetAside,
                onClear: () => setFocused(false),
              }
            : undefined
        }
        onReset={() => {
          setChosen([]);
          setLevels([]);
          setSetAside("veiled");
        }}
        pristine={chosen.length === 0 && levels.length === 0 && setAside === "veiled"}
        // Two landmarks with the same name could not be told apart: this one says it stands alone.
        labels={{ title: "Filtres, hors carte" }}
      />
    </div>
  );
}

export const Filtres = meta.story({
  play: async ({ canvasElement, userEvent, step }) => {
    const map = canvasElement.querySelector<HTMLElement>("[data-level]")!;
    const alone = within(canvasElement.querySelector<HTMLElement>("[data-alone]")!);

    await step("On the map, a level set aside is veiled, then hidden", async () => {
      await userEvent.click(within(map).getByRole("checkbox", { name: "L1–L2" }));
      await expect(map.querySelector('[data-node="diagonalization"]')).toHaveAttribute("data-veiled");
      await userEvent.click(within(map).getByRole("button", { name: "Masqué" }));
      await expect(map.querySelector('[data-node="diagonalization"]')).toBeNull();
      await userEvent.click(within(map).getByRole("button", { name: "Réinitialiser" }));
      await expect(map.querySelectorAll("[data-veiled]")).toHaveLength(0);
    });

    await step("During a focus the card shows its back face: the filters are out of reach", async () => {
      await expect(alone.getByText("Chemins de « Diagonalisation »")).toBeVisible();
      await expect(alone.getByRole("button", { name: "Voisins" })).toHaveAttribute("aria-pressed", "true");
      await expect(alone.queryByRole("checkbox", { name: "M1" })).toBeNull();
    });

    await step("Leaving the focus turns it back to its filters", async () => {
      await userEvent.click(alone.getByRole("button", { name: "Quitter le focus" }));
      await expect(alone.getByRole("checkbox", { name: "M1" })).toBeInTheDocument();
      await expect(alone.queryByRole("button", { name: "Quitter le focus" })).toBeNull();
    });

    await step("The panel folds to its title", async () => {
      const title = alone.getByRole("button", { name: "Filtres, hors carte" });
      await expect(title).toHaveAttribute("aria-expanded", "true");
      await userEvent.click(title);
      await expect(alone.queryByRole("checkbox", { name: "M1" })).toBeNull();
      await userEvent.click(title);
    });

    await step("Folded, it opens again when a focus starts", async () => {
      const filters = within(map).getByRole("button", { name: "Filtres" });
      await userEvent.click(filters);
      await expect(filters).toHaveAttribute("aria-expanded", "false");
      await userEvent.click(map.querySelector('[data-node="eigenvalues"]')!);
      await userEvent.click(await within(map).findByRole("button", { name: "Voir ses chemins" }));
      await expect(within(map).getByRole("button", { name: "Focus" })).toHaveAttribute("aria-expanded", "true");
      await expect(within(map).getByRole("button", { name: "Voisins" })).toBeVisible();
    });

    await step("A change makes the reset available", async () => {
      await expect(alone.getByRole("button", { name: "Réinitialiser" })).toBeDisabled();
      await userEvent.click(alone.getByRole("checkbox", { name: "M1" }));
      await userEvent.click(alone.getByRole("button", { name: "Réinitialiser" }));
      await expect(alone.getByRole("checkbox", { name: "M1" })).not.toBeChecked();
    });
  },
  render: () => (
    <Page width="wide">
      <header className={styles.header}>
        <Tag>Panneau de la carte</Tag>
        <PageTitle size="hero">Les filtres</PageTitle>
        <Prose>
          <p>
            Le panneau posé sur la carte (<code>MapFilters</code>) : quels niveaux, quels domaines, et ce que devient
            le reste, voilé ou masqué. Il ne filtre rien lui-même : il affiche des choix et les signale, l’app en
            déduit ce que la carte écarte.
          </p>
        </Prose>
      </header>

      <Section
        title="Sur la carte"
        intro="Coche un niveau, choisis un domaine (la caméra y vient), bascule entre « Voilé » et « Masqué ». Depuis la fiche d’une notion, « Voir ses chemins » retourne le panneau sur sa face Focus ; « Quitter le focus » le retourne dans l’autre sens. La légende sous chaque domaine suit le tout."
      >
        <div className={styles.map}>
          <FilteredMap />
        </div>
      </Section>

      <Section
        title="Le panneau"
        intro="Une carte compacte à deux faces de même taille, repliable sur son titre. Ici hors carte, un focus en cours : elle montre sa face arrière, la portée (« Voisins » d’abord, ou « Chaîne »), le réglage « Hors de ses chemins » et la sortie, qui la retourne sur ses filtres."
      >
        <Alone />
        <DataTable
          caption="Les props de MapFilters"
          rowKey={(prop) => prop.name}
          rows={PROPS}
          columns={[
            { key: "name", header: "Prop", cell: (prop) => <code>{prop.name}</code>, rowHeader: true, width: "35%" },
            { key: "role", header: "Rôle", cell: (prop) => prop.role, width: "65%" },
          ]}
        />
      </Section>
    </Page>
  ),
});
