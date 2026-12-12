import preview from "../../../.storybook/preview.tsx";
import { GradeMark } from "../GradeMark/GradeMark.tsx";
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
    score="1,5 / 3"
    cost="0,51 $US"
    costDetail="Génération 0,22 $US · Correction 0,29 $US"
    tags={
      <>
        <Tag tone="algebra">groupes</Tag>
        <Tag tone="probability">probabilités</Tag>
        <Tag tone="geometry">topologie</Tag>
      </>
    }
    grades={
      <>
        <GradeMark grade="correct" label="Juste" />
        <GradeMark grade="incorrect" label="Faux" />
        <GradeMark grade="partial" label="Partiel" />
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
          score="0,5 / 3"
          cost="0,42 $US"
          tags={
            <>
              <Tag tone="analysis">analyse réelle</Tag>
              <Tag tone="algebra">algèbre linéaire</Tag>
              <Tag tone="probability">probabilités</Tag>
            </>
          }
          grades={
            <>
              <GradeMark grade="partial" label="Partiel" />
              <GradeMark grade="ungraded" label="Non corrigée" />
              <GradeMark grade="empty" label="Sans réponse" />
            </>
          }
        />
      </RegistryItem>
      <RegistryItem>{ready}</RegistryItem>
    </RegistryList>
  ),
});
