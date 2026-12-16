import type { ReactNode } from "react";
import preview from "../../.storybook/preview.tsx";
import { TokenValue } from "./TokenValue.tsx";

const meta = preview.meta({ title: "Fondations/Couleurs", tags: ["!autodocs"] });

type Token = { name: string; role: string };

function Swatches({ tokens }: { tokens: Token[] }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
      {tokens.map((token) => (
        <div key={token.name} style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <span
            style={{
              width: 44,
              height: 44,
              flex: "none",
              borderRadius: 8,
              border: "1px solid var(--color-border)",
              background: `var(${token.name})`,
            }}
          />
          <span style={{ display: "flex", flexDirection: "column", gap: 2, fontSize: 13 }}>
            <strong style={{ fontWeight: 600 }}>{token.role}</strong>
            <code style={{ fontFamily: "var(--font-mono)", fontSize: 12 }}>{token.name}</code>
            <TokenValue name={token.name} />
          </span>
        </div>
      ))}
    </div>
  );
}

function Pairs({ pairs }: { pairs: Array<{ prefix: string; label: string }> }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
      {pairs.map(({ prefix, label }) => (
        <div
          key={prefix}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 4,
            padding: "10px 12px",
            borderRadius: 6,
            background: `var(${prefix}-bg)`,
            color: `var(${prefix}-fg)`,
            minWidth: 170,
          }}
        >
          <strong style={{ fontSize: 14 }}>{label}</strong>
          <code style={{ fontFamily: "var(--font-mono)", fontSize: 11 }}>{prefix}-fg / -bg</code>
        </div>
      ))}
    </div>
  );
}

const DOMAINS = [
  { prefix: "--dom-analysis", label: "Analyse" },
  { prefix: "--dom-algebra", label: "Algèbre" },
  { prefix: "--dom-arithmetic", label: "Arithmétique, combinatoire" },
  { prefix: "--dom-geometry", label: "Géométrie, topologie" },
  { prefix: "--dom-probability", label: "Probabilités" },
];

function Section({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <section style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 32 }}>
      <h2 style={{ margin: 0, fontFamily: "var(--font-serif)", fontSize: 19 }}>{title}</h2>
      {note && <p style={{ margin: 0, fontSize: 13, color: "var(--color-text-muted)" }}>{note}</p>}
      {children}
    </section>
  );
}

export const Palette = meta.story({
  name: "Palette",
  render: () => (
    <div>
      <Section
        title="Surfaces et texte"
        note="Un papier chaud en clair, un sombre doux (pas de noir pur) en sombre. Le menu Contraste de la barre d’outils montre les valeurs du contraste renforcé (data-contrast « more ») : textes secondaires plus foncés, bordures plus marquées."
      >
        <Swatches
          tokens={[
            { name: "--color-bg", role: "Fond de page" },
            { name: "--color-surface", role: "Cartes, menus, champs" },
            { name: "--color-sunk", role: "Saisie, encadrés, squelettes" },
            { name: "--color-border", role: "Filets" },
            { name: "--color-border-strong", role: "Bords de champs" },
            { name: "--color-text", role: "Texte courant" },
            { name: "--color-text-muted", role: "Métadonnées, aides" },
            { name: "--color-map-path", role: "Chemin entre deux notions sur la carte" },
          ]}
        />
      </Section>
      <Section title="Les deux encres" note="À l’encre bleue, la réponse de l’élève et le texte des énoncés (Statement) ; le verdict au stylo rouge.">
        <Swatches
          tokens={[
            { name: "--color-ink", role: "Encre bleue" },
            { name: "--color-pen", role: "Stylo rouge" },
            { name: "--color-action", role: "Bouton principal" },
            { name: "--color-focus", role: "Anneau de focus" },
          ]}
        />
      </Section>
      <Section
        title="Les liens de référence"
        note="Un bleu distinct de l’encre : 4,5:1 sur toutes les surfaces. Réservé aux liens autonomes (listes de références), jamais au fil d’une phrase."
      >
        <Swatches tokens={[{ name: "--color-link", role: "Lien de référence" }]} />
      </Section>
      <Section title="Le citron" note="Couleurs de marque, réservées au symbole du logo : jamais pour du texte ni pour porter un sens.">
        <Swatches
          tokens={[
            { name: "--color-lemon", role: "Écorce" },
            { name: "--color-lemon-shade", role: "Paroi du trou" },
            { name: "--color-lemon-shine", role: "Reflet du logo animé" },
          ]}
        />
      </Section>
      <Section title="Notes" note="Toujours accompagnées d’un symbole : la couleur seule ne porte jamais le sens.">
        <Pairs
          pairs={[
            { prefix: "--grade-ok", label: "✓ Juste" },
            { prefix: "--grade-part", label: "≈ Partiel" },
            { prefix: "--grade-ko", label: "✗ Faux" },
            { prefix: "--grade-none", label: "? Non corrigée" },
          ]}
        />
      </Section>
      <Section title="Domaines" note="Une teinte par branche des mathématiques. Jamais de rouge : le rouge veut dire « faux ».">
        <Pairs pairs={DOMAINS} />
      </Section>
      <Section
        title="Domaines, palette daltonisme"
        note="Sous data-palette « cvd » (« Daltonien friendly » dans l’app) : les fonds diffèrent aussi en clarté, pour rester distincts en deutéranopie, protanopie et tritanopie. Pour le vérifier à l’œil, activer un filtre de vision dans l’onglet Accessibility : la simulation sert ici d’outil de contrôle."
      >
        <div data-palette="cvd">
          <Pairs pairs={DOMAINS} />
        </div>
      </Section>
      <Section title="Bandeaux et graphiques">
        <Pairs
          pairs={[
            { prefix: "--color-warn", label: "Avertissement" },
            { prefix: "--color-danger", label: "Erreur" },
          ]}
        />
        <Swatches
          tokens={[
            { name: "--chart-generation", role: "Graphique : génération" },
            { name: "--chart-correction", role: "Graphique : correction" },
            { name: "--chart-tutoring", role: "Graphique : tutorat" },
          ]}
        />
      </Section>
    </div>
  ),
});
