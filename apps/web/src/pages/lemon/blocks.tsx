import { Prose, ReferenceList, type Reference } from "@lemmanade/ui";
import { MathText } from "../../math/MathText.tsx";

/*
 * The building blocks of /citron (LemonPage): reading text with LaTeX and the references.
 */

/** Markdown + LaTeX in the reading typography. Write the source with String.raw. */
export function Md({ children }: { children: string }) {
  return (
    <Prose>
      <MathText>{children}</MathText>
    </Prose>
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
export function LemonReferences({
  id,
  title,
  references,
}: {
  id?: string;
  title: string;
  references: ReadonlyArray<Reference>;
}) {
  return <ReferenceList title={title} references={references} placement="page" headingLevel={2} headingId={id} />;
}
