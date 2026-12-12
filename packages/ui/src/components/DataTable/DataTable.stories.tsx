import preview from "../../../.storybook/preview.tsx";
import { Link } from "../Link/Link.tsx";
import { Tag } from "../Tag/Tag.tsx";
import { DataTable, type DataTableColumn } from "./DataTable.tsx";

type Row = { id: string; title: string; kind: string; domain: string; level: string };

const ROWS: Row[] = [
  { id: "1", title: "Diagonalisation", kind: "Fiche de cours", domain: "Algèbre linéaire", level: "L1–L2" },
  { id: "2", title: "Diagonalisation", kind: "Fiche méthode", domain: "Algèbre linéaire", level: "L1–L2" },
  { id: "3", title: "Développements limités", kind: "Fiche méthode", domain: "Analyse réelle", level: "L1–L2" },
];

const COLUMNS: DataTableColumn<Row>[] = [
  { key: "title", header: "Notion", width: "40%", rowHeader: true, cell: (r) => <Link href={`#${r.id}`} variant="reference">{r.title}</Link> },
  { key: "kind", header: "Type", cell: (r) => r.kind },
  { key: "domain", header: "Domaine", cell: (r) => r.domain },
  { key: "level", header: "Niveau", cell: (r) => <Tag>{r.level}</Tag> },
];

const meta = preview.meta({
  title: "Composants/DataTable",
  component: DataTable<Row>,
  args: { columns: COLUMNS, rows: ROWS, rowKey: (r: Row) => r.id, caption: "Fiches de la bibliothèque" },
});

export const Default = meta.story({ name: "Tableau", args: { summary: "3 fiches" } });

export const Empty = meta.story({
  name: "Sans résultat",
  args: { rows: [], empty: "Aucune fiche ne correspond à ces filtres." },
});

export const Compact = meta.story({ name: "Compact", args: { density: "compact" } });

export const LinkedRows = meta.story({
  name: "Lignes cliquables",
  args: {
    columns: [{ ...COLUMNS[0]!, cell: (r: Row) => r.title }, ...COLUMNS.slice(1)],
    rowHref: (r: Row) => `#notion-${r.id}`,
    density: "compact",
  },
});
