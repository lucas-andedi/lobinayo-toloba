// Unité 20 (niveau 2) : Les idées. Le feuilleton : on retrouve Ngalula et son
// amie Mbelu à Kananga (unité 10). Le cours sur la paix avec Mamu Kabedi, la
// dispute entre les deux amies, le conseil de l'oncle Mutombo, puis la
// réconciliation.
import { P, L, C, T, R, X, Pe, E, S, M } from './h.mjs';

const texte = (t) => ({ type: 'texte', texte: t });
const astuce = (t) => ({ type: 'astuce', texte: t });
const tableau = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exemples = (...ex) => ({ type: 'exemples', exemples: ex });

export const images = {};

export const fiches = [
  {
    id: 'g-avis',
    titre: 'Je pense que… : donner son avis',
    resume: "Pour dire ce que tu penses, ce que tu trouves ou ce que quelqu'un a dit, fais suivre le verbe de ne, « que » : ndi ngela meji ne…, je pense que…",
    blocs: [
      texte("Penser, en ciluba, se dit kuela meji, « lancer des pensées », avec le même kuela que dans kuela mbila, lancer un cri. Pour demander l'avis de quelqu'un : udi wela meji kayi ?, qu'en penses-tu ? Pour répondre : ndi ngela meji ne…, je pense que… Le petit ne que tu connais (« et », « avec ») joue ici le rôle de « que ». Tu peux aussi dire ndi mmona ne…, « je vois que », c'est-à-dire « je trouve que »."),
      tableau(['Pour…', 'Tu dis'], [
        ["demander l'avis", 'Udi wela meji kayi ?'],
        ['dire ce que tu penses', 'Ndi ngela meji ne…'],
        ['dire ce que tu trouves', 'Ndi mmona ne…'],
        ["rapporter ce qu'on a dit", 'Wakamba ne…'],
        ["être d'accord", 'Eyo, bulelela.'],
        ["ne pas être d'accord", 'To, ki nunku to.'],
        ['demander pourquoi', 'Bua cinyi ?'],
        ['expliquer', 'Bualu…']
      ]),
      texte("Pour justifier ton avis, commence ta phrase par bualu, « parce que ». C'est le même mot que bualu, l'affaire, la chose qui arrive : « Bua cinyi ? — Bualu ndi ne ciji », pourquoi ? parce que je suis en colère. Et pour contredire sans blesser, le plus simple est « To, ki nunku to » : non, ce n'est pas ainsi."),
      exemples(
        X('Ndi mmona ne dishima didi dibi.', 'Je trouve que le mensonge est mauvais.'),
        X('Udi wela meji kayi ?', "Qu'en penses-tu ?"),
        X('Nudi nuela meji kayi ?', "Qu'en pensez-vous ?"),
        X('To, ki nunku to.', "Non, ce n'est pas comme ça.", true),
        X('Bua cinyi ? Bualu ndi ne ciji.', 'Pourquoi ? Parce que je suis en colère.', true),
        X('Ndi ngela meji ne Mbelu udi ne ciji.', 'Je pense que Mbelu est en colère.')
      ),
      astuce("Les sentiments se disent presque tous avec kuikala ne, « être avec » : ndi ne disanka, je suis content ; ndi ne ciji, je suis en colère ; ndi ne buowa, j'ai peur ; ndi ne kanyinganyinga, je suis triste. Une seule construction, et tu peux dire tout ce que tu ressens.")
    ]
  }
];

const ngalula = (pose, regard, bulle = null, tenue = 'uniforme', tient = null) => Pe('Ngalula', 'ado', 'f', tenue, 'cannelle', 'tresses', pose, regard, tient, bulle);
const mbelu = (pose, regard, bulle = null, tenue = 'uniforme', tient = null) => Pe('Mbelu', 'ado', 'f', tenue, 'ebene', 'nattes', pose, regard, tient, bulle);

export const unite = {
  id: 'u20',
  titre: 'Les idées',
  objectif: "Parler de la paix, de la vérité, du courage et de l'amitié, dire ce qu'on ressent, et donner son avis simplement.",
  grammaire: ['g-avis'],
  culture: {
    titre: 'Kuela meji : penser en ciluba',
    texte:
      "Au Kasaï, une idée forte se dit volontiers avec un proverbe. Dans une discussion de famille, l'aîné qui prend la parole en glisse souvent un, et tout le monde comprend la leçon sans qu'il ait besoin de la répéter. Tu en trouveras plusieurs à la fin de ce cours, comme « Mudi tatu mmudi muana », tel père, tel fils.\n\nLa langue elle-même est pleine d'images. Penser, c'est kuela meji, « lancer des pensées ». Et les sentiments se logent dans le cœur, mucima : on parle d'un cœur fort pour le courage, et d'un cœur faible pour la peur. Quand tu apprends ces mots, tu n'apprends pas seulement à traduire, tu apprends à voir les choses comme on les voit à Kananga ou à Mbuji-Mayi."
  },
  lecons: [
    {
      id: 'u20-l1', titre: 'La paix et la vérité', type: 'vocabulaire',
      lex: [
        L('ditalala', 'ditalala', 'paix', 'nom', { af: ['calme', 'tranquillité'], cl: '5 (di-)', ex: ['Tudi basue ditalala.', 'Nous voulons la paix.'] }),
        L('bulelela', 'bulelela', 'vérité', 'nom', { af: ['vrai', 'vraiment'], cl: '14 (bu-)', ex: ['Udi wamba bulelela.', 'Il dit la vérité.'], note: 'Eyo, bulelela : oui, c’est vrai.' }),
        L('dishima', 'dishima', 'mensonge', 'nom', { pl: 'mashimi', cl: '5/6 (di-/ma-)', ex: ['Dishima didi dibi.', "Le mensonge, c'est mal."] }),
        L('kushima', 'kushima', 'mentir', 'verbe', { ex: ['Kushimi, muananyi !', 'Ne mens pas, mon enfant !'] }),
        L('dikima', 'dikima', 'courage', 'nom', { cl: '5 (di-)', ex: ['Udi ne dikima be.', 'Il a beaucoup de courage.'], av: true }),
        L('lutulu', 'lutulu', 'patience', 'nom', { af: ['calme'], cl: '11 (lu-)', ex: ['Ikala ne lutulu.', 'Sois patient.'] }),
        L('kunemeka', 'kunemeka', 'respecter', 'verbe', { af: ['honorer'], ex: ['Nemeka baledi bebe.', 'Respecte tes parents.'] }),
        L('kanemu', 'kanemu', 'respect', 'nom', { af: ['politesse'], cl: '12 (ka-)', ex: ['Bana badi ne kanemu.', 'Les enfants sont respectueux.'] })
      ],
      phrases: [
        P('Tudi basue ditalala.', 'Nous voulons la paix.'),
        P('Udi wamba bulelela.', 'Il dit la vérité.', { vf: ['Elle dit la vérité.'] }),
        P('Dishima didi dibi.', "Le mensonge, c'est mal."),
        P('Kushimi, muananyi !', 'Ne mens pas, mon enfant !'),
        P('Udi ne dikima be.', 'Il a beaucoup de courage.'),
        P('Ikala ne lutulu.', 'Sois patient.'),
        P('Nemeka baledi bebe.', 'Respecte tes parents.'),
        P('Ditalala ne bulelela.', 'La paix et la vérité.'),
        P('Bana badi ne kanemu.', 'Les enfants sont respectueux.')
      ],
      scene: {
        decor: 'salle-de-classe', moment: 'matin', paysage: 'terre-rouge',
        personnages: [
          Pe('Mamu Kabedi', 'adulte', 'f', 'robe', 'brun', 'chignon', 'parle', 'droite', 'craie', 'Dishima didi dibi.'),
          ngalula('salue', 'gauche', 'Ditalala ne bulelela !'),
          mbelu('assis', 'gauche')
        ],
        objets: ['tableau-noir', 'livre'],
        recit: "Mercredi matin, à Kananga, dans la classe de Mamu Kabedi. Au tableau, deux mots : ditalala et bulelela. La maîtresse demande aux élèves ce qui rend une classe paisible. Ngalula lève la main la première.",
        echange: [
          E('Mamu Kabedi', 'Lelu : malu a ditalala.', "Aujourd'hui : la paix."),
          E('Ngalula', 'Ditalala ne bulelela, mamu !', 'La paix et la vérité, madame !'),
          E('Mamu Kabedi', 'Bimpe be ! Dishima didi dibi.', "Très bien ! Le mensonge, c'est mal.")
        ]
      },
      situations: [
        S("Ton petit frère jure qu'il n'a pas touché aux beignets, la bouche encore pleine de sucre.", ['Kushimi, muananyi !', 'Ikala ne lutulu.', 'Udi wamba bulelela.'], 0, 'kushimi, ne mens pas. Dire qu’il dit la vérité, ce serait le croire !'),
        S("Ton cousin s'énerve parce que le bus est en retard. Tu lui dis d'être patient.", ['Ikala ne lutulu.', 'Kushimi, muananyi !', 'Udi ne dikima be.'], 0, 'ikala ne lutulu, « sois avec la patience » : sois patient.'),
        S("Ton petit frère répond mal à votre père. Tu lui rappelles de respecter ses parents.", ['Nemeka baledi bebe.', 'Tudi basue ditalala.', 'Dishima didi dibi.'], 0, 'nemeka, respecte ; baledi bebe, tes parents.'),
        S("Ton ami a plongé dans la rivière pour sauver un enfant. Tu racontes à ta mère qu'il est très courageux.", ['Udi ne dikima be.', 'Udi ne buowa be.', 'Udi ne lutulu.'], 0, 'dikima, le courage. Buowa, c’est la peur : tout le contraire !')
      ],
      plusLoin: [
        M('mashimi', 'les mensonges'),
        M('lupandu', 'le salut, la sécurité'),
        M('mucima mukole', 'un cœur fort : le courage', true),
        M('mucima mutekete', 'un cœur faible : la peur', true),
        M('mvita', 'la guerre')
      ]
    },
    {
      id: 'u20-l2', titre: 'Amitié et sentiments', type: 'vocabulaire',
      lex: [
        L('mulunda', 'mulunda', 'ami', 'nom', { af: ['amie', 'camarade'], pl: 'balunda', cl: '1/2 (mu-/ba-)', ex: ['Mbelu udi mulunda wanyi.', 'Mbelu est mon amie.'] }),
        L('bulunda', 'bulunda', 'amitié', 'nom', { cl: '14 (bu-)' }),
        L('dinanga', 'dinanga', 'amour', 'nom', { af: ['affection'], cl: '5 (di-)', ex: ['Dinanga dia mamu didi dinene.', "L'amour d'une maman est grand."] }),
        L('kunanga', 'kunanga', 'aimer', 'verbe', { ex: ['Ndi nnanga baledi banyi.', "J'aime mes parents."], note: 'On entend aussi kusua dans ce sens : ndi nkusua, je t’aime.' }),
        L('ciji', 'ciji', 'colère', 'nom', { cl: '7 (ci-)', ex: ['Udi ne ciji.', 'Il est en colère.'] }),
        L('kanyinganyinga', 'kanyinganyinga', 'tristesse', 'nom', { af: ['chagrin'], cl: '12 (ka-)', ex: ['Ndi ne kanyinganyinga.', 'Je suis triste.'], av: true }),
        L('kuseka', 'kuseka', 'rire', 'verbe', { ex: ['Bana badi baseka.', 'Les enfants rient.'] }),
        L('ditekemena', 'ditekemena', 'espoir', 'nom', { cl: '5 (di-)', ex: ['Ndi ne ditekemena.', "J'ai de l'espoir."], note: 'De kutekemena, espérer.', av: true })
      ],
      phrases: [
        P('Mbelu udi mulunda wanyi.', 'Mbelu est mon amie.'),
        P('Ndi nnanga baledi banyi.', "J'aime mes parents."),
        P('Udi ne ciji.', 'Il est en colère.', { vf: ['Elle est en colère.'] }),
        P('Ndi ne kanyinganyinga.', 'Je suis triste.', { av: true }),
        P('Bana badi baseka.', 'Les enfants rient.'),
        P('Ndi ne ditekemena.', "J'ai de l'espoir.", { av: true }),
        P('Balunda banyi badi ku kalasa.', "Mes amis sont à l'école."),
        P('Dinanga dia mamu didi dinene.', "L'amour d'une maman est grand."),
        P('Bulunda ne disanka.', "L'amitié et la joie.")
      ],
      scene: {
        decor: 'parcelle', moment: 'soir', paysage: 'terre-rouge',
        personnages: [
          Pe('Kalala', 'adulte', 'm', 'chemise', 'cannelle', 'courts', 'parle', 'droite', null, 'Kucinyi. Udi mulunda webe.'),
          ngalula('assis', 'gauche', 'Mbelu udi ne ciji.', 'robe')
        ],
        objets: ['arbre', 'lampe'],
        recit: "Le soir, dans la cour, sous le manguier. Ngalula est assise seule, sans parler. Son grand frère Kalala rentre du marché et voit tout de suite que quelque chose ne va pas.",
        echange: [
          E('Kalala', 'Ngalula, udi ne kanyinganyinga anyi ?', 'Ngalula, tu es triste ?'),
          E('Ngalula', 'Eyo. Mbelu udi ne ciji.', 'Oui. Mbelu est en colère contre moi.'),
          E('Kalala', 'Kucinyi. Udi mulunda webe.', "Ne t'en fais pas. C'est ton amie.")
        ]
      },
      situations: [
        S("Ta tante demande qui est la fille qui t'attend au portail. C'est ton amie.", ['Udi mulunda wanyi.', 'Udi muanetu.', 'Udi muenyi.'], 0, 'mulunda, l’ami, l’amie. Muanetu voudrait dire ta sœur.'),
        S("Ta mère te trouve assise seule, les yeux rouges, et demande ce qui ne va pas.", ['Ndi ne kanyinganyinga.', 'Ndi ne disanka.', 'Ndi ne nzala.'], 0, 'kanyinganyinga, la tristesse. Avec les yeux rouges, ce n’est ni la joie ni la faim.', true),
        S("Ton frère a cassé ton téléphone. Ton père demande comment tu te sens.", ['Ndi ne ciji.', 'Ndi ne disanka.', 'Ndi nnanga baledi banyi.'], 0, 'ciji, la colère : ndi ne ciji, je suis en colère.'),
        S("De la cuisine, ta grand-mère entend de grands éclats de rire dans la cour.", ['Bana badi baseka.', 'Bana badi bela mbila.', 'Udi ne ciji.'], 0, 'baseka, ils rient. Bela mbila, ce serait des cris.')
      ],
      plusLoin: [
        M('balunda', 'les amis'),
        M('mucima', 'le cœur'),
        M('kaseku', 'le rire', true),
        M('kutekemena', 'espérer'),
        M('kusanka', 'se réjouir', true)
      ]
    },
    {
      id: 'u20-l3', titre: 'Je pense que… : donner son avis', type: 'grammaire', fiche: 'g-avis',
      lex: [
        L('meji', 'meji', 'pensées', 'nom', { af: ['idées', 'intelligence', 'sagesse'], cl: '6 (ma-)' }),
        L('kuela-meji', 'kuela meji', 'penser', 'expression', { af: ['réfléchir'], ex: ['Udi wela meji kayi ?', "Qu'en penses-tu ?"], note: 'Mot à mot « lancer des pensées ».' }),
        L('nunku', 'nunku', 'ainsi', 'adverbe', { af: ['comme ça', 'de cette façon'], ex: ['To, ki nunku to.', "Non, ce n'est pas comme ça."] })
      ],
      phrases: [
        P('Udi wela meji kayi ?', "Qu'en penses-tu ?"),
        P('Ndi mmona ne dishima didi dibi.', 'Je trouve que le mensonge est mauvais.'),
        P('To, ki nunku to.', "Non, ce n'est pas comme ça.", { av: true }),
        P('Eyo, bulelela.', "Oui, c'est vrai."),
        P('Bua cinyi ? Bualu ndi ne ciji.', 'Pourquoi ? Parce que je suis en colère.', { av: true }),
        P('Ndi ngela meji ne Mbelu udi ne ciji.', 'Je pense que Mbelu est en colère.'),
        P('Wakamba ne udi ne kanyinganyinga.', "Elle a dit qu'elle était triste.")
      ],
      exercices: [
        T('Udi ___ meji kayi ?', "Qu'en penses-tu ?", ['wela', 'ngela', 'bela'], 0, 'u- + ela donne wela : tu penses. Ngela, c’est « je » ; bela, « ils ».'),
        T('Ndi ___ meji ne udi mulunda muimpe.', 'Je pense que tu es une bonne amie.', ['ngela', 'wela', 'bela'], 0, 'Avec « je », n- + ela donne ngela.'),
        T('Ndi mmona ___ dishima didi dibi.', 'Je trouve que le mensonge est mauvais.', ['ne', 'bua', 'kadi'], 0, 'Après voir, dire ou penser, ne veut dire « que ».'),
        C("Comment dire, sans brusquer, que tu n'es pas d'accord ?", ['To, ki nunku to.', 'Eyo, bulelela.', 'Bua cinyi ?'], 0, "To, ki nunku to : non, ce n'est pas ainsi. Eyo, bulelela serait au contraire « oui, c'est vrai ».", true),
        C('Dans « Bua cinyi ? Bualu ndi ne ciji », bualu veut dire…', ['parce que', 'pourquoi', 'colère'], 0, "bualu, c'est « l'affaire » ; en tête d'explication, il sert de « parce que ».", true),
        T('Wakamba ___ udi ne kanyinganyinga.', "Elle a dit qu'elle était triste.", ['ne', 'bua', 'ku'], 0, 'Pour rapporter des paroles : wakamba ne…, il a dit que…'),
        C('Que veut dire mot à mot « kuela meji » ?', ['lancer des pensées : réfléchir', 'manger une idée', 'perdre la tête'], 0, 'kuela, lancer, comme dans kuela mbila ; meji, les pensées.'),
        C("Pour demander l'avis de toute la classe, la maîtresse dit…", ['Nudi nuela meji kayi ?', 'Udi wela meji kayi ?', 'Ndi ngela meji.'], 0, "nu- : vous. Nudi nuela meji kayi ? : qu'en pensez-vous ?")
      ],
      scene: {
        decor: 'salon', moment: 'soir', paysage: 'terre-rouge',
        personnages: [
          ngalula('parle', 'droite', 'Udi wela meji kayi ?', 'robe'),
          Pe('Manseba Mutombo', 'adulte', 'm', 'costume', 'ebene', 'courts', 'assis', 'gauche', null, 'Bulunda budi bualu bunene.')
        ],
        objets: ['chaise', 'radio'],
        recit: "Dimanche soir, au salon. L'oncle Mutombo est passé, comme souvent. Ngalula lui raconte sa dispute avec Mbelu et lui demande conseil.",
        echange: [
          E('Ngalula', 'Manseba, udi wela meji kayi ?', "Tonton, qu'en penses-tu ?"),
          E('Manseba Mutombo', 'Bulunda budi bualu bunene.', "L'amitié, c'est quelque chose d'important.", true),
          E('Ngalula', 'Eyo, bulelela.', "Oui, c'est vrai.")
        ]
      },
      situations: [
        S("En classe, tu veux savoir ce que pense ton voisin de l'exposé.", ['Udi wela meji kayi ?', 'Ndi ngela meji.', 'Eyo, bulelela.'], 0, 'udi wela meji kayi ?, qu’en penses-tu ?'),
        S("Ton ami affirme que mentir, ce n'est pas grave. Tu n'es pas d'accord.", ['To, ki nunku to.', 'Eyo, bulelela.', 'Kakuena bualu to.'], 0, "To, ki nunku to : non, ce n'est pas ainsi.", true),
        S("Ton oncle dit que l'amitié est une chose importante. Tu es d'accord.", ['Eyo, bulelela.', 'To, ki nunku to.', 'Bua cinyi ?'], 0, "Eyo, bulelela : oui, c'est vrai."),
        S("Ta mère demande pourquoi tu ne parles plus à ton frère. Tu es en colère.", ['Bualu ndi ne ciji.', 'Bualu ndi ne disanka.', 'Bua cinyi ?'], 0, 'bualu…, parce que… ; ndi ne ciji, je suis en colère.', true)
      ]
    },
    {
      id: 'u20-l4', titre: 'Faire la paix', type: 'dialogue',
      lex: [
        L('kuluangana', 'kuluangana', 'se disputer', 'verbe', { af: ['se battre'], av: true }),
        L('luse', 'luse', 'pitié', 'nom', { af: ['pardon', 'bonté'], cl: '11 (lu-)', note: 'Nfuilaku luse : aie pitié de moi, pardonne-moi.', av: true })
      ],
      dialogue: {
        contexte: "Lundi, à la récréation, dans la cour de l'école à Kananga. Ngalula a raconté un secret de Mbelu à une autre camarade, Kanku. Depuis, Mbelu ne lui parle plus. Ngalula s'approche d'elle.",
        personnes: { A: 'Ngalula', B: 'Mbelu' },
        repliques: [
          R('A', 'Mbelu, moyo. Ndi musue kuakula ne wewe.', 'Mbelu, salut. Je voudrais te parler.'),
          R('B', 'Bua cinyi ? Ndi ne ciji.', 'Pourquoi ? Je suis en colère.'),
          R('A', 'Ndi mumanye. Ngakamba malu ebe kudi Kanku.', "Je sais. J'ai raconté tes secrets à Kanku.", true),
          R('B', 'Eyo ! Bua cinyi wakenza nunku ?', 'Oui ! Pourquoi tu as fait ça ?'),
          R('A', 'Ngakenza bibi. Nfuilaku luse, Mbelu.', "J'ai mal agi. Pardonne-moi, Mbelu.", true),
          R('B', 'Bulelela, ndi ne kanyinganyinga.', "C'est vrai que je suis triste."),
          R('A', 'Udi mulunda wanyi. Katuena basue kuluangana to.', "Tu es mon amie. Nous ne voulons pas nous disputer."),
          R('B', 'Eyo… Kadi kushimi kabidi !', 'Oui… Mais ne recommence plus !', true),
          R('A', 'Nengikale ne kanemu. Tudi ne ditalala anyi ?', 'Je te respecterai. On fait la paix ?', true),
          R('B', 'Eyo, tudi ne ditalala !', 'Oui, on fait la paix !')
        ]
      },
      exercices: [
        C('Pourquoi Mbelu est-elle en colère ?', ['Ngalula a raconté ses secrets à Kanku', 'Ngalula a volé son téléphone', 'Ngalula est arrivée en retard'], 0, '« Ngakamba malu ebe kudi Kanku » : j’ai dit tes affaires à Kanku.'),
        C('Que fait Ngalula ?', ['Elle reconnaît sa faute et demande pardon', 'Elle ment', 'Elle se met en colère'], 0, '« Ngakenza bibi. Nfuilaku luse » : j’ai mal agi, pardonne-moi.'),
        C('Comment se sent Mbelu ?', ['Triste', 'Contente', 'Malade'], 0, '« Ndi ne kanyinganyinga » : je suis triste.'),
        C('Comment finit la scène ?', ['Les deux amies font la paix', 'Elles se disputent encore', "Mbelu s'en va"], 0, '« Eyo, tudi ne ditalala ! »')
      ],
      scene: {
        decor: 'cour-ecole', moment: 'midi', paysage: 'terre-rouge',
        personnages: [
          ngalula('parle', 'droite', 'Nfuilaku luse, Mbelu.'),
          mbelu('ecoute', 'gauche', 'Eyo, tudi ne ditalala !')
        ],
        objets: ['ecole', 'arbre'],
        recit: "Lundi, dix heures, la récréation. Mbelu est assise seule près du mât du drapeau. Ngalula prend son courage à deux mains et va s'asseoir à côté d'elle."
      },
      situations: [
        S("Tu as bousculé quelqu'un sans le vouloir et il a renversé son eau. Tu t'excuses.", ['Nfuilaku luse.', 'Tuasakidila.', 'Shala bimpe.'], 0, 'Nfuilaku luse : pardonne-moi. Tuasakidila, c’est merci : pas vraiment de circonstance !', true),
        S("Après une dispute, tu dis à ton amie que vous ne voulez pas vous fâcher.", ['Katuena basue kuluangana to.', 'Udi ne ciji.', 'Bua cinyi ?'], 0, 'katuena basue…, nous ne voulons pas… ; kuluangana, se disputer.'),
        S("Ta mère demande comment ça va avec ton amie après la dispute. Vous vous êtes réconciliées.", ['Tudi ne ditalala.', 'Ndi ne kanyinganyinga.', 'Udi ne ciji.'], 0, 'tudi ne ditalala, nous sommes en paix.')
      ]
    }
  ]
};
