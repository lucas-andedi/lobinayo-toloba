// Unité 28, version vivante : Ornella, son petit frère Cédrick et leur grand-mère, Koko Mbuyi, à Bandalungwa (Kinshasa).
// L'annonce des résultats, la nuit blanche, le matin où l'on se prépare, puis les listes affichées à l'école.
import { R, Pe, Sc, Q, M } from '../lib.mjs';

export default {
  'u28-l1': {
    scene: Sc('salon', 'soir', 'aucun', [
      Pe('Ornella', 'ado', 'f', 'tshirt', 'brun', 'tresses', 'assis', 'droite', null, 'Kobangisa ngai te!'),
      Pe('Cédrick', 'ado', 'm', 'tshirt', 'cacao', 'ras', 'rit', 'gauche', null, 'Ozali kobanga?'),
      Pe('Koko Mbuyi', 'aine', 'f', 'pagne', 'ebene', 'gris', 'assis', 'gauche', null, null),
    ], ['television', 'assiette'],
    "Huit heures du soir à Bandalungwa. À la télévision, on annonce que les listes de l'Exetat seront affichées demain matin. Ornella repose sa cuillère, elle n'a plus faim ; Cédrick éclate de rire en voyant sa tête.",
    [
      R('Cédrick', 'Tala elongi na yo! Ozali kobanga?', 'Regarde ta tête ! Tu as peur ?'),
      R('Ornella', 'Kobangisa ngai te, Cédrick.', 'Ne me fais pas peur, Cédrick.'),
      R('Koko Mbuyi', 'Cédrick, tika koseka. Ayoki nsoni.', 'Cédrick, arrête de rire. Elle est gênée.'),
      R('Cédrick', 'Limbisa ngai, yaya.', 'Pardon, grande sœur.'),
    ]),
    situations: [
      Q("Ton ami a raté son penalty et ne veut plus jamais jouer. Tu expliques à ton grand frère ce qu'il a.",
        ['Alembi nzoto.', 'Azali koseka.', 'Azali na zuwa.'],
        "Kolemba nzoto : se décourager. Il ne rit pas, et il n'est jaloux de personne."),
      Q("Ta petite sœur a renversé la sauce devant les invités et cache son visage. Tu le dis à ta mère.",
        ['Ayoki nsoni.', 'Azali na zuwa.', 'Azali na esengo.'],
        "Koyoka nsoni : avoir honte, être gêné."),
      Q("Ta tante t'offre la robe que tu voulais depuis des mois. Tu la remercies.",
        ['Esepelisi ngai mingi!', 'Ebangisi ngai mingi!', 'Nayoki nsoni mingi!'],
        "Kosepelisa : faire plaisir. Une robe neuve ne fait pas peur, et il n'y a pas de quoi avoir honte !"),
    ],
    plusLoin: [
      M('boseki', 'le rire, la moquerie'),
      M('kosilikisa', 'énerver, mettre en colère'),
      M('mai ya miso', 'les larmes (autre façon de dire)'),
      M('likunya', "l'envie, la rancune"),
      M('motema mawa', 'la compassion'),
    ],
  },

  'u28-l2': {
    scene: Sc('chambre', 'nuit', 'aucun', [
      Pe('Ornella', 'ado', 'f', 'tshirt', 'brun', 'tresses', 'assis', 'droite', null, 'Nazali komitungisa mingi.'),
      Pe('Koko Mbuyi', 'aine', 'f', 'pagne', 'ebene', 'gris', 'parle', 'gauche', null, 'Fanda nyee, mwana na ngai.'),
    ], ['lampe', 'moustiquaire', 'lit'],
    "Minuit. Ornella n'arrive pas à dormir : elle refait dans sa tête tous les exercices de mathématiques. Koko Mbuyi, qui partage sa chambre, allume la lampe et vient s'asseoir près d'elle.",
    [
      R('Ornella', 'Koko, nazali komitungisa mingi.', "Grand-mère, je m'inquiète beaucoup."),
      R('Koko Mbuyi', 'Fanda nyee, mwana na ngai.', 'Calme-toi, mon enfant.'),
      R('Ornella', 'Mitungisi epekisi ngai kolala.', "Les soucis m'empêchent de dormir."),
      R('Koko Mbuyi', 'Pema. Lobi ezali mokolo mosusu.', 'Repose-toi. Demain est un autre jour.'),
    ]),
    situations: [
      Q("Ton petit frère pleure parce qu'il a perdu son ballon dans la rue. Tu le consoles.",
        ['Komitungisa te, tokoluka yango.', 'Fanda nyee, nazali kotanga!', 'Olembi nzoto mingi.'],
        "« Komitungisa te » rassure. « Fanda nyee, nazali kotanga » le ferait taire sans le consoler."),
      Q("Ta camarade tremble avant de passer au tableau. Tu lui conseilles de garder son calme.",
        ['Fanda nyee, okokoka.', 'Kobondisa ye te.', 'Azali na mitungisi te.'],
        "Kofanda nyee : rester calme. Okokoka : tu vas y arriver."),
      Q("Ta mère rentre épuisée du marché. Tu lui tends un verre d'eau fraîche.",
        ['Mela, ekopemisa yo.', 'Mela, ekobangisa yo.', 'Mela, ekosepelisa ngai.'],
        "Kopemisa : soulager, faire du bien. C'est elle qui doit aller mieux, pas toi !"),
    ],
    plusLoin: [
      M('kotungisama', 'être inquiet, être tourmenté'),
      M('komitungisa koleka ndelo', "s'inquiéter à l'excès"),
      M('mitungisi ya mokolo na mokolo', 'les soucis de tous les jours'),
      M('kopesa libondisi', 'apporter du réconfort'),
    ],
  },

  'u28-l3': {
    scene: Sc('parcelle', 'matin', 'fleuve', [
      Pe('Koko Mbuyi', 'aine', 'f', 'pagne', 'ebene', 'gris', 'parle', 'droite', null, 'Ornella, mibongisa noki!'),
      Pe('Ornella', 'ado', 'f', 'robe', 'brun', 'tresses', 'debout', 'gauche', null, 'Namibongisi, koko.'),
      Pe('Cédrick', 'ado', 'm', 'tshirt', 'cacao', 'ras', 'court', 'gauche', null, 'Ngai namibongisi kala!'),
    ], ['seau', 'balai'],
    "Sept heures du matin. Les listes seront affichées à l'école dans une heure. Koko Mbuyi presse tout le monde ; Cédrick, prêt depuis l'aube, fait le tour de la cour en courant.",
    [
      R('Koko Mbuyi', 'Ornella, mibongisa noki!', 'Ornella, prépare-toi vite !'),
      R('Ornella', 'Namibongisi, koko.', 'Je suis prête, grand-mère.'),
      R('Cédrick', 'Ngai namibongisi kala!', 'Moi, je suis prêt depuis longtemps !'),
      R('Koko Mbuyi', 'Bomibatela na nzela.', 'Faites attention à vous en route.'),
    ]),
    situations: [
      Q("Ton cousin repart chez lui à vélo alors que la nuit tombe. Tu lui dis de faire attention à lui.",
        ['Mibatela na nzela.', 'Batela ngai na nzela.', 'Bobatela ye na nzela.'],
        "Mibatela : protège-toi. Batela ngai, c'est « protège-moi » ; bobatela ye, « protégez-le »."),
      Q("Tes amies et toi devez être prêtes pour la fête à cinq heures. Tu les presses.",
        ['Tomibongisa noki!', 'Bongisa bilei noki!', 'Tomituna noki!'],
        "Tomibongisa : préparons-nous. Bongisa bilei, c'est préparer le repas ; tomituna, se poser des questions."),
      Q("Tu ne sais pas si ton ami viendra à ton anniversaire. Tu le confies à ta sœur.",
        ['Nazali komituna soki akoya.', 'Nazali kotuna soki akoya.', 'Nazali komibatela soki akoya.'],
        "Komituna : se demander. Kotuna, c'est poser la question à quelqu'un."),
    ],
  },

  'u28-l4': {
    scene: Sc('cour-ecole', 'matin', 'fleuve', [
      Pe('Cédrick', 'ado', 'm', 'tshirt', 'cacao', 'ras', 'montre', 'droite', null, 'Nkombo na yo ezali awa!'),
      Pe('Ornella', 'ado', 'f', 'robe', 'brun', 'tresses', 'rit', 'gauche', null, 'Solo? Kokosa ngai te!'),
    ], [],
    "Huit heures, devant le mur de l'école. Une foule d'élèves se bouscule devant les listes ; certains crient, d'autres repartent sans un mot. Cédrick a trouvé le nom de sa sœur avant elle."),
    situations: [
      Q("Ton meilleur ami vient d'apprendre qu'il a réussi son examen. Tu lui dis :",
        ['Nakumisi yo!', 'Nayoki nsoni!', 'Komitungisa te!'],
        "Kokumisa : féliciter (unité 21). Il n'a plus de raison de s'inquiéter !"),
      Q("Ta petite sœur imite le professeur et tu n'arrives plus à t'arrêter de rire.",
        ['Ozali kosekisa ngai!', 'Ozali kobangisa ngai!', 'Ozali kobondisa ngai!'],
        "Kosekisa : faire rire. Kobangisa, faire peur ; kobondisa, consoler."),
      Q("Ton ami a échoué et parle de tout abandonner. Tu l'encourages.",
        ['Kobungisa elikya te!', 'Kosekisa ngai te!', 'Koseka te!'],
        "Elikya : l'espoir. « Kobungisa elikya te » : ne perds pas espoir."),
    ],
  },
};
