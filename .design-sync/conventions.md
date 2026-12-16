# Carnet — le design system de TerraMath

TerraMath sert à étudier les maths une notion à la fois, du L1 au M1. « Carnet » est une page calme, faite pour lire : papier clair, texte de lecture en serif, interface en sans-serif, très peu de couleur. Tout texte d'interface est en **français**.

Cette synchronisation documente les **45 composants** du design system : chacun a un dossier `components/<Name>/` (fiche d'usage et aperçu vérifié) et ses types dans `components/index.d.ts`. Les sous-composants (`PageTitle`, `CardGridItem`, `CheckboxGroup`, `LinkButton`, `TextButton`…) se lisent dans la fiche de leur composant.

## Mise en place

- Aucun provider n'est nécessaire. Les tokens sont déclarés sur `:root` dans `components/bundle.css` ; il suffit de charger la feuille de style.
- **Fond de page** : les surfaces (`Card`, bouton secondaire, champs) sont dessinées pour être posées sur le papier. Donne au fond de la page `background: var(--color-bg)` et `color: var(--color-text)`, sinon les cartes blanches ne se détachent pas.
- **Thème sombre** : `data-theme="dark"` sur `<html>`. Rien d'autre à changer : tous les tokens basculent. Vérifie chaque écran dans les deux thèmes.
- **Liens** : `Link`, `LinkButton`, `Tag href`, `Breadcrumb` rendent un `<a>` simple. `LinkProvider` ne sert qu'à brancher un routeur ; inutile dans une maquette.
- **Icônes** : Lucide uniquement, passées en `ReactNode` (`leadingIcon`, `icon`). Le bundle n'exporte pas les icônes : dessine le SVG Lucide en ligne (trait 1.5–2, `currentColor`).

## Styler : uniquement des tokens

Il n'y a **aucune classe utilitaire**. Les composants portent leur style ; ta propre mise en page (grille, placement, espacement) s'écrit en CSS avec `var(--…)`. Jamais de valeur en dur pour une couleur, un espacement, un rayon ou une taille de texte.

| Famille | Tokens |
|---|---|
| Fonds et traits | `--color-bg` (papier), `--color-surface` (carte), `--color-sunk` (creux), `--color-border`, `--color-border-strong` |
| Texte | `--color-text`, `--color-text-muted`, `--color-ink`, `--color-link` |
| Action | `--color-action`, `--color-action-hover`, `--color-on-action`, `--color-focus` |
| États | `--color-warn-bg`/`--color-warn-fg`, `--color-danger-bg`/`--color-danger-fg`, `--color-success-fg` (une confirmation) |
| Branches des maths | `--dom-analysis-bg`/`-fg`, `--dom-algebra-*`, `--dom-arithmetic-*`, `--dom-geometry-*`, `--dom-probability-*` |
| Espacements | `--space-0-5`, `--space-1`, `--space-1-5`, `--space-2`, `--space-2-5`, `--space-3`, `--space-3-5`, `--space-4`, `--space-4-5`, `--space-5`, `--space-6`, `--space-8`, `--space-12` |
| Rayons, ombre | `--radius-sm`, `--radius`, `--radius-lg`, `--shadow-popover` |
| Polices | `--font-serif` (lecture, titres), `--font-sans` (interface), `--font-mono` |
| Graisses, approches | `--weight-regular`, `--weight-medium`, `--weight-semibold`, `--tracking-tight`, `--tracking-caps`, `--tracking-caps-wide` |
| Largeurs de colonne | `--measure-narrow`, `--measure`, `--measure-wide`, `--measure-wider` |
| Cible tactile | `--target-min` (44 px) |

**Typographie : choisis un rôle, jamais une taille.** Un texte prend une paire taille/interligne : `--text-display`, `--text-title`, `--text-part-title`, `--text-section-title`, `--text-card-title`, `--text-lead`, `--text-body`, `--text-ui-lg`, `--text-ui`, `--text-meta`, `--text-label`, avec `--leading-display`, `--leading-title`, `--leading-part-title`, `--leading-section-title`, `--leading-card-title`, `--leading-lead`, `--leading-body`, `--leading-ui`, `--leading-meta`. Un intertitre de page est un `SectionTitle`, pas un `<h2>` stylé.

**Une partie de page est une `Section`, et `variant` est obligatoire.** `variant="default"` pour toute page (titre en `part-title`, `subtitle` possible) ; `variant="study"` seulement dans ce qui se rédige pour être étudié (fiche de cours, fiche méthode, article), comme `Statement` et `Proof`, qui ne sortent jamais d'une fiche.

## Règles de couleur

- Un domaine prend la couleur de sa **branche** : `Tag tone` vaut `neutral`, `analysis`, `algebra`, `arithmetic`, `geometry` ou `probability`. Plusieurs domaines partagent donc une teinte : la couleur ne porte jamais seule une information.
- Le **rouge** (`--color-danger-*`) est réservé aux erreurs et aux échecs. Aucun domaine, aucun décor n'est rouge.
- Accessibilité : cibles de 44 px (`--target-min`), focus visible (`--color-focus`).

## Où est la vérité

Lis avant de styler : `tokens.css` et `tokens.json` (les valeurs, clair et sombre), `components/bundle.css` (les styles compilés), `components/<Name>/README.md` (l'usage de chaque composant), `components/index.d.ts` (les props exactes).

## Un exemple

```jsx
const { Page, SectionTitle, DataTable, Tag, Link, Button } = window.TerraMathUI;

const rows = [
  { slug: "diagonalisation", title: "Diagonalisation", domain: "Algèbre linéaire", level: "L1–L2" },
  { slug: "developpements-limites", title: "Développements limités", domain: "Analyse réelle", level: "L1–L2" },
];

<div style={{ background: "var(--color-bg)", color: "var(--color-text)" }}>
  <Page width="wide">
    <SectionTitle>La bibliothèque</SectionTitle>
    <div style={{ display: "grid", gap: "var(--space-4)" }}>
      <DataTable
        caption="Fiches de la bibliothèque"
        rows={rows}
        rowKey={(row) => row.slug}
        summary={`${rows.length} fiches`}
        empty="Aucune fiche ne correspond à ces filtres."
        columns={[
          { key: "title", header: "Notion", rowHeader: true, cell: (row) => <Link href={`/notions/${row.slug}`}>{row.title}</Link> },
          { key: "domain", header: "Domaine", cell: (row) => row.domain },
          { key: "level", header: "Niveau", cell: (row) => <Tag>{row.level}</Tag> },
        ]}
      />
      <Button variant="secondary">Voir sur la carte</Button>
    </div>
  </Page>
</div>
```
