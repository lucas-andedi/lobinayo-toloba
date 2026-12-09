// Unité 8, version vivante : Benjamin arrive de Kikwit pour voir son oncle hospitalisé.
// Le taxi-bus jusqu'à Victoire, la descente, le petit marché, puis le chemin de l'hôpital.
import { P, R, Pe, Sc, Q, M } from '../lib.mjs';

export default {
  'u08-l1': {
    scene: Sc('arret-bus', 'matin', 'aucun', [
      Pe('Le receveur', 'adulte', 'm', 'tshirt', 'ebene', 'casquette', 'montre', 'droite', null, 'Victoire! Victoire!'),
      Pe('Benjamin', 'ado', 'm', 'chemise', 'miel', 'courts', 'parle', 'gauche', null, 'Tata, nakei na Victoire.'),
    ], ['taxi-bus'],
    "Six heures du matin. Benjamin descend du car de Kikwit après une nuit de route ; il lui faut maintenant un taxi-bus pour Victoire, d'où l'on rejoint l'hôpital où son oncle est soigné. Penché à la portière, un receveur crie sa destination.",
    [
      R('Le receveur', 'Victoire! Victoire!', 'Victoire ! Victoire !'),
      R('Benjamin', 'Tata, nakei na Victoire.', 'Monsieur, je vais à Victoire.'),
      R('Le receveur', 'Yaka noki! Motuka ezali kokende.', "Viens vite ! Le bus s'en va."),
    ]),
    phrases: [
      P('Yaka, tokei!', 'Viens, on y va !', { vfr: ['Viens, on part !'] }),
      P('Koko akei na ndako ya Nzambe.', "Grand-mère est partie à l'église.", { vfr: ["Grand-père est allé à l'église."] }),
      P('Balabala oyo ezali monene.', 'Cette avenue est large.', { vfr: ['Cette avenue est grande.'] }),
    ],
    situations: [
      Q("Tu es pressé et ton ami traîne derrière. Tu veux qu'il te rejoigne tout de suite.",
        ['Yaka noki!', 'Kende malamu!', 'Tikala malamu!'],
        "« Yaka noki » : viens vite. Les deux autres servent à se dire au revoir."),
      Q("À six heures du matin, tu croises ton cousin, un sac à la main. Tu veux savoir où il va.",
        ['Okei wapi?', 'Outi wapi?', 'Ofandi wapi?'],
        "« Okei wapi ? » : tu vas où ? « Outi wapi » demande d'où il vient, « ofandi wapi » où il habite."),
      Q("Le receveur crie « Matete ! ». Tu vas justement à Matete et tu le lui fais savoir.",
        ['Nakei na Matete.', 'Nauti na Matete.', 'Nafandi na Matete.'],
        "« Nakei na Matete » : je vais à Matete. Le receveur ne te demande ni d'où tu viens ni où tu habites."),
    ],
    plusLoin: [
      M('masuwa', 'bateau'),
      M('bwato', 'pirogue'),
      M('mpepo', 'avion'),
      M('sofele', 'chauffeur'),
      M('ebale', 'fleuve'),
      M('butiki', 'boutique'),
    ],
  },

  'u08-l2': {
    scene: Sc('rue', 'matin', 'aucun', [
      Pe('Benjamin', 'ado', 'm', 'chemise', 'miel', 'courts', 'parle', 'droite', null, 'Nakokita awa!'),
      Pe('Le wewa', 'adulte', 'm', 'tshirt', 'cacao', 'casquette', 'montre', 'gauche', null, 'Te, ezali penepene.'),
    ], ['moto', 'taxi-bus'],
    "Rond-point Victoire, sept heures. Avant l'hôpital, Benjamin veut acheter du sucre et du lait pour son oncle, comme on fait quand on rend visite à un malade. Il saute du taxi-bus et interroge un conducteur de moto-taxi.",
    [
      R('Benjamin', 'Nakokita awa!', 'Je descends ici !'),
      R('Le receveur', 'Malamu. Kita malembe!', 'D’accord. Descends doucement !'),
      R('Benjamin', 'Yaya, wenze ezali mosika?', 'Grand frère, le petit marché est loin ?'),
      R('Le wewa', 'Te, ezali penepene. Kende liboso.', "Non, c'est tout près. Va tout droit.", { aVerifier: true }),
    ]),
    phrases: [
      P('Ndako ya Nzambe ezali mosika te.', "L'église n'est pas loin."),
      P('Telema awa, nabondeli yo.', "Arrête-toi ici, s'il te plaît."),
      P('Nsima, kende na loboko ya mobali.', 'Ensuite, va à droite.', { vfr: ['Après, tourne à droite.'] }),
    ],
    situations: [
      Q("Dans le taxi-bus, ton arrêt arrive.",
        ['Nakokita awa!', 'Kende liboso!', 'Ezali mosika?'],
        "« Nakokita awa » : je descends ici. Il faut le dire fort, pour que le chauffeur l'entende."),
      Q("Tu es sur une moto-taxi et tu vois la parcelle de ta tante. Tu demandes au conducteur de s'arrêter.",
        ['Telema awa, nabondeli yo.', 'Kende liboso.', 'Ezali penepene te.'],
        "Kotelema : s'arrêter. « Kende liboso », avance, te ferait dépasser la parcelle."),
      Q("Un passant te demande si l'école est loin. Elle est juste au coin.",
        ['Te, ezali penepene.', 'Ee, ezali mosika.', 'Kende na loboko ya mwasi.'],
        "Penepene : tout près. Mosika, c'est loin."),
      Q("Tu indiques la boutique à un ami : il doit tourner du côté de sa main droite.",
        ['Kende na loboko ya mobali.', 'Kende na loboko ya mwasi.', 'Kende liboso.'],
        "La droite, c'est « la main de l'homme », loboko ya mobali. La main de la femme, c'est la gauche."),
    ],
    plusLoin: [
      M('katikati', 'au milieu'),
      M('kobaluka', 'tourner, se retourner'),
      M('kokatisa', 'traverser'),
      M('pulusi', 'police, policier'),
      M('nkinga', 'vélo'),
    ],
  },

  'u08-l3': {
    scene: Sc('marche', 'matin', 'aucun', [
      Pe('Mama Charlotte', 'adulte', 'f', 'pagne', 'ebene', 'foulard', 'montre', 'droite', null, 'Mbongo na yo ezali na nse!'),
      Pe('Benjamin', 'ado', 'm', 'chemise', 'miel', 'courts', 'ecoute', 'gauche', null, 'Matondi mingi, mama!'),
    ], ['sucre', 'lait', 'argent', 'bassine'],
    "Au petit marché, Benjamin paie son sucre et son lait. En sortant son billet de sa poche, il ne voit pas qu'un autre est tombé à côté de son pied.",
    [
      R('Mama Charlotte', 'Mwana, mbongo na yo ezali na nse!', 'Mon garçon, ton argent est par terre !'),
      R('Benjamin', 'Wapi?', 'Où ?'),
      R('Mama Charlotte', 'Tala, pembeni ya lokolo na yo.', 'Regarde, à côté de ton pied.'),
      R('Benjamin', 'Matondi mingi, mama!', 'Merci beaucoup, maman !'),
    ]),
    phrases: [
      P('Fanda na nse.', 'Assieds-toi par terre.', { v: ['Vanda na nse.'] }),
      P('Bima libanda!', 'Sors !', { vfr: ['Va dehors !'] }),
      P('Lipa ezali na kati ya ndako.', 'Le pain est dans la maison.'),
    ],
    situations: [
      Q("Ta mère cherche son médicament. Il est posé sur la table.",
        ['Nkisi ezali likolo ya mesa.', 'Nkisi ezali na nse ya mesa.', 'Nkisi ezali libanda.'],
        "Likolo ya : sur, au-dessus de. Na nse ya, c'est dessous."),
      Q("Ton petit frère joue à cache-cache : il s'est glissé sous le lit.",
        ['Azali na nse ya mbeto.', 'Azali likolo ya mbeto.', 'Azali libanda.'],
        "Na nse ya mbeto : sous le lit. Likolo ya mbeto, il serait couché dessus."),
      Q("Un voisin demande ton père. Il est dans la cour, pas dans la maison.",
        ['Tata azali libanda.', 'Tata azali na kati ya ndako.', 'Tata azali pembeni ya mesa.'],
        "Libanda : dehors. Na kati ya ndako, c'est dans la maison."),
      Q("Un ami cherche le petit marché. Il est juste à côté de l'église.",
        ['Wenze ezali pembeni ya ndako ya Nzambe.', 'Wenze ezali na kati ya ndako ya Nzambe.', 'Wenze ezali likolo ya ndako ya Nzambe.'],
        "Pembeni ya : à côté de. Un marché dans l'église ou sur son toit, ce serait original !"),
    ],
  },

  'u08-l4': {
    scene: Sc('rue', 'matin', 'aucun', [
      Pe('Benjamin', 'ado', 'm', 'chemise', 'miel', 'courts', 'parle', 'droite', 'sucre', 'Lopitalo ezali wapi?'),
      Pe('Maman Annie', 'adulte', 'f', 'pagne', 'brun', 'foulard', 'montre', 'gauche', null, 'Ezali mosika te.'),
    ], ['pain', 'table', 'eglise'],
    "Son paquet de sucre à la main, Benjamin remonte l'avenue. Au bord de la route, Maman Annie vend ses pains sur une petite table ; elle connaît le quartier par cœur."),
    situations: [
      Q("Ton cousin est fatigué et le marché est encore loin. Tu lui conseilles de prendre une moto-taxi.",
        ['Zwa wewa.', 'Tambola malembe.', 'Kende liboso.'],
        "« Zwa wewa » : prends une moto-taxi. Les deux autres le feraient encore marcher."),
      Q("Tu arrêtes une passante pour lui demander où est l'hôpital.",
        ['Limbisa ngai, lopitalo ezali wapi?', 'Lopitalo ezali mosika te.', 'Nakei na lopitalo.'],
        "On commence par « limbisa ngai », excusez-moi, puis la question avec wapi."),
      Q("Ton ami te demande comment tu vas à l'école. Tu y vas à pied.",
        ['Nakei na makolo.', 'Nakei na wewa.', 'Nakei na motuka.'],
        "Na makolo : à pied, mot à mot « avec les pieds »."),
    ],
  },
};
