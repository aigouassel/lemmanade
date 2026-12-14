import type { ReactNode } from "react";
import preview from "../.storybook/preview.tsx";
import { AnimatedLogo } from "./components/AnimatedLogo/AnimatedLogo.tsx";
import { Button } from "./components/Button/Button.tsx";
import { Card } from "./components/Card/Card.tsx";
import { GradeMark } from "./components/GradeMark/GradeMark.tsx";
import { Link } from "./components/Link/Link.tsx";
import { Logo } from "./components/Logo/Logo.tsx";
import { Page, PageTitle } from "./components/Page/Page.tsx";
import { Prose } from "./components/Prose/Prose.tsx";
import { SectionTitle } from "./components/SectionTitle/SectionTitle.tsx";
import { Tag } from "./components/Tag/Tag.tsx";
import styles from "./Introduction.module.css";

/*
 * The Storybook's landing page: Storybook opens the first entry of the sidebar, and
 * preview.tsx sorts this one first. Built with the design system itself, so it follows the
 * theme toolbar and goes through axe like every other story.
 */
const meta = preview.meta({
  title: "Introduction",
  tags: ["!autodocs"],
  parameters: { layout: "fullscreen" },
});

const PRINCIPLES: { title: string; text: ReactNode }[] = [
  {
    title: "Agnostique du métier",
    text: (
      <>
        Le DS ne connaît ni les domaines ni KaTeX : un tag reçoit une teinte (<code>tone="algebra"</code>), un aperçu
        reçoit du contenu déjà rendu. L’app fait la correspondance.
      </>
    ),
  },
  {
    title: "Seulement des tokens",
    text: (
      <>
        Couleurs, espacements (base 4 px), rayons, graisses : tout vient de <code>tokens.css</code>, en clair et en
        sombre. Aucune valeur en dur dans un CSS Module.
      </>
    ),
  },
  {
    title: "Des rôles, pas des tailles",
    text: "Un texte est un titre de page, un intertitre, une métadonnée… jamais un nombre de pixels. Serif pour ce qui se lit, sans-serif pour ce qui se manipule.",
  },
  {
    title: "Le rouge veut dire « faux »",
    text: "Le rouge est réservé au verdict et au stylo du correcteur : aucun domaine n’est rouge. La réponse de l’élève est à l’encre bleue.",
  },
  {
    title: "Jamais la couleur seule",
    text: "Chaque note a son symbole (✓ ≈ ✗ ?) et un libellé lu par les lecteurs d’écran.",
  },
  {
    title: "Fait pour les doigts et le clavier",
    text: "Cibles de 44 px pour tout ce qui se touche, focus visible partout, aucune violation axe.",
  },
];

/* Links leave the preview iframe (target _top) for the Storybook page; relative, so they also
   work under the GitHub Pages base path. */
const SECTIONS: { title: string; text: string; path: string }[] = [
  {
    title: "Fondations",
    text: "Couleurs, typographie, espacements et formes : les tokens, lus en direct depuis tokens.css.",
    path: "/story/fondations-couleurs--palette",
  },
  {
    title: "Composants",
    text: "Les briques : bouton, lien, champ, menu déroulant, tag, pastille de note, bandeau, carte, logo…",
    path: "/docs/composants-button--docs",
  },
  {
    title: "Composites",
    text: "Des blocs de contenu assemblés à partir de plusieurs composants, pour le quiz et la lecture : carte de question, zone de réponse, correction, solution, références, ligne du registre.",
    path: "/docs/composites-questioncard--docs",
  },
  {
    title: "Carte",
    text: "La carte des notions : ses niveaux d’affichage, ses effets, et le composant TerraMap qui la dessine.",
    path: "/story/carte-guide--guide",
  },
  {
    title: "Mise en page",
    text: "La structure d’un écran : la page et son titre, l’en-tête de l’app, les sections et leurs intertitres, le sommaire.",
    path: "/docs/mise-en-page-page--docs",
  },
  {
    title: "Exemples",
    text: "Un écran entier assemblé avec le DS seul, pour vérifier que les pièces s’emboîtent.",
    path: "/story/exemples-registre--ready",
  },
];

const USAGE = `// main.tsx, une seule fois
import "@lemmanade/ui/styles.css";

// n'importe où
import { Button, Tag, GradeMark } from "@lemmanade/ui";`;

const ROUTER = `<LinkProvider component={RouterAnchor}>{app}</LinkProvider>`;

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

export const Introduction = meta.story({
  name: "Introduction", // same as the title: the sidebar shows one entry, not a folder
  render: () => (
    <Page width="wide">
      <header className={styles.header}>
        <div className={styles.pitch}>
          <Logo size="lg" />
          <PageTitle size="hero">Design system « Carnet »</PageTitle>
          <Prose>
            <p>
              Une page calme et scolaire : la réponse de l’élève à l’encre bleue, la correction au stylo rouge. Chaque
              token existe en clair et en sombre (bouton de thème de la barre d’outils) ; les contrastes sont vérifiés
              AA sur le fond et sur les cartes.
            </p>
          </Prose>
        </div>
        {/* Same size as --animated-logo-size in Introduction.module.css. Decorative: hidden from screen readers. */}
        <div className={styles.animated}>
          <AnimatedLogo size={148} />
        </div>
      </header>

      <Section title="Aperçu" intro="Quelques pièces, telles que l’app les assemble.">
        <Card>
          <div className={styles.sample}>
            <div className={styles.row}>
              <Button variant="primary">Nouveau quiz</Button>
              <Button variant="secondary">Enregistrer</Button>
              <Button variant="invisible">Annuler</Button>
            </div>
            <div className={styles.row}>
              <Tag>M1</Tag>
              <Tag tone="analysis">Analyse</Tag>
              <Tag tone="algebra">Algèbre</Tag>
              <Tag tone="arithmetic">Arithmétique</Tag>
              <Tag tone="geometry">Géométrie</Tag>
              <Tag tone="probability">Probabilités</Tag>
            </div>
            <div className={styles.row}>
              <GradeMark grade="correct" label="Juste" showLabel />
              <GradeMark grade="partial" label="Partiel" showLabel />
              <GradeMark grade="incorrect" label="Faux" showLabel />
              <GradeMark grade="ungraded" label="Non corrigée" showLabel />
            </div>
            <Prose tone="ink">
              <p>Le polynôme X³ − X est scindé à racines simples et annule A.</p>
            </Prose>
            <Prose tone="verdict">
              <p>Juste, et joliment justifié.</p>
            </Prose>
          </div>
        </Card>
      </Section>

      <Section title="Principes" intro="Les règles que suit chaque composant, et que l’app respecte en les utilisant.">
        <div className={styles.grid}>
          {PRINCIPLES.map(({ title, text }) => (
            <Card key={title} as="article">
              <SectionTitle as="h3">{title}</SectionTitle>
              <Prose>
                <p>{text}</p>
              </Prose>
            </Card>
          ))}
        </div>
      </Section>

      <Section title="Rubriques" intro="Le Storybook suit la même organisation que le code.">
        <div className={styles.grid}>
          {SECTIONS.map(({ title, text, path }) => (
            <Card key={title} as="article">
              <SectionTitle as="h3">{title}</SectionTitle>
              <Prose>
                <p>{text}</p>
              </Prose>
              <Link href={`./?path=${path}`} target="_top">
                Ouvrir « {title} »
              </Link>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        title="Utilisation"
        intro={
          <>
            Le package est consommé en sources TypeScript, sans étape de build : Vite compile les composants et leurs
            CSS Modules avec ceux de l’app.
          </>
        }
      >
        <Prose>
          <pre>
            <code>{USAGE}</code>
          </pre>
          <p>
            Le DS ne connaît pas React Router : les composants qui naviguent dessinent un <code>&lt;a&gt;</code>, et
            l’app fournit son composant de lien une fois, à la racine.
          </p>
          <pre>
            <code>{ROUTER}</code>
          </pre>
          <p>
            Les écrans, les tokens et les composants viennent de la maquette{" "}
            <Link href="https://claude.ai/artifact/6VV1HjYJNNaQrRM8C2DdzX" external>
              lemmanade — direction visuelle
            </Link>{" "}
            (Claude Design). Les détails sont dans <code>packages/ui/README.md</code>.
          </p>
          <p>
            Claude Design travaille à partir de l’artefact Design System{" "}
            <Link href="https://claude.ai/artifact/Fjo2Lhk1dGCcNd3Zi5Bdm9" external>
              lemmanade — Carnet
            </Link>
            , une copie de ce package publiée par <code>/design-sync</code> : on change le code, puis on la
            republie.
          </p>
        </Prose>
      </Section>
    </Page>
  ),
});
