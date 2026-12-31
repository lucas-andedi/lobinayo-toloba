// LA VITRINE DE TOLOBA TTS : les donnees de la page d'accueil (usages, voix, emotions, formules).
//
// Les extraits sonores sont dans public/tts/ : ils ont ete produits par nos propres modeles
// (corpus/tts : catalogue des personnages, profils d'emotion, demonstrations par metier).
// Les textes des demonstrations viennent des conversations professionnelles de Toloba,
// relues avant publication.

export const LANGUES_TTS = [
  { cle: 'lingala', nom: 'Lingala' },
  { cle: 'kiswahili', nom: 'Kiswahili' },
  { cle: 'kikongo', nom: 'Kikongo ya leta' },
  { cle: 'tshiluba', nom: 'Tshiluba' },
  { cle: 'francais', nom: 'Français' },
];
export const NOM_LANGUE_TTS = Object.fromEntries(LANGUES_TTS.map((l) => [l.cle, l.nom]));

export const VOIX_TTS = [
  { groupe: 'Adultes', voix: [['jeune-femme', 'Jeune femme'], ['jeune-homme', 'Jeune homme'], ['vieille-femme', 'Femme âgée'], ['vieil-homme', 'Homme âgé']] },
  { groupe: 'Enfants et adolescents', voix: [['fillette', 'Fillette'], ['garconnet', 'Petit garçon'], ['adolescente', 'Adolescente'], ['adolescent', 'Adolescent']] },
  { groupe: 'Publicité', voix: [['animatrice', 'Animatrice'], ['animateur', 'Animateur'], ['voix-grave', 'Voix grave']] },
  { groupe: 'Service client', voix: [['conseillere', 'Conseillère'], ['conseiller', 'Conseiller']] },
  { groupe: 'Journal et formation', voix: [['presentatrice', 'Présentatrice'], ['presentateur', 'Présentateur']] },
  { groupe: 'Récit', voix: [['conteuse', 'Conteuse'], ['conteur', 'Conteur'], ['murmure', 'Voix chuchotée']] },
];
export const NOM_VOIX_TTS = Object.fromEntries(VOIX_TTS.flatMap((g) => g.voix));

// Ce que lit chaque voix de la galerie, par langue.
export const PHRASES_GALERIE = {
  lingala: ['Koko alobaka lingala malamu.', 'Pesa ngai buku na yo.'],
  kiswahili: ['Mseremala ana nyundo mbili.', 'Tulivua dagaa, tukauzisha sokoni.'],
  kikongo: ['Ekra ya telefone me pasuka.', 'Masuwa me kuma na Matadi.'],
  tshiluba: ['Makumi abidi ne itanu.', 'Kapinga udi uyukila nende.'],
  francais: ['Bonjour, et bienvenue sur Toloba. Votre message sera prêt dans quelques secondes.', 'Pour protéger votre famille du paludisme, dormez chaque nuit sous une moustiquaire imprégnée.', 'Il était une fois, au bord du fleuve, un vieux pêcheur qui parlait aux oiseaux.'],
};

export const EMOTIONS_TTS = [
  ['neutre', 'Neutre'], ['joie', 'Joyeux'], ['enthousiasme', 'Enthousiaste'], ['tendresse', 'Tendre'],
  ['surprise', 'Surpris'], ['tristesse', 'Triste'], ['peur', 'Inquiet'], ['colere', 'En colère'],
];
// Une phrase du cours par emotion : le sens porte l'emotion (corpus/tts/omni/emotions_vitrine.py).
export const PHRASES_EMOTIONS = {
  neutre: ['Mosoni azali kotonga elamba na ntonga.', 'Le tailleur coud un habit avec une aiguille.'],
  joie: ['Nazali na esengo mingi!', 'Je suis très heureux !'],
  enthousiasme: ['Plamedi, yaka kobina!', 'Plamedi, viens danser !'],
  tendresse: ['Obanga te, okolonga!', 'N’aie pas peur, tu vas réussir !'],
  surprise: ['Ezéchiel! Bolongi lisano?', 'Ezéchiel ! Vous avez gagné le match ?'],
  tristesse: ['Mwana na ngai abungi.', 'Mon enfant s’est perdu.'],
  peur: ['Nazali kobanga nyoka!', 'J’ai peur des serpents !'],
  colere: ['Christian, okosi ngai!', 'Christian, tu m’as menti !'],
};

/** Les metiers, avec un extrait dans la voix et l'emotion qu'ils choisiraient. */
export const USAGES = [
  {
    scene: { decor: 'rue', moment: 'matin', paysage: 'immeubles', personnages: [{ nom: 'Grâce', age: 'adulte', genre: 'f', tenue: 'pagne', peau: 'cacao', coiffure: 'foulard', pose: 'parle', regard: 'face', tient: 'telephone' }], objets: [] },
    bulle: 'Mbote! Mpo na crédit, fina moko.',
    cle: 'telecoms', icone: 'Phone', titre: 'Opérateurs télécoms',
    pour: 'Serveurs vocaux, messages d’attente, alertes de forfait.',
    detail: 'Un serveur vocal qui accueille chaque abonné dans sa langue, sans studio d’enregistrement à chaque changement d’offre.',
    langue: 'lingala', voix: 'conseillere', emotion: 'neutre',
    texte: 'Mbote! Mpo na kosomba crédit, fina moko. Mpo na internet, fina mibale. Mpo na kosolola na mosali, fina misato.',
    fr: 'Bonjour ! Pour acheter du crédit, tapez 1. Pour internet, tapez 2. Pour parler à un conseiller, tapez 3.',
  },
  {
    scene: { decor: 'bureau', moment: 'midi', paysage: 'aucun', personnages: [{ nom: 'Lukeni', age: 'adulte', genre: 'm', tenue: 'costume', peau: 'ebene', coiffure: 'ras', pose: 'parle' }, { nom: 'Mama Nzuzi', age: 'aine', genre: 'f', tenue: 'pagne', peau: 'brun', coiffure: 'foulard', pose: 'ecoute' }], objets: [] },
    bulle: 'Mbote, tata. Nge ke zola inki?',
    cle: 'banque', icone: 'Landmark', titre: 'Banques, microfinance, mobile money',
    pour: 'Guichets vocaux, confirmations de transfert, conseils contre la fraude.',
    detail: 'Le client qui lit mal le français comprend enfin ce qu’on lui demande, et ce qu’il ne doit jamais communiquer.',
    langue: 'kikongo', voix: 'conseiller', emotion: 'neutre',
    texte: 'Mbote, tata. Nge ke zola inki? Monisa mono kalati ya identite na nge.',
    fr: 'Bonjour, monsieur. Que voulez-vous ? Montrez-moi votre carte d’identité.',
  },
  {
    scene: { decor: 'centre-de-sante', moment: 'matin', paysage: 'collines-lac', personnages: [{ nom: 'Neema', age: 'adulte', genre: 'f', tenue: 'blouse', peau: 'cannelle', coiffure: 'chignon', pose: 'parle' }, { nom: 'Mama Furaha', age: 'adulte', genre: 'f', tenue: 'pagne', peau: 'cacao', coiffure: 'foulard', pose: 'ecoute', tient: 'moustiquaire' }], objets: [] },
    bulle: 'Mulale cini ya candarua...',
    cle: 'sante', icone: 'HeartPulse', titre: 'Santé publique',
    pour: 'Prévention du paludisme, vaccination, rappels de rendez-vous.',
    detail: 'Le même conseil, dit avec douceur dans les quatre langues, diffusé par la radio, le téléphone ou un haut-parleur.',
    langue: 'kiswahili', voix: 'presentatrice', emotion: 'tendresse',
    texte: 'Mulale cini ya candarua yenye dawa kila usiku, hasa watoto na wajawazito.',
    fr: 'Dormez sous une moustiquaire imprégnée chaque nuit, surtout les enfants et les femmes enceintes.',
  },
  {
    scene: { decor: 'arret-bus', moment: 'matin', paysage: 'fleuve', personnages: [{ nom: 'Makiese', age: 'adulte', genre: 'm', tenue: 'tshirt', peau: 'brun', coiffure: 'casquette', pose: 'montre' }, { nom: 'Mama Lusamba', age: 'adulte', genre: 'f', tenue: 'pagne', peau: 'ebene', coiffure: 'foulard', pose: 'ecoute', tient: 'bidon' }], objets: [] },
    bulle: 'Vanda na ndonga!',
    cle: 'humanitaire', icone: 'HandHeart', titre: 'ONG et aide humanitaire',
    pour: 'Annonces de distribution, consignes dans les sites, sensibilisation.',
    detail: 'Des consignes claires, prêtes en quelques minutes quand la situation change, sans attendre un traducteur sur place.',
    langue: 'kikongo', voix: 'presentateur', emotion: 'neutre',
    texte: 'Mbote, mama. Vanda na ndonga! Zina na nge kele na liste.',
    fr: 'Bonjour, madame. Faites la queue ! Votre nom est sur la liste.',
  },
  {
    scene: { decor: 'bureau', moment: 'matin', paysage: 'aucun', personnages: [{ nom: 'Ngalula', age: 'adulte', genre: 'f', tenue: 'chemise', peau: 'cannelle', coiffure: 'tresses', pose: 'parle' }, { nom: 'Tatu Kabeya', age: 'aine', genre: 'm', tenue: 'boubou', peau: 'ebene', coiffure: 'gris', pose: 'ecoute' }], objets: [] },
    bulle: 'Moyo, tatu. Udi musue cinyi?',
    cle: 'administration', icone: 'Building2', titre: 'Administrations et communes',
    pour: 'État civil, recensement, annonces officielles.',
    detail: 'Les guichets et les campagnes publiques parlent la langue des habitants, partout dans le pays.',
    langue: 'tshiluba', voix: 'conseillere', emotion: 'neutre',
    texte: 'Moyo, tatu. Udi musue cinyi? Dina diende nganyi?',
    fr: 'Bonjour, monsieur. Que voulez-vous ? Quel est son nom ?',
  },
  {
    scene: { decor: 'salle-de-classe', moment: 'matin', paysage: 'aucun', personnages: [{ nom: 'Mwalimu Aline', age: 'adulte', genre: 'f', tenue: 'robe', peau: 'brun', coiffure: 'chignon', pose: 'montre' }, { nom: 'Amisi', age: 'enfant', genre: 'm', tenue: 'uniforme', peau: 'cacao', coiffure: 'ras', pose: 'ecoute' }], objets: [] },
    bulle: 'Amisi ni mwanafunzi mzuri...',
    cle: 'ecole', icone: 'GraduationCap', titre: 'Écoles et enseignants',
    pour: 'Leçons audio, messages aux parents, révisions à la maison.',
    detail: 'L’enseignant écrit, la voix lit : chaque élève réécoute la leçon autant qu’il le faut.',
    langue: 'kiswahili', voix: 'jeune-femme', emotion: 'neutre',
    texte: 'Amisi ni mwanafunzi mzuri, lakini katika hesabu, hana alama nyingi.',
    fr: 'Amisi est un bon élève, mais en calcul, il n’a pas de bonnes notes.',
  },
  {
    scene: { decor: 'salon', moment: 'soir', paysage: 'aucun', personnages: [{ nom: 'Patrick', age: 'adulte', genre: 'm', tenue: 'chemise', peau: 'brun', coiffure: 'courts', pose: 'parle' }, { nom: 'Mama Bolumbu', age: 'aine', genre: 'f', tenue: 'pagne', peau: 'cacao', coiffure: 'foulard', pose: 'rit' }], objets: ['radio'] },
    bulle: 'Mbote, mama! Nazali mopanzi sango.',
    cle: 'radio', icone: 'Radio', titre: 'Radios, télévisions, médias',
    pour: 'Flashs d’information, jingles, doublage, podcasts.',
    detail: 'Un flash dans une langue de plus, sans mobiliser un présentateur, et une voix toujours égale d’un jour à l’autre.',
    langue: 'lingala', voix: 'presentateur', emotion: 'enthousiasme',
    texte: 'Mbote, mama! Nazali mopanzi sango ya radio. Tokoki kosolola mwa moke?',
    fr: 'Bonjour, madame ! Je suis journaliste à la radio. On peut parler un peu ?',
  },
  {
    scene: { decor: 'marche', moment: 'midi', paysage: 'collines-lac', personnages: [{ nom: 'Mama Zawadi', age: 'adulte', genre: 'f', tenue: 'pagne', peau: 'ebene', coiffure: 'foulard', pose: 'montre' }, { nom: 'Bahati', age: 'ado', genre: 'm', tenue: 'tshirt', peau: 'cannelle', coiffure: 'courts', pose: 'ecoute' }], objets: ['poisson', 'bassine'] },
    bulle: 'Karibu sana, mama!',
    cle: 'commerce', icone: 'Store', titre: 'Commerçants et créateurs',
    pour: 'Spots publicitaires, vidéos TikTok et YouTube, statuts WhatsApp.',
    detail: 'Une annonce vivante pour le marché ou les réseaux, avec la voix et l’émotion qui vendent.',
    langue: 'kiswahili', voix: 'animatrice', emotion: 'enthousiasme',
    texte: 'Karibu sana, mama! Bei ni rahisi sana.',
    fr: 'Soyez la bienvenue, maman ! Le prix est très bas.',
  },
  {
    scene: { decor: 'parcelle', moment: 'soir', paysage: 'terre-rouge', personnages: [{ nom: 'Kaku Mutombo', age: 'aine', genre: 'm', tenue: 'boubou', peau: 'ebene', coiffure: 'gris', pose: 'parle' }, { nom: 'Ngalula', age: 'enfant', genre: 'f', tenue: 'robe', peau: 'cacao', coiffure: 'nattes', pose: 'ecoute' }], objets: ['savon', 'seau'] },
    bulle: 'Nuowe bianza ne mayi...',
    cle: 'accessibilite', icone: 'Ear', titre: 'Pour ceux qui ne lisent pas',
    pour: 'Personnes non scolarisées, malvoyantes, âgées.',
    detail: 'Une affiche, une notice, une consigne de sécurité deviennent un message qu’on écoute.',
    langue: 'tshiluba', voix: 'vieil-homme', emotion: 'tendresse',
    texte: 'Nuowe bianza ne mayi ne nsabanga kumpala kua kudia ne kunyima kua kuya ku nkumba.',
    fr: 'Lavez-vous les mains avec de l’eau et du savon avant de manger et après les toilettes.',
  },
  {
    scene: { decor: 'bureau', moment: 'nuit', paysage: 'aucun', personnages: [{ nom: 'Héritier', age: 'adulte', genre: 'm', tenue: 'tshirt', peau: 'brun', coiffure: 'afro', pose: 'ecrit' }], objets: [] },
    bulle: 'Usiogope, tutakusaidia.',
    cle: 'developpeurs', icone: 'Code2', titre: 'Développeurs et startups',
    pour: 'Applications, assistants vocaux, standards automatiques.',
    detail: 'Une API simple : vous envoyez le texte, vous recevez un MP3. Facturation au caractère, sans engagement.',
    lien: '#api',
    // L'accueil d'un assistant ou d'un standard automatique (phrase du cours), voix du service client.
    langue: 'kiswahili', voix: 'conseillere', emotion: 'tendresse',
    texte: 'Usiogope, tutakusaidia.',
    fr: 'N’ayez pas peur, nous allons vous aider.',
  },
];

// Les formules, telles que l'API les facture (lobinayo-backend/src/config/offres-tts.js).
export const ESSAI = { caracteres: 2000 };
// La recharge n'est pas une formule : un complement pour les abonnes, affiche sous les cartes.
export const RECHARGE = { prix: '10 $', caracteres: '20 000', minutes: 20 };
export const FORMULES_VITRINE = [
  {
    nom: 'Essai', prix: 'Gratuit', detail: '2 000 caractères, environ 2 minutes', accroche: 'Pour découvrir les voix',
    points: ['À utiliser comme vous voulez', 'Les 4 langues et le français, les 18 voix, les 8 émotions', 'Sans carte ni engagement'],
  },
  {
    nom: 'Créateur', prix: '10 $', periode: '30 jours', detail: '30 000 caractères, environ 30 minutes', accroche: 'Pour les créateurs et les petites structures',
    plus: 'Tout l’essai, et :',
    points: ['Usage commercial', 'Jusqu’à 3 voix clonées', 'Téléchargement MP3, historique'],
  },
  {
    nom: 'Pro', prix: '50 $', periode: '30 jours', detail: '180 000 caractères, environ 3 heures', phare: true, accroche: 'Pour intégrer Toloba à vos services',
    plus: 'Tout Créateur, et :',
    points: ['Accès par API, clé personnelle', 'API chatbot : traduction et réponses dans les 4 langues', 'Jusqu’à 10 voix clonées', 'Les achats se cumulent'],
  },
  {
    nom: 'Entreprise', prix: 'Sur devis', detail: 'Pour les opérateurs, banques, ministères et grandes ONG', entreprise: true,
    accroche: 'Toloba à l’échelle de votre organisation : tout ce que comprend Pro, et un accompagnement sur mesure.',
    points: [
      'Volumes de caractères à la mesure de votre trafic',
      'Chatbot en langues nationales sur WhatsApp, votre site ou votre serveur vocal',
      'Vocabulaire de votre métier ajouté au traducteur',
      'Voix de marque créée pour vous, voix clonées en nombre',
      'Plusieurs comptes et clés d’API pour vos équipes',
      'Intégration accompagnée par nos ingénieurs',
      'Facture, bon de commande, paiement par virement',
      'Assistance prioritaire',
    ],
  },
];

/** Le service commercial : un simple courriel. */
export const CONTACT_COMMERCIAL = 'mailto:contact@idolo.com?subject=' + encodeURIComponent('Toloba TTS : offre Entreprise')
  + '&body=' + encodeURIComponent('Bonjour,\n\nNous souhaitons en savoir plus sur l’offre Entreprise de Toloba TTS.\n\nOrganisation :\nUsage prévu (serveur vocal, chatbot, campagne...) :\nLangues :\nVolume estimé par mois :\nTéléphone :\n\nMerci.');
