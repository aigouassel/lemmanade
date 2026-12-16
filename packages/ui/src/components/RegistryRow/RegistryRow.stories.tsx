import preview from "../../../.storybook/preview.tsx";
import { Link } from "../Link/Link.tsx";
import { Tag } from "../Tag/Tag.tsx";
import { RegistryItem, RegistryList, RegistryRow } from "./RegistryRow.tsx";

const meta = preview.meta({
  title: "Composites/RegistryRow",
  component: RegistryRow,
  decorators: [(Story) => <div style={{ maxWidth: "var(--measure)" }}>{Story()}</div>],
});

const ready = (
  <RegistryRow
    status="ready"
    title="Silent Orbit"
    href="#quiz"
    cost="0,51 $US"
    costDetail="Coût Claude, facturé sur ta clé : 12 000 tokens en entrée · 18 000 en sortie (réflexion comprise)"
    tags={
      <>
        <Tag tone="algebra">groupes</Tag>
        <Tag tone="probability">probabilités</Tag>
        <Tag tone="geometry">topologie</Tag>
      </>
    }
  />
);

export const Ready = meta.story({ name: "Prête", render: () => ready });

export const Generating = meta.story({
  name: "En préparation",
  render: () => <RegistryRow status="generating" title="Wry Reasoning" statusLabel="En préparation" />,
});

export const Failed = meta.story({
  name: "Échouée",
  render: () => (
    <RegistryRow
      status="failed"
      title="Rigid Director"
      statusLabel="Échec"
      reason={
        <>
          Anthropic a refusé ta clé API : remplace-la dans les paramètres. <Link href="#parametres">Paramètres</Link>
        </>
      }
    />
  ),
});

export const List = meta.story({
  name: "Liste du registre",
  render: () => (
    <RegistryList label="Quiz">
      <RegistryItem>
        <RegistryRow status="generating" title="Odd Representation" statusLabel="En préparation" />
      </RegistryItem>
      <RegistryItem>
        <RegistryRow
          status="ready"
          title="Thrifty Brook"
          href="#quiz-10"
          cost="0,42 $US"
          tags={
            <>
              <Tag tone="analysis">analyse réelle</Tag>
              <Tag tone="algebra">algèbre linéaire</Tag>
              <Tag tone="probability">probabilités</Tag>
            </>
          }
        />
      </RegistryItem>
      <RegistryItem>{ready}</RegistryItem>
    </RegistryList>
  ),
});
