import preview from "../../../.storybook/preview.tsx";
import { Tag, TAG_TONES } from "./Tag.tsx";

const meta = preview.meta({
  title: "Composants/Tag",
  component: Tag,
  args: { children: "M1", tone: "neutral" },
  argTypes: { tone: { control: "select", options: TAG_TONES } },
});

export const Level = meta.story({ name: "Niveau (neutre)" });

export const Domain = meta.story({ name: "Domaine", args: { tone: "algebra", children: "groupes" } });

export const Levels = meta.story({
  name: "Tous les niveaux",
  render: () => (
    <div style={{ display: "flex", gap: 6 }}>
      <Tag>L1–L2</Tag>
      <Tag>L3</Tag>
      <Tag>M1</Tag>
    </div>
  ),
});

export const Branches = meta.story({
  name: "Toutes les branches",
  render: () => (
    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
      <Tag tone="analysis">analyse réelle</Tag>
      <Tag tone="algebra">algèbre linéaire</Tag>
      <Tag tone="arithmetic">arithmétique</Tag>
      <Tag tone="geometry">topologie</Tag>
      <Tag tone="probability">probabilités</Tag>
    </div>
  ),
});

/** A chosen filter: the cross removes it (its target reaches 44 px around it). */
export const Removable = meta.story({
  name: "Retirable",
  args: { tone: "algebra", children: "algèbre linéaire", onRemove: () => {}, removeLabel: "Retirer algèbre linéaire" },
});

/** A link to the domain's page: underlined on hover and focus, a 44 px high target. */
export const AsLink = meta.story({
  name: "Lien",
  args: { tone: "algebra", children: "algèbre linéaire", href: "/domaines/linear-algebra" },
});

export const LinksInARow = meta.story({
  name: "Liens côte à côte",
  render: () => (
    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
      <Tag tone="analysis" href="/domaines/real-analysis">analyse réelle</Tag>
      <Tag tone="algebra" href="/domaines/linear-algebra">algèbre linéaire</Tag>
      <Tag tone="geometry" href="/domaines/topology">topologie</Tag>
    </div>
  ),
});
