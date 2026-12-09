# Dictionnaires de Toloba

`construire.mjs` fabrique `src/lib/langues/<cle>/dictionnaire.json` pour le
lingala, le kiswahili, le kikongo et le tshiluba (ciluba, code `lua`, **pas**
le kiluba `lu`).

Le fichier `kikongo` réunit deux langues, distinguées par le champ
`"variete"` de chaque entrée : `"kituba"` (kikongo ya leta, code `ktu`),
`"kikongo"` (kikongo proprement dit, codes `kg`, `kon`, `kng`, `kwy`) ou
`"les deux"` quand le même mot a des sens qui se recoupent dans les deux.
Un même mot aux sens différents garde deux entrées (une par variété) : le
contrôle de doublon porte donc sur le couple mot + variété.

## Sources autorisées (et seulement elles)

| Source | Licence | Sert à |
|---|---|---|
| Wiktionnaire (fr.wiktionary.org), extraction wiktextract de kaikki.org | CC BY-SA 4.0 | définitions en français, et traductions données dans les articles français |
| Wiktionary (en.wiktionary.org), extraction wiktextract de kaikki.org | CC BY-SA 4.0 | définitions en anglais (traduites en français), traductions des articles anglais (sauf kiswahili) |
| WOLD, *Swahili vocabulary* (Schadeberg 2009) | CC BY 3.0 DE (version CLDF : CC BY 4.0) | kiswahili seulement : mots absents du Wiktionary |

Interdits : PanLex, Kasahorow, Kamusi, FreeDict, Glosbe, tout dictionnaire
moderne sous droits ; pour l'instant aussi les dictionnaires anciens du
domaine public (OCR bruité, orthographe ancienne).

Conséquence du CC BY-SA : les fichiers produits sont eux-mêmes sous
CC BY-SA 4.0, et chaque entrée garde le lien de sa page d'origine.

## Télécharger les sources (hors dépôt : plusieurs gigaoctets)

```sh
S=~/dico-sources            # n'importe quel dossier hors du dépôt
mkdir -p $S/brut $S/wold
curl -4 -L -o $S/brut/fr.jsonl.gz https://kaikki.org/frwiktionary/raw-wiktextract-data.jsonl.gz   # ~0,7 Go
curl -4 -L -o $S/brut/en.jsonl.gz https://kaikki.org/dictionary/raw-wiktextract-data.jsonl.gz     # ~3 Go
for f in forms.csv parameters.csv; do
  curl -4 -L -o $S/wold/$f https://raw.githubusercontent.com/lexibank/wold/master/cldf/$f
done

# Ne garder que nos langues (lecture en flux, quelques minutes par dump) :
node outils/dictionnaires/extraire.mjs $S/brut/fr.jsonl.gz $S/kaikki-fr
node outils/dictionnaires/extraire.mjs $S/brut/en.jsonl.gz $S/kaikki-en
```

Les dumps bruts sont nécessaires (et non les fichiers par langue de
kaikki.org) parce que les traductions vers nos langues se trouvent dans les
articles français et anglais.

## Construire

```sh
GEMINI_ENV_FILE=../lobinayo/lobinayo-backend/.env \
  node outils/dictionnaires/construire.mjs --sources $S            # les quatre
node outils/dictionnaires/construire.mjs --sources $S --langue kikongo
node outils/dictionnaires/construire.mjs --sources $S --sans-gemini   # cache seul
```

- Les sens anglais sont traduits par Gemini (`GEMINI_API_KEY`, ou fichier
  `.env` désigné par `GEMINI_ENV_FILE`). Chaque traduction est gardée dans
  `cache-traductions.json` (versionné) : une reconstruction ne repaie que les
  sens nouveaux. Corriger une traduction = corriger ce fichier.
- Le script vérifie à la fin : JSON valide, pas d'entrée sans `mot`, `sens`
  ou `lien`, pas de doublon de `mot`.

## Règles appliquées

- Une entrée par mot ; sens dans l'ordre : définitions du Wiktionnaire,
  mots français dont l'article cite ce mot en traduction, puis sens traduits
  de l'anglais (`"traduitDe": "en"`). Quatre sens au plus.
- Écartés : formes fléchies (« pluriel de », « infinitif de » ; le pluriel
  est reversé dans le champ `pluriel` du mot de base), noms propres, préfixes
  et suffixes, sens vulgaires, injurieux, péjoratifs ou sexuels, sens
  obsolètes, argot sheng (Kenya).
- Orthographe de la source gardée (tons, ɛ, ɔ). Verbes lingala et kiswahili
  sous la forme du radical (`-linga`, `-soma`) comme dans les sources.
