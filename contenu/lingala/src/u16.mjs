// Niveau 2, unité 16 : La cuisine (contrat §8).
// Feuilleton : à Ngiri-Ngiri, Mama Bibiche apprend à sa fille Jolie à préparer le pondu et le poisson, jusqu'au jour où Jolie cuisine seule.
import { L, P, C, T, R } from './lib.mjs';

const tx = (texte) => ({ type: 'texte', texte });
const ast = (texte) => ({ type: 'astuce', texte });
const tab = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exs = (...l) => ({ type: 'exemples', exemples: l.map(([texte, fr, o]) => ({ texte, fr, ...(o ?? {}) })) });

export const fiches = [
  {
    id: 'g-imperatif',
    titre: 'Coupe ! Coupez ! Coupons ! L’impératif',
    resume: "Pour donner un ordre, on enlève le ko- de l'infinitif : kokata → kata ! À plusieurs, bo- : bokata ! Pour interdire, l'infinitif suivi de te : kokata te !",
    blocs: [
      tx("Dans une cuisine, on ne fait que ça : donner des ordres. Coupe l'oignon, allume le feu, ajoute le sel, ne mets pas trop de piment. Bonne nouvelle : l'impératif est la forme la plus simple du verbe lingala. Tu prends l'infinitif et tu retires ko- : kokata, couper → kata ! coupe !"),
      tab(['Infinitif', 'À une personne', 'À plusieurs', 'Nous (allons !)'], [
        ['kokata (couper)', 'kata !', 'bokata !', 'tokata !'],
        ['kotuta (piler)', 'tuta !', 'botuta !', 'totuta !'],
        ['kozipa (couvrir)', 'zipa !', 'bozipa !', 'tozipa !'],
        ['kolamba (cuisiner)', 'lamba !', 'bolamba !', 'tolamba !'],
        ['kokende (aller)', 'kende !', 'bokende !', 'tokende !'],
        ['koya (venir)', 'yaka !', 'boya !', 'toya !'],
      ]),
      tx("À plusieurs personnes, on met bo- devant : « bokata litungulu ! », coupez les oignons ! Avec to- devant, c'est « allons-y, faisons-le » : « tolamba ! », cuisinons ! « Tokende ! », on y va ! Un seul verbe très courant est irrégulier : koya, venir, fait « yaka ! », viens !"),
      tx("Pour interdire, on ne prend pas la forme courte : on garde l'infinitif complet et on ajoute te à la fin. « Kotia pilipili mingi te ! » : ne mets pas trop de piment ! « Kobanga te ! » : n'aie pas peur ! C'est la même forme pour une ou plusieurs personnes."),
      tx("L'ordre tout seul peut sembler sec. Pour adoucir, ajoute « nabondeli yo » (je t'en prie), ou fais comme les Kinois, qui disent « pardon » pour « s'il te plaît » : « Pardon, pesa ngai lutu. » Les compléments se placent comme d'habitude : la personne d'abord, la chose ensuite."),
      exs(
        ['Kata litungulu.', "Coupe l'oignon."],
        ['Bopelisa makala!', 'Allumez le charbon !'],
        ['Totuta pondu.', 'Pilons le pondu.'],
        ['Kotia pilipili mingi te.', 'Ne mets pas trop de piment.'],
        ['Yaka, tolya!', 'Viens, mangeons !'],
      ),
      ast("Retiens la petite famille : kata (toi), bokata (vous), tokata (nous), kokata te (interdit). Le verbe ne bouge pas, seul le début change."),
    ],
  },
];

export const images = {
  nzungu: 'marmite', mbabula: 'mbabula', lutu: 'cuillere', kopo: 'verre', mafuta: 'huile', litungulu: 'oignon', pilipili: 'piment',
};

export const propres = ['Jolie', 'Bibiche', 'Kevin', 'Ngiri-Ngiri'];

export default {
  id: 'u16',
  titre: 'La cuisine',
  objectif: "Nommer les ustensiles et les ingrédients, suivre et donner les étapes d'une recette, avec l'impératif.",
  grammaire: ['g-imperatif'],
  culture: {
    titre: 'Le mbabula, le pondu et le liboke',
    texte: "Dans la plupart des parcelles de Kinshasa, on cuisine dehors, sur le mbabula, ce petit brasero de métal qu'on remplit de charbon de bois. Le charbon arrive en ville par camions entiers, dans de grands sacs, et les mamans l'achètent au sac ou au petit tas. Allumer le mbabula le matin, éventer les braises pour qu'elles prennent, c'est souvent le premier travail de la journée.\n\nLe pondu demande de la patience : on pile les feuilles de manioc au mortier, puis on les laisse cuire longtemps, avec de l'huile, de l'oignon et souvent du poisson salé. Pour les fêtes, on prépare volontiers le liboke : du poisson assaisonné, enveloppé dans des feuilles et cuit sur la braise. C'est le même mot que le « tas » du marché, parce que le poisson est serré dans son paquet de feuilles.",
  },
  lecons: [
    {
      id: 'u16-l1', titre: 'Les ustensiles', type: 'vocabulaire',
      nouveaux: [
        L('nzungu', 'nzungu', 'marmite', 'nom', { autresFr: ['casserole'], pluriel: 'banzungu', classe: '9/10 (pluriel en ba-)' }),
        L('mbabula', 'mbabula', 'brasero', 'nom', { autresFr: ['réchaud à charbon'], pluriel: 'bambabula', classe: '9/10 (pluriel en ba-)', note: "Le petit fourneau de métal où brûle le charbon de bois. Les Kinois disent mbabula même en parlant français." }),
        L('mbeli', 'mbeli', 'couteau', 'nom', { autresFr: ['machette'], pluriel: 'bambeli', classe: '9/10 (pluriel en ba-)' }),
        L('lutu', 'lutu', 'cuillère', 'nom', { pluriel: 'balutu', classe: '9/10 (pluriel en ba-)' }),
        L('kopo', 'kopo', 'verre', 'nom', { autresFr: ['gobelet', 'tasse'], pluriel: 'bakopo', classe: '9/10 (pluriel en ba-)', note: "Il sert aussi de mesure au marché : « kopo ya loso », un gobelet de riz." }),
        L('makala', 'makala', 'charbon de bois', 'nom', { autresFr: ['braises', 'charbon'], classe: '6 (ma-)', note: "Pluriel de likala, la braise. Makala est aussi le nom d'une commune de Kinshasa." }),
        L('kozipa', 'kozipa', 'couvrir', 'verbe', { autresFr: ['fermer', 'boucher'], ex: ['Zipa nzungu.', 'Couvre la marmite.'], note: "Le contraire : kozipola, ouvrir, décapsuler." }),
        L('kopelisa', 'kopelisa', 'allumer', 'verbe', { autresFr: ['faire brûler', 'démarrer'], ex: ['Pelisa makala.', 'Allume le charbon.'], note: "Pour le feu, et aussi pour démarrer un moteur." }),
      ],
      phrases: [
        P('Pesa ngai nzungu.', 'Donne-moi la marmite.'),
        P('Pelisa makala.', 'Allume le charbon.'),
        P('Zipa nzungu.', 'Couvre la marmite.'),
        P('Mbeli ezali wapi?', 'Où est le couteau ?'),
        P('Tolambaka na mbabula.', 'Nous cuisinons sur le brasero.'),
        P('Pesa ngai kopo ya mai.', "Donne-moi un verre d'eau."),
      ],
      exercices: [],
    },
    {
      id: 'u16-l2', titre: 'Les ingrédients', type: 'vocabulaire',
      nouveaux: [
        L('mafuta', 'mafuta', 'huile', 'nom', { autresFr: ['graisse'], classe: '6 (ma-)', note: "« Mafuta ya mbila » : l'huile de palme, rouge, celle du pondu. Attention : mafuta est aussi le pluriel de lifuta, le salaire." }),
        L('litungulu', 'litungulu', 'oignon', 'nom', { autresFr: ['ail'], pluriel: 'matungulu', classe: '5/6 (li-/ma-)' }),
        L('pilipili', 'pilipili', 'piment', 'nom', { pluriel: 'bapilipili', classe: '9/10 (pluriel en ba-)', note: "On le pile frais, ou on l'apporte à table dans un petit bol pour que chacun se serve." }),
        L('kotuta', 'kotuta', 'piler', 'verbe', { autresFr: ['écraser', 'cogner'], ex: ['Mama azali kotuta pondu.', 'Maman pile le pondu.'] }),
        L('kokata', 'kokata', 'couper', 'verbe', { autresFr: ['trancher', 'traverser'], ex: ['Kata litungulu.', "Coupe l'oignon."] }),
        L('kotokisa', 'kotokisa', 'faire bouillir', 'verbe', { formes: ['etoki', 'kotoka'], ex: ['Tokisa mai liboso.', "Fais d'abord bouillir l'eau."], note: "L'eau qui bout toute seule : « mai etoki »." }),
        L('kopalola', 'kopalola', 'écailler', 'verbe', { autresFr: ['racler', 'éplucher'], ex: ['Palola mbisi.', 'Écaille le poisson.'] }),
        L('kotumba', 'kotumba', 'griller', 'verbe', { autresFr: ['rôtir', 'brûler'], ex: ['Tokotumba mbisi.', 'Nous grillerons le poisson.'], note: "Les épis de maïs grillés sur la braise, au coin de la rue : « masangu ya kotumba »." }),
      ],
      phrases: [
        P('Kata litungulu.', "Coupe l'oignon."),
        P('Mama azali kotuta pondu.', 'Maman pile le pondu.'),
        P('Palola mbisi.', 'Écaille le poisson.'),
        P('Tokotumba mbisi na makala.', 'Nous grillerons le poisson sur les braises.'),
        P('Tokisa mai liboso.', "Fais d'abord bouillir l'eau."),
        P('Pilipili ezali makasi mingi.', 'Le piment est très fort.'),
      ],
      exercices: [],
    },
    {
      id: 'u16-l3', titre: 'Coupe, pile, goûte !', type: 'grammaire', fiche: 'g-imperatif',
      nouveaux: [
        L('kosopa', 'kosopa', 'verser', 'verbe', { autresFr: ['renverser', 'arroser'], ex: ['Sopa mai na nzungu.', "Verse l'eau dans la marmite."] }),
        L('kobakisa', 'kobakisa', 'ajouter', 'verbe', { autresFr: ['additionner'], ex: ['Bakisa mungwa.', 'Ajoute du sel.'], note: "Tu le retrouveras en calcul : additionner." }),
        L('kokalinga', 'kokalinga', 'frire', 'verbe', { autresFr: ['faire frire'], ex: ['Kalinga mbisi.', 'Fais frire le poisson.'], note: "« Mbala ya kokalinga » : les frites. On dit aussi kokalanga." }),
        L('kopona', 'kopona', 'choisir', 'verbe', { autresFr: ['élire', 'trier'], ex: ['Pona oyo olingi.', 'Choisis celui que tu veux.'], note: "Le même verbe sert pour les élections : « kopona mokonzi », élire un chef." }),
      ],
      phrases: [
        P('Sopa mai na nzungu.', "Verse l'eau dans la marmite."),
        P('Bakisa mungwa mwa moke.', 'Ajoute un peu de sel.'),
        P('Bokata litungulu!', 'Coupez les oignons !'),
        P('Tolamba pondu lelo.', "Faisons du pondu aujourd'hui."),
        P('Kotia pilipili mingi te.', 'Ne mets pas trop de piment.'),
        P('Pona mbisi ya malamu.', 'Choisis un bon poisson.'),
        P('Kalinga mbisi na mafuta.', "Fais frire le poisson dans l'huile."),
        P('Yaka, tolya!', 'Viens, mangeons !', { vfr: ['Viens manger !'] }),
      ],
      exercices: [
        C("Comment dit-on « coupe ! » à une seule personne ?", ['Kata!', 'Bokata!', 'Kokata!'], 0, "On retire ko- : kokata → kata. Bokata, c'est pour plusieurs."),
        T('Bana, ___ litungulu!', 'Les enfants, coupez les oignons !', ['bokata', 'kata', 'okata'], 0, "À plusieurs, bo- devant le verbe : bokata."),
        C("« Totuta pondu » veut dire :", ['Pilons le pondu', 'Nous avons pilé le pondu', 'Pile le pondu'], 0, "to- devant le verbe, sans autre marque : « faisons-le »."),
        T('___ pilipili mingi te!', 'Ne mets pas trop de piment !', ['Kotia', 'Natiaki', 'Akotia'], 0, "Pour interdire : l'infinitif complet, puis te. Natiaki et akotia parlent d'hier et de demain."),
        C('Comment dit-on « viens ! » ?', ['Yaka!', 'Koya!', 'Oyei!'], 0, "Koya est le verbe irrégulier de l'impératif : yaka, viens ! (et boya, venez !)."),
        T('___ mungwa mwa moke.', 'Ajoute un peu de sel.', ['Bakisa', 'Bakisi', 'Kobakisa'], 0, "L'ordre, c'est le verbe sans ko- : bakisa. Bakisi, c'est un passé."),
        C('Pour dire « allons-y ! », on dit :', ['Tokende!', 'Bokende!', 'Kende!'], 0, "to- : nous. Tokende, allons-y. Bokende vous envoie, kende t'envoie seul."),
        C("Ta mère crie « Bozipa nzungu ! ». À qui parle-t-elle ?", ['À plusieurs personnes', 'À une seule personne', 'À elle-même'], 0, "Bo- au début : l'ordre s'adresse à plusieurs."),
      ],
    },
    {
      id: 'u16-l4', titre: 'Jolie cuisine seule', type: 'dialogue',
      nouveaux: [
        L('supu', 'supu', 'sauce', 'nom', { autresFr: ['soupe', 'bouillon'], pluriel: 'basupu', classe: '9/10 (pluriel en ba-)', note: "Du français « soupe ». La sauce où l'on trempe le fufu ou la chikwangue." }),
        L('kobebisa', 'kobebisa', 'abîmer', 'verbe', { autresFr: ['gâcher', 'casser', 'gâter'], ex: ['Obebisi telefone na ngai!', 'Tu as cassé mon téléphone !'] }),
        L('mpenza', 'mpenza', 'vraiment', 'adverbe', { autresFr: ['très', 'tout à fait'], ex: ['Ezali elengi mpenza!', "C'est vraiment bon !"] }),
      ],
      phrases: [],
      dialogue: {
        contexte: "Dimanche, onze heures, à Ngiri-Ngiri. Mama Bibiche est à une réunion de l'église ; pour la première fois, Jolie prépare seule le pondu du repas de midi. Le téléphone collé à l'oreille, elle appelle sa mère.",
        personnes: { A: 'Jolie', B: 'Mama Bibiche' },
        repliques: [
          R('A', 'Mama, natuti pondu. Nasala nini sikawa?', "Maman, j'ai pilé le pondu. Je fais quoi maintenant ?"),
          R('B', 'Sopa mai na nzungu, mpe zipa yango.', "Verse l'eau dans la marmite, et couvre-la."),
          R('A', 'Natie mungwa. Nabakisa pilipili?', "J'ai mis le sel. J'ajoute du piment ?"),
          R('B', 'Mwa moke kaka! Tata alingi pilipili mingi te.', "Juste un peu ! Papa n'aime pas trop le piment."),
          R('A', 'Mama! Supu ezali kozika!', 'Maman ! La sauce brûle !'),
          R('B', 'Longola nzungu na moto mbangu!', 'Retire vite la marmite du feu !'),
          R('A', 'Nalongoli yango. Nabebisi bilei?', "Je l'ai retirée. J'ai gâché le repas ?"),
          R('B', 'Te, likambo te. Meka supu.', "Non, ce n'est rien. Goûte la sauce."),
          R('A', 'Mama, ezali elengi mpenza!', "Maman, c'est vraiment bon !"),
          R('B', 'Malamu mingi! Nakoya noki.', "Très bien ! J'arrive vite."),
        ],
      },
      exercices: [
        C("Que doit faire Jolie après avoir versé l'eau ?", ['Couvrir la marmite', 'Ajouter du piment', 'Éteindre le feu'], 0, "« Sopa mai na nzungu, mpe zipa yango » : verse l'eau, et couvre la marmite."),
        C('Pourquoi faut-il peu de piment ?', ["Le papa n'aime pas trop le piment", "Il n'y en a plus", 'Le piment coûte cher'], 0, "« Tata alingi pilipili mingi te »."),
        C('Que se passe-t-il pendant la cuisson ?', ['La sauce brûle', "Le feu s'éteint", 'Le papa rentre'], 0, "« Supu ezali kozika ! » : la sauce brûle !"),
        C('Le repas est-il gâché ?', ['Non : la sauce est vraiment bonne', 'Oui : il faut tout jeter', 'On ne le sait pas'], 0, "« Ezali elengi mpenza ! » : c'est vraiment bon !"),
      ],
    },
  ],
};
