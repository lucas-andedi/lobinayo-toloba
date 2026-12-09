// Niveau 2, unité 14 : La nature et les saisons (contrat §8).
// Feuilleton : à Kingabwa, au bord du fleuve, Prisca et son père attendent le beau temps pour aller en pirogue sur l'île.
import { L, P, C, T, R } from './lib.mjs';

const tx = (texte) => ({ type: 'texte', texte });
const ast = (texte) => ({ type: 'astuce', texte });
const tab = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exs = (...l) => ({ type: 'exemples', exemples: l.map(([texte, fr, o]) => ({ texte, fr, ...(o ?? {}) })) });

export const fiches = [
  {
    id: 'g-meteo',
    titre: 'Il pleut, il fait chaud : le temps et les saisons',
    resume: "Pas de « il » qui ne veut rien dire : c'est la pluie, le soleil ou le vent qui sont le sujet. Mbula ezali konoka : il pleut.",
    blocs: [
      tx("En français, on dit « il pleut », « il fait chaud », avec un « il » qui ne désigne personne. Le lingala n'a pas ce « il » vide : il prend pour sujet la chose elle-même, et le verbe porte e-, comme pour toutes les choses. « Mbula ezali konoka » : la pluie est en train de tomber, il pleut. « Moi ezali makasi » : le soleil est fort, ça tape."),
      tab(['Français', 'Lingala', 'Mot à mot'], [
        ['il pleut', 'mbula ezali konoka', 'la pluie est en train de tomber'],
        ['il va pleuvoir', 'mbula ekonoka', 'la pluie tombera'],
        ['il fait très chaud', 'molunge ezali mingi', 'la chaleur est beaucoup'],
        ['il fait froid, il fait frais', 'malili ezali', 'le froid est là'],
        ['il y a du vent', 'mopepe ezali makasi', 'le vent est fort'],
        ['le soleil brille', 'moi ezali kongenga', 'le soleil brille'],
        ["j'ai froid", 'nazali koyoka malili', 'je sens le froid'],
      ]),
      tx("Pour ce qui se passe d'habitude, la finale -aka : « na elanga, mbula enokaka te », pendant la saison sèche, il ne pleut pas. Pour une prévision, le futur : « lobi mbula ekonoka », demain il pleuvra. Ce sont les temps que tu connais déjà ; seul le sujet change."),
      tx("À Kinshasa, l'année tient en deux saisons. Eleko ya mbula, la saison des pluies, va à peu près de mi-septembre à mi-mai, avec une petite pause en janvier-février. Elanga, la saison sèche, va de juin à mi-septembre : le ciel reste gris, et le matin est frais."),
      tab(['Mois', 'Lingala'], [
        ['janvier', 'sanza ya liboso'],
        ['février', 'sanza ya mibale'],
        ['mars', 'sanza ya misato'],
        ['juin', 'sanza ya motoba'],
        ['septembre', 'sanza ya libwa'],
        ['décembre', 'sanza ya zomi na mibale'],
      ]),
      tx("Ces noms de mois, tu les entendras à la radio, à l'église et dans les lettres officielles. Dans la conversation, la plupart des Kinois disent les mois en français : « na septembre, mbula ebandaka »."),
      exs(
        ['Mbula ezali konoka makasi.', 'Il pleut fort.'],
        ['Na elanga, malili ezalaka na ntongo.', 'En saison sèche, il fait frais le matin.'],
        ['Lobi moi ekongenga.', 'Demain, le soleil brillera.'],
        ['Na sanza ya libwa, mbula ebandaka.', 'En septembre, les pluies commencent.'],
      ),
      ast("Attention au petit ya : « sanza ya mibale », c'est février, le deuxième mois. Sans ya, « sanza mibale », ce sont deux mois. Le ya transforme le nombre en rang."),
    ],
  },
];

export const images = {
  moi: 'soleil', lipata: 'nuage', ebale: 'riviere', nzete: 'arbre', fololo: 'fleur', ngomba: 'montagne', bwato: 'pirogue',
};

export const propres = ['Prisca', 'Kalala', 'Gloire', 'Kingabwa', 'Mbamu', 'Kongo'];

export default {
  id: 'u14',
  titre: 'La nature et les saisons',
  objectif: "Parler du temps qu'il fait, du soleil, de la pluie et du vent, des saisons et des mois, du fleuve et de la forêt.",
  grammaire: ['g-meteo'],
  culture: {
    titre: 'Quand la pluie de Kinshasa tombe',
    texte: "Pendant la saison des pluies, l'orage arrive souvent d'un coup, dans l'après-midi ou la nuit. En quelques minutes, les avenues en terre deviennent des rivières, les taxis-bus s'arrêtent et tout le monde se serre sous un auvent en attendant que ça passe. Un rendez-vous manqué un jour de grosse pluie, chacun le comprend. Sur les collines de la ville, l'eau creuse des ravins, qu'on appelle des érosions, et qui emportent parfois des maisons.\n\nDe juin à septembre, c'est elanga, la saison sèche : il ne pleut presque plus, le ciel reste gris des semaines entières et, le matin, les Kinois sortent vestes et bonnets. Le fleuve baisse et des bancs de sable apparaissent sur le Pool Malebo, ce grand lac que forme le fleuve entre Kinshasa et Brazzaville.",
  },
  lecons: [
    {
      id: 'u14-l1', titre: 'Le ciel', type: 'vocabulaire',
      nouveaux: [
        L('moi', 'moi', 'soleil', 'nom', { autresFr: ['chaleur du soleil', 'journée'], classe: '3 (mo-)', note: "On l'écrit aussi moyi. « Moi ezali makasi » : le soleil tape." }),
        L('lipata', 'lipata', 'nuage', 'nom', { pluriel: 'mapata', classe: '5/6 (li-/ma-)' }),
        L('mopepe', 'mopepe', 'vent', 'nom', { autresFr: ['air'], pluriel: 'mipepe', classe: '3/4 (mo-/mi-)', note: "À Kinshasa on dit souvent mupepe." }),
        L('monzoto', 'monzoto', 'étoile', 'nom', { pluriel: 'minzoto', classe: '3/4 (mo-/mi-)' }),
        L('konoka', 'konoka', 'pleuvoir', 'verbe', { autresFr: ['tomber (la pluie)'], ex: ['Mbula ezali konoka.', 'Il pleut.'], note: "Le sujet est toujours mbula : « mbula enoki », il a plu." }),
        L('molunge', 'molunge', 'chaleur', 'nom', { autresFr: ['chaud'], classe: '3 (mo-)', note: "La chaleur lourde de l'air. On dit aussi mulunge." }),
        L('malili', 'malili', 'froid', 'nom', { autresFr: ['fraîcheur', 'frais'], classe: '6 (ma-)', ex: ['Nazali koyoka malili.', "J'ai froid."] }),
        L('eleko', 'eleko', 'saison', 'nom', { autresFr: ['période', 'époque'], pluriel: 'bileko', classe: '7/8 (e-/bi-)', note: "« Eleko ya mbula » : la saison des pluies." }),
      ],
      phrases: [
        P('Moi ezali makasi lelo.', "Le soleil tape fort aujourd'hui."),
        P('Mapata ezali mingi.', 'Il y a beaucoup de nuages.'),
        P('Mbula ekonoka.', 'Il va pleuvoir.'),
        P('Mbula ezali konoka makasi.', 'Il pleut fort.'),
        P('Mopepe ezali makasi.', 'Le vent souffle fort.', { vfr: ['Il y a beaucoup de vent.'] }),
        P('Nazali koyoka malili.', "J'ai froid."),
      ],
      exercices: [],
    },
    {
      id: 'u14-l2', titre: 'Le fleuve et la forêt', type: 'vocabulaire',
      nouveaux: [
        L('ebale', 'ebale', 'fleuve', 'nom', { autresFr: ['rivière'], pluriel: 'bibale', classe: '7/8 (e-/bi-)', note: "« Ebale ya Kongo » : le fleuve Congo." }),
        L('nzete', 'nzete', 'arbre', 'nom', { autresFr: ['bois', 'bâton'], pluriel: 'banzete', classe: '9/10 (pluriel en ba-)' }),
        L('fololo', 'fololo', 'fleur', 'nom', { pluriel: 'bafololo', classe: '9/10 (pluriel en ba-)', note: "Du français « fleur »." }),
        L('ngomba', 'ngomba', 'colline', 'nom', { autresFr: ['montagne'], pluriel: 'bangomba', classe: '9/10 (pluriel en ba-)', note: "« Ngomba moto », la montagne de feu : le volcan, comme le Nyiragongo au-dessus de Goma." }),
        L('libanga', 'libanga', 'pierre', 'nom', { autresFr: ['caillou', 'rocher'], pluriel: 'mabanga', classe: '5/6 (li-/ma-)', note: "Tu l'as déjà croisé dans « kobeta libanga », se débrouiller." }),
        L('mabele', 'mabele', 'terre', 'nom', { autresFr: ['sol', 'pays'], classe: '6 (ma-)', note: "La terre qu'on cultive, et aussi le pays : « mabele ya bankoko », la terre des ancêtres. Avec un autre ton, le même mot veut dire « seins, lait » : le contexte tranche." }),
        L('esanga', 'esanga', 'île', 'nom', { pluriel: 'bisanga', classe: '7/8 (e-/bi-)' }),
        L('potopoto', 'potopoto', 'boue', 'nom', { autresFr: ['bouillie'], classe: '9/10', note: "Le mot qu'on dit en enjambant les flaques après l'orage." }),
      ],
      phrases: [
        P('Ebale Kongo ezali monene mingi.', 'Le fleuve Congo est très grand.'),
        P('Nzete oyo ezali molai.', 'Cet arbre est haut.'),
        P('Bafololo ezali kitoko.', 'Les fleurs sont belles.'),
        P('Esanga ezali na kati ya ebale.', "L'île est au milieu du fleuve."),
        P('Potopoto ezali mingi na nzela.', 'Il y a beaucoup de boue sur le chemin.'),
        P('Mwana afandi likolo ya libanga.', "L'enfant est assis sur une pierre."),
      ],
      exercices: [],
    },
    {
      id: 'u14-l3', titre: 'Saison des pluies, saison sèche', type: 'grammaire', fiche: 'g-meteo',
      nouveaux: [
        L('elanga', 'elanga', 'saison sèche', 'nom', { autresFr: ['champ'], pluriel: 'bilanga', classe: '7/8 (e-/bi-)', note: "Deux sens : la saison sèche, et le champ qu'on cultive. « Nakei na elanga » : je vais au champ.", aVerifier: true }),
        L('kokauka', 'kokauka', 'sécher', 'verbe', { autresFr: ['devenir sec'], ex: ['Bilamba ekauki.', 'Le linge a séché.'] }),
        L('kobeta', 'kobeta', 'frapper', 'verbe', { autresFr: ['battre', 'taper'], ex: ['Mbula ezali kobeta.', 'Il pleut à verse.'], note: "On frappe un ballon, un tambour… et la pluie « frappe » quand elle tombe fort : « mbula ebetaki makasi », il a plu à verse." }),
        L('kongenga', 'kongenga', 'briller', 'verbe', { autresFr: ['luire', 'étinceler'], ex: ['Moi ezali kongenga.', 'Le soleil brille.'] }),
      ],
      phrases: [
        P('Na elanga, mbula enokaka te.', 'Pendant la saison sèche, il ne pleut pas.'),
        P('Lelo moi ezali kongenga.', "Aujourd'hui, le soleil brille."),
        P('Lobi mbula ekonoka.', 'Demain, il pleuvra.'),
        P('Bilamba ekauki.', 'Le linge a séché.'),
        P('Na sanza ya libwa, mbula ebandaka.', 'En septembre, les pluies commencent.'),
        P('Ezali molunge mingi lelo.', "Il fait très chaud aujourd'hui."),
        P('Na elanga, malili ezalaka na ntongo.', 'En saison sèche, il fait frais le matin.'),
        P('Lobi mbula ebetaki makasi.', 'Hier, il a plu à verse.'),
      ],
      exercices: [
        T('Mbula ezali ___.', 'Il pleut.', ['konoka', 'kolala', 'kolela'], 0, "Konoka : pleuvoir. Le sujet, c'est la pluie elle-même."),
        C("« Lobi mbula ekonoka » veut dire :", ['Demain, il pleuvra', 'Hier, il a plu', 'Il pleut tous les jours'], 0, "e-ko-noka : le futur. Avec un futur, lobi veut dire demain."),
        C("Comment dit-on « j'ai froid » ?", ['Nazali koyoka malili.', 'Nazali malili.', 'Malili ezali ngai.'], 0, "On « sent le froid » : koyoka malili."),
        T('Na elanga, mbula ___ te.', 'Pendant la saison sèche, il ne pleut pas.', ['enokaka', 'ekonoka', 'enoki'], 0, "Ce qui arrive d'habitude prend la finale -aka : e-nok-aka."),
        C("Que veut dire « sanza ya mibale » ?", ['février', 'deux mois', 'mars'], 0, "Avec ya, le nombre devient un rang : le deuxième mois, février. Deux mois, c'est « sanza mibale », sans ya."),
        T('Lelo moi ezali ___.', "Aujourd'hui, le soleil brille.", ['kongenga', 'konoka', 'kokauka'], 0, "Kongenga : briller. Le soleil ne pleut pas, et il ne sèche pas non plus : c'est le linge qui sèche."),
        C('À Kinshasa, quand tombent les grandes pluies ?', ['De septembre-octobre à mai', 'De juin à août', 'Toute l’année pareil'], 0, "La saison des pluies va de mi-septembre à mi-mai, avec une pause en janvier-février. De juin à septembre, c'est elanga, la saison sèche."),
        C("« Sanza ya zomi na mibale », c'est :", ['décembre', 'douze mois', 'octobre'], 0, "Zomi na mibale, douze ; avec ya, le douzième mois : décembre."),
      ],
    },
    {
      id: 'u14-l4', titre: 'La pirogue attendra', type: 'dialogue',
      nouveaux: [
        L('bwato', 'bwato', 'pirogue', 'nom', { autresFr: ['barque', 'bateau'], pluriel: 'maato', classe: '14/6 (bo-/ma-)', note: "Le pluriel surprend : maato, des pirogues." }),
        L('mbonge', 'mbonge', 'vague', 'nom', { autresFr: ['remous'], pluriel: 'bambonge', classe: '9/10 (pluriel en ba-)' }),
        L('kozinda', 'kozinda', 'couler', 'verbe', { autresFr: ['sombrer', 'se noyer'], ex: ['Bwato ezindi.', 'La pirogue a coulé.'] }),
        L('kokatisa', 'kokatisa', 'traverser', 'verbe', { ex: ['Tokokatisa ebale.', 'Nous traverserons le fleuve.'], note: "Pour un fleuve comme pour une avenue : « katisa balabala malembe », traverse l'avenue prudemment." }),
      ],
      phrases: [],
      dialogue: {
        contexte: "Dimanche matin, au petit port de Kingabwa. Prisca et son père, Papa Kalala, devaient traverser en pirogue jusqu'à l'île de Mbamu, au milieu du Pool Malebo. Mais le ciel se couvre au-dessus du fleuve.",
        personnes: { A: 'Prisca', B: 'Papa Kalala' },
        repliques: [
          R('B', 'Prisca, tala likolo. Mapata ezali mingi.', 'Prisca, regarde le ciel. Il y a beaucoup de nuages.'),
          R('A', 'Kasi tata, tolingi kokatisa ebale lelo!', 'Mais papa, on veut traverser le fleuve aujourd’hui !'),
          R('B', 'Mopepe ezali makasi, mbonge ezali mingi.', 'Le vent est fort, il y a beaucoup de vagues.'),
          R('A', 'Bwato ekoki kozinda?', 'La pirogue peut couler ?'),
          R('B', 'Ee, soki mbonge ezali makasi.', 'Oui, si les vagues sont fortes.'),
          R('A', 'Bongo tokokende na esanga ntango nini?', "Alors on ira sur l'île quand ?"),
          R('B', 'Soki moi ebimi, tokokende.', 'Si le soleil sort, on ira.'),
          R('A', 'Tata, tala! Mbula ebandi!', 'Papa, regarde ! La pluie a commencé !'),
          R('B', 'Tozonga na ndako mbangu!', 'Rentrons vite à la maison !'),
          R('A', 'Esanga ekozela biso!', "L'île nous attendra !"),
        ],
      },
      exercices: [
        C('Où Prisca veut-elle aller ?', ["Sur l'île, au milieu du fleuve", 'Au marché', 'Chez sa grand-mère'], 0, "« Tokokende na esanga » : nous irons sur l'île."),
        C('Pourquoi le papa ne veut-il pas partir ?', ['Le vent est fort et les vagues sont hautes', 'La pirogue est cassée', "Il n'a pas d'argent"], 0, "« Mopepe ezali makasi, mbonge ezali mingi »."),
        C('Quand iront-ils sur l’île ?', ['Quand le soleil sortira', 'Demain matin', 'La saison prochaine'], 0, "« Soki moi ebimi, tokokende » : si le soleil sort, on ira."),
        C('Que se passe-t-il à la fin ?', ['Il se met à pleuvoir', 'La pirogue coule', 'Ils arrivent sur l’île'], 0, "« Mbula ebandi ! » : la pluie a commencé."),
      ],
    },
  ],
};
