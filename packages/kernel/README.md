# @terramath/kernel

Les briques du modèle métier, sans aucune connaissance du métier : `Entity`, `Aggregate` et `ValueObject`. Le package ne
dépend de rien ; `@terramath/domain` s'appuie dessus (`@terramath/shared` ne peut pas les porter : il dépend
déjà du domaine).

```ts
export type NotionProperties = { slug: string; title: string /* … */ };
export type NotionFormat = NotionProperties;

export class Notion extends Entity<NotionProperties, NotionFormat> {
  private constructor(props: NotionProperties) { super(props); }
  get id() { return this.props.slug; }
  format(): NotionFormat { return { ...this.props }; }
}
```

| Classe | Rôle |
| --- | --- |
| `Entity<T, F>` | un objet défini par son identité (`id`, `equals`). Son état est dans `props`, **protégé** : seule l'entité le lit. Ce qu'elle en montre, c'est `format()`, de type `F` |
| `Aggregate<T, F>` | l'entité racine d'une frontière de cohérence : un repository la charge et la stocke d'un bloc |
| `ValueObject<T, F>` | une valeur sans identité : immuable (ses propriétés sont gelées), égale à une autre de sa classe quand toutes ses propriétés le sont (`equals`, dates comparées par instant). `props` n'est pas énumérable : une valeur ne se journalise ni ne se sérialise par accident |

`T` est le type des propriétés (`<Entité>Properties`), `F` celui de `format()`. `format()` est abstraite : chaque
entité décide ce qui reste à l'intérieur (`Omit<QuestionProperties, "solution" | …>`), et rend des données
JSON-friendly (dates en ISO, entités imbriquées formatées). Les types `…Properties` et `…Format` vivent dans le
fichier de leur entité.

Une entité ou un agrégat de `domain` étend `Entity<…>` ou `Aggregate<…>`, garde un constructeur privé et expose
`create` / `restore` ([Architecture](../../docs/architecture.md)).

## Tests

```zsh
pnpm test --project kernel
```
