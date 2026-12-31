// Les voix des trois sections vivantes de l'accueil, chacune avec des exemples de SA situation.
// Phrases reprises des cours (deja relues), sauf le francais. Sons : public/tts/hero/<section>-<langue>.mp3,
// generes par corpus/tts/omni/vitrine_reprise.py (LISTE=sorties/hero-sons.json).
const src = (section, langue) => `/tts/hero/${section}-${langue}.mp3`;

/** La carte : on part d'une ville, on parle de chez soi. */
export const VOIX_CARTE = [
  { langue: 'lingala', nom: 'Lingala', voix: 'Jeune femme', vox: 'jeune-femme', emotion: 'neutre', src: src('carte', 'lingala'),
    texte: 'Nafandaka na quartier ya Kingasani.', fr: 'J’habite le quartier de Kingasani.' },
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

// D'autres phrases pour chaque voix, prises elles aussi dans les cours (relues) sauf le francais :
// on ne reentend pas la meme phrase en touchant deux fois. Sons : <section>-<langue>-2.mp3, -3.mp3.
const AUTRES = {
  carte: {
    lingala: [['Nafandi na Matete.', 'J’habite à Matete.'], ['Wenze ezali pembeni ya ndako na biso.', 'Le marché est à côté de chez nous.']],
    kiswahili: [['Ninatoka Kalemie, ninakaa Goma.', 'Je viens de Kalemie, j’habite à Goma.'], ['Karibu! Huyu ni mke wangu.', 'Bienvenue ! Voici ma femme.']],
    kikongo: [['Mono ke zinga na Matadi.', 'J’habite à Matadi.'], ['Mbote, nkaka! Dibuta na nge kele mbote?', 'Bonjour, grand-mère ! Ta famille va bien ?']],
    tshiluba: [['Diku dietu didi mu Kananga.', 'Notre famille est à Kananga.'], ['Kaku wetu udi mu musoko.', 'Notre grand-mère est au village.']],
    francais: [['Écrivez votre texte, choisissez une voix : Toloba le dit pour vous, dans la langue de vos clients.', null], ['Une annonce, un message vocal, une leçon : en lingala, en kiswahili, en kikongo, en tshiluba et en français.', null]],
  },
  radio: {
    lingala: [['Eleko ya mbula ebandi. Lobi mbula ekonoka.', 'La saison des pluies a commencé. Demain, il pleuvra.'], ['Ezali molunge mingi lelo. Mopepe ezali makasi.', 'Il fait très chaud aujourd’hui. Le vent souffle fort.']],
    kiswahili: [['Leo ni Jumatatu. Kesho ni Jumanne.', 'Aujourd’hui, c’est lundi. Demain, c’est mardi.'], ['Kesho tutasafiri. Barabara ni nzuri.', 'Demain, nous partirons en voyage. La route est belle.']],
    kikongo: [['Mbote, bana! Mvula yai ke mana nswalu.', 'Bonjour, les enfants ! Cette pluie va vite s’arrêter.'], ['Bubu kele lumingu. Ntangu kele makasi.', 'Aujourd’hui, c’est dimanche. Le soleil tape fort.']],
    tshiluba: [['Lelu tudi mu dimue. Balongi badi ku kalasa.', 'Aujourd’hui, c’est lundi. Les élèves sont en classe.'], ['Munganga udi wondopa babedi.', 'Le médecin soigne les malades.']],
    francais: [['La pluie est attendue cet après-midi sur Kinshasa. Prenez vos précautions sur la route.', null], ['Bonne nouvelle pour les élèves : les inscriptions restent ouvertes jusqu’à vendredi.', null]],
  },
  rue: {
    lingala: [['Ntalo ezali nkoto moko.', 'Le prix est de mille francs.'], ['Savoka ezali na zando lelo.', 'Il y a des avocats au marché aujourd’hui.']],
    kiswahili: [['Bei gani, kaka?', 'C’est combien, grand frère ?'], ['Ni gali sana! Nina dola mbili.', 'C’est trop cher ! J’ai deux dollars.']],
    kikongo: [['Ntalu ikwa, mama?', 'Ça coûte combien, maman ?'], ['Kulumusa ntalu, pardo! Mono kele ti mbongo nkama zole.', 'Baisse le prix, s’il te plaît ! J’ai deux cents francs.']],
    tshiluba: [['Ndi nsumba bibote bisatu.', 'J’achète trois bananes.'], ['Mmushinga mutekete !', 'C’est bon marché !']],
  },
};

for (const [section, liste] of [['carte', VOIX_CARTE], ['radio', VOIX_RADIO], ['rue', VOIX_RUE]]) {
  for (const v of liste) {
    v.autres = (AUTRES[section][v.langue] || []).map(([texte, fr], k) => ({ texte, fr, src: `/tts/hero/${section}-${v.langue}-${k + 2}.mp3` }));
  }
}
