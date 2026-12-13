import preview from "../../../.storybook/preview.tsx";
import { Card } from "../Card/Card.tsx";
import { Link } from "../Link/Link.tsx";
import { Eyebrow } from "./Eyebrow.tsx";

const meta = preview.meta({
  title: "Composants/Eyebrow",
  component: Eyebrow,
  args: { children: "Prérequis" },
});

export const Default = meta.story({ name: "Étiquette" });

export const InACard = meta.story({
  name: "Dans une carte",
  render: () => (
    <Card tone="sunk" style={{ maxWidth: 280 }}>
      <div>
        <Eyebrow as="h2">Prérequis</Eyebrow>
        <Link href="#">Espace vectoriel</Link>
      </div>
      <div>
        <Eyebrow as="h2">Mène à</Eyebrow>
        <Link href="#">Diagonalisation</Link>
      </div>
    </Card>
  ),
});
