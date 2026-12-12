import { Banner, Card, Link, Prose, ReferenceList, SectionTitle, SolutionBox, Tag, type Reference } from "@lemmanade/ui";
import { type ReactNode, useId, useState } from "react";
import { MathText } from "../../math/MathText.tsx";
import styles from "./Lemon.module.css";

/*
 * Building blocks shared by the draft versions of /citron (working draft, student, notes,
 * general public). TEMPORARY: once a version is chosen, the drafts and DraftSwitcher go away.
 */

/** Markdown + LaTeX in the reading typography. Write the source with String.raw. */
export function Md({ children }: { children: string }) {
  return (
    <Prose>
      <MathText>{children}</MathText>
    </Prose>
  );
}

/**
 * A section of the page, named by its SectionTitle. `id` goes on the heading: the anchor a
 * table of contents points to (a readable slug, "volume", rather than a generated id).
 */
export function LemonSection({ id: slug, title, children }: { id?: string; title: string; children: ReactNode }) {
  const generated = useId();
  const id = slug ?? generated;
  return (
    <section aria-labelledby={id} className={styles.section}>
      <SectionTitle id={id}>{title}</SectionTitle>
      {children}
    </section>
  );
}

/** A statement (definition, proposition) in a textbook frame. */
export function Statement({ children }: { children: string }) {
  return (
    <Card tone="sunk">
      <Md>{children}</Md>
    </Card>
  );
}

/**
 * A proof, folded: the reader may look for it first. `of` names it for screen readers, since
 * every box on the page is titled "Preuve": "Preuve de l’angle des pointes".
 */
export function Proof({ of, children }: { of: string; children: string }) {
  const [open, setOpen] = useState(false);
  return (
    <SolutionBox
      title="Preuve"
      label={`Preuve ${of}`}
      expanded={open}
      onExpandedChange={setOpen}
      expandLabel="Voir la preuve"
      collapseLabel="Replier la preuve"
    >
      <Md>{children}</Md>
    </SolutionBox>
  );
}

/** The three members of the family (sphere, vesica piscis, spindle), as cards. */
export function FamilyCards({ items }: { items: ReadonlyArray<{ tag: string; title: string; text: string }> }) {
  return (
    <ul className={styles.family}>
      {items.map(({ tag, title, text }) => (
        <li key={title}>
          <Card className={styles.familyCard}>
            <div className={styles.tags}>
              <Tag tone="geometry">{tag}</Tag>
            </div>
            <SectionTitle as="h3">{title}</SectionTitle>
            <Md>{text}</Md>
          </Card>
        </li>
      ))}
    </ul>
  );
}

export const DRAFTS = [
  { path: "/citron/brouillon", label: "Brouillon" },
  { path: "/citron/etudiant", label: "Étudiant curieux" },
  { path: "/citron/notes", label: "Notes de maths" },
  { path: "/citron/grand-public", label: "Grand public" },
] as const;

/** TEMPORARY: switches between the drafts while one is being chosen. */
export function DraftSwitcher({ current }: { current: (typeof DRAFTS)[number]["path"] }) {
  return (
    <Banner variant="info" title="Version de travail.">
      {DRAFTS.map(({ path, label }, index) => (
        <span key={path}>
          {index > 0 && " · "}
          {path === current ? (
            <strong aria-current="page">{label}</strong>
          ) : (
            <Link href={path} tone="inherit">
              {label}
            </Link>
          )}
        </span>
      ))}
    </Banner>
  );
}

export const BERRY_HANNAY: Reference = {
  title: "Umbilic points on Gaussian random surfaces",
  url: "https://doi.org/10.1088/0305-4470/10/11/009",
  note: "M. V. Berry et J. H. Hannay, J. Phys. A 10 (1977) : l’article qui baptise citron, étoile et monstar.",
};

export const LEMON_WIKIPEDIA: Reference = {
  title: "Lemon (geometry)",
  url: "https://en.wikipedia.org/wiki/Lemon_(geometry)",
  note: "Wikipédia (en anglais) : définition, volume, lien avec le tore à fuseau.",
};

export const EUCLID_I_1: Reference = {
  title: "Éléments, livre I, proposition 1",
  url: "https://mathcs.clarku.edu/~djoyce/java/elements/bookI/propI1.html",
  note: "Euclide, édition de David Joyce (en anglais) : le triangle équilatéral construit avec deux cercles.",
};

export const GAUSS_BONNET_WIKIPEDIA: Reference = {
  title: "Théorème de Gauss-Bonnet",
  url: "https://fr.wikipedia.org/wiki/Th%C3%A9or%C3%A8me_de_Gauss-Bonnet",
  note: "Wikipédia : courbure totale et caractéristique d’Euler.",
};

export const POINCARE_HOPF_WIKIPEDIA: Reference = {
  title: "Théorème de Poincaré-Hopf",
  url: "https://fr.wikipedia.org/wiki/Th%C3%A9or%C3%A8me_de_Poincar%C3%A9-Hopf",
  note: "Wikipédia : la somme des indices d’un champ vaut la caractéristique d’Euler.",
};

export const GULDIN_WIKIPEDIA: Reference = {
  title: "Théorèmes de Guldin",
  url: "https://fr.wikipedia.org/wiki/Th%C3%A9or%C3%A8mes_de_Guldin",
  note: "Wikipédia : volume d’un solide de révolution par le centre de gravité.",
};

export const VESICA_WIKIPEDIA: Reference = {
  title: "Vesica piscis",
  url: "https://fr.wikipedia.org/wiki/Vesica_piscis",
  note: "Wikipédia : la figure des deux cercles, en géométrie et en architecture.",
};

/** Further reading at the end of a page (a level-2 heading, like the sections). */
export function LemonReferences({ title, references }: { title: string; references: ReadonlyArray<Reference> }) {
  return <ReferenceList title={title} references={references} headingLevel={2} />;
}
