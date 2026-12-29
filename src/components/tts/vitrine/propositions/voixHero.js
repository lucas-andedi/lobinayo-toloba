// Les voix des trois sections vivantes de l'accueil, chacune avec des exemples de SA situation.
// Phrases reprises des cours (deja relues), sauf le francais. Sons : public/tts/hero/<section>-<langue>.mp3,
// generes par corpus/tts/omni/vitrine_reprise.py (LISTE=sorties/hero-sons.json).
const src = (section, langue) => `/tts/hero/${section}-${langue}.mp3`;

/** La carte : on part d'une ville, on parle de chez soi. */
export const VOIX_CARTE = [
  { langue: 'lingala', nom: 'Lingala', voix: 'Jeune femme', vox: 'jeune-femme', emotion: 'neutre', src: src('carte', 'lingala'),
    texte: 'Nafandi na Bandal. Kinshasa eleki Mbandaka na bonene.', fr: 'J’habite à Bandal. Kinshasa est plus grande que Mbandaka.' },
  { langue: 'kiswahili', nom: 'Kiswahili', voix: 'Animatrice', vox: 'animatrice', emotion: 'joie', src: src('carte', 'kiswahili'),
    texte: 'Karibu Goma! Unasema Kiswahili?', fr: 'Bienvenue à Goma ! Tu parles swahili ?' },
  { langue: 'kikongo', nom: 'Kikongo ya leta', voix: 'Animateur', vox: 'animateur', emotion: 'enthousiasme', src: src('carte', 'kikongo'),
    texte: 'Matadi! Matadi! Beno kwisa! Masuwa me kuma na Matadi.', fr: 'Matadi ! Matadi ! Venez ! Le bateau est arrivé à Matadi.' },
  { langue: 'tshiluba', nom: 'Tshiluba', voix: 'Homme âgé', vox: 'vieil-homme', emotion: 'neutre', src: src('carte', 'tshiluba'),
    texte: 'Tuetu tudi bena Kananga.', fr: 'Nous, nous sommes de Kananga.' },
  { langue: 'francais', nom: 'Français', voix: 'Présentatrice', vox: 'presentatrice', emotion: 'neutre', src: '/tts/hero/francais.mp3',
    texte: 'Bonjour, et bienvenue sur Toloba. Votre message sera prêt dans quelques secondes.', fr: null },
];

/** La radio : informations, meteo, annonces. */
export const VOIX_RADIO = [
  { langue: 'lingala', nom: 'Lingala', freq: '88.2', voix: 'Présentateur', vox: 'presentateur', emotion: 'neutre', src: src('radio', 'lingala'),
    texte: 'Nzela ebebi mingi na eleko ya mbula.', fr: 'La route est très abîmée à la saison des pluies.' },
  { langue: 'kiswahili', nom: 'Kiswahili', freq: '92.6', voix: 'Présentatrice', vox: 'presentatrice', emotion: 'neutre', src: src('radio', 'kiswahili'),
    texte: 'Mvua kubwa inanyesha usiku.', fr: 'Une grosse pluie tombe la nuit.' },
  { langue: 'kikongo', nom: 'Kikongo ya leta', freq: '96.4', voix: 'Présentateur', vox: 'presentateur', emotion: 'neutre', src: src('radio', 'kikongo'),
    texte: 'Nsangu ya mbote! Mwana mosi kele na bilo ya polisi.', fr: 'Bonne nouvelle ! Un enfant est au bureau de la police.' },
  { langue: 'tshiluba', nom: 'Tshiluba', freq: '101.8', voix: 'Présentatrice', vox: 'presentatrice', emotion: 'neutre', src: src('radio', 'tshiluba'),
    texte: 'Tudi mu cikondo cia mvula. Mvula nealoke malaba.', fr: 'Nous sommes en saison des pluies. Il pleuvra demain.' },
  { langue: 'francais', nom: 'Français', freq: '105.4', voix: 'Présentateur', vox: 'presentateur', emotion: 'neutre', src: src('radio', 'francais'),
    texte: 'Il est sept heures à Kinshasa. Voici les nouvelles du matin, dans votre langue.', fr: null },
];

/** La rue : le marche, le prix, le chemin. */
export const VOIX_RUE = [
  { langue: 'lingala', nom: 'Lingala', voix: 'Vendeuse', vox: 'jeune-femme', emotion: 'joie', src: src('rue', 'lingala'),
    texte: 'Malamu! Nakotekela yo masangu mpe?', fr: 'Très bien ! Je te vends du maïs aussi ?',
    perso: { nom: 'Mama Bolingo', age: 'adulte', genre: 'f', tenue: 'pagne', peau: 'ebene', coiffure: 'foulard', pose: 'parle', regard: 'droite' } },
  { langue: 'kiswahili', nom: 'Kiswahili', voix: 'Client', vox: 'jeune-homme', emotion: 'surprise', src: src('rue', 'kiswahili'),
    texte: 'Bei yake ni ngapi? Ni gali mno!', fr: 'Combien coûte-t-elle ? C’est trop cher !',
    perso: { nom: 'Baraka', age: 'adulte', genre: 'm', tenue: 'tshirt', peau: 'cannelle', coiffure: 'courts', pose: 'ecoute', regard: 'gauche' } },
  { langue: 'kikongo', nom: 'Kikongo ya leta', voix: 'Homme âgé', vox: 'vieil-homme', emotion: 'neutre', src: src('rue', 'kikongo'),
    texte: 'Nkama tanu? Ntalu me luta, mama! Katula mbongo fioti.', fr: 'Cinq cents ? C’est trop cher, maman ! Diminue le prix.',
    perso: { nom: 'Tata Nsimba', age: 'aine', genre: 'm', tenue: 'boubou', peau: 'brun', coiffure: 'gris', pose: 'parle', regard: 'droite' } },
  { langue: 'tshiluba', nom: 'Tshiluba', voix: 'Adolescente', vox: 'adolescente', emotion: 'neutre', src: src('rue', 'tshiluba'),
    texte: 'Cisalu cidi pabuipi. Ya kumpala too ne ku ekeleziya.', fr: 'Le marché est tout près. Va tout droit jusqu’à l’église.',
    perso: { nom: 'Ngalula', age: 'ado', genre: 'f', tenue: 'robe', peau: 'cacao', coiffure: 'tresses', pose: 'montre', regard: 'gauche' } },
];
