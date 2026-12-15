# Lire et écrire : le contrat du parcours de lecture

Le parcours apprend à LIRE dans sa langue, comme à l'école primaire : les
lettres et leurs sons, puis les syllabes, les mots, de petites phrases et de
petits textes. Il s'adresse à trois personnes à la fois : l'enfant de six ans,
le parent qui ne sait pas comment l'aider et s'assoit à côté de lui, l'adulte
qui n'a pas appris à lire. L'exposé est donc minimal : de grands caractères,
de grandes cibles, des dessins, la voix quand elle existe, presque pas de
français.

Une langue, un fichier : `src/lib/langues/<clé>/lecture.json`. Le site le lit
tel quel (`lireLecture`, dans `index.js`) ; les exercices sont fabriqués par
`lecture.js` ; le vérificateur (`npm run verifier`) contrôle la forme ; les
tests (`npm test`, `test/langues-lecture.test.mjs`) contrôlent la logique.
Pages : `/<langue>/lire` (le chemin) et `/<langue>/lire/<étape>` (une étape).

## 1. L'ordre : celui du programme national

Toloba est partenaire du ministère de l'Éducation. Le lingala, le ciluba et le
kiswahili suivent l'ordre de leur manuel de 1re année (lecture-écriture,
édition 2017), qui a deux temps :

1. **L'alphabet, deux lettres à la fois** (« conscience phonologique ») : a et
   b, puis d et e, f et g… Chaque lettre a son nom, son son et un mot-repère
   dessiné. L'enfant apprend à la reconnaître et à l'entendre au début d'un
   mot ; il ne déchiffre pas encore.
2. **Le déchiffrage, lettre par lettre** (« décodage ») : i et l, puis o et m,
   a et f, e et b… Les syllabes se forment avec les lettres déjà vues
   (l + i = li, puis lo, mo, mi…), les mots et les phrases suivent. Viennent
   ensuite les lettres combinées : kw, gb, bw, ny, nz, ns, nt, nd, mp, ng, mb,
   mw, nk (lingala) ; sh, ny, mb, ng, mp, nd, nk, nj, nt (ciluba) ; sh, ny, nd,
   mb, ng, mw, nz, kw, nj (kiswahili).

Le **kikongo ya leta** n'a pas de manuel en ligne. Sa progression est
construite sur le même modèle : l'alphabet par deux lettres, puis le
déchiffrage dans l'ordre de fréquence des sons de la langue (mesurée sur le
cours Toloba : l, m, k, n, t, b, s, d, y…), les lettres combinées en dernier
(mb, nd, ng, nz, ns, nk, nt, mp, mv, kw, mw). Ses étapes portent
`"origine": "toloba"`.

Après la 1re année : des étapes de mots (par thème : la maison, les animaux,
le corps), de phrases, puis de petits textes de 3 à 5 phrases, écrits pour
Toloba.

Les textes des manuels restent au ministère : on reprend l'ORDRE et la
MÉTHODE, jamais leurs phrases ni leurs images. Les dessins sont ceux de
l'imagier du site (`SCENES.md` §6).

## 2. La forme du fichier

```jsonc
{
  "langue": "lingala",
  "titre": "Kotanga mpe kokoma",          // le nom du parcours dans la langue
  "source": "le manuel de … (ministère de l'Éducation, 2017) : …",  // d'où vient l'ordre, en une phrase
  "alphabet": ["a", "b", "d", "e", …],    // les lettres simples de la langue, a-z, minuscules
  "etapes": [ /* dans l'ordre où l'élève les fait */ ]
}
```

Une étape :

```jsonc
{
  "id": "e11",                            // e01, e02… sans trou, dans l'ordre
  "niveau": "syllabes",                   // lettres | syllabes | mots | phrases | textes
  "origine": "programme",                 // programme (l'ordre du manuel) | toloba
  "titre": "i et l",                      // court : les lettres, ou le thème
  "lettres": [                            // niveaux lettres et syllabes
    {
      "graphie": "l",                     // en minuscules : « l », « ny », « mb »
      "comme": "l, comme dans « lit »",   // le son, en français, pour qui n'a pas la voix
      "repere": { "mot": "lilala", "fr": "orange", "image": "orange" },  // le mot-repère, qui contient la lettre
      "note": "…"                         // facultatif : une remarque pour le parent
    }
  ],
  "syllabes": ["li"],                     // niveau syllabes : les syllabes à lire
  "mots": [ { "mot": "liki", "fr": "œuf", "image": "oeuf" } ],
  "phrases": [
    { "texte": "Lili alei liki.", "fr": "Lili mange un œuf.", "image": "oeuf", "intrus": ["pain", "poisson"] }
  ],
  "texte": {                              // niveau textes seulement
    "titre": "O zando", "fr": "Au marché",
    "phrases": [ { "texte": "…", "fr": "…" } ],         // 3 à 5
    "questions": [ { "question": "Mama akei wapi?", "fr": "Où va maman ?", "options": ["o zando", "o kelasi", "o lopitalo"], "reponse": 0 } ]  // 1 à 4
  },
  "note": "…"                             // facultatif
}
```

Un mot : `mot`, `fr`, et s'il le faut `image` (une clé de l'imagier),
`decoupe` (« ba-na », quand le découpage automatique en syllabes se trompe),
`note`. Les clés sont FERMÉES : une clé inconnue est une erreur.

Ce que chaque niveau demande :

| niveau | lettres | syllabes | mots | phrases | texte |
|---|---|---|---|---|---|
| `lettres` | 1 à 4 | — | 2 et plus | 0 à 3 | — |
| `syllabes` | 1 à 3 | 1 et plus | 2 et plus | 1 à 3 | — |
| `mots` | — | — | 2 et plus (8 à 11 de préférence) | 1 à 3 | — |
| `phrases` | — | — | 2 et plus | 3 à 6 | — |
| `textes` | — | — | — | 0 à 3 | obligatoire |

Les niveaux se suivent dans cet ordre, sans retour en arrière. Toutes les
lettres de `alphabet` passent par une étape `lettres` ; chaque consonne a de
préférence son étape de déchiffrage (sinon, un avertissement).

## 3. Les exercices (fabriqués par `lecture.js`)

| type | ce que l'enfant fait | d'où il vient |
|---|---|---|
| `lettre` | voit la lettre en grand (capitale et minuscule, police Andika, celle des premiers lecteurs), l'entend si la voix existe, sinon lit `comme` ; voit le mot-repère, la lettre colorée dedans, et son dessin | chaque lettre |
| `syllabes` | touche les syllabes pour les entendre, ou les lit à voix haute | niveau syllabes |
| `trouverLettre` | retrouve la lettre parmi trois ou quatre (les intrus sont les lettres qu'on confond : b d p, m n u, i l j…) ; au niveau lettres, retrouve aussi la petite lettre d'une capitale | chaque lettre |
| `sonInitial` | « Quel mot commence par… » : trois dessins, un seul mot commence par la lettre | les mots illustrés de l'étape |
| `assembler` | fait une syllabe : une consonne, puis une voyelle | les syllabes consonne + voyelle |
| `lireMot` | lit un mot et touche son dessin parmi trois | les mots illustrés (d'abord ceux qu'il sait déchiffrer) |
| `ordreSyllabes` | remet les syllabes d'un mot dans l'ordre (le dessin aide) | les mots de 2 à 5 syllabes |
| `lirePhrase` | lit une phrase et touche le dessin qui va avec | les phrases avec `image` et `intrus` |
| `texte` | lit le petit texte, phrase par phrase, avec la voix si elle existe ; la traduction est repliée | niveau textes |
| `question` | répond à une question sur le texte, dans la langue (la traduction est dessous) | `texte.questions` |

Un toucher suffit quand il n'y a qu'une chose à choisir ; « Vérifier » ne sert
qu'à `assembler` et `ordreSyllabes`. Pas de vies : un exercice manqué revient
une fois à la fin. L'étape finie est gardée comme une leçon, sous la clé
`lecons["<langue>/lire-<étape>"]` (même état local, même synchronisation avec
le compte, même fusion côté serveur, dont le schéma accepte ces clés : 80
signes au plus, `meilleure` entre 0 et 1). Elle compte dans « Mon parcours »
(une ligne « Lire et écrire » par langue). Mesure d'audience : `lecon-debut`
et `lecon-fin`, avec `k = "lire-<étape>"`.

**Déchiffrable.** Un mot est déchiffrable à une étape si toutes ses graphies
(la plus longue d'abord : « mbote » = mb o t e) ont été étudiées dans une étape
de déchiffrage, celle-ci comprise. Le moteur fait lire les mots déchiffrables
d'abord ; le vérificateur compte les autres (avertissement, pas erreur : les
premières étapes n'ont presque pas de vrais mots déchiffrables, les manuels
emploient alors des prénoms comme Lili et Lolo).

**Syllabes.** Toutes les syllabes de ces langues sont ouvertes : les consonnes
s'accrochent à la voyelle qui suit (nda-ko, mu-ntu), deux voyelles font deux
syllabes (ma-i). En kiswahili, m devant une consonne fait syllabe seul (m-to,
m-vu-a), sauf devant b et w (mbu-zi, mwa-li-mu). Ailleurs, `decoupe`.

## 4. La voix

Les lettres-sons et les syllabes passent en tête de la liste à enregistrer
(`voix.js`, priorité 0) : c'est ce qui manque le plus à un enfant, et rien ne
les remplace. Une lettre s'enregistre par son SON, comme le maître le dit en
classe, pas par son nom. Les mots et les phrases vont avec le niveau 1
(priorité 1), les petits textes avec les exemples (priorité 2). L'identifiant
d'un texte ne dépend que du texte : ce qui est déjà enregistré pour le cours
sert aussi ici.

## 5. L'exactitude

Les règles de `CONTRAT-LANGUES.md` §6 valent ici, et davantage : un enfant
apprend à lire sur ces mots, il les gardera.

- Des mots RÉELS, courants, ceux qu'un enfant entend à la maison et au marché.
  De préférence des mots déjà au cours (`cours.json`) ou au dictionnaire, ou
  attestés dans les manuels du programme (corpus
  `lobinayo/sources-programme-national/`, à reconnaître sur la page en image :
  la reconnaissance de caractères y fait des fautes).
- Les prénoms (Lili, Lolo, Dido) et les noms de villes sont permis, avec
  « (un prénom) » ou « (une ville) » dans `fr`.
- L'orthographe de l'école, sans tons notés. Lingala : e et o (pas ɛ, ɔ), comme
  les manuels. Ciluba : c, sh, ny, « muana ». Kiswahili : celui du programme
  national, « c » et non « ch » (cai, cakula, kuceza), selon
  `kiswahili/ORTHOGRAPHE.md` (imbwa, feza, buku, mti). Kikongo ya leta :
  l'orthographe du cours (nioka, nzo-nkanda).
- Un mot-repère CONTIENT sa lettre (vérifié), et la porte de préférence au
  début ou dans une syllabe bien audible.
- Une phrase a un dessin qui la montre, et deux intrus qui ne lui vont pas.
- Ce qui reste douteux porte `"aVerifier": true` (mot, phrase, ligne de texte,
  question, lettre ou étape) et passe en premier chez le relecteur.
