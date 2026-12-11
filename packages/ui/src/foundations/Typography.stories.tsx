import type { CSSProperties, ReactNode } from "react";
import preview from "../../.storybook/preview.tsx";
import { M } from "../stories/math.tsx";

const meta = preview.meta({ title: "Fondations/Typographie", tags: ["!autodocs"] });

type Style = { name: string; usage: string; spec: string; style: CSSProperties; sample: ReactNode };

const serif = "var(--font-serif)";
const sans = "var(--font-sans)";

const STYLES: Style[] = [
  { name: "Accroche", usage: "Landing uniquement", spec: "Source Serif 4 · 34 / 1,15 · 600", style: { fontFamily: serif, fontSize: 34, lineHeight: 1.15, fontWeight: 600, letterSpacing: "-0.01em" }, sample: "Garder la main, un lemme à la fois." },
  { name: "Titre de page", usage: "Registre, date du quiz", spec: "Source Serif 4 · 26 / 1,2 · 600", style: { fontFamily: serif, fontSize: 26, lineHeight: 1.2, fontWeight: 600, letterSpacing: "-0.01em" }, sample: "Jeudi 10 décembre" },
  { name: "Titre de section", usage: "Solution, références", spec: "Source Serif 4 · 18 / 1,3 · 600", style: { fontFamily: serif, fontSize: 18, lineHeight: 1.3, fontWeight: 600 }, sample: "Pour aller plus loin" },
  {
    name: "Énoncé, correction",
    usage: "Tout le texte mathématique",
    spec: "Source Serif 4 · 16 / 1,55 · 400",
    style: { fontFamily: serif, fontSize: 16, lineHeight: 1.55 },
    sample: (
      <>
        Soit <M>{"f : [0,1] \\to \\mathbb R"}</M> continue telle que <M>{"\\int_0^1 f(x)x^n\\,dx = 0"}</M> pour tout{" "}
        <M>n</M>. Montrer que <M>{"f = 0"}</M>.
      </>
    ),
  },
  { name: "Verdict", usage: "Une phrase, au stylo rouge", spec: "Source Serif 4 italique · 17 / 1,45", style: { fontFamily: serif, fontSize: 17, lineHeight: 1.45, fontStyle: "italic", color: "var(--color-pen)" }, sample: "La bonne méthode, mais un facteur 2 s’est perdu." },
  { name: "Bouton", usage: "Boutons, liens d’action", spec: "IBM Plex Sans · 15 / 1 · 500", style: { fontFamily: sans, fontSize: 15, fontWeight: 500 }, sample: "Faire corriger" },
  { name: "Interface", usage: "Formulaires, menus", spec: "IBM Plex Sans · 14 / 1,5 · 400–500", style: { fontFamily: sans, fontSize: 14, lineHeight: 1.5 }, sample: "Adresse email" },
  { name: "Métadonnée", usage: "Bilan, statuts, coûts", spec: "IBM Plex Sans · 13 / 1,45 · 400", style: { fontFamily: sans, fontSize: 13, lineHeight: 1.45, color: "var(--color-text-muted)" }, sample: "12 soirs · 30 questions corrigées · 21 justes · 5 partielles" },
  { name: "Étiquette", usage: "« Ta réponse », « Aperçu »", spec: "IBM Plex Sans · 12 · 600, capitales +0,04em", style: { fontFamily: sans, fontSize: 12, fontWeight: 600, letterSpacing: "0.04em", textTransform: "uppercase", color: "var(--color-text-muted)" }, sample: "Ta réponse" },
  { name: "Saisie", usage: "Zone de réponse brute", spec: "IBM Plex Mono · 13 / 1,5 · 400", style: { fontFamily: "var(--font-mono)", fontSize: 13, lineHeight: 1.5 }, sample: "Pour $i \\in \\{1,\\dots,n\\}$, on pose $X_i = \\mathbf 1_{\\sigma(i)=i}$." },
];

export const Scale = meta.story({
  name: "Échelle",
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", maxWidth: 900 }}>
      <p style={{ margin: "0 0 16px", fontSize: 13, color: "var(--color-text-muted)" }}>
        Serif pour ce qui se lit, sans-serif pour ce qui se manipule, mono pour ce qui se tape.
      </p>
      {STYLES.map((s) => (
        <div
          key={s.name}
          style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: 24, padding: "16px 0", borderTop: "1px solid var(--color-border)" }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 2, fontSize: 13 }}>
            <strong>{s.name}</strong>
            <span style={{ color: "var(--color-text-muted)" }}>{s.usage}</span>
            <code style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--color-text-muted)" }}>{s.spec}</code>
          </div>
          <div style={s.style}>{s.sample}</div>
        </div>
      ))}
    </div>
  ),
});
