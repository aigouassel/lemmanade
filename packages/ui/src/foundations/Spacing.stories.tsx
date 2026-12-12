import preview from "../../.storybook/preview.tsx";
import { TokenValue } from "./TokenValue.tsx";

const meta = preview.meta({ title: "Fondations/Espacements et formes", tags: ["!autodocs"] });

const SPACES = [
  ["--space-0-5", "piste d’un contrôle segmenté, entre items de menu"],
  ["--space-1", "entre pastilles"],
  ["--space-1-5", "étiquette et champ, padding du menu"],
  ["--space-2", "entre tags, boutons"],
  ["--space-2-5", "entre l’icône et le texte d’un bandeau"],
  ["--space-3", "entre cartes"],
  ["--space-3-5", "padding d’un bandeau, d’une solution"],
  ["--space-4", "marge mobile, padding de carte"],
  ["--space-4-5", "padding horizontal d’un bouton"],
  ["--space-5", "entre blocs d’une page"],
  ["--space-6", "marge desktop"],
  ["--space-8", "bas de page"],
  ["--space-12", "haut de page desktop"],
] as const;

const RADII = [
  ["--radius-sm", "Tags"],
  ["--radius-grade", "Pastilles, items de menu"],
  ["--radius", "Cartes, champs, boutons, bandeaux"],
  ["--radius-lg", "Menu déroulant"],
] as const;

const OTHERS = [
  ["--measure", "Colonne de lecture"],
  ["--measure-narrow", "Colonne étroite (formulaire court)"],
  ["--measure-wide", "Colonne large (page de présentation)"],
  ["--target-min", "Hauteur des boutons, champs, items de menu"],
  ["--header-height", "En-tête"],
  ["--duration-fast", "Survol, focus, changement de thème"],
  ["--duration", "Déplier une carte, une solution"],
] as const;

const row = { display: "grid", gridTemplateColumns: "160px 80px 1fr", alignItems: "center", gap: 16, padding: "8px 0", borderTop: "1px solid var(--color-border)", fontSize: 13 } as const;

export const Spacing = meta.story({
  name: "Espacements",
  render: () => (
    <div style={{ maxWidth: 720 }}>
      <p style={{ margin: "0 0 12px", fontSize: 13, color: "var(--color-text-muted)" }}>Base 4 px, avec des demi-crans pour l’intérieur serré des composants.</p>
      {SPACES.map(([name, usage]) => (
        <div key={name} style={row}>
          <code style={{ fontFamily: "var(--font-mono)" }}>{name}</code>
          <TokenValue name={name} />
          <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ width: `var(${name})`, height: 16, background: "var(--color-ink)", borderRadius: 2 }} />
            <span style={{ color: "var(--color-text-muted)" }}>{usage}</span>
          </span>
        </div>
      ))}
    </div>
  ),
});

export const Radii = meta.story({
  name: "Rayons",
  render: () => (
    <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
      {RADII.map(([name, usage]) => (
        <div key={name} style={{ display: "flex", flexDirection: "column", gap: 6, width: 150, fontSize: 13 }}>
          <span style={{ height: 64, border: "1px solid var(--color-border-strong)", background: "var(--color-surface)", borderRadius: `var(${name})` }} />
          <code style={{ fontFamily: "var(--font-mono)" }}>{name}</code>
          <TokenValue name={name} />
          <span style={{ color: "var(--color-text-muted)" }}>{usage}</span>
        </div>
      ))}
    </div>
  ),
});

export const Layout = meta.story({
  name: "Mise en page et mouvement",
  render: () => (
    <div style={{ maxWidth: 720 }}>
      {OTHERS.map(([name, usage]) => (
        <div key={name} style={row}>
          <code style={{ fontFamily: "var(--font-mono)" }}>{name}</code>
          <TokenValue name={name} />
          <span style={{ color: "var(--color-text-muted)" }}>{usage}</span>
        </div>
      ))}
      <p style={{ fontSize: 13, color: "var(--color-text-muted)" }}>
        Point de rupture : 544 px (en dessous, marge de 16 px et boutons principaux pleine largeur). Toute animation
        s’arrête avec <code>prefers-reduced-motion</code>.
      </p>
    </div>
  ),
});
