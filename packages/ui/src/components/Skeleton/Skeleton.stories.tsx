import preview from "../../../.storybook/preview.tsx";
import { Skeleton } from "./Skeleton.tsx";

const meta = preview.meta({ title: "Composants/Skeleton", component: Skeleton });

export const Lines = meta.story({
  name: "Lignes de texte",
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, maxWidth: 360 }}>
      <Skeleton />
      <Skeleton width="86%" />
    </div>
  ),
});

export const Tags = meta.story({
  name: "Tags en préparation",
  render: () => (
    <div style={{ display: "flex", gap: 6 }}>
      <Skeleton shape="tag" width={64} />
      <Skeleton shape="tag" width={72} />
      <Skeleton shape="tag" width={84} />
    </div>
  ),
});
