import { useState, type ReactNode } from 'react';
import { expect, waitFor, within } from 'storybook/test';
import preview from '../../../.storybook/preview.tsx';
import { Card } from '../Card/Card.tsx';
import { DataTable } from '../DataTable/DataTable.tsx';
import { Page, PageTitle } from '../Page/Page.tsx';
import { Prose } from '../Prose/Prose.tsx';
import { SectionTitle } from '../SectionTitle/SectionTitle.tsx';
import { Tag } from '../Tag/Tag.tsx';
import { one, placeOf } from './TerraMap.fixtures.ts';
import styles from './TerraMap.guide.module.css';
import { TerraMap } from './TerraMap.tsx';
import { REVEAL, SHEET_ZOOM } from './zoom.ts';

/*
 * The "Carte" section's guide: what the map shows and what the reader lives through. Its look
 * comes from the "Terra incognita" direction (Claude Design canvas, issue #34); its meaning is
 * ours: the fog is not about progress, it sets apart what is outside the reader's level. Built with the design system itself, like the
 * Introduction, so it follows the theme toolbar and goes through axe.
 */
const meta = preview.meta({
  title: 'Carte/Guide',
  // `map`: run by the Storybook tests (vitest.storybook.config.ts).
  tags: ['!autodocs', 'map'],
  parameters: { layout: 'fullscreen' },
});

const STATES: { title: string; code: string; text: string; paths: string }[] = [
  {
    title: 'À ton niveau',
    code: 'par défaut',
    text: 'Une notion du niveau auquel la personne s’identifie : nette. Un point d’encre bleue dans une trouée de la brume, son nom en lettres droites. Sans niveau connu, toutes les notions sont dans cet état.',
    paths:
      'Entre deux notions nettes, un chemin en pointillés foncés. Une petite pointe à mi-chemin indique le sens d’une dépendance, du prérequis vers la suite.',
  },
  {
    title: 'Hors de ton niveau',
    code: 'veiled',
    text: 'Une notion d’un autre niveau : voilée, mais toujours là. Un anneau en tirets autour d’un « ? », son nom en italique, une trouée plus faible dans la brume. Elle se survole et se choisit comme les autres.',
    paths:
      'Le même chemin en pointillés, en gris, dès qu’une de ses deux notions est voilée.',
  },
];

/**
 * The three levels of view. Their names are the product's (a cartographer's, to match Terra
 * incognita); the code keeps agnostic names (MapLevel in zoom.ts), the app speaks of domains and
 * notions.
 */
type Level = {
  name: string;
  code: string;
  zoom: string;
  shows: string;
  gesture: string;
  text: string;
};

/** A zoom factor as the guide writes it: French decimal comma. */
const z = (value: number) => value.toLocaleString('fr');

const LEVELS: Level[] = [
  {
    name: 'Continent',
    code: 'groups',
    zoom: `moins de ${z(REVEAL.from)}`,
    shows: 'Les domaines',
    gesture: 'À l’ouverture, ou en dézoomant',
    text: 'Les domaines, en capitales au centre de leur case, chacun avec sa légende (« 6 / 8 à ton niveau »). Pour rester lisible de loin, chaque domaine n’y montre que ses 8 notions les plus reliées, la brume trouée autour d’elles ; les autres apparaissent en zoomant. Un domaine sans aucune notion au niveau de la personne a son nom en gris. Ni libellé ni lien n’est dessiné.',
  },
  {
    name: 'Région',
    code: 'nodes',
    zoom: `de ${z(REVEAL.from)} à ${z(SHEET_ZOOM)}`,
    shows: 'Les notions d’un ou plusieurs domaines',
    gesture: 'Si je zoome, je vois les notions',
    text: 'Les noms de domaine glissent dans le coin haut droit de leur case, les notions apparaissent avec leurs libellés et les chemins qui les relient. Les notions voilées portent un « ? ». Dès ce niveau, survoler une notion ouvre sa fiche.',
  },
  {
    name: 'Lieu',
    code: 'sheet',
    zoom: `${z(SHEET_ZOOM)} et plus`,
    shows: 'Une notion et sa fiche',
    gesture: 'Si je choisis une notion, la caméra s’y pose',
    text: 'Au clic, la caméra se pose à côté de la notion et sa fiche reste ouverte : son nom, son niveau, et un lien vers sa page, dans un nouvel onglet pour que la carte reste où on l’a laissée. Pas de bouton de fermeture : Échap ou un clic sur la carte relâchent la notion.',
  },
];

/**
 * Each level as it looks, on a single domain so it reads at a glance: frozen, the zoom held within
 * the level (`initialLevel`). Lieu keeps one interaction: choosing another notion opens its sheet.
 */
function LevelView({ code }: { code: string }) {
  const [selected, setSelected] = useState<string | null>('eigenvalues');
  const label = 'Carte des notions, un domaine';
  if (code === 'groups')
    return (
      <TerraMap {...one} initialLevel="groups" frozen aria-label={label} />
    );
  if (code === 'nodes')
    return (
      <TerraMap
        {...one}
        initialLevel="nodes"
        frozen
        placeOf={placeOf}
        aria-label={label}
      />
    );
  return (
    <TerraMap
      {...one}
      initialLevel="nodes"
      frozen
      selected={selected}
      onSelect={setSelected}
      placeOf={placeOf}
      aria-label={label}
    />
  );
}

/** What the reader can do to the map besides moving: set notions aside, and look at one notion's paths. */
const TOOLS: { title: string; text: ReactNode; code: ReactNode }[] = [
  {
    title: 'Filtrer',
    text: 'Choisir des niveaux ou des domaines écarte les autres notions. Sans choix, rien n’est écarté. Choisir un domaine y amène aussi la caméra.',
    code: (
      <>
        L’app calcule <code>veiled</code> sur chaque nœud et passe les domaines
        choisis dans <code>framed</code> ; le panneau <code>MapFilters</code> ne
        fait qu’afficher les choix.
      </>
    ),
  },
  {
    title: 'Voiler ou masquer',
    text: 'Ce qui est écarté reste sous la brume, avec son anneau « ? », ou quitte la carte avec ses chemins. Dans les deux cas chaque notion garde sa place : rien ne bouge quand on bascule.',
    code: (
      <>
        <code>setAside</code> : <code>veiled</code> (par défaut) ou{' '}
        <code>hidden</code>.
      </>
    ),
  },
  {
    title: 'Faire le focus sur une notion',
    text: 'Depuis sa fiche, « Voir ses chemins » ne garde que les chemins qui arrivent à la notion ou qui en partent : ses voisins directs d’abord, ou toute la chaîne de proche en proche. Les autres chemins disparaissent, et les notions hors de ces chemins sont écartées, voilées ou masquées selon le réglage propre au focus (« Hors de ses chemins »). Le focus est un mode à part : les filtres sont suspendus tant qu’il dure, donc tout ce qui est sur ses chemins est net, d’un domaine à l’autre, et le panneau se retourne pour montrer ses réglages. Les filtres reprennent tels quels quand on le quitte. Échap ou « Quitter le focus » en sortent.',
    code: (
      <>
        <code>focused</code>, <code>focusReach</code> (<code>neighbours</code>{' '}
        ou <code>chain</code>), <code>focusSetAside</code> et{' '}
        <code>onFocus</code> ; le calcul est dans <code>focus.ts</code>.
      </>
    ),
  },
];

const EFFECTS: {
  title: string;
  when: string;
  text: ReactNode;
  rhythm: string;
  reduced: string;
}[] = [
  {
    title: 'La brume se lève',
    when: 'Continent → Région',
    text: 'En zoomant, les trouées de la brume s’élargissent autour des notions, leurs libellés et leurs chemins apparaissent, et les titres de domaine glissent dans leur coin.',
    rhythm: `Lié au zoom, pas au temps : rayon des trouées et opacité des titres interpolés entre ${z(REVEAL.from)} et ${z(REVEAL.to)}.`,
    reduced:
      'Aucun mouvement propre : l’état final s’affiche dès le seuil franchi.',
  },
  {
    title: 'Le carnet s’ouvre',
    when: 'Région → Lieu',
    text: 'Dès la Région, au survol d’une notion, sa fiche s’ouvre depuis le point, comme une page de carnet qu’on déplie : elle glisse et grandit à partir du signe de la notion. Sur le Continent, rien ne s’ouvre.',
    rhythm:
      'La fiche part de 0,6 d’échelle et 0 d’opacité, en 260 ms ; quand la notion est choisie (clic), la carte derrière se voile de 8 %.',
    reduced: 'La fiche apparaît en fondu, sans échelle.',
  },
];

function Section({
  title,
  intro,
  children,
}: {
  title: string;
  intro: ReactNode;
  children: ReactNode;
}) {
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

export const Guide = meta.story({
  play: async ({ canvas, canvasElement, userEvent, step }) => {
    const [continent, region, place] = [
      ...canvasElement.querySelectorAll<HTMLElement>('[data-level]'),
    ];

    await step("Each level's view is held at its level", async () => {
      await expect(
        canvas.getAllByRole('group', { name: 'Carte des notions, un domaine' })
      ).toHaveLength(3);
      await waitFor(() =>
        expect(region).toHaveAttribute('data-level', 'nodes')
      );
      await expect(continent).toHaveAttribute('data-level', 'groups');
    });

    await step(
      'The Continent names its domain and what the app says of it',
      async () => {
        await expect(continent).toHaveTextContent('ALGÈBRE LINÉAIRE');
        await expect(continent).toHaveTextContent('6 / 8 à ton niveau');
      }
    );

    await step(
      'In the Région, pointing at a notion opens its sheet',
      async () => {
        await userEvent.hover(
          region!.querySelector('[data-node="eigenvalues"]')!
        );
        await expect(
          await within(region!).findByRole('region', {
            name: 'Valeurs propres et vecteurs propres',
          })
        ).toBeInTheDocument();
        await userEvent.unhover(
          region!.querySelector('[data-node="eigenvalues"]')!
        );
      }
    );

    await step('The Lieu shows the sheet of its chosen notion', async () => {
      await expect(
        await within(place!).findByRole('region', {
          name: 'Valeurs propres et vecteurs propres',
        })
      ).toBeInTheDocument();
    });
  },
  render: () => (
    <Page width="wide">
      <header className={styles.header}>
        <Tag>Direction « Terra incognita »</Tag>
        <PageTitle size="hero">La carte des notions</PageTitle>
        <Prose>
          <p>
            La carte montre toutes les notions et ce qui les relie. Celles du
            niveau auquel la personne s’identifie sont nettes ; les autres
            restent visibles, en retrait sous la brume. Sans niveau connu (un
            visiteur non connecté), tout est net. La carte ne dit rien des quiz
            ni de ce qui a été travaillé. Les stories <code>TerraMap</code>{' '}
            montrent la carte entière ; cette page décrit ses états, ses niveaux
            de vue et ses effets.
          </p>
        </Prose>
      </header>

      <Section
        title="Deux états"
        intro="Une notion est nette, ou voilée. C’est l’app qui en décide, d’après le niveau de la personne ; la carte ne fait que le dessiner, par la forme et pas seulement par la couleur."
      >
        <div className={styles.stack}>
          {STATES.map(({ title, code, text, paths }) => (
            <Card key={title} as="article">
              <SectionTitle as="h3">{title}</SectionTitle>
              <Prose>
                <p>{text}</p>
                <p>
                  <strong>Ses chemins.</strong> {paths}
                </p>
                <p>
                  <strong>Dans le code.</strong> <code>{code}</code>
                </p>
              </Prose>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        title="Trois niveaux de vue"
        intro="Continent, Région, Lieu : ce que la personne voit selon le zoom, et ce qui l’y amène. Ces noms servent dans la doc, les maquettes et les échanges ; le code garde des noms agnostiques."
      >
        <ol className={styles.steps}>
          {LEVELS.map(({ name, code, zoom, gesture, text }) => (
            <li key={name}>
              <Card as="article">
                <SectionTitle as="h3">{name}</SectionTitle>
                <Prose>
                  <p>
                    <em>{gesture}.</em> {text}
                  </p>
                  <p>
                    <strong>Quand.</strong> Zoom {zoom} : <code>levelAt</code>{' '}
                    renvoie <code>"{code}"</code>, posé sur la carte en{' '}
                    <code>data-level</code>.
                  </p>
                </Prose>
                <div className={styles.levelMap}>
                  <LevelView code={code} />
                </div>
              </Card>
            </li>
          ))}
        </ol>
        <DataTable
          caption="Les niveaux de vue : nom, contenu, seuil de zoom et nom dans le code"
          rowKey={(level) => level.code}
          rows={LEVELS}
          columns={[
            {
              key: 'name',
              header: 'Niveau',
              cell: (level) => level.name,
              rowHeader: true,
              width: '20%',
            },
            {
              key: 'shows',
              header: 'Ce qu’il montre',
              cell: (level) => level.shows,
              width: '35%',
            },
            {
              key: 'zoom',
              header: 'Zoom',
              cell: (level) => level.zoom,
              width: '20%',
            },
            {
              key: 'code',
              header: 'Dans le code',
              cell: (level) => <code>{level.code}</code>,
              width: '25%',
            },
          ]}
        />
      </Section>

      <Section
        title="Filtres et focus"
        intro="Trois façons de réduire la carte à ce qu’on cherche. Elles se combinent, et s’essaient sur la page Carte/TerraMap."
      >
        <div className={styles.stack}>
          {TOOLS.map(({ title, text, code }) => (
            <Card key={title} as="article">
              <SectionTitle as="h3">{title}</SectionTitle>
              <Prose>
                <p>{text}</p>
                <p>
                  <strong>Dans le code.</strong> {code}
                </p>
              </Prose>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        title="Deux effets"
        intro="Les effets racontent le passage d’un niveau de vue à l’autre. Chacun a sa version « moins d’animations » (prefers-reduced-motion)."
      >
        <div className={styles.stack}>
          {EFFECTS.map(({ title, when, text, rhythm, reduced }) => (
            <Card key={title} as="article">
              <SectionTitle as="h3">{title}</SectionTitle>
              <Prose>
                <p>
                  <em>{when}.</em> {text}
                </p>
                <p>
                  <strong>Rythme.</strong> {rhythm}
                </p>
                <p>
                  <strong>Moins d’animations.</strong> {reduced}
                </p>
              </Prose>
            </Card>
          ))}
        </div>
      </Section>
    </Page>
  ),
});
