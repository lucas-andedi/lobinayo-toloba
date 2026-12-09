// Unité 16, version vivante : Jolie apprend à cuisiner avec sa mère, Mama Bibiche, à Ngiri-Ngiri.
// L'allumage du mbabula, le poisson à écailler, le pondu de samedi avec son frère Kevin, puis le dimanche où Jolie cuisine seule.
import { P, R, Pe, Sc, Q, M } from '../lib.mjs';

export default {
  'u16-l1': {
    scene: Sc('cuisine-cour', 'matin', 'fleuve', [
      Pe('Mama Bibiche', 'adulte', 'f', 'pagne', 'cacao', 'foulard', 'montre', 'droite', null, 'Jolie, pelisa makala!'),
      Pe('Jolie', 'ado', 'f', 'tshirt', 'cannelle', 'tresses', 'porte', 'gauche', 'marmite', 'Mbeli ezali wapi?'),
    ], ['mbabula', 'marmite', 'cuillere', 'verre'],
    "Samedi, sept heures, dans la cuisine de la cour, à Ngiri-Ngiri. Mama Bibiche a décidé qu'aujourd'hui, Jolie apprendrait à faire le pondu de A à Z. Première leçon : le mbabula.",
    [
      R('Mama Bibiche', 'Jolie, pelisa makala!', 'Jolie, allume le charbon !'),
      R('Jolie', 'Ee, mama. Mbeli ezali wapi?', 'Oui, maman. Où est le couteau ?'),
      R('Mama Bibiche', 'Na kati ya nzungu. Zipa yango nsima.', 'Dans la marmite. Couvre-la après.'),
      R('Jolie', 'Makala ezali kozika malamu!', 'Le charbon prend bien !'),
    ]),
    phrases: [
      P('Mbabula ezali na libanda.', 'Le brasero est dehors.'),
      P('Mama asombi saki ya makala.', 'Maman a acheté un sac de charbon.'),
      P('Lutu na ngai ezali peto.', 'Ma cuillère est propre.'),
      P('Tia nzungu likolo ya mbabula.', 'Mets la marmite sur le brasero.'),
    ],
    situations: [
      Q("Ta mère va cuisiner, mais le brasero est froid. Elle te demande de l'aider. Que dit-elle ?",
        ['Pelisa makala.', 'Zimisa makala.', 'Somba makala.'],
        "Kopelisa : allumer. Zimisa, c'est éteindre, le contraire de ce qu'elle veut."),
      Q("La sauce bout et les mouches tournent autour. Tu dis à ton petit frère de couvrir la marmite.",
        ['Zipa nzungu.', 'Pelisa nzungu.', 'Longola nzungu.'],
        "Kozipa : couvrir. Les mouches resteront dehors."),
      Q("À table, tu as du riz mais pas de quoi le manger. Tu demandes une cuillère.",
        ['Pesa ngai lutu.', 'Pesa ngai mbeli.', 'Pesa ngai kopo.'],
        "Lutu : la cuillère. Avec un couteau ou un verre, le riz sera difficile à manger."),
      Q("Ton oncle a soif après le travail. Tu lui proposes à boire.",
        ['Nakopesa yo kopo ya mai?', 'Nakopesa yo lutu ya mai?', 'Nakopesa yo nzungu ya mai?'],
        "Kopo : le verre, le gobelet. Une marmite entière, c'est beaucoup !"),
    ],
    plusLoin: [
      M('likala', 'braise'),
      M('nkoni', 'bois de chauffage'),
      M('fulu', 'four'),
      M('mbeki', 'jarre, pot en terre'),
    ],
  },

  'u16-l2': {
    scene: Sc('cuisine-cour', 'matin', 'fleuve', [
      Pe('Mama Bibiche', 'adulte', 'f', 'pagne', 'cacao', 'foulard', 'parle', 'droite', null, 'Kata litungulu.'),
      Pe('Jolie', 'ado', 'f', 'tshirt', 'cannelle', 'tresses', 'assis', 'gauche', 'poisson', 'Palola mbisi?'),
    ], ['oignon', 'piment', 'huile', 'poisson'],
    "Neuf heures. Le charbon est rouge, l'eau chauffe. Sur un petit tabouret, Jolie a devant elle le poisson, les oignons et le piment ; sa mère lui explique les étapes une par une.",
    [
      R('Mama Bibiche', 'Liboso, kata litungulu.', "D'abord, coupe l'oignon."),
      R('Jolie', 'Nsima, napalola mbisi?', "Ensuite, j'écaille le poisson ?"),
      R('Mama Bibiche', 'Ee. Palola mbisi, tokotumba yango.', 'Oui. Écaille le poisson, on va le griller.'),
      R('Jolie', 'Mpe pilipili? Ezali makasi mingi!', "Et le piment ? Il est très fort !"),
    ]),
    phrases: [
      P('Tia mafuta mwa moke.', "Mets un peu d'huile."),
      P('Nalingi pilipili te.', "Je n'aime pas le piment."),
      P('Mai etoki.', "L'eau bout.", { vfr: ["L'eau a bouilli."] }),
      P('Kata nyama na mbeli.', 'Coupe la viande avec le couteau.'),
    ],
    situations: [
      Q("Ta mère prépare la sauce et ses yeux pleurent à cause des oignons. Elle te demande de prendre le relais.",
        ['Kata litungulu.', 'Kata pilipili.', 'Kata mbisi.'],
        "Litungulu : l'oignon, celui qui fait pleurer."),
      Q("Ton petit frère goûte la sauce et crie, la bouche en feu. Tu lui expliques.",
        ['Pilipili ezali makasi.', 'Mungwa ezali mingi.', 'Mai ezali malili.'],
        "Pilipili : le piment, qui brûle la bouche."),
      Q("Le poisson est encore couvert d'écailles. Ta tante te dit quoi faire.",
        ['Palola mbisi.', 'Tumba mbisi.', 'Tuta mbisi.'],
        "Kopalola : écailler. On grillera après, et on ne pile pas un poisson !"),
      Q("Ta grand-mère t'apprend à faire le pondu. Elle te montre le mortier et les feuilles.",
        ['Tuta pondu.', 'Tumba pondu.', 'Palola pondu.'],
        "Kotuta : piler. Les feuilles de manioc se pilent au mortier avant la cuisson."),
    ],
    plusLoin: [
      M('mafuta ya mbila', 'huile de palme'),
      M('mwamba', 'sauce d’arachide ou de noix de palme (la moambe)'),
      M('mosaka', 'sauce à l’huile de palme'),
      M('thomson', 'chinchard congelé, très courant au marché', { aVerifier: true }),
    ],
  },

  'u16-l3': {
    scene: Sc('cuisine-cour', 'midi', 'fleuve', [
      Pe('Mama Bibiche', 'adulte', 'f', 'pagne', 'cacao', 'foulard', 'montre', 'droite', null, 'Bakisa mungwa mwa moke.'),
      Pe('Jolie', 'ado', 'f', 'tshirt', 'cannelle', 'tresses', 'porte', 'gauche', 'marmite', null),
      Pe('Kevin', 'enfant', 'm', 'tshirt', 'cannelle', 'ras', 'parle', 'gauche', null, 'Tolya sikawa!'),
    ], ['mbabula', 'pondu', 'poisson'],
    "Midi. Le pondu cuit depuis deux heures. Kevin, le petit frère, tourne autour de la marmite en se plaignant d'avoir faim, pendant que Mama Bibiche donne ses dernières consignes.",
    [
      R('Mama Bibiche', 'Jolie, bakisa mungwa mwa moke.', 'Jolie, ajoute un peu de sel.'),
      R('Kevin', 'Mama, tolya sikawa!', 'Maman, mangeons maintenant !'),
      R('Mama Bibiche', 'Te! Kalinga mbisi liboso.', "Non ! Fais d'abord frire le poisson."),
      R('Jolie', 'Kevin, yaka, salisa ngai!', 'Kevin, viens, aide-moi !'),
    ]),
    phrases: [],
    situations: [
      Q("Toi et tes deux cousins devez préparer le repas. Tu leur dis de couper les oignons.",
        ['Bokata litungulu!', 'Kata litungulu!', 'Kokata litungulu te!'],
        "Bo- : l'ordre s'adresse à plusieurs. « Kokata te », ce serait le leur interdire."),
      Q("Ta petite sœur veut verser tout le pot de piment dans la sauce. Tu l'arrêtes.",
        ['Kotia pilipili mingi te!', 'Tia pilipili mingi!', 'Bakisa pilipili!'],
        "Pour interdire : l'infinitif complet, puis te. Les deux autres l'encourageraient !"),
      Q("Le repas est prêt et ton ami est dans la cour. Tu l'invites.",
        ['Yaka, tolya!', 'Kende, tolya!', 'Koya te!'],
        "Yaka : viens. Tolya : mangeons. « Koya te » lui dirait de ne pas venir."),
      Q("Au marché, devant les poissons, ta mère te laisse décider.",
        ['Pona mbisi oyo olingi.', 'Kalinga mbisi oyo olingi.', 'Sopa mbisi oyo olingi.'],
        "Kopona : choisir. On fera frire le poisson une fois à la maison."),
    ],
  },

  'u16-l4': {
    scene: Sc('cuisine-cour', 'midi', 'fleuve', [
      Pe('Jolie', 'ado', 'f', 'tshirt', 'cannelle', 'tresses', 'parle', 'droite', 'telephone', 'Mama! Supu ezali kozika!'),
    ], ['mbabula', 'marmite', 'feu'],
    "Dimanche, onze heures. La maison est vide, Mama Bibiche est à l'église. Devant le mbabula, Jolie tient la marmite d'une main et son téléphone de l'autre."),
    situations: [
      Q("Tu goûtes la sauce de ta grand-mère : elle est délicieuse. Tu le lui dis.",
        ['Ezali elengi mpenza!', 'Ezali mabe mpenza!', 'Ezali malili mpenza!'],
        "Mpenza : vraiment. Elengi : bon, délicieux."),
      Q("Ton petit frère a laissé tomber ton téléphone, qui ne s'allume plus.",
        ['Obebisi telefone na ngai!', 'Osombi telefone na ngai!', 'Obongisi telefone na ngai!'],
        "Kobebisa : abîmer, casser. Kobongisa, ce serait le réparer."),
      Q("Ton père te demande ce qu'on mange avec le fufu aujourd'hui.",
        ['Supu ya mbisi.', 'Mai ya mbisi.', 'Kopo ya mbisi.'],
        "Supu : la sauce. Le fufu se trempe dans la sauce."),
      Q("Ça sent le brûlé dans la cour. Tu cours retirer la marmite du feu, et tu le dis à ta mère.",
        ['Nalongoli nzungu na moto.', 'Natie nzungu na moto.', 'Nazipi nzungu na moto.'],
        "Kolongola : enlever, retirer. « Natie », ce serait l'avoir mise sur le feu."),
    ],
  },
};
