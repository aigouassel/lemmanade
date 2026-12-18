# Domaines en focus

Un étudiant ne travaille pas quinze domaines à la fois. Ses **domaines préférés** prennent un sens plus
précis : ce sont les domaines **sur lesquels il se concentre en ce moment**. La page d'un tel domaine
s'ouvre en **mode focus**, sur un seul niveau, comme un tableau de bord pour le travailler.

> **En place.** Tout ce que ce document décrit est construit ; les chiffres restent pour plus tard
> ([Plus tard : les chiffres](#plus-tard--les-chiffres)).
>
> | | Où ça en est |
> | --- | --- |
> | Le mode focus de la page d'un domaine | en place ([#68](https://github.com/aigouassel/terramath/issues/68)) |
> | Ajouter et retirer un domaine depuis sa page | en place ([#69](https://github.com/aigouassel/terramath/issues/69)) |
> | Le niveau par domaine | retiré de l'interface ([#105](https://github.com/aigouassel/terramath/issues/105)), après [#70](https://github.com/aigouassel/terramath/issues/70) |
> | Le quiz du mode focus | en place ([#71](https://github.com/aigouassel/terramath/issues/71)) |
> | L'index des domaines, qui devient l'accueil de l'étudiant connecté | en place ([#73](https://github.com/aigouassel/terramath/issues/73)) ; lu à un niveau ([#107](https://github.com/aigouassel/terramath/issues/107)) |
>
> Suivi : [#67](https://github.com/aigouassel/terramath/issues/67)

## Vocabulaire

| Terme | Sens |
| --- | --- |
| **Domaine préféré**, **domaine en focus** | La même chose : un domaine que l'étudiant a coché parce qu'il le travaille en ce moment. « Focus » est le mot du produit, « préféré » (`favourite`) reste le nom dans le code. |
| **Niveau global** | Le niveau auquel l'étudiant s'identifie (L1–L2, L3, M1), déclaré une fois pour tout. |
| **Niveau d'un domaine** | Le niveau auquel l'étudiant travaillait un domaine donné, réglé à part du niveau global. Il n'est plus proposé ([Le niveau d'un domaine](#le-niveau-dun-domaine)). |
| **Mode normal** | La page d'un domaine qui ne se concentre sur aucun niveau : elle présente les trois. |
| **Mode focus** | La page d'un domaine en focus : elle se concentre sur le niveau de ce domaine. |

## Les deux modes de la page d'un domaine

`/domaines/:domain` a deux présentations. Ce qui les sépare tient en une phrase : **le mode normal présente
les trois niveaux, le mode focus n'en regarde qu'un**.

| | Mode normal | Mode focus |
| --- | --- | --- |
| Pour qui | un visiteur, ou un étudiant dont ce domaine n'est pas en focus | un étudiant dont ce domaine est en focus |
| Ce qu'il montre | le programme aux trois niveaux, à égalité | le niveau de ce domaine, et de quoi le travailler |
| La question à laquelle il répond | « qu'est-ce que ce domaine ? » | « qu'est-ce qu'il me faut pour le travailler ? » |

- **Le mode normal ne perd rien.** Il montre les trois niveaux, donc celui du focus aussi. Retirer un
  domaine de ses domaines en focus change la présentation de sa page, jamais ce que l'étudiant y a réglé.
- **Le focus est une vue de départ, pas un verrou.** Depuis le mode focus, un lien mène au programme
  complet, sans avoir à retirer le domaine de ses domaines en focus. La vue est gardée dans l'adresse,
  comme les filtres de la carte : `/domaines/probability?vue=full`. Le programme complet dit alors d'où l'on
  vient, et ramène à son niveau. Un lien vers la colonne d'un niveau (`#L3`, celui du fil d'Ariane d'une
  notion) ouvre aussi le programme complet : la colonne n'existe que là.
- **La page reste publique.** Un visiteur voit toujours le mode normal : le focus est une couche pour
  l'étudiant connecté, pas une page derrière la connexion.

## Le niveau d'un domaine

**Il ne se règle plus dans l'interface** ([#105](https://github.com/aigouassel/terramath/issues/105)) :
Paramètres › Profil ne propose que le niveau global, et l'app ne lit que celui-là. Un domaine se consulte
désormais à un niveau qu'il couvre, choisi sur place ([#102](https://github.com/aigouassel/terramath/issues/102)),
plutôt qu'à un niveau réglé une fois pour toutes.

- **Le mode focus regarde le niveau global.** Sans niveau global, il n'a rien à regarder : la page invite à le
  choisir.
- **Ce qui était réglé reste enregistré, sans servir.** Un niveau choisi pour un domaine (« comme mon niveau
  global », L1–L2, L3 ou M1) était une ligne de la table `student_domain_level`. La table, la route qui la
  remplit, la règle `levelOf` et le champ du web (`DomainLevelsField`) sont gardés, pour le jour où il
  reviendrait ; seul l'affichage a disparu. Les routes et la table sont dans
  [Comptes](accounts.md#létudiant--son-niveau-ses-domaines-préférés).

## Le tableau de bord du mode focus

Le mode focus est un tableau de bord au sens « tout ce qu'il me faut pour travailler ce domaine », pas au
sens « des chiffres sur ce que j'ai fait ». Il ne mesure rien : il rassemble ce qui existe déjà, cadré sur
un niveau. Il est donc utile dès la première visite, sans aucun quiz fait.

La page se lit de haut en bas, comme une séance de travail :

1. **L'en-tête** : à gauche, le niveau du domaine dans un cadre (« Ton niveau ») ; puis le surtitre « Domaine
   préféré » et le nom du domaine, en grand ; dessous, la présentation du domaine en chapeau
   (`DOMAIN_DESCRIPTIONS`). En face du titre, derrière un trait, une note dit que ce niveau est celui du profil, avec un
   lien pour le changer dans le profil : il ne se règle pas sur la page. « Retirer des préférés » est à
   gauche de cette note, hors du trait. Sur un téléphone, tout s'empile : le nom, le chapeau, la note.
2. **« Ton programme »** : les notions du niveau, numérotées dans l'ordre des prérequis
   ([Le programme d'un domaine](notions.md#le-programme-dun-domaine)), chacune liée à sa page. Aucune
   pastille de fiche : les fiches de cours et de méthode se lisent sur la page de la notion.
3. **« Avant de commencer » : ce que ce programme suppose.** Les prérequis qui viennent d'un niveau
   antérieur ou d'un autre domaine, groupés par provenance (le même domaine à un niveau antérieur, puis
   chaque autre domaine), chacun lié à sa page. Le calcul du programme les tient pour connus sans les
   montrer ; en se concentrant sur un seul niveau, le focus cache ses fondations, donc il les nomme. Sur un
   écran large, ce bloc se place à côté du programme, pour qu'on les voie ensemble ; sur un écran étroit, il
   le suit.
4. **« Pour travailler »** : deux entrées, la bibliothèque et la carte ouvertes sur ce domaine, puis
   « Vérifier ce que tu as compris » : un quiz sur ce domaine, à ce niveau seulement. « Composer le quiz » ouvre le [quiz sur mesure](quiz.md#le-quiz-sur-mesure) pré-rempli avec
   ce domaine et ce niveau (`/quiz?domaine=…&niveau=…`), que l'étudiant peut encore changer. C'est la seule
   action principale de la page, et son coût est dit sur place : les questions que la banque a déjà sont
   gratuites, les autres sont rédigées par Claude sur la clé de l'étudiant, et le quiz affiche ce qu'il a
   coûté. Sans clé Anthropic, le bloc le dit et mène à l'endroit où l'ajouter, au lieu du bouton.
5. **« Exercices » : ceux du niveau.** Le tableau des exercices de la banque pour ce domaine, à ce niveau,
   chacun par son énoncé, la ligne menant à sa page ; dessous, « Tirer un exercice », une action secondaire,
   qui fait rédiger par Claude un nouvel exercice sur une notion du programme
   ([Exercices](exercises.md#depuis-la-page-dun-domaine)).
6. **« Pour prendre du recul » : voir tout le domaine.** Le passage au programme complet, qui rappelle que
   le domaine reste dans les préférés. Il n'est proposé qu'ici, une fois, en bas de page.

Chaque bloc est une `Section variant="default"` du design system : son titre est le surtitre du prototype
(« Avant de commencer »), son sous-titre dit ce qu'il contient (« Ce que ce programme suppose. »).

Chaque bloc mène à une action : ouvrir une notion, lancer un quiz, ouvrir un exercice ou en tirer un, ouvrir la carte. Un bloc qui ne mène à
rien n'a pas sa place.

**Sans niveau à regarder** (ni niveau global, ni niveau réglé pour ce domaine), la page ne montre qu'une
invitation : choisir son niveau dans le profil, ou voir le programme complet en attendant.

**Sans notion à ce niveau** (l'analyse réelle n'a que du L1–L2 : en L3, son programme est vide), la page le
dit et propose le programme complet. Elle ne choisit pas un autre niveau à la place de l'étudiant.

Ce que le programme suppose se calcule à partir du graphe, comme le programme
([Le programme d'un domaine](notions.md#le-programme-dun-domaine)). Le choix de la vue (`domainView`) est
dans `apps/web/src/notions/domainProgramme.ts`.

## Le mode normal

Son en-tête est celui du mode focus, sans le niveau : le surtitre « Domaine », le nom en grand, la
présentation en chapeau et, en face d'elle, « Voir ce domaine sur la carte ». Puis le programme aux trois
niveaux, une colonne par niveau, les notions numérotées. Comme en mode focus, une
notion n'y porte aucune pastille de fiche.

Pour un étudiant connecté dont le domaine n'est pas préféré, un encart s'y ajoute, sous l'en-tête : « Tu
travailles les probabilités en ce moment ? », qui propose d'ajouter le domaine à ses domaines préférés. Il
dit le sens du focus sans employer le mot. Un visiteur ne le voit pas.

## Mettre un domaine en focus

Un domaine s'ajoute à ses domaines préférés, ou s'en retire, **depuis sa page** : l'encart du mode normal
l'ajoute, « Retirer des préférés » dans l'en-tête du mode focus le retire. La page change de mode aussitôt.
Paramètres › Profil garde la liste complète. Le programme complet ouvert depuis le focus ne propose pas de
retirer le domaine : il faut revenir à son niveau.

## D'où vient cette page

Un prototype d'expérience fait avec Figma Make, sans le design system, a fixé l'ordre des blocs, leurs
surtitres et leurs textes. La page se construit avec le design system « Carnet » : le prototype est une
référence d'expérience, pas une maquette.

## L'accueil et l'index des domaines

Il n'y a pas de tableau de bord qui rassemble les domaines en focus : sans mesure, il n'aurait été qu'une
liste de liens vers des pages que l'index montre déjà. **L'accueil de l'étudiant connecté est l'index des
domaines.**

- **`/`** : un visiteur y voit la présentation de l'app, comme aujourd'hui ; un étudiant connecté y voit
  l'index des domaines, à la place de « Ton accueil arrive bientôt. ».
- **`/domaines`** reste l'adresse de l'index pour tous, visiteur compris : la page reste publique, et aucun
  lien existant ne change.

L'index est une grille des domaines, **lue à un niveau** ([#107](https://github.com/aigouassel/terramath/issues/107)).
Entre le titre et la grille, un segmented control propose « Tous », L1–L2, L3 et M1.

- **Le niveau est gardé dans l'adresse** (`/domaines?niveau=L3`, `?niveau=all` pour « Tous »), comme les
  filtres de la carte ; le changer remplace l'adresse sans ajouter d'entrée à l'historique. Sans paramètre,
  l'index s'ouvre au niveau global de l'étudiant, sinon sur « Tous » (un visiteur, un étudiant sans niveau).
- **À un niveau, un domaine qui ne le couvre pas n'est pas affiché** (sa
  [couverture](notions.md#le-programme-dun-domaine)) : en M1, l'analyse réelle et les séries disparaissent.
  Chaque cellule montre le nombre de notions du domaine **à ce niveau** et son nom, et mène à la page du
  domaine à ce niveau (`/domaines/probability?niveau=L3`), pour tout le monde.
- **Sur « Tous »**, les quinze domaines, chacun avec toutes ses notions, et la cellule mène à la page du
  domaine sans niveau.
- **L'ordre est alphabétique pour tous**, et ne change pas : préférer un domaine ne le déplace pas.
- **Un domaine préféré porte le citron du logo**, avec l'infobulle « Domaine préféré », que lit aussi un
  lecteur d'écran. Il ne porte pas de niveau : le niveau se lit dans le segmented control.

Le calcul (le niveau lu dans l'adresse, les cellules) est dans `apps/web/src/notions/domainProgramme.ts`
(`indexLevelFrom`, `indexRows`).
- **Aucun ajout depuis l'index** : c'est le rôle de la page du domaine, qui explique ce que l'ajout change.
- **Un étudiant connecté sans domaine préféré** lit, dans l'en-tête, une phrase qui dit ce qu'est un domaine
  préféré et qu'il s'ajoute depuis la page d'un domaine. Il n'y a pas de bouton.

L'expérience vient d'un [prototype Figma Make](https://pencil-rust-70999616.figma.site/) ; la page se
construit avec « Carnet », et on n'en a gardé ni la phrase de présentation ni le décompte par niveau dans
chaque cellule. Un second prototype, celui d'un tableau de bord d'accueil, a été écarté.

## Ce que ça ne change pas

- **La page d'une notion** : montrer sa place dans le programme (la précédente, la suivante) ne dépend ni
  du compte ni du focus. Ce n'est pas dans cette épopée.
- **La carte et la bibliothèque** restent comme elles sont : leur filtre par niveau part du niveau global,
  leur filtre par domaine des domaines en focus.
- **Le nombre de domaines en focus n'est pas plafonné** : l'étudiant en coche autant qu'il veut.
- **Le libellé dans l'interface** : le titre reste « Domaines préférés » dans les Paramètres.
- **Le nom dans le code** : `favourite_domains`, `favouriteDomains`, `PUT /api/student/domains`. Le nouveau
  sens est une affaire de vocabulaire, pas un renommage.

## Plus tard : les chiffres

Le tableau de bord pourrait porter des mesures (notions rencontrées, réussies, à revoir), calculées à
partir de son activité. Elles devaient venir avec le **parcours par notion**, abandonné
([#22](https://github.com/aigouassel/terramath/issues/22), [Idées](ideas.md#étudier)) : rien ne les
prévoit plus. Elles ne font pas partie de cette épopée, pour trois raisons :

- un tableau de bord fait de mesures est vide tant que l'étudiant n'a rien fait ;
- les seules mesures viennent des quiz, et une banque encore mince pour un domaine et un niveau fait générer
  sur la clé de l'étudiant : une jauge à remplir pousse à dépenser ;
- un état par notion, c'est déjà le parcours par notion.
