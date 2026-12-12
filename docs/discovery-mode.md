# Mode découverte

Le mode découverte permet d'essayer lemmanade **sans compte** : un quiz tiré de la
[banque de questions](question-bank.md), sans Claude, et sans rien enregistrer.

## Parcours

1. Sur la landing page, le bouton **« Mode découverte »** mène à `/decouverte`. La page est aussi
   ouverte aux utilisateurs connectés.
2. **Nav bar** (visiteur sans compte) : comme sur la landing page, le logo ; à droite, le thème,
   « Se connecter » et un bouton principal « Créer un compte ». Sur un écran étroit (moins de 544 px),
   « Se connecter » disparaît : il mène à la même page que « Créer un compte ».
3. **Une ligne d'information**, discrète, au-dessus des questions. Pour un visiteur sans compte, elle
   rappelle que Claude ne corrige pas et que rien n'est enregistré, avec un lien « Créer un compte ».
   Pour tout le monde, elle indique que rafraîchir la page donne un nouveau quiz, avec un lien en ligne
   « tires-en un ici » qui fait la même chose sans recharger (les réponses en cours sont effacées).
   Le titre « Mode découverte » n'est pas affiché : il reste un `h1` lu par les lecteurs d'écran.
4. Trois cartes de questions, une par niveau (L1–L2, L3, M1), dans trois domaines différents, repliables
   comme sur la page d'un quiz. Le visiteur écrit sa réponse (Markdown + LaTeX, avec aperçu), puis clique
   sur **« Voir la solution »** : solution, explication et références s'affichent dépliées.
   **Pas de verdict** : c'est au visiteur de comparer.

## Règles produit

| Règle                             | Choix                                                                                     |
| --------------------------------- | ----------------------------------------------------------------------------------------- |
| Claude                            | jamais appelé : ni génération, ni correction                                              |
| Questions déjà vues               | **pas de suivi** : chaque quiz est tiré au hasard dans toute la banque, sans mémoire      |
| Après une réponse                 | la solution neutre complète : solution, explication, références                           |
| Limite d'accès                    | **aucune** : la banque est de fait publique                                               |
| Inscription après la découverte   | les questions vues en découverte sont **oubliées** : le compte démarre à zéro             |

## API

Deux routes **publiques**, sans authentification (le tirage dans `packages/domain/src/quiz/discovery.ts`, la lecture de la banque dans `apps/api/src/infrastructure/quiz/bank-repository.ts`) :

- **`GET /api/discovery`** : `{ questions: [{ id, position, domain, level, statement }] }`. Les énoncés
  seulement, **jamais les solutions**. Le tirage réutilise `chooseBankSlots` (même règle que pour les
  comptes : une question par niveau, trois domaines différents), mais sur toute la banque.
- **`POST /api/discovery/questions/:id/reveal`** avec `{ content }` : renvoie
  `{ solution, explanation, references }`. La réponse doit être non vide (20 000 caractères au plus),
  sinon `400 invalid_answer` ; une question inconnue donne `404 question_not_found`.

**Lecture seule** : aucune de ces routes n'écrit en base (ni quiz, ni réponse, ni question vue, ni
consommation). La réponse envoyée à `reveal` sert seulement à vérifier qu'il y en a une, puis est oubliée.

Côté front : `apps/web/src/pages/DiscoveryPage.tsx` et `apps/web/src/quiz/useDiscovery.ts`. Les appels
passent par `publicRequest` (`apps/web/src/api.ts`), qui n'envoie jamais de jeton, même connecté.

### Pourquoi exiger une réponse pour révéler la solution

Ce n'est **pas une protection** : n'importe qui peut envoyer « x » et lire la solution, puisque la banque
est publique. C'est un **contrat d'usage** : l'API impose le même parcours que l'interface (répondre
d'abord), comme pour les comptes, où la solution n'arrive dans le navigateur qu'après une réponse.

## Choix faits sans décision explicite

Deux points n'avaient pas été tranchés au moment du cadrage. Ils ont été décidés pendant l'implémentation,
et validés avec le plan :

1. **Banque incomplète.** Si la banque n'a aucune question pour un niveau, le quiz découverte compte 1 ou
   2 questions au lieu de 3, avec une mention sur la page (« ce quiz en compte N »), plutôt qu'une erreur.
   Une banque vide affiche « La banque est vide ». Le contrat le permet : `questions` a au plus 3 éléments.
2. **Découpage en commits.** Un commit pour l'API et ses tests d'intégration, un pour l'interface, un
   pour cette documentation.

## Tests

`apps/api/src/discovery/discovery.int.test.ts`, contre la branche Neon dev, sans jeton :

- un tirage donne une question par niveau, trois domaines différents, et uniquement les énoncés ;
- aucune route n'écrit en base (comptage des tables avant et après) ;
- `reveal` renvoie solution, explication et références après une réponse ;
- `reveal` refuse une réponse vide ou absente (vérifié par mutation : sans ce contrôle, le test échoue) ;
- `reveal` renvoie 404 pour une question inconnue ou un identifiant mal formé.
