# Quiz : pages, génération, correction, consommation

Un **quiz** a trois questions, prises dans les domaines et les niveaux choisis par l'étudiant. Claude le
prépare quand la banque ne suffit pas, puis corrige chaque réponse. Les quiz demandent un compte et une
[clé Anthropic](accounts.md#clé-api-anthropic-byok).

À lire avec :

- [Banque de questions](question-bank.md) : comment un quiz est composé, ce qui compte comme « vu », ce qui
  se passe quand une génération échoue, le coût affiché ;
- [Mode découverte](discovery-mode.md) : essayer un quiz existant sans compte et sans Claude ;
- [Exercices](exercises.md) : ce qui est décidé et pas encore construit (une question devient un exercice
  public, les quiz rejoignent la page Exercices) ;
- [README de `@terramath/claude`](../packages/claude/README.md) : les appels à Claude eux-mêmes (rédaction,
  vérification à l'aveugle, références, modèles, prix) ;
- [Architecture](architecture.md#le-contexte-quiz-et-terramathclaude) : où vit chaque règle dans le code.

## Les pages

- **`/quiz`** est l'onglet « Quiz » de la [page Exercices](exercises.md#la-page-exercices). Il liste les quiz de l'utilisateur, regroupés par jour, avec le coût de chacun, sous leurs totaux. Au-dessus, « Nouveau quiz » ouvre le [quiz sur mesure](#le-quiz-sur-mesure) ; dessous, en retrait, une phrase propose le [mode découverte](discovery-mode.md), un quiz déjà fait tiré au hasard, sans Claude. L'adresse est publique : un visiteur y lit ce qu'est un quiz, avec « Créer un compte » et « Essayer en mode découverte ». Chaque quiz porte un
  titre tiré au hasard à sa création ([faker](https://fakerjs.dev/), un adjectif et un nom anglais : « Silent
  Orbit »).
- **`/quiz/:slug`** est la page d'un quiz, le slug étant son titre en minuscules et tirets (`silent-orbit`),
  unique. Elle est **publique**, pour qu'un quiz se partage par son adresse :
  `GET /api/quizzes/by-slug/:slug` (jeton facultatif) donne à son auteur la page complète, et à tout autre **les
  énoncés et leurs solutions, sans ses réponses**, avec un lien pour l'essayer en mode découverte. Seuls les quiz prêts ont une page.
- **Réponses** : `PUT /api/quizzes/:id/answers/:position`, texte non vide de 20 000 caractères au plus. Modifier
  une réponse efface sa correction ; renvoyer le même texte la garde.
- **Solution** : elle arrive avec l'énoncé (solution, explication, références) et s'affiche **repliée**, que
  la question ait une réponse ou non. Répondre d'abord est le choix de l'étudiant : rien ne l'impose, puisque
  le corrigé est public sur la [page de l'exercice](exercises.md#la-page-dun-exercice).
- **Vers l'exercice** : chaque question porte, à côté de ses tags, un lien « Voir l'exercice » vers sa
  [page d'exercice](exercises.md#la-page-dun-exercice) (`/exercice/:questionId`), pour l'auteur comme pour
  tout autre. Chaque question de la page donne pour cela son `id`.
- **Tags** : la couleur d'un domaine dépend de sa branche des mathématiques. Voir
  [Tags de domaine](domain-tags.md).

## Le quiz sur mesure

« Nouveau quiz » ouvre une boîte de dialogue où l'étudiant choisit les **domaines** et les **niveaux** du quiz
(`apps/web/src/quiz/NewQuizDialog.tsx`). Elle repart à chaque ouverture de son profil, comme la route sans corps
(`startingQuizCriteria`) : ses domaines préférés, ou tous s'il n'en a pas ; son niveau et ceux du dessous, ou
tous s'il n'en a pas déclaré. Le dernier choix n'est pas gardé.

- **« Mon niveau seulement »**, proposé à qui a déclaré un niveau, restreint le quiz à ce niveau, sans ceux
  du dessous.
- **Un seul domaine suffit** : il remplit alors tout le quiz ; à partir de trois, les trois questions sont
  dans trois domaines différents ([Composer un quiz](question-bank.md#composer-un-quiz)).
- **« Lancer le quiz »** reste inactif tant qu'il manque un domaine ou un niveau. La boîte dit où va le coût :
  la banque est gratuite, ce qui manque est rédigé par Claude sur la clé de l'étudiant.

`/quiz?domaine=…&niveau=…` ouvre la boîte sur ces domaines et ces niveaux au lieu du profil : c'est le lien de
« Vérifier ce que tu as compris », sur la page d'un [domaine en focus](domain-focus.md#le-tableau-de-bord-du-mode-focus).
Fermer la boîte retire ces paramètres de l'adresse.

C'est le seul moyen de créer un quiz : l'ancien « Nouveau quiz », une question par niveau dans trois
domaines, a disparu.

## Génération d'un quiz

« Lancer le quiz » appelle `POST /api/quizzes`, qui **compose** le quiz à partir de la
[banque de questions](question-bank.md#composer-un-quiz), partagée par tous les utilisateurs.

- **Ses critères** : le corps `{ "domains": [...], "levels": [...] }` (`QuizInput`), au moins un domaine et un
  niveau ; sinon `400 { "error": "invalid_quiz_criteria" }`. **Sans corps**, le quiz part du profil : les
  domaines préférés (tous s'il n'y en a pas), le niveau de l'étudiant et ceux du dessous (tous s'il n'en a pas
  déclaré).
- **Banque suffisante** : le quiz est prêt tout de suite (`201`), sans appel à Claude, pour 0 $.
- **Sinon** : réponse `202` avec un quiz `generating`, et Claude génère en tâche de fond **seulement les
  questions manquantes**. Le quiz passe ensuite `ready` ou `failed` (avec une raison).

Pour chaque question à générer, le code choisit le domaine et le niveau, puis Claude rédige la question, la vérifie à
l'aveugle et lui cherche des références : ces étapes sont décrites dans le
[README de `@terramath/claude`](../packages/claude/README.md#générer-une-question). La politique (combien
d'essais, quels domaines) est dans `packages/domain/src/quiz/`.

À savoir :

- **Redémarrage de l'API** : les quiz restés `generating` passent `failed` / `interrupted` au démarrage.
- **Hors d'un quiz** : [tirer un exercice](exercises.md#tirer-un-exercice) depuis une notion est une
  génération à part, d'une seule question, avec la même politique de vérification et le même décompte du coût.
- **Coût** : chaque réponse de Claude (refus compris) est comptée, puis la génération entière est enregistrée
  dans `claude_usage` : tokens bruts, recherches web, et coût en micro-dollars figé aux prix du jour. Une
  génération échouée est comptée aussi. Une question reprise de la banque ne coûte rien.

## Correction d'une réponse

- **Déclenchement** : « Faire corriger » sur une réponse enregistrée,
  `POST /api/quizzes/:id/answers/:position/grading` (`202`). Une correction par version de la réponse.
- **Ce que lit Claude** : l'énoncé, la solution de référence vérifiée, et la réponse. La réponse peut contenir
  une demande (« rappelle-moi la définition… ») : Claude y répond. Une demande d'aide sans tentative compte
  comme « faux ».
- **Ce qu'il renvoie** : une note (juste, partiel, faux), un verdict court et une correction détaillée qui nomme
  les théorèmes utilisés.
- **Hors sujet** : ce qui n'a rien à voir avec l'exercice reçoit la note `off_topic`. Claude n'y répond pas ; le
  texte affiché est un refus fixé par l'app (`OFF_TOPIC` dans `packages/claude/src/answer-grading/prompts.ts`). Le
  web l'affiche pour l'instant comme « faux » ([#50](https://github.com/aigouassel/terramath/issues/50)).
- **Tâche de fond** : `answer.grading_status` vaut `grading` pendant la correction, `failed` en cas d'échec. Le
  résultat n'est écrit que si le texte corrigé est toujours celui de la réponse. Au démarrage, une correction
  restée en cours est marquée `interrupted`.
- **Coût** : enregistré dans `claude_usage` avec `purpose = 'grading'`, et compté dans le coût du quiz.

## Consommation

- **Où** : la section **Consommation** des Paramètres (`/parametres/consommation`). En tête, le total depuis la
  création du compte, puis la part de la génération, celle de la correction et celle du tutorat.
- **Par période** : `GET /api/usage?period=day|week|month&tz=<fuseau IANA>` renvoie les 30 derniers jours, 12
  dernières semaines ou 12 derniers mois, périodes vides incluses, chacun réparti entre génération (quiz et
  tirages), correction et [tutorat](tutoring.md). Le découpage se fait dans le **fuseau du navigateur** ; les
  semaines commencent le lundi.
- **Affichage** : un histogramme empilé dessiné en HTML/CSS, sans librairie de graphiques, avec le même détail en
  tableau. Les trois couleurs (`--chart-generation`, `--chart-correction`, `--chart-tutoring`) sont vérifiées
  ensemble pour les daltonismes, toutes les paires, dans les deux thèmes.
- **Montants** : une estimation, calculée avec la grille de prix figée à chaque appel
  (`packages/claude/src/anthropic/pricing.ts`). Le montant facturé fait foi dans la Console Anthropic.
