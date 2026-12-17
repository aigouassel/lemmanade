import type { CSSProperties, ReactNode } from "react";
import preview from "../../.storybook/preview.tsx";
import { M } from "../stories/math.tsx";
import { TokenValue } from "./TokenValue.tsx";

const meta = preview.meta({ title: "Fondations/Typographie", tags: ["!autodocs"] });

/**
 * One row per type role of tokens.css. The values are read from the page (TokenValue),
 * so this story never repeats them: change a token and the scale follows.
 */
type Role = {
  name: string;
  usage: string;
  /** The role's tokens: `--text-<role>` and, when the role has one, `--leading-<role>`. */
  text: string;
  leading?: string;
  style: CSSProperties;
  sample: ReactNode;
};

const serif = "var(--font-serif)";
const sans = "var(--font-sans)";
const mono = "var(--font-mono)";

const ROLES: Role[] = [
  { name: "Chiffre clé", usage: "Total de la consommation", text: "--text-figure", leading: "--leading-figure", style: { fontFamily: serif, fontWeight: "var(--weight-semibold)", fontVariantNumeric: "tabular-nums" }, sample: "4,27 $US" },
  { name: "Accroche", usage: "Landing, nom d’un domaine sur sa page", text: "--text-display", leading: "--leading-display", style: { fontFamily: serif, fontWeight: "var(--weight-semibold)", letterSpacing: "var(--tracking-tight)" }, sample: "Garder la main, un lemme à la fois." },
  { name: "Titre de page", usage: "Registre, date du quiz", text: "--text-title", leading: "--leading-title", style: { fontFamily: serif, fontWeight: "var(--weight-semibold)", letterSpacing: "var(--tracking-tight)" }, sample: "Jeudi 10 décembre" },
  { name: "Titre de partie", usage: "Une partie d’une page (Section, variant default)", text: "--text-part-title", leading: "--leading-part-title", style: { fontFamily: serif, fontWeight: "var(--weight-semibold)" }, sample: "Ton programme" },
  { name: "Intertitre", usage: "Une section d’une page (SectionTitle)", text: "--text-section-title", leading: "--leading-section-title", style: { fontFamily: serif, fontWeight: "var(--weight-semibold)" }, sample: "Clé API Anthropic" },
  { name: "Titre de carte", usage: "Solution, références", text: "--text-card-title", leading: "--leading-card-title", style: { fontFamily: serif, fontWeight: "var(--weight-semibold)" }, sample: "Pour aller plus loin" },
  { name: "Phrase mise en avant", usage: "Chapeau, état vide", text: "--text-lead", leading: "--leading-lead", style: { fontFamily: serif, fontStyle: "italic" }, sample: "Du L1 au M1, une notion à la fois." },
  {
    name: "Énoncé, correction",
    usage: "Tout le texte mathématique",
    text: "--text-body",
    leading: "--leading-body",
    style: { fontFamily: serif },
    sample: (
      <>
        Soit <M>{"f : [0,1] \\to \\mathbb R"}</M> continue telle que <M>{"\\int_0^1 f(x)x^n\\,dx = 0"}</M> pour tout{" "}
        <M>n</M>. Montrer que <M>{"f = 0"}</M>.
      </>
    ),
  },
  {
    name: "Réplique",
    usage: "La voix qui répond dans une conversation (Claude)",
    text: "--text-reply",
    leading: "--leading-reply",
    style: { fontFamily: serif },
    sample: (
      <>
        Que le terme général tende vers <M>0</M> est nécessaire, mais est-ce suffisant ?
      </>
    ),
  },
  { name: "Interface large", usage: "Boutons, champs, items de menu, paragraphes d’interface", text: "--text-ui-lg", leading: "--leading-none", style: { fontFamily: sans, fontWeight: "var(--weight-medium)" }, sample: "Faire corriger" },
  { name: "Interface", usage: "Texte par défaut, formulaires", text: "--text-ui", leading: "--leading-ui", style: { fontFamily: sans }, sample: "Adresse email" },
  { name: "Métadonnée", usage: "Bilan, statuts, coûts", text: "--text-meta", leading: "--leading-meta", style: { fontFamily: sans, color: "var(--color-text-muted)" }, sample: "12 soirs · 30 questions corrigées · 21 justes · 5 partielles" },
  { name: "Saisie", usage: "Zone de réponse brute", text: "--text-meta", leading: "--leading-meta", style: { fontFamily: mono }, sample: "Pour $i \\in \\{1,\\dots,n\\}$, on pose $X_i = \\mathbf 1_{\\sigma(i)=i}$." },
  { name: "Étiquette", usage: "« Ta réponse », « Aperçu », tags", text: "--text-label", style: { fontFamily: sans, fontWeight: "var(--weight-semibold)", letterSpacing: "var(--tracking-caps)", textTransform: "uppercase", color: "var(--color-text-muted)" }, sample: "Ta réponse" },
];

const OTHERS = [
  ["--weight-regular", "Texte courant"],
  ["--weight-medium", "Boutons, items de menu"],
  ["--weight-semibold", "Titres, étiquettes, notes"],
  ["--tracking-tight", "Grands titres serif, logo"],
  ["--tracking-caps", "Étiquettes en capitales"],
  ["--tracking-caps-wide", "Étiquette de la solution"],
] as const;

const tokenLine = { display: "flex", gap: 6, alignItems: "baseline" } as const;
const code = { fontFamily: mono, fontSize: 11, color: "var(--color-text-muted)" } as const;

export const Scale = meta.story({
  name: "Échelle",
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", maxWidth: 900 }}>
      <p style={{ margin: "0 0 16px", fontSize: 13, color: "var(--color-text-muted)" }}>
        Serif pour ce qui se lit, sans-serif pour ce qui se manipule, mono pour ce qui se tape. On choisit un rôle,
        jamais une taille.
      </p>
      <p style={{ margin: "0 0 16px", fontSize: 13, color: "var(--color-text-muted)" }}>
        Les titres suivent une tierce majeure (×1,25) à partir du texte courant (16 px) : titre de carte 20, intertitre
        24, titre de page 32, accroche 40 (32 sur téléphone, elle grandit avec la largeur). Chaque marche se voit ; plus un titre est grand, plus son interlignage se
        resserre.
      </p>
      <p style={{ margin: "0 0 16px", fontSize: 13, color: "var(--color-text-muted)" }}>
        Toutes les tailles sont multipliées par <code style={code}>--text-scale</code>, la taille de texte choisie par
        le lecteur : ×0,875 (petite), ×1 (normale), ×1,125 (grande), ×1,25 (très grande). Le menu « Taille du texte » de
        la barre d’outils la change ici, et les valeurs ci-dessous suivent.
      </p>
      {ROLES.map((role) => (
        <div
          key={role.name}
          style={{ display: "grid", gridTemplateColumns: "240px 1fr", gap: 24, padding: "16px 0", borderTop: "1px solid var(--color-border)" }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 2, fontSize: 13 }}>
            <strong>{role.name}</strong>
            <span style={{ color: "var(--color-text-muted)" }}>{role.usage}</span>
            <span style={tokenLine}>
              <code style={code}>{role.text}</code>
              <TokenValue name={role.text} />
            </span>
            {role.leading && (
              <span style={tokenLine}>
                <code style={code}>{role.leading}</code>
                <TokenValue name={role.leading} />
              </span>
            )}
          </div>
          <div
            style={{
              ...role.style,
              fontSize: `var(${role.text})`,
              lineHeight: role.leading ? `var(${role.leading})` : undefined,
            }}
          >
            {role.sample}
          </div>
        </div>
      ))}
    </div>
  ),
});

export const WeightsAndTracking = meta.story({
  name: "Graisses et approches",
  render: () => (
    <div style={{ maxWidth: 720 }}>
      {OTHERS.map(([name, usage]) => (
        <div
          key={name}
          style={{ display: "grid", gridTemplateColumns: "180px 80px 1fr", alignItems: "center", gap: 16, padding: "8px 0", borderTop: "1px solid var(--color-border)", fontSize: 13 }}
        >
          <code style={{ fontFamily: mono }}>{name}</code>
          <TokenValue name={name} />
          <span style={{ color: "var(--color-text-muted)" }}>{usage}</span>
        </div>
      ))}
    </div>
  ),
});
