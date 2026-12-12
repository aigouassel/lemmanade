import { CircleUserRound, Moon, Plus } from "lucide-react";
import preview from "../../.storybook/preview.tsx";
import { AppHeader } from "../components/AppHeader/AppHeader.tsx";
import { Banner } from "../components/Banner/Banner.tsx";
import { Button } from "../components/Button/Button.tsx";
import { GradeMark } from "../components/GradeMark/GradeMark.tsx";
import { IconButton } from "../components/IconButton/IconButton.tsx";
import { Link } from "../components/Link/Link.tsx";
import { Logo } from "../components/Logo/Logo.tsx";
import { Page, PageTitle } from "../components/Page/Page.tsx";
import { RegistryItem, RegistryList, RegistryRow } from "../components/RegistryRow/RegistryRow.tsx";
import { Tag } from "../components/Tag/Tag.tsx";

/*
 * A whole screen assembled from the design system only, as apps/web will: checks that the
 * pieces fit together (spacing between blocks, header width, list hairlines).
 */
const meta = preview.meta({
  title: "Exemples/Registre",
  tags: ["!autodocs"],
  parameters: { layout: "fullscreen" },
});

function Header() {
  return (
    <AppHeader
      start={
        <a href="#registre" aria-label="lemmanade, registre">
          <Logo />
        </a>
      }
      end={
        <>
          <IconButton aria-label="Passer au thème sombre" icon={<Moon size={20} strokeWidth={1.75} />} />
          <IconButton aria-label="Menu du compte" icon={<CircleUserRound size={22} strokeWidth={1.75} />} />
        </>
      }
    />
  );
}

export const Ready = meta.story({
  name: "Registre",
  render: () => (
    <>
      <Header />
      <Page>
        <PageTitle meta="12 soirs · 30 questions corrigées · 21 justes · 5 partielles">Registre</PageTitle>
        <Button variant="primary" block="narrow" leadingIcon={<Plus size={18} strokeWidth={1.75} />}>
          Nouveau quiz
        </Button>
        <RegistryList label="Quiz">
          <RegistryItem>
            <RegistryRow status="generating" title="Silent Orbit" statusLabel="En préparation" />
          </RegistryItem>
          <RegistryItem>
            <RegistryRow
              status="ready"
              title="Wry Reasoning"
              href="#quiz-10"
              score="0,5 / 3"
              cost="0,42 $US"
              costDetail="Génération 0,21 $US · Correction 0,21 $US"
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
          <RegistryItem>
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
          </RegistryItem>
          <RegistryItem>
            <RegistryRow
              status="ready"
              title="Odd Representation"
              href="#quiz-6"
              score="1,5 / 3"
              cost="0,51 $US"
              tags={
                <>
                  <Tag tone="algebra">groupes</Tag>
                  <Tag tone="arithmetic">combinatoire</Tag>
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
          </RegistryItem>
        </RegistryList>
      </Page>
    </>
  ),
});

export const NoKey = meta.story({
  name: "Sans clé API",
  render: () => (
    <>
      <Header />
      <Page>
        <PageTitle>Registre</PageTitle>
        <Banner
          variant="warning"
          title="Ajoute ta clé API Anthropic."
          action={
            <Link href="#parametres" tone="inherit">
              Ajouter ma clé
            </Link>
          }
        >
          Claude génère et corrige tes quiz avec ta propre clé. Elle est vérifiée et stockée chiffrée.
        </Banner>
        <Button variant="primary" block="narrow" disabled leadingIcon={<Plus size={18} strokeWidth={1.75} />}>
          Nouveau quiz
        </Button>
        <p style={{ margin: 0, fontSize: 13, color: "var(--color-text-muted)" }}>Aucun quiz pour l’instant.</p>
      </Page>
    </>
  ),
});
