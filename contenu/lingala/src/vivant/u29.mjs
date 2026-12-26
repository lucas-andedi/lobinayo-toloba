// Unité 29, version vivante : Larissa et Falonne, deux amies de Mbandaka, et Arsène, le meneur de la classe.
// Le cahier confié au bord du fleuve, la lecture en classe et la dispute, la condition posée, puis les excuses.
import { R, Pe, Sc, Q, M } from '../lib.mjs';

export default {
  'u29-l1': {
    scene: Sc('fleuve', 'soir', 'fleuve', [
      Pe('Larissa', 'ado', 'f', 'robe', 'noisette', 'nattes', 'parle', 'droite', 'cahier', 'Natieli yo motema, Falonne.'),
      Pe('Falonne', 'ado', 'f', 'tshirt', 'cacao', 'tresses', 'ecoute', 'gauche', null, 'Nakobomba yango.'),
    ], ['pirogue'],
    "Cinq heures du soir, au bord du fleuve à Mbandaka. Larissa sort de son sac un vieux cahier : dedans, toutes les chansons qu'elle écrit depuis deux ans. Elle ne l'a jamais montré à personne.",
    [
      R('Larissa', 'Natieli yo motema, Falonne.', 'Je te fais confiance, Falonne.'),
      R('Falonne', 'Ezali nini?', "Qu'est-ce que c'est ?"),
      R('Larissa', 'Sekele na ngai. Bomba yango.', 'Mon secret. Garde-le.'),
      R('Falonne', 'Nakobomba yango. Ozali moninga na ngai ya solosolo.', 'Je le garderai. Tu es ma vraie amie.'),
    ]),
    situations: [
      Q("Ton amie te confie qu'elle a peur de redoubler et te demande de n'en parler à personne.",
        ['Nakobomba sekele na yo.', 'Nakoteka sekele na yo.', 'Nakosomba sekele na yo.'],
        "Kobomba sekele : garder un secret. Le vendre ou l'acheter, ce serait une drôle d'amitié !"),
      Q("Un voisin te demande s'il peut prêter son vélo à Larissa. Tu la connais bien.",
        ['Ee, okoki kotiela ye motema.', 'Te, azali moninga ya solosolo.', 'Ee, boyokani ezali mabe.'],
        "Kotiela motema : faire confiance. Les deux autres réponses se contredisent."),
      Q("Ta grand-mère te demande comment ça se passe avec ton meilleur ami.",
        ['Boyokani na biso ezali malamu.', 'Boyokani na biso ezali mabe.', 'Tozali na boninga te.'],
        "Boyokani : la bonne entente. Si tout va bien, elle est malamu."),
    ],
    plusLoin: [
      M('bolingani', "l'amitié (autre mot)"),
      M('mokumi', "l'ami sincère, le confident"),
      M('bonkutu', 'le secret (autre mot)'),
      M('kosala boninga', "se lier d'amitié"),
    ],
  },

  'u29-l2': {
    scene: Sc('salle-de-classe', 'matin', 'aucun', [
      Pe('Arsène', 'ado', 'm', 'uniforme', 'ebene', 'courts', 'rit', 'droite', null, null),
      Pe('Falonne', 'ado', 'f', 'uniforme', 'cacao', 'tresses', 'debout', 'droite', 'cahier', null),
      Pe('Larissa', 'ado', 'f', 'uniforme', 'noisette', 'nattes', 'parle', 'gauche', null, 'Mpo na nini?'),
    ], ['tableau-noir'],
    "Le lendemain, à la récréation, dans la classe. Arsène a vu le cahier ; il pousse Falonne à lire une chanson à voix haute, et toute la classe éclate de rire. Larissa arrache le cahier.",
    [
      R('Larissa', 'Mpo na nini ozali kosala bongo?', 'Pourquoi tu fais ça ?'),
      R('Falonne', 'Ezalaki kaka lisano.', "C'était juste un jeu."),
      R('Larissa', 'Naboyi koloba na yo lisusu!', 'Je ne veux plus te parler !'),
    ]),
    situations: [
      Q("Deux camarades se crient dessus dans la cour. Tu expliques au surveillant ce qui se passe.",
        ['Bazali koswana.', 'Bazali kosolola.', 'Bazali kosalisana.'],
        "Koswana : se disputer. Ils ne bavardent pas et ne s'entraident pas !"),
      Q("Un garçon traite ton petit frère de tous les noms. Tu interviens.",
        ['Kofinga ye te!', 'Kotiela ye motema te!', 'Kobomba sekele te!'],
        "Kofinga : insulter. « Kofinga ye te ! » : ne l'insulte pas !"),
      Q("Ta cousine t'a fait du tort il y a un an et tu y penses encore. Ta mère te conseille :",
        ['Kobomba likunya te.', 'Kobomba sekele te.', 'Koboya matata te.'],
        "Likunya : la rancune. Mieux vaut ne pas la garder au fond du cœur."),
    ],
    plusLoin: [
      M('kotumola', 'provoquer, chercher querelle'),
      M('koswanisa', 'provoquer une dispute'),
      M('bofingi', "l'insulte"),
      M('kofingana', "s'insulter l'un l'autre"),
      M('etumba', 'le conflit, la bagarre'),
    ],
  },

  'u29-l3': {
    scene: Sc('rue', 'midi', 'fleuve', [
      Pe('Falonne', 'ado', 'f', 'uniforme', 'cacao', 'tresses', 'parle', 'droite', null, 'Soki olingi, tokosolola.'),
      Pe('Larissa', 'ado', 'f', 'uniforme', 'noisette', 'nattes', 'debout', 'gauche', 'cartable', 'Soki obombi sekele…'),
    ], ['boutique'],
    "Midi, à la sortie de l'école. Falonne rattrape Larissa devant la boutique du coin. Larissa ne s'arrête pas, mais elle ralentit.",
    [
      R('Falonne', 'Larissa! Soki olingi, tokosolola.', 'Larissa ! Si tu veux, on peut parler.'),
      R('Larissa', 'Ata soki tosololi, nakobosana te.', "Même si on parle, je n'oublierai pas."),
      R('Falonne', 'Nasengi yo olimbisa ngai.', 'Je te demande de me pardonner.'),
      R('Larissa', 'Soki obombi sekele lisusu, tokomona.', 'Si tu gardes les secrets maintenant, on verra.'),
    ]),
    situations: [
      Q("Ton ami hésite à venir au match. Tu lui proposes de venir seulement s'il en a envie.",
        ['Soki olingi, yaka.', 'Ata soki olingi te, yaka.', 'Soki nayebaki, nalingaki koya.'],
        "Soki olingi : si tu veux. Ata soki olingi te, c'est « même si tu ne veux pas »."),
      Q("Ta sœur est fâchée, mais tu restes sûr qu'elle t'aime. Tu le dis à ta mère.",
        ['Ata soki asiliki, alingaka ngai.', 'Soki asiliki, alingaka ngai te.', 'Ata ye te.'],
        "Ata soki : même si. Même si elle est fâchée, elle m'aime."),
      Q("Tu as dit une bêtise à ton ami et tu regrettes : tu ne savais pas qu'il était malade.",
        ['Soki nayebaki, nalingaki koloba te.', 'Soki nayebi, nakoloba te.', 'Soki olingi, loba.'],
        "Soki + -aki puis nalingaki : ce qui ne s'est pas passé. Si j'avais su, je n'aurais rien dit."),
    ],
  },

  'u29-l4': {
    scene: Sc('fleuve', 'soir', 'fleuve', [
      Pe('Falonne', 'ado', 'f', 'tshirt', 'cacao', 'tresses', 'parle', 'droite', null, 'Nayei kosenga bolimbisi.'),
      Pe('Larissa', 'ado', 'f', 'robe', 'noisette', 'nattes', 'assis', 'gauche', 'cahier', 'Nalimbisi yo.'),
    ], ['pirogue'],
    "Le soir, au même endroit qu'au premier jour. Les pirogues rentrent de la pêche. Larissa a son cahier sur les genoux ; Falonne s'assoit à côté d'elle sans rien dire, puis se lance."),
    situations: [
      Q("Tu as cassé le stylo de ton voisin de banc. Tu vas le voir.",
        ['Nayei kosenga bolimbisi.', 'Nayei kosenga mbongo.', 'Nayei koswana na yo.'],
        "Kosenga bolimbisi : demander pardon. Réclamer de l'argent ou chercher la dispute n'arrangerait rien !"),
      Q("Ton ami explique pourquoi il a séché le cours : les grands de la classe l'ont entraîné.",
        ['Batindaki ngai.', 'Batielaki ngai motema.', 'Bayinaki ngai.'],
        "Kotinda : pousser quelqu'un à faire quelque chose."),
      Q("Ton amie s'excuse sincèrement. Tu acceptes ses excuses.",
        ['Nalimbisi yo.', 'Naboyi bolimbisi na yo.', 'Nayini yo.'],
        "Nalimbisi yo : je te pardonne."),
    ],
  },
};
