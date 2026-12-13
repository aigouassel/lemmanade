import preview from "../../../.storybook/preview.tsx";
import { Breadcrumb } from "./Breadcrumb.tsx";

const meta = preview.meta({
  title: "Composants/Breadcrumb",
  component: Breadcrumb,
  args: {
    items: [{ label: "Domaines", href: "/domaines" }, { label: "Algèbre linéaire" }],
  },
});

export const Short = meta.story({ name: "Deux éléments (domaine)" });

export const Notion = meta.story({
  name: "Quatre éléments (notion)",
  args: {
    items: [
      { label: "Domaines", href: "/domaines" },
      { label: "Algèbre linéaire", href: "/domaines/linear-algebra" },
      { label: "L1–L2", href: "/domaines/linear-algebra?niveau=L1-L2" },
      { label: "Diagonalisation" },
    ],
  },
});

export const Sheet = meta.story({
  name: "Cinq éléments (fiche)",
  args: {
    items: [
      { label: "Domaines", href: "/domaines" },
      { label: "Algèbre linéaire", href: "/domaines/linear-algebra" },
      { label: "L1–L2", href: "/domaines/linear-algebra?niveau=L1-L2" },
      { label: "Diagonalisation", href: "/notions/diagonalization" },
      { label: "Fiche de cours" },
    ],
  },
});

export const Narrow = meta.story({
  name: "Libellés longs, écran étroit",
  args: {
    items: [
      { label: "Domaines", href: "/domaines" },
      { label: "Probabilités et statistiques", href: "/domaines/probability" },
      { label: "M1", href: "/domaines/probability?niveau=M1" },
      { label: "Théorème central limite et convergence en loi", href: "/notions/clt" },
      { label: "Fiche de méthode" },
    ],
  },
  decorators: [(Story) => <div style={{ maxWidth: 320 }}>{Story()}</div>],
});
