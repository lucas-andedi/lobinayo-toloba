# Toloba : le contrat des scènes illustrées et de l'imagier

Chaque leçon s'ouvre sur une SCÈNE dessinée : un moment de la vie réelle
(une voisine salue un voisin dans la parcelle, la rentrée dans la cour d'une
école, une maman marchande des tomates…). Le dessin n'est pas une image
figée : la leçon le DÉCRIT en quelques lignes (le décor, les personnages, ce
qu'ils font, ce qu'ils disent), et le site le dessine avec la boîte à
dessins de `src/components/scenes/`.

Le style est celui de Lobinayo Learning (Explorer, Magellan) : dessin
vectoriel plat, couleurs franches, détails vrais de la RD Congo. Jamais de
photo, jamais d'image générée.

Ce fichier fixe le VOCABULAIRE commun : le dessinateur dessine exactement ces
décors, poses et objets ; les rédacteurs des cours n'emploient que ces clés.
Une clé absente d'ici n'existe pas (le vérificateur la refuse).

## 1. La scène d'une leçon

Dans `cours.json`, chaque leçon reçoit un champ `scene` :

```jsonc
"scene": {
  "decor": "parcelle",              // §2
  "moment": "matin",                // matin | midi | soir | nuit
  "paysage": "fleuve",              // §3 : ce qu'on voit au loin (la ville)
  "personnages": [                  // 1 à 4, de gauche à droite
    {
      "nom": "Christelle",          // le prénom employé dans la leçon
      "age": "ado",                 // enfant | ado | adulte | aine
      "genre": "f",                 // f | m (pour la silhouette et la tenue)
      "tenue": "pagne",             // §4
      "peau": "brun",               // ebene | cacao | brun | cannelle | noisette | miel
      "coiffure": "tresses",        // §4
      "pose": "salue",              // §5
      "regard": "droite",           // gauche | droite | face
      "tient": null,                // une clé de l'imagier (§6), ou null
      "bulle": "Mbote, tata!"       // ce qu'il dit, dans la langue (30 signes au plus), ou null
    }
  ],
  "objets": ["mbabula", "seau"],    // 0 à 4 clés de l'imagier posées dans le décor
  "recit": "Sept heures du matin à Lemba. Christelle balaie la cour quand Papa Matondo, le voisin, passe le portail.",
  "echange": [                      // 2 à 4 répliques, dans la langue, avec la traduction
    { "qui": "Christelle", "texte": "Mbote, tata!", "fr": "Bonjour, papa !" },
    { "qui": "Papa Matondo", "texte": "Mbote, mwana na ngai.", "fr": "Bonjour, mon enfant." }
  ]
}
```

- `recit` : 1 à 3 phrases en français, au présent, concrètes (l'heure, le lieu
  exact, ce qui se passe). Pas de morale, pas de « bienvenue dans… ».
- `echange` : obligatoire pour les leçons de vocabulaire et de grammaire (il
  montre les mots de la leçon en situation) ; les leçons de dialogue ont déjà
  leur `dialogue`, l'échange y est facultatif.
- Les bulles reprennent une réplique de l'échange (ou du dialogue).
- La scène se passe dans la ville de la leçon : le décor, le paysage et les
  prénoms vont ensemble (Goma : volcan ; Bukavu, Kalemie : collines et lac ;
  Kinshasa, Matadi, Kisangani, Mbandaka : fleuve ; Kasaï, Lubumbashi : terre rouge…).

## 2. Les décors

| clé | ce qu'on y voit |
|---|---|
| `parcelle` | la cour d'une maison en briques, un manguier, un portail en tôle, une corde à linge |
| `rue` | une rue de quartier en terre, des boutiques, un kiosque de crédit téléphonique |
| `marche` | des étals sous des parasols, des bassines de marchandises |
| `salle-de-classe` | un tableau noir, des bancs, des élèves assis |
| `cour-ecole` | le bâtiment de l'école, le mât du drapeau, la cour en terre |
| `salon` | des fauteuils, une petite table, une télévision, des photos au mur |
| `cuisine-cour` | la cuisine dehors : un brasero (mbabula), des marmites, un mortier |
| `centre-de-sante` | un bâtiment blanc à croix, un banc d'attente, une infirmière |
| `arret-bus` | le bord d'une route, un taxi-bus jaune et bleu, des passants |
| `fleuve` | une rive, des pirogues, de l'eau large |
| `eglise` | la façade d'une église, des gens endimanchés |
| `terrain-foot` | un terrain de terre avec des buts en bois |
| `malewa` | un petit restaurant de rue : une table, des bancs, des assiettes |
| `bureau` | un bureau, une chaise, un ordinateur, des dossiers |
| `champ` | des pieds de manioc et de maïs, une houe |
| `chambre` | un lit avec moustiquaire, une fenêtre |

## 3. Les paysages (au loin)

`fleuve` · `collines-lac` · `volcan` · `terre-rouge` · `savane` · `immeubles` · `aucun`

## 4. Tenues et coiffures

Tenues : `pagne` · `robe` · `chemise` · `tshirt` · `uniforme` (chemise blanche,
bas bleu marine : l'uniforme scolaire) · `blouse` (blanche, soignant) ·
`costume` · `sport` · `boubou`

Coiffures : `courts` · `ras` · `afro` · `tresses` · `nattes` · `chignon` ·
`foulard` · `gris` (cheveux blancs d'un aîné) · `casquette`

## 5. Les poses

`debout` · `salue` (main levée) · `serre-main` (vers le personnage voisin) ·
`parle` (une main ouverte) · `ecoute` · `assis` · `porte` (un objet à deux mains
ou sur la tête : alors `tient` est obligatoire) · `montre` (le bras tendu) ·
`mange` · `court` · `ecrit` · `allonge` · `rit`

## 6. L'imagier (objets dessinés)

Ces clés servent à trois choses : les objets d'une scène (`objets`, `tient`),
et l'exercice « choisis l'image » (dans le lexique, le champ `image` d'un mot
concret porte une de ces clés).

- Nourriture : `tomate` `oignon` `piment` `manioc` `chikwangue` `fufu` `pondu`
  `riz` `haricots` `poisson` `poisson-sale` `viande` `poulet` `oeuf` `pain`
  `banane` `banane-plantain` `mangue` `orange` `avocat` `arachide` `ananas`
  `mais` `sel` `sucre` `huile` `eau` `the` `lait` `jus`
- Maison : `maison` `porte` `fenetre` `chaise` `table` `lit` `moustiquaire`
  `marmite` `mbabula` `assiette` `cuillere` `verre` `seau` `bidon` `balai`
  `lampe` `television` `telephone` `radio` `cle` `savon` `bassine` `mortier`
- École : `cahier` `livre` `stylo` `craie` `tableau-noir` `cartable` `ecole`
- Corps : `tete` `oeil` `oreille` `nez` `bouche` `dent` `main` `bras` `jambe`
  `pied` `ventre` `dos` `cheveux`
- Personnes : `pere` `mere` `enfant` `bebe` `grand-pere` `grand-mere`
  `garcon` `fille` `medecin` `enseignant` `vendeuse` `chauffeur` `cultivateur`
  `pecheur` `policier` `couturier` `menuisier`
- Animaux : `chien` `chat` `poule` `chevre` `cochon` `vache` `oiseau`
  `serpent` `singe` `crocodile` `moustique`
- Ville et transport : `taxi-bus` `voiture` `moto` `velo` `pirogue` `bateau`
  `avion` `route` `pont` `marche` `hopital` `eglise` `boutique` `argent`
- Nature : `soleil` `lune` `pluie` `nuage` `arbre` `fleur` `riviere`
  `montagne` `feu` `palmier`
- Vêtements : `chemise` `pantalon` `pagne` `robe` `chaussures` `chapeau`
- Le temps : `horloge` `calendrier`
- Jeux : `ballon`
