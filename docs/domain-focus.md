# Domaines en focus

Un étudiant ne travaille pas quinze domaines à la fois. Ses **domaines préférés** prennent un sens plus
précis : ce sont les domaines **sur lesquels il se concentre en ce moment**. La page d'un tel domaine
s'ouvre en **mode focus**, sur un seul niveau, comme un tableau de bord pour le travailler.

> **À construire.** Ce document décrit ce qui a été décidé, pas ce qui est en place. Aujourd'hui, la page
> d'un domaine est la même pour tous ([Notions](notions.md#les-domaines)), et les domaines préférés ne
> servent qu'aux filtres de départ de la carte et de la bibliothèque ([Comptes](accounts.md#létudiant--son-niveau-ses-domaines-préférés)).
>
> Suivi : [#67](https://github.com/aigouassel/terramath/issues/67)

## Vocabulaire

| Terme | Sens |
| --- | --- |
| **Domaine préféré**, **domaine en focus** | La même chose : un domaine que l'étudiant a coché parce qu'il le travaille en ce moment. « Focus » est le mot du produit, « préféré » (`favourite`) reste le nom dans le code. |
| **Niveau global** | Le niveau auquel l'étudiant s'identifie (L1–L2, L3, M1), déclaré une fois pour tout. |
| **Niveau d'un domaine** | Le niveau auquel l'étudiant travaille un domaine donné. Par défaut, c'est son niveau global. |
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
  comme les filtres de la carte.
- **La page reste publique.** Un visiteur voit toujours le mode normal : le focus est une couche pour
  l'étudiant connecté, pas une page derrière la connexion.

## Le niveau d'un domaine

- **Le niveau global est gardé**, et il est le niveau de départ de chaque domaine. On peut être en L3 et
  reprendre les probabilités au niveau L1–L2 : le niveau d'un domaine, une fois réglé, remplace le niveau
  global pour ce domaine seulement.
- **Il se règle dans Paramètres › Profil** (`/parametres/profil`), avec le niveau global et les domaines
  préférés.
- **Il appartient à l'étudiant et au domaine**, pas au fait que le domaine soit en focus. Retirer le domaine
  de ses domaines en focus ne l'efface pas : il est retrouvé tel quel si le domaine y revient.
- **Sans niveau global ni niveau réglé**, le mode focus n'a pas de niveau à regarder : la page invite à le
  choisir.
- **C'est une déclaration, pas une mesure**, comme le niveau global : rien n'est déduit des quiz.

## Le tableau de bord du mode focus

Le mode focus est un tableau de bord au sens « tout ce qu'il me faut pour travailler ce domaine », pas au
sens « des chiffres sur ce que j'ai fait ». Il ne mesure rien : il rassemble ce qui existe déjà, cadré sur
un niveau. Il est donc utile dès la première visite, sans aucun quiz fait.

- **Le programme du niveau** : ses notions dans l'ordre des prérequis
  ([Le programme d'un domaine](notions.md#le-programme-dun-domaine)), chacune avec ses fiches de cours et de
  méthode ([Fiches et notions](study-sheets.md)).
- **Ce que ce programme suppose** : les prérequis qui viennent d'un niveau antérieur ou d'un autre domaine.
  Le calcul du programme les tient pour connus sans les montrer ; en se concentrant sur un seul niveau, le
  focus cache ses fondations, donc il les nomme.
- **Un quiz sur ce domaine, à ce niveau** : le quiz sur mesure
  ([#66](https://github.com/aigouassel/terramath/issues/66)), pré-rempli avec ce domaine et ce niveau
  seulement (son option « mon niveau seulement »), et non « ce niveau et en dessous ».
- **La carte et la bibliothèque**, ouvertes sur ce domaine.
- **Le programme complet** : le lien vers le mode normal.

Chaque bloc mène à une action : lire une fiche, lancer un quiz, ouvrir la carte. Un bloc qui ne mène à rien
n'a pas sa place.

## L'accueil : les domaines en focus rassemblés

L'accueil de l'étudiant connecté, qui dit aujourd'hui « Ton accueil arrive bientôt. », devient le tableau
de bord qui **rassemble ses domaines en focus** : chacun y figure avec son niveau et mène à sa page en mode
focus. Comme celui d'un domaine, il ne mesure rien. Ce qu'il montre de chaque domaine, et ce qu'il dit à
un étudiant sans domaine en focus, reste à définir.

## Ce que ça ne change pas

- **La carte et la bibliothèque** restent comme elles sont : leur filtre par niveau part du niveau global,
  leur filtre par domaine des domaines en focus. Le niveau d'un domaine ne les touche pas.
- **Le nombre de domaines en focus n'est pas plafonné** : l'étudiant en coche autant qu'il veut.
- **Le libellé dans l'interface** : le titre reste « Domaines préférés » dans les Paramètres.
- **Le nom dans le code** : `favourite_domains`, `favouriteDomains`, `PUT /api/student/domains`. Le nouveau
  sens est une affaire de vocabulaire, pas un renommage.

## Plus tard : les chiffres

Le tableau de bord pourra porter des mesures (notions rencontrées, réussies, à revoir) une fois le
**parcours par notion** en place ([#22](https://github.com/aigouassel/terramath/issues/22),
[Idées](ideas.md#étudier)) : elles se calculeront à partir des réponses aux quiz. Elles ne font pas partie
de cette épopée, pour trois raisons :

- un tableau de bord fait de mesures est vide tant que l'étudiant n'a rien fait ;
- les seules mesures viennent des quiz, et un quiz restreint à un domaine épuise vite la banque, donc
  génère sur la clé de l'étudiant : une jauge à remplir pousse à dépenser ;
- un état par notion est déjà le début du parcours par notion.

## À trancher

- **Où l'on met un domaine en focus.** Aujourd'hui, seulement dans Paramètres › Profil. Un état « en ce
  moment » gagnerait à se régler aussi sur la page du domaine et sur `/domaines`.
- **Le niveau d'un domaine** : se règle-t-il aussi sur la page du domaine en mode focus, là où il sert ? Et
  dans les Paramètres, pour tous les domaines ou seulement pour ceux en focus ?
- **`/domaines`** : mettre les domaines en focus en tête de l'index ?
- **La page d'une notion** dont le domaine est en focus : montrer sa place dans le programme (la
  précédente, la suivante) ?
- **Le contenu de l'accueil** : ce qu'il montre de chaque domaine en focus, et son état sans aucun.
