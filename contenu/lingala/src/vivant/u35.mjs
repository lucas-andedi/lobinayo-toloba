// Unité 35, version vivante : Mama Mamie, sa fille Carine, 15 ans, et Papa Ilunga, le nouveau voisin, dans une parcelle de Kalamu.
// L'assiette offerte au nouveau venu, la radio de minuit, Carine qui frappe à la porte au matin, puis le pain chaud des excuses.
import { R, Pe, Sc, Q, M } from '../lib.mjs';

export default {
  'u35-l1': {
    scene: Sc('parcelle', 'midi', 'immeubles', [
      Pe('Mama Mamie', 'adulte', 'f', 'pagne', 'cacao', 'foulard', 'parle', 'droite', null, 'Pesa tata Ilunga bilei oyo.'),
      Pe('Carine', 'ado', 'f', 'robe', 'brun', 'tresses', 'porte', 'gauche', 'assiette', 'Mpo na nini, mama?'),
      Pe('Papa Ilunga', 'adulte', 'm', 'chemise', 'ebene', 'courts', 'salue', 'gauche', null, 'Bozali na boboto mingi.'),
    ], ['marmite', 'mbabula'],
    "Un dimanche midi à Kalamu. Un nouveau locataire a posé ses cartons dans la pièce du fond, près du manguier. Mama Mamie remplit une assiette de riz et de poisson et la tend à sa fille.",
    [
      R('Mama Mamie', 'Carine, pesa tata Ilunga bilei oyo.', 'Carine, donne ce repas à papa Ilunga.'),
      R('Carine', 'Mpo na nini, mama?', 'Pourquoi, maman ?'),
      R('Mama Mamie', 'Azali mozalani na biso ya sika.', "C'est notre nouveau voisin."),
      R('Papa Ilunga', 'Matondi! Bozali na boboto mingi.', 'Merci ! Vous êtes bien gentilles.'),
    ]),
    situations: [
      Q("Ta voisine a gardé ton petit frère tout l'après-midi. Tu la remercies de sa gentillesse.",
        ['Matondi mpo na boboto na yo.', 'Matondi mpo na mbongo na yo.', 'Matondi mpo na ndako na yo.'],
        "Boboto : la gentillesse."),
      Q("Un monsieur qui cherche son chemin te demande qui habite la maison d'à côté. C'est Papa Ilunga, il loue la pièce du fond.",
        ['Ezali tata Ilunga, mozalani na biso.', 'Ezali tata Ilunga, mokolo ndako.', 'Ezali tata Ilunga, mwana na ngai.'],
        "Mozalani : le voisin. Le mokolo ndako, c'est le propriétaire, et Papa Ilunga n'est que locataire."),
      Q("Le propriétaire passe dans la cour à la fin du mois. Ta petite sœur demande ce qu'il veut.",
        ['Alingi mbongo ya ndako.', 'Alingi kokabolela biso bilei.', 'Alingi kofanda na biso.'],
        "Mbongo ya ndako : le loyer. C'est le jour où il vient le chercher."),
    ],
    plusLoin: [
      M('mopaya', "l'invité, l'étranger"),
      M('koyamba', 'accueillir'),
      M('koyokana', "s'entendre, vivre en bons termes"),
      M('kimia', 'la paix'),
    ],
  },

  'u35-l2': {
    scene: Sc('chambre', 'nuit', 'aucun', [
      Pe('Carine', 'ado', 'f', 'tshirt', 'brun', 'tresses', 'assis', 'droite', null, 'Makelele oyo esilikisi ngai.'),
      Pe('Mama Mamie', 'adulte', 'f', 'pagne', 'cacao', 'foulard', 'ecoute', 'gauche', null, 'Lobi tokoloba na ye.'),
    ], ['lampe', 'radio'],
    "Minuit passé. De l'autre côté du mur, la radio de Papa Ilunga joue une vieille rumba, à fond. Carine, qui a un contrôle de maths à sept heures, s'assoit dans son lit, l'oreiller sur la tête.",
    [
      R('Carine', 'Mama, miziki ezali makasi koleka!', 'Maman, la musique est beaucoup trop forte !'),
      R('Mama Mamie', 'Ezali tata Ilunga lisusu.', 'Encore papa Ilunga.'),
      R('Carine', 'Makelele oyo esilikisi ngai.', "Ce bruit m'énerve."),
      R('Mama Mamie', 'Lala. Lobi tokoloba na ye.', 'Dors. Demain on lui parlera.'),
    ]),
    situations: [
      Q("Ton cousin met de la musique à fond pendant que tu révises. Tu lui demandes poliment de baisser.",
        ['Kitisa mongongo, nabondeli yo.', 'Beta miziki makasi, nabondeli yo.', 'Kitisa mai, nabondeli yo.'],
        "Kitisa mongongo : baisse le son. Nabondeli yo rend la demande polie."),
      Q("Deux voisines crient dans la cour à cause d'un seau d'eau. Ta grand-mère demande ce qui se passe.",
        ['Bazalani bazali koswana.', 'Bazalani bazali kolala.', 'Bazalani bazali koseka.'],
        "Koswana : se disputer."),
      Q("Ton petit frère tape sur une casserole depuis une heure. Ta mère est à bout.",
        ['Makelele oyo esilikisi ngai!', 'Miziki oyo esepelisi ngai!', 'Mongongo na yo ezali kitoko!'],
        "Kosilikisa : énerver. Elle ne va sûrement pas le féliciter !"),
    ],
    plusLoin: [
      M('lokito', 'le bruit, le cri'),
      M('nzembo', 'la chanson'),
      M('kobina', 'danser'),
      M('kotumola', 'provoquer, chercher querelle'),
    ],
  },

  'u35-l3': {
    scene: Sc('parcelle', 'matin', 'immeubles', [
      Pe('Carine', 'ado', 'f', 'uniforme', 'brun', 'tresses', 'parle', 'droite', null, 'Moto moko te alalaki na butu.'),
      Pe('Papa Ilunga', 'adulte', 'm', 'tshirt', 'ebene', 'courts', 'ecoute', 'gauche', null, 'Nalaki yo: lisusu te.'),
    ], ['radio'],
    "Six heures et demie. Carine, en uniforme, les yeux gonflés, frappe à la porte de Papa Ilunga avant de partir à l'école. Il ouvre en baillant, la radio encore allumée derrière lui.",
    [
      R('Carine', 'Tata, moto moko te alalaki na butu.', "Papa, personne n'a dormi cette nuit."),
      R('Papa Ilunga', 'Nayebaki yango te, mwana na ngai.', 'Je ne le savais pas, ma fille.'),
      R('Carine', 'Miziki ezalaki makasi mpenza.', 'La musique était vraiment forte.'),
      R('Papa Ilunga', 'Nalaki yo: lisusu te.', 'Je te le promets : plus jamais.'),
    ]),
    situations: [
      Q("Ta mère te demande qui a mangé le pain posé sur la table. Il est encore entier dans son sachet.",
        ['Moto moko te alyaki yango.', 'Bato nyonso balyaki yango.', 'Moto moko alyaki yango.'],
        "Moto moko te : personne. Sans te, la phrase dirait qu'une personne l'a mangé."),
      Q("Ton ami te demande ce que tu as acheté au marché. Tu n'as rien trouvé à ton goût.",
        ['Nasombaki eloko moko te.', 'Nasombaki biloko nyonso.', 'Nasombaki eloko moko.'],
        "Eloko moko te : rien."),
      Q("Ton petit frère avait promis de balayer la cour, mais il est parti jouer au foot.",
        ['Sala oyo olakaki!', 'Sala oyo olingi!', 'Kende kolala!'],
        "Oyo olakaki : ce que tu as promis."),
    ],
    plusLoin: [
      M('kokokisa elaka', 'tenir sa promesse'),
      M('kolimbisa', 'pardonner'),
      M('kozongisa', 'rendre, remettre'),
    ],
  },

  'u35-l4': {
    scene: Sc('parcelle', 'matin', 'immeubles', [
      Pe('Papa Ilunga', 'adulte', 'm', 'chemise', 'ebene', 'courts', 'porte', 'droite', 'pain', 'Nayei kosenga bolimbisi.'),
      Pe('Mama Mamie', 'adulte', 'f', 'pagne', 'cacao', 'foulard', 'rit', 'gauche', null, 'Matondi. Likambo te.'),
    ], ['pain', 'balai'],
    "Le lendemain matin. Papa Ilunga traverse la cour avec un sachet de pain encore chaud. À la fenêtre, Carine fait semblant de ne pas regarder."),
    situations: [
      Q("Ton voisin s'excuse d'avoir garé sa moto devant ta porte. Ce n'est pas grave, tu le rassures.",
        ['Likambo te.', 'Nakofunda yo.', 'Nasiliki mingi.'],
        "Likambo te : ce n'est rien."),
      Q("Ta camarade a cassé ton stylo hier. Ce matin elle vient vers toi, gênée. Que te dit-elle ?",
        ['Nayei kosenga bolimbisi.', 'Nayei kosenga mbongo.', 'Nayei kofunda yo.'],
        "Kosenga bolimbisi : demander pardon."),
      Q("Ton oncle dit qu'on ne peut pas vivre sans les autres. Tu es d'accord avec lui.",
        ['Solo, moto moko te akoki kofanda ye moko.', 'Solo, moto moko akoki kofanda ye moko.', 'Te, bazalani basengeli kosalisana te.'],
        "Moto moko te akoki : personne ne peut."),
    ],
  },
};
