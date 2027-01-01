# API Toloba : documentation d'intégration

Toloba fait parler, traduit, écrit et transcrit en **lingala, kiswahili, kikongo ya leta, tshiluba** et en **français**. Ce document décrit tout ce qu'il faut pour brancher Toloba sur votre application, votre serveur vocal, votre chatbot ou votre chaîne de production.

Version du 2 janvier 2027. La version en ligne fait foi : <https://toloba.lobinayo.com/voix-de-synthese/api>.

## 1. L'essentiel en une minute

| | |
|---|---|
| Adresse de base | `https://api.lobinayo.com/api/tts` |
| Format | JSON en UTF-8, sauf l'envoi de fichiers (audio, documents) et le téléchargement des MP3 |
| Authentification | `Authorization: Bearer tlb_...` (ou l'en-tête `X-API-Key: tlb_...`) |
| Accès | toute formule payée en cours : **Créateur**, **Pro** ou crédits sur mesure. La traduction et le chatbot (`/traduire`, `/repondre`) demandent le **Pro** ou des crédits sur mesure d'au moins 50 $ |
| Unité de facturation | le **caractère**, sur un seul solde pour la voix, la traduction, le chatbot et la transcription |
| Fonctionnement des voix | asynchrone : vous demandez, puis un webhook vous prévient (ou vous suivez la demande), et vous téléchargez |

Le plus petit appel utile :

```bash
curl -X POST https://api.lobinayo.com/api/tts/generations \
  -H "Authorization: Bearer tlb_VOTRE_CLE" \
  -H "Content-Type: application/json" \
  -d '{"langue":"lingala","voix":"conteuse","texte":"Mbote na bino. Boyei malamu."}'
```

## 2. Obtenir l'accès

1. Créez un compte sur <https://toloba.lobinayo.com> et ouvrez le studio : <https://toloba.lobinayo.com/voix-de-synthese/studio>. L'essai offre 2 000 caractères, pour juger la qualité dans le studio.
2. Prenez une formule payée : **Créateur** (10 $ pour 30 jours, 30 000 caractères) suffit pour les voix, la transcription et les webhooks. Pour la traduction et le chatbot, prenez le **Pro** (50 $ pour 30 jours, 180 000 caractères) ou des **crédits sur mesure** d'au moins 50 $ (3 600 caractères par dollar, avec les droits du Pro pendant 30 jours). Des frais de transaction de 10 % s'ajoutent au paiement, par mobile money (M-Pesa, Orange Money, Airtel Money) ou par carte.
3. Dans le studio, section **Accès API**, cliquez sur **Créer une clé**. La clé commence par `tlb_`. Elle n'est affichée **qu'une seule fois** : copiez-la aussitôt dans votre gestionnaire de secrets.

Un compte a une seule clé. **Remplacer la clé** invalide l'ancienne immédiatement. **Supprimer la clé** coupe tout accès par API. À la fin de la période payée, la clé est suspendue (réponse 403) ; elle revient d'elle-même au renouvellement, sans rien changer dans votre code.

Pour un volume important, un contrat ou une facture d'entreprise : **contact@idolo.com**.

## 3. Sécurité de la clé

- **Appelez l'API depuis votre serveur, jamais depuis un navigateur ou une application mobile.** La clé dépense votre solde : quiconque la lit peut la vider. Les navigateurs d'autres sites sont d'ailleurs refusés par l'API (règle CORS). Votre application parle à votre serveur, votre serveur parle à Toloba.
- Gardez la clé dans une variable d'environnement (`TOLOBA_API_KEY`), jamais dans le dépôt de code.
- Si elle fuit, remplacez-la dans le studio : l'ancienne cesse de fonctionner à la seconde.
- Si vous laissez vos propres utilisateurs déclencher des voix, fixez vos propres limites par utilisateur : Toloba ne connaît que votre compte.

## 4. Ce que coûte chaque appel

Tout se décompte en caractères sur le même solde. Un caractère est une lettre, un espace ou un signe, accents compris (« é » compte pour un). Les espaces multiples sont réduits à un seul avant le décompte.

| Appel | Ce qui est décompté |
|---|---|
| `POST /generations` (voix) | les caractères du texte dit |
| `POST /traduire` | les caractères du texte **à traduire** |
| `POST /repondre` (chatbot) | le message du client traduit, la réponse écrite, la réponse traduite, plus un dixième des consignes et de l'historique (détail en 7.6) |
| `POST /transcriptions` | 15 caractères par seconde d'audio, 75 au minimum ; ce qui n'a pas servi est rendu |
| `POST /rediger` | gratuit avec une formule payée ; sur l'essai, le texte proposé est décompté de l'essai. Le compte doit avoir au moins 100 caractères de solde |
| `POST /corriger`, `POST /tons` | gratuit |
| `POST /document/lire`, `POST /document/docx`, `/documents` | gratuit (la traduction des paragraphes passe par `/traduire`) |
| `GET` de toute sorte | gratuit |

Règles communes :

- Le solde est **retenu au moment de la demande**. Si la demande échoue (erreur, voix ratée, transcription impossible), **tout est rendu**, automatiquement.
- La période payée est utilisée d'abord, l'essai ensuite. Un même texte se paie d'une seule source.
- Une minute de voix représente environ 900 à 1 000 caractères.

## 5. Limites

| Limite | Valeur |
|---|---|
| Texte par voix | 5 000 caractères (découpez au-delà) |
| Voix en attente ou en cours, par compte | 20 à la fois |
| Voix demandées | 300 par heure |
| Traductions et réponses de chatbot (ensemble) | 600 par heure |
| Texte par traduction | 2 000 caractères |
| Message client (chatbot) | 1 000 caractères ; consignes 4 000 ; historique 10 échanges de 800 caractères |
| Rédaction | 20 par heure, 60 par jour |
| Corrections, analyses de tons | 240 par heure chacune |
| Documents | 60 par heure ; 6 Mo et 30 000 caractères par document à lire ; 100 000 caractères (texte et traduction) et 2 Mo par document gardé dans l'historique |
| Transcriptions | 60 par heure ; 10 minutes et 30 Mo par enregistrement |
| Conservation des MP3 | 30 jours, puis le fichier est effacé |
| Webhook | une adresse par compte ; réponse attendue en 10 secondes ; 7 tentatives sur environ 35 heures |

Les limites horaires sont comptées par compte. S'y ajoute une protection par adresse IP : plus de 300 demandes **refusées** (400, 401, 403, 413) en 15 minutes bloquent l'adresse pendant un quart d'heure, ce qui arrête les essais de clés en série sans gêner une intégration normale. Chaque réponse porte les en-têtes `RateLimit-Limit`, `RateLimit-Remaining` et `RateLimit-Reset` (secondes avant la remise à zéro) : lisez-les pour ralentir avant d'être refusé.

## 6. Les erreurs

Toute erreur renvoie un code HTTP et un corps JSON :

```json
{ "error": "Il vous reste 310 caractères, ce texte en demande 842. Ajoutez une recharge.", "details": { "code": "SOLDE_INSUFFISANT" } }
```

Le message `error` est en français, rédigé pour être montré tel quel à un opérateur. Pour décider quoi faire dans votre code, fiez-vous au **code HTTP** et à `details.code`, jamais au texte.

| Code | Signification | Que faire |
|---|---|---|
| 400 | Données invalides. `details` liste les champs fautifs : `[{ "champ": "langue", "message": "..." }]` | corriger la demande, ne pas réessayer telle quelle |
| 401 | Clé absente ou inconnue | vérifier l'en-tête et la clé |
| 402 | `SOLDE_INSUFFISANT` | recharger dans le studio, puis réessayer |
| 403 | Formule échue, ou fonction réservée au Pro (traduction, chatbot) | renouveler la formule, ou passer au Pro |
| 404 | Ressource introuvable, fichier pas encore prêt, ou MP3 expiré (plus de 30 jours) | voir le message |
| 413 | Fichier trop lourd | découper |
| 422 | `REFUS` : la rédaction refuse la demande (usurpation, haine, fausse information) | reformuler |
| 429 | Trop de demandes en une heure, ou 20 voix déjà en attente | attendre `RateLimit-Reset` secondes, ou que des voix se terminent |
| 502, 503 | Un service (traducteur, modèle de langue) est momentanément indisponible | réessayer après quelques secondes, avec un délai croissant |
| 500 | Erreur du serveur | réessayer une fois, puis nous écrire |

Réessayez seulement les erreurs 429, 502, 503 et 500, avec un délai croissant (2 s, 4 s, 8 s, puis abandon). Un 400, 401, 402, 403 ou 422 réessayé à l'identique échouera de nouveau.

## 7. Référence des routes

Toutes les adresses sont relatives à `https://api.lobinayo.com/api/tts`.

### 7.1 Valeurs acceptées

**Langues** (`langue`, `de`, `vers`) : `lingala`, `kiswahili`, `kikongo` (kikongo ya leta), `tshiluba`, `francais`.

**Voix** (`voix`) :

| Identifiant | Voix |
|---|---|
| `jeune-femme`, `jeune-homme` | adultes, voix de tous les jours |
| `vieille-femme`, `vieil-homme` | aînés, voix posées |
| `fillette`, `garconnet` | enfants |
| `adolescente`, `adolescent` | adolescents |
| `animatrice`, `animateur` | radio, publicité, annonces enjouées |
| `conseillere`, `conseiller` | service client, répondeur, serveur vocal |
| `presentatrice`, `presentateur` | journal, information, institutionnel |
| `voix-grave` | bandes-annonces, annonces solennelles |
| `conteuse`, `conteur` | récits, contes, livres audio |
| `murmure` | confidence, ambiance |
| `clone` | votre voix clonée, avec `voixCloneeId` (voir 7.5) |

**Émotions** (`emotion`) : `neutre` (par défaut), `joie`, `tristesse`, `colere`, `peur`, `surprise`, `tendresse`, `enthousiasme`.

**Statuts d'une voix** : `EN_ATTENTE` (dans la file), `EN_COURS` (en fabrication), `PRETE` (le MP3 est disponible), `ECHOUEE` (le solde a été rendu).

**Statuts d'une transcription** : `EN_ATTENTE`, `EN_COURS`, `PRETE`, `ECHOUEE`.

### 7.2 Offres et compte

#### `GET /offres`

Public, sans clé. Les formules, les prix en dollars, le taux des frais de transaction et les limites en vigueur. Utile pour afficher des tarifs à jour sans les recopier.

```json
{
  "devise": "USD",
  "fraisTransaction": 0.1,
  "essai": { "caracteres": 2000 },
  "texteMax": 5000,
  "periodeJours": 30,
  "conservationJours": 30,
  "formules": [{ "id": "pro", "libelle": "Pro", "prix": 50, "caracteres": 180000, "api": true, "recharge": false }],
  "surMesure": { "min": 5, "max": 20000, "paliers": [{ "aPartirDe": 50, "caracteresParDollar": 3600, "api": true }] }
}
```

#### `GET /moi`

L'état du compte : solde, formule, fin de période, voix récentes, statistiques.

```json
{
  "compte": {
    "formule": "pro",
    "periodeFin": "2027-01-31T10:12:00.000Z",
    "periodeRestant": 164230,
    "essaiRestant": 0,
    "disponible": 164230,
    "api": true,
    "cleApi": { "debut": "tlb_Xa9kQ2", "creeeLe": "2027-01-01T10:15:00.000Z" },
    "clonesMax": 10
  },
  "machine": true,
  "veilleur": true,
  "generations": [],
  "voixClonees": [],
  "stats": {}
}
```

`compte.disponible` est le nombre de caractères que vous pouvez encore dépenser. `machine` indique si la machine qui fabrique les voix est allumée ; `veilleur`, si le service qui la réveille est en ligne. Une demande faite machine éteinte n'est pas perdue : elle attend dans la file et part au réveil.

### 7.3 Faire dire un texte

#### `POST /generations`

| Champ | Type | Obligatoire | Rôle |
|---|---|---|---|
| `langue` | texte | oui | une des 5 langues |
| `voix` | texte | oui | un identifiant de voix, ou `clone` |
| `voixCloneeId` | texte | si `voix` = `clone` | l'identifiant de votre voix clonée |
| `emotion` | texte | non | `neutre` par défaut |
| `texte` | texte | oui | 2 à 5 000 caractères |
| `texteVoix` | texte | non | le même texte avec les tons choisis (lingala), rendu par `POST /tons` |

Réponse **202** : la demande est acceptée et le solde retenu.

```json
{
  "id": "cmjx1q2w30001ab12cd34ef56",
  "langue": "lingala",
  "voix": "conteuse",
  "emotion": "neutre",
  "texte": "Mbote na bino. Boyei malamu.",
  "caracteres": 28,
  "statut": "EN_ATTENTE",
  "source": "API",
  "duree": null,
  "erreur": null,
  "creeLe": "2027-01-01T10:20:00.000Z",
  "termineLe": null
}
```

La voix lit **exactement** le texte envoyé. Écrivez les nombres, les sigles et les adresses comme ils doivent être prononcés (« mille cinq cents francs », « lobinayo point com »).

#### `GET /generations/{id}`

Suit une demande. Tant qu'elle n'est pas finie, la réponse ajoute une estimation :

- en attente : `position` (rang dans la file), `devant` (demandes avant la vôtre), `attenteSecondes` ;
- en cours : `progression` (de 0 à 1) et `resteSecondes`.

Quand `statut` vaut `PRETE`, `duree` donne la longueur du son en secondes. Quand il vaut `ECHOUEE`, `erreur` explique pourquoi, et les caractères ont déjà été rendus.

#### `GET /generations/{id}/audio`

Le fichier MP3 (`audio/mpeg`). Ajoutez `?telecharger=1` pour recevoir un nom de fichier (`toloba-lingala-<id>.mp3`). Réponse 404 tant que la voix n'est pas prête, et après 30 jours.

**Conservez vos MP3 chez vous** : Toloba les efface après 30 jours.

#### `GET /generations?limite=30`

Vos dernières voix (30 par défaut, 100 au plus), les plus récentes d'abord, avec `machine` et `veilleur`.

Plutôt que d'interroger ces routes en boucle, déclarez un webhook (7.9) : Toloba vous prévient dès que la voix est prête.

### 7.4 Préparer un texte (gratuit)

#### `POST /corriger`

Corrige l'orthographe d'un texte dans sa langue, avant de le faire dire.

```json
{ "langue": "lingala", "texte": "Mbote na bino, tozali kosepela mingi" }
```

Réponse : `{ "data": { "texte": "...", "corrections": [{ "avant": "...", "apres": "...", "debut": 12, "fin": 20 }] } }`. `debut` et `fin` situent chaque mot changé dans le texte corrigé. Si le correcteur doute, il rend le texte tel quel avec une liste vide : il ne bloque jamais.

#### `POST /tons`

En lingala, un même mot écrit peut se dire de deux façons selon le sens (les tons). Cette route repère ces mots et choisit la bonne forme selon le contexte.

```json
{ "langue": "lingala", "texte": "...", "sens": "le texte français d'origine, s'il s'agit d'une traduction" }
```

Réponse : `{ "data": { "mots": [{ "mot": "...", "debut": 4, "fin": 9, "choix": ["...", "..."], "retenu": 0 }], "texteVoix": "..." } }`. Passez `texteVoix` tel quel dans `POST /generations` : la voix prononcera la bonne forme. `texteVoix` vaut `null` quand il n'y a rien à choisir.

#### `POST /rediger`

Écrit le texte à faire dire à partir d'une simple description.

| Champ | Rôle |
|---|---|
| `langue` | la langue du texte final |
| `demande` | 8 à 800 caractères : la situation, le public, les informations à donner |
| `longueur` | `court` (environ 20 s), `moyen` (45 s, par défaut), `long` (1 min 30) |

Réponse : `{ "data": { "texte": "...", "texteFr": "...", "confiance": "haute", "caracteres": 612 } }`. `texteFr` est la version française d'origine. La rédaction n'invente ni prix, ni adresse, ni numéro : donnez-les dans la demande. Elle refuse (422, `REFUS`) l'usurpation d'une banque, d'un opérateur ou de l'État, la haine et la fausse information de santé ou électorale.

### 7.5 Voix clonées

Le clonage se fait **dans le studio uniquement** : la personne lit à voix haute une phrase qui porte son nom et des mots tirés au hasard, et la machine vérifie la lecture. Aucun enregistrement ne peut être déposé par l'API, pour qu'on ne clone jamais la voix de quelqu'un sans lui.

#### `GET /voix-clonees`

```json
{ "voixClonees": [{ "id": "cmjvoix0001", "nom": "Ma voix", "statut": "PRETE", "erreur": null, "creeLe": "2027-01-01T09:00:00.000Z" }] }
```

Une voix de statut `PRETE` s'utilise dans `POST /generations` avec `"voix": "clone"` et `"voixCloneeId": "<id>"`. Elle ne sert qu'à votre compte, et seulement pendant une période payée.

### 7.6 Traduire et répondre (chatbots)

#### `POST /traduire`

| Champ | Rôle |
|---|---|
| `de` | langue de départ |
| `vers` | langue d'arrivée |
| `texte` | 1 à 2 000 caractères |

```json
{
  "data": {
    "traduction": "Mbote, tokoki kosalisa yo ndenge nini ?",
    "variantes": [],
    "confiance": "haute",
    "verifiee": false,
    "note": "",
    "caracteres": 38
  }
}
```

- `confiance` : `haute`, `moyenne` ou `faible`. En dessous de `haute`, faites relire avant une diffusion publique (affiche, radio, message de masse).
- `verifiee` : `true` quand la traduction a été relue et validée par un locuteur.
- `variantes` : d'autres façons de dire, quand il y en a.

Toutes les paires entre les 5 langues sont possibles. Le français est la langue pivot la plus sûre.

#### `POST /repondre`

Fait répondre un assistant dans la langue du client, avec vos consignes.

| Champ | Rôle |
|---|---|
| `langue` | la langue du client (et de la réponse) |
| `message` | le message du client, 1 000 caractères au plus |
| `consignes` | qui vous êtes, ce que l'assistant sait (horaires, services, prix), ce qu'il ne doit pas dire ; 4 000 caractères |
| `historique` | jusqu'à 10 échanges précédents, **en français** : `[{ "role": "client", "texte": "..." }, { "role": "assistant", "texte": "..." }]` |
| `voix`, `emotion` | facultatifs : la réponse est aussi mise en voix |

Réponse :

```json
{
  "data": {
    "reponse": "Bureau na biso efungwamaka na ngonga ya mwambe ya ntongo.",
    "confiance": "haute",
    "messageFr": "À quelle heure ouvrez-vous ?",
    "reponseFr": "Notre bureau ouvre à huit heures du matin.",
    "caracteres": 121,
    "generation": null
  }
}
```

Comment ça marche : le message est traduit en français, l'assistant répond en français avec vos consignes, puis la réponse est traduite dans la langue du client. **Gardez `messageFr` et `reponseFr`** et renvoyez-les dans `historique` au tour suivant : c'est ainsi que l'assistant suit la conversation. Toloba ne garde aucune conversation.

Si vous avez demandé une voix, `generation` contient la demande de voix (même forme que `POST /generations`) : suivez-la par son `id`. Si la voix n'a pas pu être demandée (solde insuffisant, 20 voix déjà en attente), la réponse écrite est quand même livrée et facturée, `generation` vaut `null` et `erreurVoix` donne la raison : `{ "statut": 429, "message": "..." }`.

Ce qui est décompté pour un client qui écrit en lingala : le message (traduit), la réponse en français (800 caractères retenus au plus, le surplus est rendu aussitôt), la traduction de la réponse, plus un dixième des caractères des consignes et de l'historique. Pour un client qui écrit en français, le message est compté en entier et il n'y a pas de traduction. La voix, si vous la demandez, se paie comme une voix.

L'assistant répond en phrases courtes, sans liste ni émoji. Il n'invente ni prix, ni horaire, ni adresse, ni numéro : s'il ne sait pas, il propose de contacter votre équipe. Vos consignes ne peuvent pas lui faire changer de langue de réponse.

#### `POST /ameliorations`

Si vous corrigez une traduction de Toloba, envoyez la correction : elle est relue, et si elle est acceptée elle devient la traduction servie à tous. Gratuit.

```json
{ "origine": "studio-traduction", "de": "francais", "vers": "lingala", "texte": "Bonjour à tous", "machine": "la traduction reçue", "corrige": "votre version" }
```

### 7.7 Documents

#### `POST /document/lire`

Envoyez le fichier brut, avec son type dans `Content-Type` :

- Word : `application/vnd.openxmlformats-officedocument.wordprocessingml.document`
- PDF : `application/pdf` (PDF avec du texte ; un PDF scanné n'a pas de texte à lire)
- Texte : `text/plain`

Réponse : `{ "data": { "paragraphes": ["...", "..."], "caracteres": 18240 } }`. 30 000 caractères au plus par document.

#### `POST /document/docx`

```json
{ "titre": "Rapport annuel (lingala)", "paragraphes": ["...", "..."] }
```

Rend un fichier Word (`.docx`) prêt à télécharger.

#### Historique : `POST /documents`, `GET /documents`, `GET /documents/{id}`, `DELETE /documents/{id}`

Facultatif : enregistre un document traduit pour le retrouver dans le studio.

```json
{ "nom": "rapport.docx", "de": "francais", "vers": "lingala", "source": ["..."], "traduction": ["..."], "complet": true }
```

Les 50 derniers documents du compte sont gardés. `GET /documents/{id}` rend les paragraphes d'origine et traduits côte à côte.

### 7.8 Transcrire (parole vers texte)

#### `POST /transcriptions?langue={langue}&duree={secondes}`

Envoyez l'audio brut. `duree` est la durée de l'enregistrement en secondes (10 minutes au plus) : elle fixe ce qui est retenu sur le solde.

Formats (`Content-Type`) : `audio/ogg` (notes vocales WhatsApp), `audio/webm`, `audio/mpeg` (MP3), `audio/mp4`, `audio/x-m4a`, `audio/aac`, `audio/wav`.

```bash
curl -X POST "https://api.lobinayo.com/api/tts/transcriptions?langue=lingala&duree=42" \
  -H "Authorization: Bearer tlb_VOTRE_CLE" \
  -H "Content-Type: audio/ogg" \
  --data-binary @note-vocale.ogg
```

Réponse **201** : `{ "data": { "id": "...", "statut": "EN_ATTENTE", "caracteres": 630 } }`.

#### `GET /transcriptions`

Vos 20 dernières transcriptions. Suivez la vôtre par son `id` dans cette liste.

| Champ | Rôle |
|---|---|
| `texte` | la transcription mot à mot |
| `texteCorrige` | la version relue : mots mal prononcés ou mal reconnus remis quand le contexte les rend évidents, ponctuation ajoutée. Elle arrive quelques secondes à quelques minutes après `texte` (`corrigeeLe`) |
| `duree` | la durée réellement transcrite ; le solde est ajusté sur elle |
| `erreur` | en cas d'échec ; le solde a été rendu |

Utilisez `texteCorrige` quand il est présent, `texte` sinon. L'audio est effacé de nos serveurs dès que le texte est rendu.

#### `DELETE /transcriptions/{id}`

Efface une transcription terminée.

### 7.9 Webhooks

Donnez l'adresse de votre serveur : dès qu'une voix ou une transcription se termine, Toloba lui envoie un `POST` en JSON, signé. Vous n'avez plus à interroger l'API en boucle. Compris dès la formule Créateur.

#### Les événements

| Événement | Quand | `data` contient |
|---|---|---|
| `generation.prete` | le MP3 est disponible | `generation`, avec le lien `audio` |
| `generation.echouee` | la voix n'a pas pu être faite ; le solde a été rendu | `generation`, avec `erreur` |
| `transcription.prete` | le texte est prêt, relecture comprise | `transcription`, avec `texte` et `texteCorrige` |
| `transcription.echouee` | la transcription a échoué ; le solde a été rendu | `transcription`, avec `erreur` |
| `test` | vous avez demandé un test | `message` |

Tous les événements du compte sont envoyés, que la demande vienne de l'API ou du studio : le champ `generation.source` (`API` ou `STUDIO`) permet de trier.

#### `PUT /webhook`

```json
{ "url": "https://votre-serveur.com/toloba/webhook" }
```

Réponse : `{ "data": { "url": "...", "secret": "whsec_..." } }`. Le **secret de signature** n'est rendu qu'à la première déclaration : gardez-le avec votre clé d'API. Changer l'adresse plus tard garde le même secret.

L'adresse doit être en `https://`, publique, sur le port 443 (ou 8443). Les adresses internes (`localhost`, réseaux privés, adresses de service des hébergeurs, quelle que soit leur écriture) sont refusées, y compris quand un nom de domaine y mène. En cas d'échec, le journal des envois donne une raison générale (« connexion impossible », « nom de domaine introuvable », « certificat ou connexion TLS refusé »).

#### Les autres routes

| Route | Rôle |
|---|---|
| `GET /webhook` | l'adresse, le début du secret, et les 20 derniers envois avec leur état |
| `POST /webhook/secret` | un nouveau secret (rendu une fois) ; l'ancien cesse aussitôt de signer |
| `POST /webhook/test` | envoie un événement `test` et rend le résultat de la tentative |
| `POST /webhook/envois/{id}/rejouer` | renvoie un envoi abandonné |
| `DELETE /webhook` | supprime le webhook ; les envois en attente sont annulés |

Tout cela se règle aussi dans le studio, section **Accès API**.

#### Ce que reçoit votre serveur

En-têtes :

| En-tête | Valeur |
|---|---|
| `Content-Type` | `application/json; charset=utf-8` |
| `Toloba-Evenement` | l'événement, par exemple `generation.prete` |
| `Toloba-Livraison` | l'identifiant de l'envoi, le même à chaque nouvelle tentative |
| `Toloba-Tentative` | le numéro de la tentative, à partir de 1 |
| `Toloba-Signature` | `t=<secondes unix>,v1=<signature hexadécimale>` |

Corps :

```json
{
  "id": "4f7c2a9e1b3d4c5e6f7a8b9c0",
  "evenement": "generation.prete",
  "creeLe": "2027-01-02T10:21:04.512Z",
  "data": {
    "generation": {
      "id": "cmjx1q2w30001ab12cd34ef56",
      "langue": "lingala",
      "voix": "conteuse",
      "emotion": "neutre",
      "texte": "Mbote na bino. Boyei malamu.",
      "caracteres": 28,
      "statut": "PRETE",
      "source": "API",
      "duree": 2.4,
      "erreur": null,
      "creeLe": "2027-01-02T10:20:51.000Z",
      "termineLe": "2027-01-02T10:21:04.000Z",
      "audio": "https://api.lobinayo.com/api/tts/generations/cmjx1q2w30001ab12cd34ef56/audio"
    }
  }
}
```

Le lien `audio` se télécharge **avec votre clé**, comme `GET /generations/{id}/audio`. Le webhook ne contient jamais le son lui-même.

#### Répondre, et les nouvelles tentatives

Répondez par un code **2xx en moins de 10 secondes**, puis faites le travail (télécharger le MP3, prévenir votre client) après avoir répondu. Toute autre réponse, une redirection ou un silence compte comme un échec. Toloba réessaie alors 1 minute, 5 minutes, 30 minutes, 2 heures, 8 heures et 24 heures plus tard. Après 7 tentatives, l'envoi est abandonné : vous pouvez le rejouer depuis le studio ou par l'API.

Un même événement peut arriver deux fois, par exemple si votre réponse s'est perdue. Gardez les `Toloba-Livraison` déjà traités et ignorez les doublons. L'ordre d'arrivée n'est pas garanti.

#### Vérifier la signature

Calculez le HMAC-SHA256 de la chaîne `<t>.<corps brut>` avec votre secret, et comparez-le à `v1`. Utilisez le **corps brut**, tel que reçu, avant tout décodage JSON. Refusez un `t` vieux de plus de 5 minutes : un message intercepté ne pourra pas être rejoué plus tard.

```js
import crypto from 'node:crypto';
import express from 'express';

const SECRET = process.env.TOLOBA_WEBHOOK_SECRET;
const deja = new Set(); // à remplacer par votre base de données

function signatureValable(entete, corpsBrut) {
  const m = /^t=(\d+),v1=([0-9a-f]{64})$/.exec(entete || '');
  if (!m || Math.abs(Date.now() / 1000 - Number(m[1])) > 300) return false;
  const attendu = crypto.createHmac('sha256', SECRET).update(`${m[1]}.${corpsBrut}`).digest('hex');
  return crypto.timingSafeEqual(Buffer.from(m[2]), Buffer.from(attendu));
}

const app = express();
app.post('/toloba/webhook', express.raw({ type: 'application/json' }), (req, res) => {
  const brut = req.body.toString('utf8');
  if (!signatureValable(req.get('Toloba-Signature'), brut)) return res.sendStatus(401);
  res.sendStatus(204); // répondre d'abord
  const livraison = req.get('Toloba-Livraison');
  if (deja.has(livraison)) return;
  deja.add(livraison);
  const e = JSON.parse(brut);
  if (e.evenement === 'generation.prete') telechargerEtEnvoyer(e.data.generation); // votre code
});
```

```python
import hashlib, hmac, json, os, time
from flask import Flask, request

SECRET = os.environ["TOLOBA_WEBHOOK_SECRET"].encode()
app = Flask(__name__)

def signature_valable(entete, brut):
    try:
        parties = dict(p.split("=", 1) for p in (entete or "").split(","))
        t, v1 = parties["t"], parties["v1"]
    except (ValueError, KeyError):
        return False
    if abs(time.time() - int(t)) > 300:
        return False
    attendu = hmac.new(SECRET, f"{t}.".encode() + brut, hashlib.sha256).hexdigest()
    return hmac.compare_digest(v1, attendu)

@app.post("/toloba/webhook")
def webhook():
    brut = request.get_data()  # le corps brut, avant tout décodage
    if not signature_valable(request.headers.get("Toloba-Signature"), brut):
        return "", 401
    e = json.loads(brut)
    # Mettez le travail en file (Celery, RQ...) et répondez tout de suite.
    return "", 204
```

## 8. Scénarios d'intégration

Les exemples utilisent ces deux petites aides, à recopier une fois.

**Node.js (18 ou plus récent)**

```js
const API = 'https://api.lobinayo.com/api/tts';
const CLE = process.env.TOLOBA_API_KEY;

async function toloba(chemin, { methode = 'GET', corps, type, brut } = {}) {
  for (let essai = 0; ; essai += 1) {
    const r = await fetch(API + chemin, {
      method: methode,
      headers: {
        Authorization: `Bearer ${CLE}`,
        ...(corps !== undefined ? { 'Content-Type': type || 'application/json' } : {}),
      },
      body: corps === undefined ? undefined : type ? corps : JSON.stringify(corps),
    });
    if (r.ok) return brut ? r : r.json();
    const e = await r.json().catch(() => ({}));
    if ([429, 500, 502, 503].includes(r.status) && essai < 3) {
      const attente = Number(r.headers.get('RateLimit-Reset')) || 2 ** (essai + 1);
      await new Promise((ok) => setTimeout(ok, Math.min(attente, 60) * 1000));
      continue;
    }
    const err = new Error(e.error || `Erreur ${r.status}`);
    err.status = r.status;
    err.code = e.details?.code;
    throw err;
  }
}

const pause = (ms) => new Promise((ok) => setTimeout(ok, ms));
```

**Python 3**

```python
import os, time, requests

API = "https://api.lobinayo.com/api/tts"
CLE = os.environ["TOLOBA_API_KEY"]

def toloba(chemin, methode="GET", corps=None, donnees=None, type_contenu=None, brut=False):
    for essai in range(4):
        entetes = {"Authorization": f"Bearer {CLE}"}
        if type_contenu:
            entetes["Content-Type"] = type_contenu
        r = requests.request(methode, API + chemin, json=corps, data=donnees, headers=entetes, timeout=120)
        if r.ok:
            return r if brut else r.json()
        if r.status_code in (429, 500, 502, 503) and essai < 3:
            time.sleep(min(int(r.headers.get("RateLimit-Reset") or 2 ** (essai + 1)), 60))
            continue
        e = r.json() if r.headers.get("content-type", "").startswith("application/json") else {}
        raise RuntimeError(f"{r.status_code} {(e.get('details') or {}).get('code', '')} {e.get('error', '')}")
```

### 8.1 Une annonce, un message de répondeur, une publicité radio

Le cas de base : un texte, une voix, un MP3.

```js
async function fairedire(texte, { langue = 'lingala', voix = 'animatrice', emotion = 'enthousiasme' } = {}) {
  let g = await toloba('/generations', { methode: 'POST', corps: { langue, voix, emotion, texte } });
  while (g.statut === 'EN_ATTENTE' || g.statut === 'EN_COURS') {
    // Attendre selon l'estimation, entre 3 et 30 secondes.
    const s = g.resteSecondes ?? g.attenteSecondes ?? 5;
    await pause(Math.min(Math.max(s / 2, 3), 30) * 1000);
    g = await toloba(`/generations/${g.id}`);
  }
  if (g.statut === 'ECHOUEE') throw new Error(g.erreur);
  const mp3 = await toloba(`/generations/${g.id}/audio`, { brut: true });
  return Buffer.from(await mp3.arrayBuffer()); // à enregistrer chez vous
}
```

```python
def faire_dire(texte, langue="lingala", voix="animatrice", emotion="enthousiasme"):
    g = toloba("/generations", "POST", {"langue": langue, "voix": voix, "emotion": emotion, "texte": texte})
    while g["statut"] in ("EN_ATTENTE", "EN_COURS"):
        s = g.get("resteSecondes") or g.get("attenteSecondes") or 5
        time.sleep(min(max(s / 2, 3), 30))
        g = toloba(f"/generations/{g['id']}")
    if g["statut"] == "ECHOUEE":
        raise RuntimeError(g["erreur"])
    return toloba(f"/generations/{g['id']}/audio", brut=True).content
```

Avec un webhook (7.9), la boucle d'attente disparaît : envoyez la demande, gardez l'`id`, et téléchargez le MP3 quand l'événement `generation.prete` arrive avec cet `id`.

Une voix de quelques phrases est prête en quelques secondes à une minute quand la machine est allumée. Si `machine` vaut `false` dans `GET /moi`, la machine démarre à la demande et la première voix peut prendre quelques minutes de plus : prévoyez un délai d'attente large (10 minutes) plutôt qu'un échec rapide.

### 8.2 Partir d'un texte français : le même message dans les 4 langues

Le cas des campagnes de sensibilisation, des notices et des messages de masse.

```js
const LANGUES = ['lingala', 'kiswahili', 'kikongo', 'tshiluba'];

async function campagne(texteFr, voix = 'presentatrice') {
  const resultats = {};
  for (const langue of LANGUES) {
    const t = (await toloba('/traduire', { methode: 'POST', corps: { de: 'francais', vers: langue, texte: texteFr } })).data;
    let texteVoix;
    if (langue === 'lingala') {
      texteVoix = (await toloba('/tons', { methode: 'POST', corps: { langue, texte: t.traduction, sens: texteFr } })).data.texteVoix || undefined;
    }
    const g = await toloba('/generations', { methode: 'POST', corps: { langue, voix, texte: t.traduction, texteVoix } });
    resultats[langue] = { traduction: t.traduction, confiance: t.confiance, id: g.id };
  }
  return resultats; // suivez ensuite chaque id comme en 8.1
}
```

Avant une diffusion publique, faites relire les traductions dont la `confiance` n'est pas `haute`. Si vous corrigez une traduction, envoyez la correction par `POST /ameliorations` : tout le monde en profite.

### 8.3 Un chatbot WhatsApp, Messenger, Telegram ou sur votre site

Votre serveur reçoit le message du client, demande la réponse à Toloba, et renvoie le texte. Vous gardez l'historique en français.

```js
const CONSIGNES = `Tu réponds pour la pharmacie Bosangani, avenue Kasa-Vubu, Kinshasa.
Ouvert du lundi au samedi, de 8 h à 20 h. Livraison dans Kalamu et Lingwala.
Ne donne aucun conseil médical : oriente vers le pharmacien au 0800 000 000.`;

const conversations = new Map(); // à remplacer par votre base de données

async function surMessage(idClient, langue, message) {
  const historique = conversations.get(idClient) || [];
  const { data } = await toloba('/repondre', {
    methode: 'POST',
    corps: { langue, message, consignes: CONSIGNES, historique: historique.slice(-10) },
  });
  historique.push({ role: 'client', texte: data.messageFr.slice(0, 800) }, { role: 'assistant', texte: data.reponseFr.slice(0, 800) });
  conversations.set(idClient, historique.slice(-10));
  return data.reponse; // à envoyer au client
}
```

Connaître la langue du client : demandez-la dans le premier message (« Lingala, kiswahili, kikongo, tshiluba, français ? »), ou déduisez-la du numéro choisi, et gardez-la avec la conversation.

Écrivez des consignes factuelles : ce que l'assistant doit savoir et ce qu'il doit refuser. Tout ce qui n'y est pas, il dira ne pas le savoir.

### 8.4 Un assistant qui répond à voix haute

Ajoutez `voix` : la réponse est écrite, puis mise en voix.

```js
const { data } = await toloba('/repondre', {
  methode: 'POST',
  corps: { langue: 'kiswahili', message, consignes: CONSIGNES, historique, voix: 'conseillere' },
});
// data.reponse : le texte, à afficher tout de suite
// data.generation.id : la voix, à suivre comme en 8.1 puis à envoyer en note vocale
```

Envoyez d'abord le texte, puis la note vocale quand elle est prête : le client n'attend pas.

### 8.5 Un serveur vocal interactif (SVI) ou un centre d'appels

Les messages d'un serveur vocal changent peu. Fabriquez-les **une fois**, gardez les MP3 chez vous, et ne payez plus à chaque appel.

```js
const MENU = {
  accueil: 'Bonjour et bienvenue à la Banque de Kinshasa.',
  choix: 'Pour connaître le solde de votre compte, tapez un. Pour parler à un conseiller, tapez deux.',
  attente: 'Merci de patienter, un conseiller va vous répondre.',
};

for (const langue of ['lingala', 'kiswahili', 'kikongo', 'tshiluba', 'francais']) {
  for (const [nom, texteFr] of Object.entries(MENU)) {
    const texte = langue === 'francais' ? texteFr
      : (await toloba('/traduire', { methode: 'POST', corps: { de: 'francais', vers: langue, texte: texteFr } })).data.traduction;
    // Faites relire chaque texte avant la mise en service, puis :
    const mp3 = await fairedire(texte, { langue, voix: 'conseillere', emotion: 'neutre' });
    await fs.promises.writeFile(`svi/${langue}/${nom}.mp3`, mp3);
  }
}
```

Pour un standard téléphonique, convertissez ensuite en 8 kHz mono, le format des lignes : `ffmpeg -i accueil.mp3 -ar 8000 -ac 1 accueil.wav`.

Pour les messages personnalisés (« votre solde est de ... »), découpez : les parties fixes sont fabriquées une fois, seule la partie variable est demandée à chaque fois, et les nombres s'écrivent en toutes lettres.

### 8.6 Transcrire les notes vocales de vos clients

Un client envoie une note vocale en lingala : vous obtenez le texte, sa traduction en français pour votre équipe, et une réponse dans sa langue.

```js
import { execFileSync } from 'node:child_process';

function dureeDe(fichier) {
  return Math.ceil(Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', fichier]).toString()));
}

async function transcrire(fichier, langue = 'lingala') {
  const octets = await fs.promises.readFile(fichier);
  const { data } = await toloba(`/transcriptions?langue=${langue}&duree=${dureeDe(fichier)}`, {
    methode: 'POST', corps: octets, type: 'audio/ogg',
  });
  for (let i = 0; i < 120; i += 1) {
    await pause(5000);
    const t = (await toloba('/transcriptions')).data.find((x) => x.id === data.id);
    if (t?.statut === 'ECHOUEE') throw new Error(t.erreur);
    // Attendre la version relue, sans dépasser 2 minutes après le mot à mot.
    if (t?.statut === 'PRETE' && (t.texteCorrige || Date.now() - Date.parse(t.termineLe) > 120000)) {
      return t.texteCorrige || t.texte;
    }
  }
  throw new Error('Transcription trop longue');
}

const texte = await transcrire('note.ogg', 'lingala');
const pourLEquipe = (await toloba('/traduire', { methode: 'POST', corps: { de: 'lingala', vers: 'francais', texte: texte.slice(0, 2000) } })).data.traduction;
```

Donnez la durée exacte : si vous l'annoncez trop courte, la fin n'est pas transcrite ; trop longue, le surplus vous est rendu.

### 8.7 Traduire un document Word ou PDF

```js
async function traduireDocument(fichier, vers = 'lingala') {
  const type = fichier.endsWith('.pdf') ? 'application/pdf'
    : fichier.endsWith('.txt') ? 'text/plain'
    : 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
  const { data } = await toloba('/document/lire', { methode: 'POST', corps: await fs.promises.readFile(fichier), type });

  const traduits = [];
  for (const p of data.paragraphes) {
    // 2 000 caractères au plus par traduction : couper les longs paragraphes aux fins de phrase.
    const morceaux = p.length <= 2000 ? [p] : p.match(/[^.!?]+[.!?]*\s*/g).reduce((m, ph) => {
      if ((m.at(-1) || '').length + ph.length > 2000) m.push('');
      m[m.length - 1] = (m.at(-1) || '') + ph;
      return m;
    }, ['']);
    const sorties = [];
    for (const m of morceaux) {
      if (m.trim()) sorties.push((await toloba('/traduire', { methode: 'POST', corps: { de: 'francais', vers, texte: m.trim() } })).data.traduction);
    }
    traduits.push(sorties.join(' '));
  }

  const docx = await toloba('/document/docx', { methode: 'POST', corps: { titre: fichier, paragraphes: traduits }, brut: true });
  await fs.promises.writeFile(fichier.replace(/\.\w+$/, `.${vers}.docx`), Buffer.from(await docx.arrayBuffer()));
}
```

Un document de 20 000 caractères coûte 20 000 caractères et passe en quelques minutes. Pour le retrouver dans le studio, enregistrez-le par `POST /documents`.

### 8.8 Écrire une annonce à partir d'une idée

Pour les commerçants, les associations, les radios communautaires : une description suffit.

```js
const { data } = await toloba('/rediger', {
  methode: 'POST',
  corps: { langue: 'tshiluba', longueur: 'court', demande: "Ouverture d'un salon de coiffure à Kananga, quartier Malandji, le samedi 15 février. Tresses et défrisage, 5 000 francs." },
});
// Faites relire data.texte (et data.texteFr), puis :
await fairedire(data.texte, { langue: 'tshiluba', voix: 'animatrice', emotion: 'joie' });
```

### 8.9 Produire en volume (livres audio, cours, catalogues)

- Découpez les longs textes en morceaux de 5 000 caractères au plus, aux fins de phrase ou de paragraphe.
- Gardez **au plus 20 demandes en attente** : envoyez-en 20, puis une nouvelle à chaque voix terminée. Au-delà, l'API répond 429.
- Restez sous 300 voix par heure, et lisez `RateLimit-Remaining`.
- Vérifiez le solde avant un gros lot (`GET /moi`, `compte.disponible`) : un lot interrompu par un 402 reste propre (chaque voix refusée n'a rien coûté), mais il faudra le reprendre.
- Recollez les MP3 dans l'ordre avec ffmpeg : `ffmpeg -f concat -safe 0 -i liste.txt -c copy livre.mp3`.

```js
async function lot(textes, options) {
  const enCours = new Set();
  const fichiers = new Array(textes.length);
  let i = 0;
  while (i < textes.length || enCours.size) {
    while (i < textes.length && enCours.size < 20) {
      const rang = i++;
      const p = fairedire(textes[rang], options).then((mp3) => { fichiers[rang] = mp3; }).finally(() => enCours.delete(p));
      enCours.add(p);
    }
    await Promise.race(enCours);
  }
  return fichiers;
}
```

### 8.10 Surveiller le solde

```js
const { compte } = await toloba('/moi');
if (compte.disponible < 20000) alerter(`Toloba : il reste ${compte.disponible} caractères.`);
if (compte.periodeFin && Date.parse(compte.periodeFin) - Date.now() < 3 * 86400000) alerter('Toloba : la formule se termine dans moins de 3 jours.');
```

Les recharges et les renouvellements se font dans le studio, par mobile money ou par carte.

### 8.11 Un agent IA (MCP)

Toloba existe en serveur MCP pour Claude Desktop, Claude Code ou votre propre agent : il traduit, répond, fait parler et télécharge les MP3, avec la même clé. Fichier et mode d'emploi : <https://toloba.lobinayo.com/mcp/toloba-mcp.mjs> et <https://toloba.lobinayo.com/mcp/LISEZMOI.md>.

```bash
claude mcp add toloba -e TOLOBA_API_KEY=tlb_VOTRE_CLE -- node /chemin/vers/toloba-mcp.mjs
```

## 9. Bonnes pratiques

- **Écrivez pour l'oreille.** Nombres en lettres, sigles épelés comme on les dit, phrases courtes. Passez par `POST /corriger` pour les textes saisis à la main.
- **Choisissez la voix selon l'usage** : `conseillere` pour un service client, `presentateur` pour l'information, `animatrice` pour la publicité, `conteuse` pour un récit.
- **Gardez vos fichiers.** Les MP3 disparaissent après 30 jours ; un message fabriqué une fois n'a pas à être refait.
- **Préférez le webhook au suivi en boucle.** Sans webhook, interrogez une voix toutes les 3 à 30 secondes selon `attenteSecondes`, pas en boucle serrée.
- **Faites relire ce qui sera diffusé.** La traduction automatique des langues nationales progresse, mais une affiche ou une campagne radio mérite un locuteur. La `confiance` vous dit où regarder.
- **Respectez les personnes.** N'utilisez pas Toloba pour vous faire passer pour une banque, un opérateur, l'État ou une personne réelle, ni pour demander un code ou de l'argent. Les voix clonées ne servent qu'à la personne qui a prêté sa voix.

## 10. Questions fréquentes

**Peut-on appeler l'API depuis une application mobile ?** Pas directement : la clé y serait lisible. Passez par votre serveur.

**Y a-t-il un environnement de test ?** Non : utilisez l'essai dans le studio pour juger la qualité, puis de petits textes avec votre clé. Une demande refusée ou échouée ne coûte rien.

**Toloba prévient-il quand une voix est prête ?** Oui, par webhook (7.9) : un message signé arrive sur votre serveur dès qu'une voix ou une transcription est prête, ou a échoué.

**Quelle langue pour le kikongo ?** Le kikongo ya leta (kituba), la langue nationale parlée au Kongo-Central, au Kwilu et au Kwango. L'identifiant est `kikongo`.

**Où sont traitées les données ?** Les voix et les transcriptions sont fabriquées sur les machines de Lobinayo. La traduction, la rédaction et le chatbot s'appuient aussi sur des modèles de langue, dont certains sont hébergés par des prestataires : n'y envoyez ni mot de passe, ni numéro de carte, ni donnée médicale nominative. Les enregistrements envoyés à la transcription sont effacés dès que le texte est rendu ; les MP3 sont effacés après 30 jours ; Toloba ne garde pas les conversations des chatbots.

**Une facture, un contrat, un volume sur mesure ?** contact@idolo.com.
