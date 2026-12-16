# Mode découverte

Le mode découverte permet d'essayer TerraMath **sans compte** : un quiz existant, celui de
quelqu'un, tiré au hasard, sans Claude, et sans rien enregistrer. On en voit les énoncés, jamais
les réponses de son auteur.

## Parcours

1. Sur la landing page, le bouton **« Mode découverte »** mène à `/decouverte`, qui tire un quiz prêt
   au hasard puis remplace l'adresse par `/decouverte/:slug` (le titre du quiz en minuscules et tirets) :
   on peut la partager, elle rouvre le même quiz. La page est aussi ouverte aux utilisateurs connectés.
   C'est une page distincte de `/quiz/:slug`, la page du quiz de son auteur.
2. **Nav bar** (visiteur sans compte) : comme sur la landing page, le logo ; à droite, le thème,
   « Se connecter » et un bouton principal « Créer un compte ». Sur un écran étroit (moins de 544 px),
   « Se connecter » disparaît : il mène à la même page que « Créer un compte ».
3. **Une ligne d'information**, discrète, au-dessus des questions. Pour un visiteur sans compte, elle
   rappelle que Claude ne corrige pas et que rien n'est enregistré, avec un lien « Créer un compte ».
   Pour tout le monde, un lien « tires-en un ici » tire un autre quiz et l'ouvre (nouvelle adresse,
   réponses en cours effacées).
4. Le titre du quiz, avec son jour en petit, puis trois cartes de questions, une par niveau (L1–L2, L3, M1), repliables
   comme sur la page d'un quiz. Le visiteur écrit sa réponse (Markdown + LaTeX, avec aperçu), puis clique
   sur **« Voir la solution »** : solution, explication et références s'affichent dépliées.
   **Pas de verdict** : c'est au visiteur de comparer.

## Règles produit

| Règle                             | Choix                                                                                     |
| --------------------------------- | ----------------------------------------------------------------------------------------- |
| Claude                            | jamais appelé : ni génération, ni correction                                              |
| Quel quiz                         | un quiz **prêt** existant, de n'importe quel utilisateur, tiré au hasard                  |
| Ce qu'on en voit                  | titre, jour, énoncés : **jamais** les réponses ni les corrections de son auteur            |
| Après une réponse                 | la solution neutre complète : solution, explication, références                           |
| Limite d'accès                    | **aucune** : la banque est de fait publique                                               |
| Inscription après la découverte   | les questions vues en découverte sont **oubliées** : le compte démarre à zéro             |

## API

Trois routes **publiques**, sans authentification (la lecture dans `discoveryQuiz` dans `packages/domain/src/quiz/usecases/discovery-quiz.ts`, les quiz dans `packages/db/src/quiz/quiz-repository.ts`, les solutions dans `bank-repository.ts`) :

- **`GET /api/discovery`** : `{ slug }`, celui d'un quiz prêt tiré au hasard ; `404 discovery_quiz_not_found`
  quand aucun quiz n'est encore prêt.
- **`GET /api/discovery/:slug`** : `{ title, slug, date, questions: [{ id, position, domain, level, statement }] }`.
  Les énoncés seulement, **jamais les solutions ni les réponses de l'auteur** ; `404 discovery_quiz_not_found`
  pour un slug inconnu, mal formé ou un quiz pas prêt.
- **`POST /api/discovery/questions/:id/reveal`** avec `{ content }` : renvoie
  `{ solution, explanation, references }`. La réponse doit être non vide (20 000 caractères au plus),
  sinon `400 invalid_answer` ; une question inconnue donne `404 question_not_found`.

**Lecture seule** : aucune de ces routes n'écrit en base (ni quiz, ni réponse, ni question vue, ni
consommation). La réponse envoyée à `reveal` sert seulement à vérifier qu'il y en a une, puis est oubliée.

Côté front : `apps/web/src/pages/DiscoveryPage.tsx` et `apps/web/src/quiz/useDiscovery.ts`. Les appels
passent par `publicRequest` (`apps/web/src/api.ts`), qui n'envoie jamais de jeton, même connecté.

### Pourquoi exiger une réponse pour révéler la solution

> **À venir.** Il est décidé que le corrigé d'une question soit public sur sa page : voir
> [Exercices](exercises.md), qui laisse ouvert ce que devient ce contrat.

Ce n'est **pas une protection** : n'importe qui peut envoyer « x » et lire la solution, puisque la banque
est publique. C'est un **contrat d'usage** : l'API impose le même parcours que l'interface (répondre
d'abord), comme pour les comptes, où la solution n'arrive dans le navigateur qu'après une réponse.

## Tests

`apps/api/src/discovery/discovery.int.test.ts`, contre la branche Neon dev, sans jeton :

- le tirage donne le slug d'un quiz prêt ;
- la lecture par slug donne titre, jour et énoncés, sans réponse de l'auteur ni solution, et 404 pour un slug inconnu ou mal formé ;
- aucune route n'écrit en base (comptage des tables avant et après) ;
- `reveal` renvoie solution, explication et références après une réponse ;
- `reveal` refuse une réponse vide ou absente (vérifié par mutation : sans ce contrôle, le test échoue) ;
- `reveal` renvoie 404 pour une question inconnue ou un identifiant mal formé.
