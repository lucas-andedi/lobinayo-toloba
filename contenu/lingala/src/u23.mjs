// Niveau 3, unité 23 : Protéger la nature (contrat §10).
// Feuilleton : à Kisangani, Gédéon et Ruth, élèves de 5e primaire, et leur instituteur, Maître Bosenge :
// la cueillette des champignons en forêt, le salongo du samedi, le règlement de l'école, puis les arbres plantés après un feu de brousse.
// Vocabulaire du programme national (livre de 3e année, « Myete », « Kobatela zingazinga ya biso » ; « Bokolongono bwa nzoto ») :
// zingazinga, kobatela, milona, misisa, bitapi, zalimeti, kozikisa, kolona nzete, matiti, kolokota, sabuni, bopeto.
import { L, P, C, T, R } from './lib.mjs';

const tx = (texte) => ({ type: 'texte', texte });
const ast = (texte) => ({ type: 'astuce', texte });
const tab = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exs = (...l) => ({ type: 'exemples', exemples: l.map(([texte, fr, o]) => ({ texte, fr, ...(o ?? {}) })) });

export const fiches = [
  {
    id: 'g-falloir',
    titre: 'Il faut, il ne faut pas : esengeli, ebongi te',
    resume: "Esengeli dit « il faut » : esengeli komela mai ya peto. Pour « il ne faut pas » : esengeli te, ou ebongi te (ce n'est pas bien). Osengeli… : tu dois…",
    blocs: [
      tx("Pour parler de la nature, de l'eau propre ou du règlement de l'école, on passe son temps à dire ce qu'il faut faire et ce qu'il ne faut pas faire. Le lingala a pour cela le verbe kosengela, presque toujours sous la forme esengeli : « il faut »."),
      tab(['Tu veux dire…', 'Lingala', 'Exemple'], [
        ['il faut (pour tout le monde)', 'esengeli + infinitif', 'esengeli komela mai ya peto'],
        ['il faut que nous…', 'esengeli + subjonctif', 'esengeli tobatela zamba'],
        ['je dois, tu dois…', 'nasengeli, osengeli + infinitif', 'osengeli kosukola maboko'],
        ['il ne faut pas', 'esengeli te + infinitif', 'esengeli te kobwaka bosoto'],
        ["ce n'est pas bien de", 'ebongi te + infinitif', 'ebongi te kozikisa zamba'],
        ["c'est interdit de", 'bapekisi + infinitif', 'bapekisi kokata nzete'],
      ]),
      tx("Après esengeli, tu peux mettre l'infinitif, pour une règle générale (« il faut boire de l'eau propre »), ou le subjonctif que tu as vu avec les souhaits, quand tu dis qui doit agir : « esengeli tolona nzete », il faut que nous plantions des arbres."),
      tx("Pour interdire, tu connais déjà la manière directe : l'infinitif suivi de te, « kobwaka bosoto te ! », ne jette pas d'ordures ! Esengeli te et ebongi te sont plus calmes : on explique la règle au lieu de crier un ordre. Bapekisi, mot à mot « ils ont interdit », se lit sur les panneaux et s'entend dans la bouche des agents."),
      exs(
        ['Esengeli tobatela zamba.', 'Il faut protéger la forêt.'],
        ['Esengeli te kobwaka bosoto na ebale.', 'Il ne faut pas jeter les ordures dans le fleuve.'],
        ['Ebongi te kozikisa zamba.', "Ce n'est pas bien de brûler la forêt."],
        ['Osengeli kosukola maboko.', 'Tu dois te laver les mains.'],
      ),
      ast("Esengeli commence par e- parce que son sujet est « la chose », la règle elle-même : c'est le même e- que dans ezali (c'est) ou ebongi (ça convient)."),
    ],
  },
];

export const images = {
  sabuni: 'savon',
};

export const propres = ['Gédéon', 'Ruth', 'Bosenge', 'Tshopo'];

export default {
  id: 'u23',
  titre: 'Protéger la nature',
  objectif: "Parler des arbres, de la forêt, de l'eau propre et des ordures, et dire ce qu'il faut faire et ne pas faire.",
  grammaire: ['g-falloir'],
  culture: {
    titre: 'La forêt, le salongo et l’eau qu’on fait bouillir',
    texte: "La RD Congo porte la plus grande partie de la forêt du bassin du Congo, la deuxième forêt tropicale du monde après l'Amazonie. Autour de Kisangani, elle commence au bout des quartiers : on y cueille des champignons, des chenilles, des feuilles et des fruits sauvages selon les saisons. Mais elle recule. Autour des grandes villes, on coupe les arbres pour en faire du charbon de bois, le makala qui fait cuire presque tous les repas de Kinshasa, et à la saison sèche les feux de brousse allumés pour chasser ou défricher échappent souvent à ceux qui les ont lancés.\n\nEn ville, la bataille se joue contre les ordures. Les sachets en plastique bouchent les caniveaux, et à la première grosse pluie les rues se transforment en rivières. Le samedi matin, dans beaucoup de quartiers, les habitants font le salongo, le nettoyage collectif de la rue, un mot hérité des années 1970. Et partout où l'eau du robinet manque, on apprend aux enfants à faire bouillir l'eau du puits ou de la source avant de la boire : c'est la première défense contre la diarrhée et le choléra.",
  },
  lecons: [
    {
      id: 'u23-l1', titre: 'Les arbres et la forêt', type: 'vocabulaire',
      nouveaux: [
        L('lokasa', 'lokasa', 'feuille', 'nom', { autresFr: ['page'], pluriel: 'nkasa', classe: '11/10 (lo-/n-)', note: "La feuille de l'arbre, et aussi la page d'un livre : « lokasa ya zomi », la page dix." }),
        L('mosisa', 'mosisa', 'racine', 'nom', { autresFr: ['veine'], pluriel: 'misisa', classe: '3/4 (mo-/mi-)' }),
        L('etapi', 'etapi', 'branche', 'nom', { autresFr: ['rameau'], pluriel: 'bitapi', classe: '7/8 (e-/bi-)' }),
        L('liyebu', 'liyebu', 'champignon', 'nom', { pluriel: 'mayebu', classe: '5/6 (li-/ma-)', note: "On les cueille en forêt à la saison des pluies, et on les vend en petits tas au marché." }),
        L('molona', 'molona', 'plante', 'nom', { autresFr: ['plante cultivée', 'plantation'], pluriel: 'milona', classe: '3/4 (mo-/mi-)', note: "De kolona, planter. Le livre de 3e année appelle milona tout ce qui pousse au jardin : tomates, piment, légumes." }),
        L('esobe', 'esobe', 'savane', 'nom', { autresFr: ['plaine herbeuse'], pluriel: 'bisobe', classe: '7/8 (e-/bi-)' }),
        L('kolokota', 'kolokota', 'ramasser', 'verbe', { autresFr: ['cueillir (par terre)'], ex: ['Bana balokoti mbuma.', 'Les enfants ont ramassé des fruits.'] }),
      ],
      phrases: [
        P('Nzete oyo ezali na nkasa ebele.', 'Cet arbre a beaucoup de feuilles.'),
        P('Misisa ya nzete ezali na nse ya mabele.', "Les racines de l'arbre sont sous la terre."),
        P('Etapi moko ekweyi na nzela.', 'Une branche est tombée sur le chemin.'),
        P('Tokendeki kolokota mayebu na zamba.', 'Nous sommes allés ramasser des champignons dans la forêt.'),
        P('Mayebu oyo ezali elengi mingi.', 'Ces champignons sont délicieux.'),
        P('Mama alonaki milona pembeni ya ndako.', 'Maman a planté des légumes à côté de la maison.'),
        P('Molona oyo ekoli noki.', 'Cette plante a vite poussé.'),
        P('Na esobe, nzete ezali mingi te.', "Dans la savane, il n'y a pas beaucoup d'arbres."),
        P('Lokasa ya nzete ekauki.', "La feuille de l'arbre a séché."),
        P('Bana balokoti mbuma na nse ya nzete.', "Les enfants ont ramassé des fruits sous l'arbre."),
      ],
      exercices: [],
    },
    {
      id: 'u23-l2', titre: "L'eau propre et les ordures", type: 'vocabulaire',
      nouveaux: [
        L('bosoto', 'bosoto', 'ordures', 'nom', { autresFr: ['saleté', 'déchets'], classe: '14 (bo-)' }),
        L('fulu', 'fulu', "tas d'ordures", 'nom', { autresFr: ['dépotoir', 'poubelle'], pluriel: 'bafulu', note: "À Kinshasa, le fulu est l'endroit où l'on jette les déchets, souvent un trou ou un coin au bout de la parcelle.", aVerifier: true }),
        L('kopetola', 'kopetola', 'nettoyer', 'verbe', { autresFr: ['rendre propre'], ex: ['Topetola lopango.', 'Nettoyons la parcelle.'] }),
        L('kobatela', 'kobatela', 'protéger', 'verbe', { autresFr: ['garder', 'prendre soin de'], ex: ['Tobatela zamba.', 'Protégeons la forêt.'] }),
        L('zingazinga', 'zingazinga', 'environnement', 'nom', { autresFr: ['alentours'], note: "Mot à mot « tout autour ». Le livre de lecture de 3e année en fait le mot de l'environnement : kobatela zingazinga, protéger l'environnement." }),
        L('sabuni', 'sabuni', 'savon', 'nom', { pluriel: 'basabuni' }),
        L('kozikisa', 'kozikisa', 'faire brûler', 'verbe', { autresFr: ['incendier', 'mettre le feu à'], note: "De kozika, brûler : kozikisa, c'est mettre le feu à quelque chose." }),
        L('zalimeti', 'zalimeti', 'allumette', 'nom', { pluriel: 'bazalimeti', note: "Du français « allumette »." }),
      ],
      phrases: [
        P('Kobwaka bosoto na nzela te!', "Ne jette pas d'ordures dans la rue !"),
        P('Bwaka bosoto na fulu.', 'Jette les ordures au dépotoir.'),
        P('Mama azali kopetola lopango.', 'Maman nettoie la cour.'),
        P('Sukola maboko na sabuni.', 'Lave-toi les mains au savon.'),
        P('Mela kaka mai ya peto.', "Ne bois que de l'eau propre."),
        P('Mwana abwakaki zalimeti na matiti.', "Un enfant a jeté une allumette dans l'herbe."),
        P('Bato bazikisi zamba.', 'Des gens ont mis le feu à la forêt.'),
        P('Tobatela zingazinga na biso.', 'Protégeons notre environnement.'),
        P('Ebale ezali na bosoto mingi.', "Il y a beaucoup d'ordures dans le fleuve."),
        P('Bana basakana na zalimeti te!', 'Que les enfants ne jouent pas avec les allumettes !'),
      ],
      exercices: [],
    },
    {
      id: 'u23-l3', titre: 'Le règlement de l’école', type: 'grammaire', fiche: 'g-falloir',
      nouveaux: [
        L('kosengela', 'kosengela', 'falloir', 'verbe', { autresFr: ['devoir', 'avoir besoin de'], ex: ['Esengeli tobatela zamba.', 'Il faut protéger la forêt.'], note: "Presque toujours sous la forme esengeli : il faut." }),
        L('kobonga', 'kobonga', 'convenir', 'verbe', { autresFr: ['être bien', 'être convenable'], ex: ['Ebongi te.', "Ce n'est pas bien."] }),
        L('kopekisa', 'kopekisa', 'interdire', 'verbe', { autresFr: ['empêcher', 'défendre'], ex: ['Bapekisi kokata nzete awa.', 'Il est interdit de couper les arbres ici.'] }),
        L('mobeko', 'mobeko', 'loi', 'nom', { autresFr: ['règle', 'règlement', 'commandement'], pluriel: 'mibeko', classe: '3/4 (mo-/mi-)' }),
      ],
      phrases: [
        P('Esengeli tobatela zamba.', 'Il faut protéger la forêt.'),
        P('Esengeli komela mai ya peto.', "Il faut boire de l'eau propre."),
        P('Esengeli te kobwaka bosoto na ebale.', 'Il ne faut pas jeter les ordures dans le fleuve.'),
        P('Ebongi te kozikisa zamba.', "Ce n'est pas bien de brûler la forêt."),
        P('Bapekisi kokata nzete awa.', 'Il est interdit de couper les arbres ici.'),
        P('Mobeko ya kelasi epekisi kobwaka bosoto.', "Le règlement de l'école interdit de jeter des ordures."),
        P('Esengeli tolona nzete mosusu.', "Il faut que nous plantions d'autres arbres."),
        P('Osengeli kosukola maboko.', 'Tu dois te laver les mains.'),
      ],
      exercices: [
        C('Comment dit-on « il faut » ?', ['esengeli', 'ebongi te', 'bapekisi'], 0, "Esengeli : il faut. Ebongi te : ce n'est pas bien ; bapekisi : c'est interdit."),
        T('___ tobatela zamba.', 'Il faut protéger la forêt.', ['Esengeli', 'Ebongi te', 'Bapekisi'], 0, "Esengeli : il faut. Les deux autres diraient le contraire."),
        T('Esengeli te ___ bosoto na ebale.', 'Il ne faut pas jeter les ordures dans le fleuve.', ['kobwaka', 'bwaka', 'abwaki'], 0, "Après esengeli te, l'infinitif : kobwaka."),
        C('« Osengeli kosukola maboko » veut dire :', ['Tu dois te laver les mains', "Tu t'es lavé les mains", 'Tu te laveras les mains'], 0, "O- : tu ; sengeli : dois ; puis l'infinitif."),
        T('Bapekisi ___ nzete awa.', 'Il est interdit de couper les arbres ici.', ['kokata', 'kolona', 'kobatela'], 0, "Kopekisa : interdire. Ce qu'on interdit ici, c'est couper (kokata), pas planter ni protéger !"),
        C("Pour dire « ce n'est pas bien de brûler la forêt » :", ['Ebongi te kozikisa zamba.', 'Ebongi kozikisa zamba.', 'Esengeli kozikisa zamba.'], 0, "Ebongi : c'est bien ; avec te : ce n'est pas bien."),
        T('Esengeli ___ nzete mosusu.', "Il faut que nous plantions d'autres arbres.", ['tolona', 'tolonaki', 'tokolona'], 0, "Après esengeli, quand on dit qui doit agir : le subjonctif, to- + lona."),
        C('« Mobeko » veut dire :', ['la loi, la règle', 'le chef', 'la forêt'], 0, "Mobeko, pluriel mibeko : la loi, la règle. Mibeko ya kelasi : le règlement de l'école."),
      ],
    },
    {
      id: 'u23-l4', titre: 'Planter un arbre', type: 'dialogue',
      nouveaux: [
        L('libulu', 'libulu', 'trou', 'nom', { autresFr: ['fosse', 'nid-de-poule'], pluriel: 'mabulu', classe: '5/6 (li-/ma-)' }),
        L('kotima', 'kotima', 'creuser', 'verbe', { autresFr: ['bêcher'], ex: ['Tima libulu.', 'Creuse un trou.'] }),
      ],
      phrases: [],
      dialogue: {
        contexte: "Un lundi matin de septembre, derrière l'école, à la Tshopo (Kisangani). Pendant le week-end, un feu de brousse a brûlé le petit bois voisin. Maître Bosenge a apporté de jeunes plants ; Ruth et Gédéon doivent en planter un.",
        personnes: { A: 'Ruth', B: 'Gédéon' },
        repliques: [
          R('A', 'Gédéon, omoni zamba oyo ezikaki?', 'Gédéon, tu as vu le bois qui a brûlé ?'),
          R('B', 'Ee. Moto moko abwakaki zalimeti.', "Oui. Quelqu'un avait jeté une allumette."),
          R('A', 'Nzete ebele ezikaki.', 'Beaucoup d’arbres ont brûlé.'),
          R('B', 'Molakisi alobi esengeli tolona nzete ya sika.', 'Le maître a dit qu’il faut planter de nouveaux arbres.'),
          R('A', 'Bongo, tima libulu awa.', 'Alors, creuse un trou ici.'),
          R('B', 'Libulu oyo ekoki?', 'Ce trou suffit ?'),
          R('A', 'Ee. Tia nzete mpe sopa mai.', "Oui. Mets l'arbre et verse de l'eau."),
          R('B', 'Mbula ekoya, nzete ekokola noki.', "Quand la pluie viendra, l'arbre poussera vite."),
          R('A', 'Tobatela yango malamu!', 'Prenons-en bien soin !'),
        ],
      },
      exercices: [
        C('Pourquoi le bois a-t-il brûlé ?', ["Quelqu'un a jeté une allumette", 'La foudre est tombée', 'Un camion a pris feu'], 0, "« Moto moko abwakaki zalimeti » : quelqu'un avait jeté une allumette."),
        C("Qu'a dit le maître ?", ["Qu'il faut planter de nouveaux arbres", "Qu'il faut couper les arbres brûlés", "Qu'il faut rentrer à la maison"], 0, "« Esengeli tolona nzete ya sika »."),
        C('Que fait Gédéon en premier ?', ['Il creuse un trou', "Il verse de l'eau", 'Il coupe une branche'], 0, "« Tima libulu awa » : creuse un trou ici."),
        C("Quand l'arbre poussera-t-il vite ?", ['Quand la pluie viendra', 'Pendant la saison sèche', 'La nuit'], 0, "« Mbula ekoya, nzete ekokola noki »."),
      ],
    },
  ],
};
