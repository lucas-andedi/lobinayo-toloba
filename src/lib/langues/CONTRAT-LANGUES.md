# Langues du Congo : le contrat du contenu

Ce dossier porte les cours des quatre langues nationales de la RD Congo :

| Clé        | Langue                       | Où on la parle surtout                                   |
|------------|------------------------------|----------------------------------------------------------|
| `lingala`  | Lingala                      | Kinshasa, Équateur, l'armée, la musique                  |
| `kiswahili`| Kiswahili                    | l'Est : Kivu, Katanga, Maniema, Tanganyika, Ituri        |
| `kikongo`  | Kikongo ya leta (kituba)     | Kongo-Central, Kwango, Kwilu, Mai-Ndombe                 |
| `tshiluba` | Tshiluba (ciluba)            | Kasaï, Kasaï-Central, Kasaï-Oriental, Lomami, Sankuru     |

Chaque langue tient dans UN fichier : `src/lib/langues/<clé>/cours.json`.
Le site lit ce fichier tel quel ; la voix (Gemini) est fabriquée à partir de
lui. Vérification : `node outils/verifier-langues.mjs <clé>` (sans argument :
les quatre). Un fichier qui ne passe pas le vérificateur n'est pas publié.

L'élève parle français. Toutes les explications sont en français, écrites
comme un professeur qui parle à un élève de 15 ans : tutoiement, phrases
vivantes, exemples concrets de la vie à Kinshasa, Lubumbashi, Goma,
Mbuji-Mayi, Matadi, Kikwit. Pas de ton de rapport, pas de « il convient de
noter », pas de morale de fin.

## 1. La forme du fichier

```jsonc
{
  "langue": "lingala",              // la clé
  "nom": "Lingala",                 // le nom en français
  "autonyme": "Lingála",            // le nom dans la langue
  "accroche": "…",                  // 1 phrase pour la carte de la langue
  "presentation": "…",              // 2 ou 3 paragraphes (séparés par \n\n) :
                                    // qui la parle, où, pourquoi l'apprendre
  "prononciation": {                // la page « Sons et tons »
    "intro": "…",
    "sons": [ { "graphie": "e", "comme": "é dans « été »", "exemple": "mbote", "fr": "bonjour" } ],
    "tons": "…"                     // comment marchent les tons, ou null
  },
  "unites": [ /* 10 unités, voir §2 */ ],
  "lexique": [ /* tous les mots, voir §3 */ ],
  "grammaire": [ /* les fiches, voir §4 */ ],
  "proverbes": [ { "texte": "…", "fr": "traduction mot à mot", "sens": "ce qu'il veut dire" } ]
}
```

## 2. Les unités (le chemin de l'élève)

Les quatre langues suivent LE MÊME chemin de 10 unités, pour que l'élève qui
apprend deux langues s'y retrouve :

| id   | titre (à garder)                 | ce qu'on y apprend                                            |
|------|----------------------------------|----------------------------------------------------------------|
| `u01`| Saluer                           | bonjour, ça va, merci, au revoir, s'il te plaît, les titres (papa, maman, grand frère…) |
| `u02`| Se présenter                     | je m'appelle, je viens de, j'habite, je parle, les pronoms     |
| `u03`| La famille                       | père, mère, enfants, frères et sœurs, mari, femme, possessifs  |
| `u04`| Compter et acheter               | nombres 1 à 100 et l'argent, combien ?, cher, prix, marchander |
| `u05`| Manger et boire                  | aliments de chez nous (fufu, pondu, poisson salé…), avoir faim, vouloir |
| `u06`| La maison et la journée          | pièces, objets, verbes du quotidien au présent, le matin, le soir |
| `u07`| Le corps et la santé             | parties du corps, j'ai mal à, être malade, l'hôpital           |
| `u08`| En ville                         | aller, venir, où est ?, gauche, droite, taxi, marché, église   |
| `u09`| Hier et demain                   | le passé et le futur, les jours, hier, demain, aujourd'hui     |
| `u10`| L'école et le travail            | école, enseignant, élève, métier, travailler, étudier          |

```jsonc
{
  "id": "u01",
  "titre": "Saluer",
  "objectif": "Saluer quelqu'un, prendre de ses nouvelles et lui dire au revoir.",
  "grammaire": ["g-salutations"],     // ids des fiches (§4) liées à l'unité
  "culture": { "titre": "…", "texte": "…" },  // 1 encadré vivant : un usage réel
  "lecons": [ /* exactement 4 leçons, dans cet ordre : */ ]
}
```

Les 4 leçons d'une unité :

1. `"type": "vocabulaire"` : 6 à 8 mots nouveaux, et 4 à 6 phrases courtes.
2. `"type": "vocabulaire"` : 6 à 8 autres mots, 5 à 7 phrases qui mêlent les
   mots des deux leçons.
3. `"type": "grammaire"` : la règle de l'unité (`"fiche"` : id d'une fiche),
   au moins 6 exercices écrits (§5), et 3 à 5 phrases.
4. `"type": "dialogue"` : une scène de 6 à 10 répliques entre A et B, puis
   3 ou 4 questions de compréhension (exercices `choix`).

```jsonc
{
  "id": "u01-l1",                     // <unité>-l<n>
  "titre": "Bonjour !",
  "type": "vocabulaire",              // vocabulaire | grammaire | dialogue
  "nouveaux": ["mbote", "malamu"],    // ids du lexique, présentés au début
  "phrases": [
    {
      "texte": "Mbote, tata.",        // dans la langue, ponctuation normale
      "fr": "Bonjour, papa.",         // la traduction naturelle
      "variantes": [],                // autres façons correctes de le dire dans la langue (facultatif)
      "variantesFr": ["Bonjour, monsieur."]  // autres traductions acceptées (facultatif)
    }
  ],
  "fiche": "g-…",                     // leçons de grammaire seulement
  "dialogue": {                       // leçons de dialogue seulement
    "contexte": "Au marché de la Liberté, Mado achète des tomates.",
    "personnes": { "A": "Mado", "B": "La vendeuse" },
    "repliques": [ { "qui": "A", "texte": "…", "fr": "…" } ]
  },
  "exercices": []                     // §5
}
```

Règles des phrases (le moteur en fait des exercices « tuiles », où l'élève
remet les mots dans l'ordre) :

- 2 à 8 mots ; les mots se séparent par des espaces ;
- n'employer que des mots déjà vus : ceux du lexique introduits dans cette
  leçon ou avant, plus les petits mots grammaticaux ;
- une traduction française naturelle, pas du mot à mot ;
- si la phrase a deux traductions françaises courantes, mettre la seconde
  dans `variantesFr`.

## 3. Le lexique

```jsonc
{
  "id": "mbote",                      // minuscules, sans accent ni espace (a-z0-9-)
  "mot": "mbote",                     // la forme à apprendre (avec les tons si l'orthographe courante les note)
  "fr": "bonjour",                    // le sens principal, court
  "autresFr": ["salut"],              // autres sens acceptés (facultatif)
  "nature": "interjection",           // nom | verbe | adjectif | adverbe | pronom | nombre | interjection | expression | mot-outil
  "pluriel": null,                    // noms : la forme du pluriel ; sinon null
  "classe": null,                     // noms : la classe nominale, ex. "1/2 (mo-/ba-)" ; sinon null
  "exemple": { "texte": "Mbote na yo!", "fr": "Bonjour à toi !" },  // facultatif
  "note": null                        // une remarque utile (usage, piège), ou null
}
```

Environ 25 à 30 mots par unité, 250 à 300 en tout. Chaque mot d'un
`nouveaux` est dans le lexique ; chaque mot du lexique est introduit par
une leçon (et une seule).

Les verbes s'écrivent à l'infinitif usuel de la langue (lingala `kolya`,
kiswahili `kula`, kikongo `kudia`, tshiluba `kudia`), avec la forme la plus
utile en note si l'infinitif est rare dans la conversation.

## 4. Les fiches de grammaire

C'est ce qui manque aux applications grand public : on EXPLIQUE la règle.
8 à 12 fiches, une au moins par unité de grammaire.

```jsonc
{
  "id": "g-pronoms",
  "titre": "Les pronoms : moi, toi, lui…",
  "resume": "1 phrase.",
  "blocs": [
    { "type": "texte", "texte": "…" },
    { "type": "tableau", "entetes": ["Français", "Lingala"], "lignes": [["moi", "ngai"], ["toi", "yo"]] },
    { "type": "exemples", "exemples": [ { "texte": "Ngai nazali moyekoli.", "fr": "Moi, je suis élève." } ] },
    { "type": "astuce", "texte": "…" }         // un truc pour retenir, ou le piège classique
  ]
}
```

Sujets attendus (adapter à la langue) : salutations et politesse,
pronoms et préfixes sujets, classes nominales (singulier/pluriel), possessifs,
nombres, présent, négation, questions, locatifs (où, dans, à), passé, futur,
accords de l'adjectif.

## 5. Les exercices écrits

Le moteur fabrique seul les exercices de vocabulaire (choisir la traduction,
écouter et choisir, associer les paires, remettre les mots dans l'ordre).
Les exercices ÉCRITS sont pour ce qu'il ne peut pas inventer : la grammaire,
la compréhension d'un dialogue, un piège précis.

```jsonc
{ "type": "choix",
  "consigne": "Comment dit-on « je suis » ?",
  "options": ["nazali", "ozali", "azali"],     // 2 à 4, toutes différentes
  "reponse": 0,                                 // index de la bonne
  "explication": "na- marque « je » : na-zali." }   // dite après la réponse, toujours

{ "type": "trou",
  "phrase": "Ngai ___ moyekoli.",               // exactement un ___
  "fr": "Je suis élève.",
  "options": ["nazali", "ozali", "bazali"],
  "reponse": 0,
  "explication": "…" }
```

Dans un dialogue, les questions de compréhension sont des `choix` dont la
consigne est en français (« Combien coûtent les tomates ? »).

## 6. L'exigence d'exactitude

Ce cours sera lu par des Congolais qui parlent ces langues depuis l'enfance.
Une faute leur saute aux yeux et ruine la confiance.

- N'écrire QUE ce dont on est sûr. Préférer le mot courant, celui qu'on
  entend au marché, au mot rare ou savant.
- Vérifier les mots et les formes douteux (dictionnaires en ligne,
  grammaires, Wiktionnaire, Glosbe, corpus bibliques et de presse).
- Ce qui reste incertain après vérification porte `"aVerifier": true` (sur le
  mot du lexique, la phrase, l'exercice ou la réplique). Ces éléments seront
  montrés en priorité au relecteur locuteur natif.
- Orthographe : l'orthographe usuelle d'aujourd'hui en RD Congo (presse,
  écoles, Bible récente). Tshiluba : ciluba standard (c, sh, ny, w ; « tsh »
  seulement dans le nom de la langue). Kikongo ya leta : orthographe
  usuelle (kele, mono, nge…). Kiswahili : **le kiswahili du programme
  national de la RD Congo** (décision du propriétaire, 15 décembre 2026),
  celui des manuels de lecture-écriture du ministère : « c » et non « ch »
  (kuceza, kicwa), formes congolaises (kiisha, muti…). Les règles exactes
  sont dans `kiswahili/ORTHOGRAPHE.md` ; la forme est-africaine peut être
  donnée en note, jamais comme forme principale.
- Les tons : ne les noter que si l'orthographe courante les note.
- Le vérificateur ne juge pas la langue : il ne contrôle que la forme.

## 7. Version 2 : des leçons vivantes (décembre 2026)

Le propriétaire trouve les leçons trop pauvres : « je voudrais vraiment que ce
soit vivant ». Chaque leçon devient une petite scène de la vie réelle, et elle
s'enrichit. Le contrat des scènes illustrées est dans `SCENES.md` (même
dossier) : le lire en entier.

Chaque leçon reçoit, EN PLUS de ce qu'elle a déjà :

1. **`scene`** (toutes les leçons) : le décor, les personnages, le récit et
   l'échange, selon `SCENES.md`. Les leçons d'une même unité racontent de
   préférence la même petite histoire, épisode après épisode (les mêmes
   personnages, la même ville), comme un feuilleton.
2. **`situations`** (3 ou 4 par leçon) : « Que dis-tu ? ». L'élève lit une
   situation en français et choisit ce qu'il dirait dans la langue.
   ```jsonc
   { "situation": "Tu entres dans la parcelle de ta voisine, il est 8 h. Tu la salues.",
     "options": ["Mbote, mama!", "Tokomonana, mama!", "Matondo, mama!"],
     "reponse": 0,
     "explication": "« Tokomonana » se dit en partant, « matondo » pour remercier." }
   ```
   Les mauvaises options sont de VRAIES phrases de la langue, justes mais
   déplacées dans cette situation : c'est ce qui apprend l'usage.
3. **Plus de phrases** : 8 à 10 par leçon de vocabulaire, 6 à 8 par leçon de
   grammaire (le moteur en tire au sort une partie à chaque passage : refaire
   une leçon n'est jamais tout à fait pareil). Mêmes règles qu'au §2.
4. **`plusLoin`** (leçons de vocabulaire) : 4 à 8 mots de plus sur le thème,
   montrés en fin de leçon, sans exercice : `[{ "mot": "…", "fr": "…" }]`. À
   prendre de préférence dans `dictionnaire.json` de la langue (vérifiés là),
   sinon seulement s'ils sont sûrs.
5. **`image`** dans le lexique : pour chaque mot concret qui a son dessin dans
   l'imagier (`SCENES.md` §6), la clé de ce dessin (`"image": "tomate"`).
   Le moteur en fait l'exercice « choisis l'image ».

Le vérificateur contrôle tout cela (`npm run verifier`).

## 8. Le niveau 2 : dix unités de plus (u11 à u20)

Après les dix unités de découverte, le cours continue avec dix unités sur le
monde autour de l'élève. Les thèmes viennent de ce que les apprenants
congolais cherchent le plus (urgences, saisons, animaux, calcul…) ; les
textes sont les nôtres, écrits pour Toloba.

| id   | titre (à garder)                      | ce qu'on y apprend                                                    |
|------|---------------------------------------|------------------------------------------------------------------------|
| `u11`| Les urgences                          | à l'aide !, au voleur !, au feu !, appeler, la police, l'hôpital, se blesser, se perdre |
| `u12`| Couleurs et vêtements                 | les couleurs, chemise, pagne, chaussures, s'habiller, acheter un habit, c'est trop grand |
| `u13`| Les animaux                           | animaux de la parcelle et de la brousse, insectes, oiseaux, le pluriel des noms d'animaux |
| `u14`| La nature et les saisons              | saison des pluies, saison sèche, les mois, le soleil, la pluie, le fleuve, la forêt |
| `u15`| Fruits et produits des champs         | mangue, avocat, arachide, maïs, manioc, cultiver, récolter, vendre sa récolte |
| `u16`| La cuisine                            | ustensiles (marmite, mortier, mbabula), préparer un plat, les verbes de la cuisine, l'impératif |
| `u17`| Chasse, pêche et travail des champs   | pêcher, la pirogue, le filet, chasser, la houe, raconter une journée de travail au passé |
| `u18`| Transports et orientation             | taxi-bus, moto, bateau, avion, prendre un transport, le nord, loin, près, combien de temps |
| `u19`| Compter et calculer                   | les nombres jusqu'à 1 000 et plus, additionner, soustraire, multiplier, partager, rendre la monnaie |
| `u20`| Les idées                             | la paix, la vérité, le courage, l'amitié, la joie, la peur, donner son avis simplement |

Chaque unité suit le même modèle que le niveau 1 : 4 leçons (vocabulaire,
vocabulaire, grammaire, dialogue), avec tout le §7 (scène et feuilleton,
situations, 8 à 10 phrases, `plusLoin`, images). La leçon de grammaire de
chaque unité traite la règle qui sert le thème, à choisir dans la langue
(accord de l'adjectif pour les couleurs, pluriel des noms d'animaux, impératif
pour la cuisine, passé du récit pour la pêche, etc.), avec sa fiche.
On peut livrer le niveau 2 en partie : les unités présentes doivent se suivre
à partir de `u11`.

## 9. Les conversations et les chansons

Deux fichiers de plus par langue, à côté de `cours.json` : `conversations.json`
et `chansons.json`. Le vérificateur les contrôle aussi.

### 9.1 Les conversations (`conversations.json`)

L'élève joue un rôle dans une vraie conversation. À chaque tour, l'autre
personnage parle ; l'élève choisit sa réponse parmi trois. Une mauvaise
réponse est expliquée et l'élève réessaie ; la bonne fait avancer la scène.
10 conversations, une par unité du niveau 1 (`u01` à `u10`), 6 à 8 tours chacune.

```jsonc
{ "conversations": [ {
  "id": "c01",
  "titre": "Bonjour, la voisine",
  "unite": "u01",
  "objectif": "Saluer une voisine le matin et prendre de ses nouvelles.",
  "toi": "Christelle",                 // le personnage que joue l'élève
  "scene": { /* comme SCENES.md (décor, personnages, récit) ; pas d'échange */ },
  "tours": [
    { "qui": "Mama Ngalula",            // l'autre personnage (null au premier tour si c'est l'élève qui commence)
      "texte": "Mbote, mwana na ngai!", "fr": "Bonjour, mon enfant !",
      "reponses": [                     // exactement 3, une seule juste
        { "texte": "Mbote, mama!", "fr": "Bonjour, maman !", "juste": true },
        { "texte": "Tokomonana, mama!", "fr": "À bientôt, maman !", "juste": false, "pourquoi": "On dit cela en partant, pas en arrivant." },
        { "texte": "Matondi mingi!", "fr": "Merci beaucoup !", "juste": false, "pourquoi": "Elle ne t'a rien donné : on la salue d'abord." }
      ] }
  ],
  "fin": { "qui": "Mama Ngalula", "texte": "…", "fr": "…" }   // la dernière réplique, qui conclut
} ] }
```

Les mauvaises réponses sont de VRAIES phrases, justes, mais qui ne vont pas à
ce moment de la conversation (mauvaise politesse, mauvais sens, mauvais temps
du verbe). La conversation reprend les mots de l'unité et va un peu plus loin
que son dialogue. `aVerifier` s'applique comme partout.

### 9.2 Les chansons (`chansons.json`)

Deux sortes de chansons :
- **pour apprendre** (`"genre": "apprendre"`) : des paroles écrites pour
  Toloba sur un air du domaine public (comptine). Elles font chanter les mots
  d'une unité (compter, saluer, la famille, le corps, les jours…). 6 par langue.
- **traditionnelles** (`"genre": "traditionnelle"`) : un vrai chant congolais
  anonyme, avec ses paroles telles qu'on les chante, et sa traduction. Seulement
  s'il est vraiment traditionnel (auteur inconnu, transmis oralement) ET que tu
  es sûr des paroles. Jamais une chanson d'un artiste (rumba, gospel, variétés) :
  elles sont protégées.

Les airs disponibles sont dans `src/lib/musique/melodies.js`, avec, pour
chacun, le nombre de syllabes de chaque vers (`syllabes`) :

| air (`melodie`) | vers et syllabes |
|---|---|
| `frere-jacques` | 8 vers : 4 4 3 3 6 6 3 3 |
| `ah-vous-dirai-je-maman` | 6 vers : 7 7 7 7 7 7 |
| `au-clair-de-la-lune` | 8 vers : 6 5 6 5 6 5 6 5 |
| `sur-le-pont-d-avignon` | 4 vers : 6 8 6 7 |
| `olele-moliba-makasi` | 6 vers : 12 12 15 15 12 12 (le chant de pêcheurs en lingala) |
| `bebe-moke` | 6 vers : 4 6 4 6 10 5 (la berceuse en lingala) |

```jsonc
{ "chansons": [ {
  "cle": "bonjour-bonjour",
  "titre": "Mbote, mbote",
  "genre": "apprendre",
  "melodie": "frere-jacques",
  "unite": "u01",
  "vers": [                                   // un par vers de l'air, dans l'ordre
    { "paroles": "Mbo·te, mbo·te", "fr": "Bonjour, bonjour" },   // 4 syllabes pour le vers 1 de Frère Jacques
    …
  ],
  "note": "1 ou 2 phrases : ce que la chanson fait apprendre, ou d'où vient le chant."
} ] }
```

- Les syllabes s'écrivent séparées par `·` dans un mot, et les mots par des
  espaces : « Mbo·te, mbo·te » compte 4 syllabes, « Mo·ko, mi·ba·le » en compte 5. Une syllabe tenue sur deux
  notes s'écrit avec `_` à la place de la seconde : « ma·ma _ ».
- Chaque vers compte EXACTEMENT le nombre de syllabes de l'air ; un air
  répète ses vers, la chanson peut donc répéter ses paroles.
- Les paroles doivent sonner naturelles dans la langue, comme une comptine
  qu'un enfant congolais chanterait ; pas une traduction mot à mot.


## 10. Le niveau 3 : les thèmes du programme national (u21 à u27)

Les manuels de lecture-écriture du ministère (1re à 3e primaire, édition 2017,
Toloba est partenaire du ministère) suivent trois séquences : vivre dans son
milieu, sauvegarder son environnement, développer sa province. Le niveau 3
reprend les thèmes que Toloba n'avait pas encore. Les textes restent les
nôtres ; le vocabulaire des manuels (voir §11) y entre en priorité, pour qu'un
enfant retrouve sur Toloba les mots de sa classe.

| id   | titre (à garder)          | ce qu'on y apprend                                                              |
|------|---------------------------|---------------------------------------------------------------------------------|
| `u21`| Les fêtes                 | le mariage (la dot, les familles), l'anniversaire, la remise des diplômes, féliciter, souhaiter |
| `u22`| Le village et le quartier | le village, le chef, la parcelle, le quartier, la ville, se situer, décrire son lieu de vie |
| `u23`| Protéger la nature        | la végétation, la cueillette, l'eau propre, les ordures, planter un arbre, il faut / il ne faut pas |
| `u24`| Les artisans              | le forgeron, le potier, la vannière, le menuisier, le tailleur, fabriquer, les outils |
| `u25`| Routes, pistes et fleuve  | la route, la piste, le pont, le fleuve, le port, la pirogue et la baleinière, l'état des routes |
| `u26`| Jeux et sports            | les jeux traditionnels (nzango, ligenda…), le football, gagner, perdre, l'équipe, encourager |
| `u27`| Au centre de santé        | les maladies fréquentes (paludisme, toux, diarrhée), l'infirmier, le centre de santé, les soins, se faire vacciner |

Même modèle que les niveaux 1 et 2 : 4 leçons par unité (vocabulaire,
vocabulaire, grammaire, dialogue), avec tout le §7. Les unités présentes
doivent se suivre à partir de `u21`.

## 11. Les mots du programme national dans le dictionnaire

Chaque `dictionnaire.json` s'enrichit des mots des manuels, cahiers et guides
du ministère (lecture-écriture 1re à 3e primaire, alphabétisation CRS-N1 et
CRS-N2). Une entrée qui en vient porte `"source": "programme-national"` et
`"lien": null`, avec, si possible, `"exemple"` (une phrase courte de la
langue, et sa traduction dans `"exempleFr"`). Ces entrées donnent le MOT DE
DICTIONNAIRE (infinitif ko-/ku-/ku- pour un verbe, singulier pour un nom,
pluriel à part), jamais une forme conjuguée ou une faute de lecture du PDF.
Un sens dont on n'est pas sûr porte `"aVerifier": true`. Le crédit
correspondant s'ajoute à `credits` (« Ministère de l'Éducation nationale,
manuels de lecture-écriture, partenariat Toloba »).

## 12. Lire et écrire

Le parcours d'apprentissage de la lecture (lettres et sons, syllabes, mots,
phrases), dans l'ordre du programme national, a son propre contrat :
`LECTURE.md` (même dossier).

## 13. Le niveau 4 : la vie de tous les jours (u28 à u35)

Huit unités sur ce dont on parle vraiment entre amis, en famille et au travail.
Les thèmes et beaucoup de mots viennent d'un grand corpus de textes traduits
avec soin dans les quatre langues (publications grand public sur la famille,
les jeunes, la santé, l'argent, le travail), aligné phrase par phrase avec le
français. Le corpus montre comment les traducteurs congolais disent vraiment
« s'inquiéter », « économiser » ou « se réconcilier ». Les textes du cours
restent les nôtres, écrits pour Toloba, et sans aucun contenu religieux.

| id   | titre (à garder)          | ce qu'on y apprend                                                              |
|------|---------------------------|---------------------------------------------------------------------------------|
| `u28`| Les émotions              | joie, tristesse, colère, peur, s'inquiéter, être stressé, se calmer, consoler, dire ce qu'on ressent |
| `u29`| L'amitié                  | un vrai ami, la confiance, se disputer, se réconcilier, pardonner, garder un secret, la pression des copains |
| `u30`| L'argent du ménage        | le salaire, dépenser, économiser, la dette, emprunter, prêter, le budget, acheter à crédit |
| `u31`| Prendre soin de soi       | le sommeil, la fatigue, faire du sport, bien manger, boire de l'eau, l'alcool et le tabac, se laver les mains |
| `u32`| Parents et ados           | conseiller, obéir, la permission, la règle, la liberté, parler ensemble, être fier de quelqu'un |
| `u33`| Téléphone et écrans       | le téléphone, appeler, le message, la batterie, le crédit, internet, la photo, passer trop de temps sur l'écran |
| `u34`| Projets et avenir         | le but, le projet, chercher du travail, le patron, réussir, échouer, recommencer, persévérer |
| `u35`| Bien vivre entre voisins  | le voisin, aider, partager, le bruit, le conflit, s'excuser, l'honnêteté, tenir sa parole |

Même modèle que les niveaux précédents : 4 leçons par unité (vocabulaire,
vocabulaire, grammaire, dialogue), avec tout le §7 (scène et feuilleton,
situations, phrases, `plusLoin`, images). Les unités présentes doivent se
suivre à partir de `u28`.

Le corpus est hors du dépôt (`/Users/mac/projet/lobinayo/corpus/`). Son
concordancier montre, pour un mot français ou un mot de la langue, les phrases
alignées où il apparaît, déjà dans l'orthographe du cours :
`python3 -I chercher.py <langue> fr "<motif>"`.

- Un mot nouveau du niveau 4 n'entre au lexique sans `aVerifier` que si le
  corpus l'atteste : au moins 3 phrases où il apparaît avec ce sens. Sinon, il
  porte `"aVerifier": true`.
- On reprend les MOTS et les tournures du corpus, jamais ses phrases telles
  quelles, ni rien de religieux (Dieu, la Bible, la prière, les noms bibliques).
- Kikongo : le corpus de la RD Congo (kikongo ya leta) est petit. Le kituba
  de Brazzaville (option `--bible`) est proche mais pas identique. Un mot qui
  n'est attesté qu'à Brazzaville porte `aVerifier`.

## 14. Les mots du corpus dans le dictionnaire

Chaque `dictionnaire.json` s'enrichit des mots de la vie courante trouvés dans
le corpus de textes traduits (§13). Une telle entrée porte
`"source": "corpus"` et `"lien": null`, avec un exemple court tiré du corpus
et sa traduction : `"exemple": { "texte": "…", "fr": "…" }`. Le mot est donné
sous sa forme de dictionnaire (infinitif ko-/ku- pour un verbe, singulier pour
un nom, pluriel dans `"pluriel"`), jamais sous une forme conjuguée.
`"aVerifier": true` dès que le sens n'est pas évident d'après plusieurs
phrases. Pas de vocabulaire religieux, pas de noms propres. Kikongo :
`"variete": "kituba"`.

Chaque fichier garde son rangement : lingala et kikongo dans
l'ordre de `outils/dictionnaires/construire.mjs` (le test du lingala le
contrôle), kiswahili et tshiluba avec les mots ajoutés à la fin du tableau (le test du kiswahili le
contrôle). L'administration corrige les entrées par leur indice : ne jamais
retrier un dictionnaire pour lequel des corrections sont publiées sans les
reprendre.

Pas de crédit ni de mention de la source dans `credits` ni ailleurs sur le site :
l'usage du corpus est autorisé, l'éditeur ne demande pas de mention (consigne du
propriétaire, 26 décembre 2026). Aucun texte du site ne nomme l'éditeur du corpus, et une entrée `corpus`
n'affiche aucune étiquette de source (seulement « Sens à confirmer » si elle
porte `aVerifier`).

## 15. Les mots du lexique GATITOS

Le lexique GATITOS (Google, jeu SMOL, CC BY 4.0) fournit des mots traduits de
l'anglais pour le lingala, le tshiluba et le kituba. Un mot n'entre au
dictionnaire que s'il est recoupé par le corpus aligné (§14), puis trié : tête
d'article = lemme dans la graphie du cours (GATITOS se trompe souvent de
graphie ou donne une forme conjuguée), sens traduits de l'anglais et vérifiés
au concordancier, aucun terme religieux. Outils : `corpus/gatitos.py`, puis
`corpus/dictionnaire/integrer_gatitos.py` (essai à blanc par défaut).

Une telle entrée porte `"source": "gatitos"`,
`"lien": "https://huggingface.co/datasets/google/smol"`, `"traduitDe": "en"`
et `"aVerifier": true` si le sens n'est pas montré par au moins deux phrases.
Le site affiche « GATITOS · sens traduit de l'anglais », plus « sens à
confirmer » le cas échéant. Contrairement au corpus, la licence CC BY **exige**
le crédit : l'entrée `GATITOS` de `credits` doit rester, et `construire.mjs` la
garde avec les entrées lors d'une reconstruction. Même rangement qu'au §14.
