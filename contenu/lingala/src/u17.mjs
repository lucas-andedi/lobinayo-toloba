// Niveau 2, unité 17 : Chasse, pêche et travail des champs (contrat §8).
// Feuilleton : à Kinkole, le port de pêche à l'est de Kinshasa, Rodrigue part pour la première fois pêcher la nuit avec son père, Papa Lokwa.
import { L, P, C, T, R } from './lib.mjs';

const tx = (texte) => ({ type: 'texte', texte });
const ast = (texte) => ({ type: 'astuce', texte });
const tab = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exs = (...l) => ({ type: 'exemples', exemples: l.map(([texte, fr, o]) => ({ texte, fr, ...(o ?? {}) })) });

export const fiches = [
  {
    id: 'g-recit',
    titre: 'Raconter sa journée : -aki, nazalaki ko- et les mots qui enchaînent',
    resume: "-aki fait avancer l'histoire, nazalaki ko- pose le décor (j'étais en train de…), et liboso, nsima, bongo, ntango, tii relient les étapes.",
    blocs: [
      tx("Tu connais déjà le passé en -aki : nasalaki, j'ai fait ; tokendeki, nous sommes allés. Pour raconter une vraie journée, à la pêche ou au champ, il te manque deux choses : de quoi dire « j'étais en train de… », et les petits mots qui enchaînent les étapes, comme « d'abord », « ensuite », « alors », « jusqu'à »."),
      tab(['Mot', 'Sens', 'Exemple'], [
        ['liboso', 'd\'abord', 'liboso, tokataki matiti'],
        ['nsima', 'ensuite, après', 'nsima, tolonaki masangu'],
        ['bongo', 'alors, donc', 'bongo, tozongaki na ndako'],
        ['ntango', 'quand (au moment où)', 'ntango moi ebimaki…'],
        ['tii', 'jusqu\'à', 'tosalaki tii na mpokwa'],
        ['mokolo mobimba', 'toute la journée', 'tosalaki mokolo mobimba'],
      ]),
      tx("Pour le décor, ce qui était en cours quand quelque chose est arrivé, on met kozala au passé, puis le verbe à l'infinitif : « nazalaki kolala », je dormais, j'étais en train de dormir. C'est exactement le « nazali ko- » du présent, avec -aki. Puis l'événement arrive, en -aki : « nazalaki kolala ntango mama abengaki ngai », je dormais quand maman m'a appelé."),
      tab(['Ce que tu racontes', 'Forme', 'Exemple'], [
        ['une étape de l\'histoire', '-aki', 'tokendeki, tozwaki, tozongaki'],
        ['ce qui était en cours', 'nazalaki + ko-', 'tozalaki kozela : nous attendions'],
        ['un état qui durait', '-aki', 'nalembaki : j\'étais fatigué'],
      ]),
      tx("Ntango, que tu connais comme « le temps, l'heure », devient « quand » en tête de phrase : « ntango nakomaki na ndako, mama azalaki kolamba », quand je suis arrivé à la maison, maman était en train de cuisiner. Et au négatif, te à la fin, comme toujours : « tozwaki mbisi te », nous n'avons pas pris de poisson."),
      exs(
        ['Na ntongo, nalamukaki noki.', 'Le matin, je me suis levé tôt.'],
        ['Liboso, tokataki matiti; nsima, tolonaki masangu.', "D'abord, nous avons coupé l'herbe ; ensuite, nous avons planté le maïs."],
        ['Nazalaki kolala ntango mama abengaki ngai.', 'Je dormais quand maman m’a appelé.'],
        ['Tosalaki tii na mpokwa, bongo tozongaki.', "Nous avons travaillé jusqu'au soir, puis nous sommes rentrés."],
      ),
      ast("Dans un récit, -aki fait avancer l'histoire, comme les « et puis… et puis… » d'un conteur ; nazalaki ko- arrête l'image et montre ce qui se passait à ce moment-là."),
    ],
  },
];

export const images = {
  'mobomi-mbisi': 'pecheur',
};

export const propres = ['Rodrigue', 'Daniel', 'Lokwa', 'Kinkole', 'Bikoro'];

export default {
  id: 'u17',
  titre: 'Chasse, pêche et travail des champs',
  objectif: "Parler de la pêche, de la chasse et du travail aux champs, et raconter une journée de travail au passé.",
  grammaire: ['g-recit'],
  culture: {
    titre: 'Kinkole, le port des pêcheurs',
    texte: "À l'est de Kinshasa, sur la route de l'aéroport puis vers Maluku, Kinkole est le port des pêcheurs. Au lever du jour, les pirogues rentrent du fleuve, et les mamans attendent sur la berge pour acheter le poisson frais, qu'elles revendront dans les marchés de la ville. Le dimanche, les familles de Kinshasa viennent y manger du poisson braisé au bord de l'eau.\n\nPlus loin du fleuve, dans les villages, on chasse encore au piège et au fusil, et la viande de brousse, souvent fumée, arrive jusque dans les marchés de Kinshasa. Aux champs, le travail suit les saisons : on défriche et on brûle les herbes à la fin de la saison sèche, on plante quand arrivent les premières pluies, et l'on récolte des mois plus tard, la houe ou la machette à la main.",
  },
  lecons: [
    {
      id: 'u17-l1', titre: 'La pêche', type: 'vocabulaire',
      nouveaux: [
        L('koloba-pecher', 'koloba', 'pêcher', 'verbe', { autresFr: ['pêcher à la ligne'], ex: ['Tokokende koloba mbisi.', 'Nous irons pêcher.'], note: "Même écriture que koloba, parler, mais pas le même ton. On dit « koloba mbisi » : avec le poisson, aucun doute possible.", aVerifier: true }),
        L('mobomi-mbisi', 'mobomi mbisi', 'pêcheur', 'nom', { pluriel: 'babomi mbisi', classe: '1/2 (mo-/ba-)', formes: ['mobomi', 'babomi'], note: "Mot à mot « celui qui tue les poissons », de koboma, tuer." }),
        L('ndobo', 'ndobo', 'hameçon', 'nom', { autresFr: ['ligne de pêche'], pluriel: 'bandobo', classe: '9/10 (pluriel en ba-)', note: "« Kobwaka ndobo » : lancer la ligne." }),
        L('kobwaka', 'kobwaka', 'jeter', 'verbe', { autresFr: ['lancer', 'abandonner'], ex: ['Bwaka ndobo na mai.', "Lance la ligne dans l'eau."], note: "Jeter un déchet, lancer une ligne, et aussi abandonner quelqu'un." }),
        L('kobenda', 'kobenda', 'tirer', 'verbe', { autresFr: ['attirer'], ex: ['Mbisi abendi ndobo.', "Un poisson tire sur l'hameçon."] }),
        L('kozanga', 'kozanga', 'manquer', 'verbe', { autresFr: ['ne pas avoir', 'être absent'], ex: ['Tozangi mbisi lelo.', "On n'a pas eu de poisson aujourd'hui."], note: "« Nazangi mbongo » : je n'ai pas d'argent, l'argent me manque." }),
        L('ngolo', 'ngolo', 'silure', 'nom', { autresFr: ['poisson-chat'], pluriel: 'bangolo', classe: '9/10 (pluriel en ba-)', note: "Le gros poisson à moustaches du fleuve, qu'on aime braisé ou en sauce." }),
      ],
      phrases: [
        P('Tokokende koloba mbisi.', 'Nous irons pêcher.'),
        P('Mobomi mbisi azali na bwato.', 'Le pêcheur est dans la pirogue.'),
        P('Bwaka ndobo na mai.', "Lance la ligne dans l'eau."),
        P('Mbisi abendi ndobo!', "Un poisson tire sur l'hameçon !"),
        P('Benda makasi!', 'Tire fort !'),
        P('Tozangi mbisi lelo.', "On n'a pas eu de poisson aujourd'hui."),
      ],
      exercices: [],
    },
    {
      id: 'u17-l2', titre: 'La chasse', type: 'vocabulaire',
      nouveaux: [
        L('likonga', 'likonga', 'lance', 'nom', { autresFr: ['harpon', 'sagaie'], pluriel: 'makonga', classe: '5/6 (li-/ma-)' }),
        L('bondoki', 'bondoki', 'fusil', 'nom', { autresFr: ['arme à feu'], pluriel: 'mandoki', classe: '14/6 (bo-/ma-)', note: "« Kobeta bondoki » : tirer un coup de fusil. Avec un autre ton, le même mot veut dire « sorcellerie » : le contexte tranche toujours." }),
        L('motambo', 'motambo', 'piège', 'nom', { autresFr: ['embuscade'], pluriel: 'mitambo', classe: '3/4 (mo-/mi-)', note: "« Kotia motambo » : poser un piège." }),
        L('nyama-ya-zamba', 'nyama ya zamba', 'gibier', 'expression', { autresFr: ['viande de brousse', 'animal sauvage'], note: "Mot à mot « l'animal (ou la viande) de la forêt »." }),
        L('kobombana', 'kobombana', 'se cacher', 'verbe', { ex: ['Mboloko abombani na zamba.', "L'antilope s'est cachée dans la forêt."] }),
        L('mboloko', 'mboloko', 'petite antilope', 'nom', { autresFr: ['gazelle'], pluriel: 'bamboloko', classe: '9/10 (pluriel en ba-)', note: "La petite antilope de la forêt, rapide et maligne : on la retrouve dans beaucoup de contes." }),
      ],
      phrases: [
        P('Tata atiaki motambo na zamba.', 'Papa a posé un piège dans la forêt.'),
        P('Mboloko akimaki mbangu.', "L'antilope s'est enfuie à toute vitesse."),
        P('Nyama ya zamba ezali ntalo makasi.', 'Le gibier coûte cher.'),
        P('Mbwa alandaki mboloko.', "Le chien a suivi l'antilope."),
        P('Abetaki bondoki mbala moko.', 'Il a tiré un seul coup de fusil.'),
        P('Mboloko abombani na zamba.', "L'antilope s'est cachée dans la forêt."),
      ],
      exercices: [],
    },
    {
      id: 'u17-l3', titre: 'Ma journée au champ', type: 'grammaire', fiche: 'g-recit',
      nouveaux: [
        L('tii', 'tii', 'jusqu\'à', 'mot-outil', { autresFr: ['jusque'], ex: ['Tosalaki tii na mpokwa.', "Nous avons travaillé jusqu'au soir."], note: "Presque toujours suivi de na : tii na lobi, jusqu'à demain." }),
        L('mobimba', 'mobimba', 'entier', 'adjectif', { autresFr: ['tout entier'], pluriel: 'mibimba', ex: ['Mokolo mobimba.', 'Toute la journée.'] }),
        L('kolemba', 'kolemba', 'se fatiguer', 'verbe', { autresFr: ['être fatigué'], ex: ['Nalembi.', 'Je suis fatigué.'] }),
        L('kolongwa', 'kolongwa', 'partir de', 'verbe', { autresFr: ['quitter', 'sortir de'], ex: ['Nalongwaki na ndako na ntongo.', "J'ai quitté la maison le matin."] }),
        L('matiti', 'matiti', 'herbe', 'nom', { autresFr: ['herbes', 'mauvaises herbes'], classe: '6 (ma-)', note: "Le pluriel de lititi, un brin d'herbe. On dit presque toujours matiti." }),
        L('mopanga', 'mopanga', 'machette', 'nom', { autresFr: ['grand couteau', 'sabre'], pluriel: 'mipanga', classe: '3/4 (mo-/mi-)' }),
      ],
      phrases: [
        P('Na ntongo, nalamukaki noki.', 'Le matin, je me suis levé tôt.'),
        P('Liboso, tokataki matiti na mopanga.', "D'abord, nous avons coupé l'herbe à la machette."),
        P('Nsima, tolonaki masangu.', 'Ensuite, nous avons planté le maïs.'),
        P('Tosalaki tii na mpokwa.', "Nous avons travaillé jusqu'au soir."),
        P('Nazalaki kolala ntango mama abengaki ngai.', 'Je dormais quand maman m’a appelé.'),
        P('Tosalaki mokolo mobimba, tolembaki mingi.', 'Nous avons travaillé toute la journée, nous étions très fatigués.'),
        P('Nalongwaki na ndako na ntongo.', "J'ai quitté la maison le matin."),
        P('Bongo tozongaki na ndako.', 'Alors nous sommes rentrés à la maison.'),
      ],
      exercices: [
        C("« Nazalaki kolya » veut dire :", ["Je mangeais (j'étais en train de manger)", "J'ai mangé", 'Je mangerai'], 0, "Kozala au passé (nazalaki) + l'infinitif : ce qui était en cours."),
        T('Liboso tokataki matiti, ___ tolonaki masangu.', "D'abord nous avons coupé l'herbe, ensuite nous avons planté le maïs.", ['nsima', 'liboso', 'lobi'], 0, "Nsima : ensuite, après. Liboso est déjà au début de la phrase."),
        T('Tosalaki ___ na mpokwa.', "Nous avons travaillé jusqu'au soir.", ['tii', 'mpo', 'soki'], 0, "Tii na : jusqu'à. Mpo veut dire pour, soki veut dire si."),
        C('Pour dire « toute la journée » :', ['mokolo mobimba', 'mokolo moko', 'mikolo nyonso'], 0, "Mobimba : entier. Mokolo moko, c'est « un jour » ; mikolo nyonso, « tous les jours »."),
        T('Nazalaki kolala ntango mama ___ ngai.', 'Je dormais quand maman m’a appelé.', ['abengaki', 'akobenga', 'azali kobenga'], 0, "L'événement qui interrompt le décor se dit en -aki : abengaki."),
        C('Dans un récit, à quoi sert « bongo » ?', ['À enchaîner : alors, donc', 'À dire non', 'À poser une question'], 0, "Bongo : alors, ainsi. « Bongo tozongaki » : alors nous sommes rentrés."),
        T('Na ntongo, ___ noki.', 'Le matin, je me suis levé tôt.', ['nalamukaki', 'nakolamuka', 'nalamukaka'], 0, "Une étape du récit d'hier : -aki. Nakolamuka est un futur, nalamukaka une habitude."),
        C("« Tolembaki mingi » veut dire :", ['Nous étions très fatigués', 'Nous nous sommes bien reposés', 'Nous serons très fatigués'], 0, "Kolemba : se fatiguer. -aki : au passé."),
      ],
    },
    {
      id: 'u17-l4', titre: 'Le silure de Kinkole', type: 'dialogue',
      nouveaux: [
        L('kokamwa', 'kokamwa', 's\'étonner', 'verbe', { autresFr: ['être surpris', "n'en pas revenir"], ex: ['Nakamwi!', "Je n'en reviens pas !"] }),
        L('nsuka', 'nsuka', 'fin', 'nom', { autresFr: ['bout', 'extrémité'], pluriel: 'bansuka', classe: '9/10 (pluriel en ba-)', ex: ['Na nsuka ya mokolo.', 'À la fin de la journée.'] }),
      ],
      phrases: [],
      dialogue: {
        contexte: "Six heures du matin, sur la berge de Kinkole, où les pirogues rentrent au lever du jour. Daniel est venu de Bandal acheter du poisson ; il retrouve son ami Rodrigue, qui revient de sa première nuit de pêche avec son père.",
        personnes: { A: 'Daniel', B: 'Rodrigue' },
        repliques: [
          R('A', 'Rodrigue! Butu ezalaki ndenge nini?', "Rodrigue ! Comment s'est passée la nuit ?"),
          R('B', 'Tolalaki te! Tokendeki na bwato na butu.', "On n'a pas dormi ! On est partis en pirogue en pleine nuit."),
          R('A', 'Bozwaki mbisi?', 'Vous avez pris du poisson ?'),
          R('B', 'Liboso, eloko te. Tozalaki kozela, kozela…', "D'abord, rien. On attendait, on attendait…"),
          R('A', 'Bongo nini?', 'Et alors ?'),
          R('B', 'Ntango moi ebimaki, ngolo moko abendaki ndobo!', "Quand le soleil s'est levé, un silure a tiré sur la ligne !"),
          R('A', 'Ngolo? Ezalaki monene?', 'Un silure ? Il était gros ?'),
          R('B', 'Monene mingi! Tata akamwaki.', "Énorme ! Papa n'en revenait pas."),
          R('A', 'Nakamwi! Nakosomba yango.', "Je n'en reviens pas ! Je te l'achète."),
          R('B', 'Te, mama akolambela biso yango lelo!', "Non, maman va nous le cuisiner aujourd'hui !"),
        ],
      },
      exercices: [
        C('Rodrigue a-t-il dormi cette nuit ?', ['Non : il était à la pêche', 'Oui, chez lui', 'Oui, dans la pirogue'], 0, "« Tolalaki te ! Tokendeki na bwato na butu » : on n'a pas dormi, on est partis en pirogue."),
        C("Qu'ont-ils pris au début de la nuit ?", ['Rien', 'Un silure', 'Beaucoup de poissons'], 0, "« Liboso, eloko te » : d'abord, rien."),
        C('Quand le silure a-t-il mordu ?', ["Quand le soleil s'est levé", 'À minuit', 'Au coucher du soleil'], 0, "« Ntango moi ebimaki » : quand le soleil s'est levé."),
        C('Pourquoi Daniel ne peut-il pas acheter le silure ?', ['La mère de Rodrigue va le cuisiner', 'Il est trop cher', 'Il est trop petit'], 0, "« Mama akolambela biso yango lelo » : maman va nous le cuisiner aujourd'hui."),
      ],
    },
  ],
};
