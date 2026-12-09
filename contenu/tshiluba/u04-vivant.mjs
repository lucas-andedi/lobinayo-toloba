// Unité 4, version 2. Le feuilleton : le samedi de Mbuyi, 15 ans, à
// Mbuji-Mayi. Il apprend à compter à son petit frère en attendant la liste du
// marché, demande le prix des tomates, achète des bananes, puis marchande les
// haricots chez Mamu Kapinga.
import { P, Pe, E, S, M } from './h.mjs';

export const images = { makuta: 'argent', cibote: 'banane', cisalu: 'marche', nkunde: 'haricots', dilonga: 'assiette' };

const mbuyi = (pose, regard, bulle = null, tient = null) => Pe('Mbuyi', 'ado', 'm', 'tshirt', 'cacao', 'courts', pose, regard, tient, bulle);

export default [
  // l1 : Un, deux, trois…
  {
    scene: {
      decor: 'parcelle', moment: 'matin', paysage: 'terre-rouge',
      personnages: [
        Pe('Kayembe', 'enfant', 'm', 'tshirt', 'cacao', 'ras', 'montre', 'droite', null, 'Umue, ibidi, isatu, inayi !'),
        mbuyi('rit', 'gauche', 'Bimpe be !')
      ],
      objets: ['poule', 'bassine'],
      recit: "Samedi, sept heures, dans une parcelle de Mbuji-Mayi. En attendant que leur mère lui donne la liste du marché, Mbuyi apprend à son petit frère Kayembe à compter les poules de la cour.",
      echange: [
        E('Kayembe', 'Umue, ibidi, isatu, inayi !', 'Un, deux, trois, quatre !'),
        E('Mbuyi', 'Itanu, isambombo…', 'Cinq, six…'),
        E('Kayembe', 'Muanda mutekete, muanda mukulu !', 'Sept, huit !'),
        E('Mbuyi', 'Bimpe be !', 'Très bien !')
      ]
    },
    situations: [
      S("Le professeur demande combien vous êtes dans ton groupe de travail. Vous êtes cinq.", ['Tudi bantu batanu.', 'Badi bantu batanu.', 'Tudi bantu basatu.'], 0, "tudi, nous sommes, et bantu batanu, cinq personnes : le nombre prend le ba- de bantu. Badi parlerait d'un autre groupe."),
      S("Ta grand-mère demande combien d'enfants a ta tante. Elle en a deux.", ['Udi ne bana babidi.', 'Ndi ne bana babidi.', 'Udi ne bana basatu.'], 0, "Tu parles de ta tante : udi ne, elle a. « Ndi ne », ce serait toi qui as deux enfants !"),
      S("Tu dictes à un ami le début de ton numéro de téléphone : 3, 4, 5.", ['Isatu, inayi, itanu.', 'Inayi, itanu, isambombo.', 'Umue, ibidi, isatu.'], 0, "Pour dicter des chiffres, on compte avec la forme simple : isatu (3), inayi (4), itanu (5)."),
      S("Une maman te demande combien de personnes attendent le taxi devant la boutique. Il y en a trois.", ['Bantu basatu.', 'Bantu babidi.', 'Bana basatu.'], 0, "basatu, trois, accordé avec bantu. Bana basatu, ce seraient trois enfants.")
    ],
    phrases: [
      P('Ndi ne bana basatu.', "J'ai trois enfants."),
      P('Bantu babidi badi mu Kananga.', 'Deux personnes sont à Kananga.'),
      P('Tudi bantu basatu.', 'Nous sommes trois.', { vf: ['Nous sommes trois personnes.'] }),
      P('Umue, ibidi, isatu, inayi.', 'Un, deux, trois, quatre.')
    ],
    plusLoin: [
      M('makumi abidi', 'vingt'),
      M('makumi asatu', 'trente'),
      M('makumi anayi', 'quarante', true),
      M('makumi atanu', 'cinquante'),
      M('bungi', 'la quantité, le nombre')
    ]
  },
  // l2 : L'argent et les prix
  {
    scene: {
      decor: 'marche', moment: 'matin', paysage: 'terre-rouge',
      personnages: [
        mbuyi('parle', 'droite', 'Moyo, tatu ! Bungi kayi ?'),
        Pe('Tatu Kasonga', 'adulte', 'm', 'chemise', 'brun', 'casquette', 'montre', 'gauche', 'tomate', 'Nkama itanu.')
      ],
      objets: ['tomate', 'oignon', 'argent'],
      recit: "Au grand marché de Mbuji-Mayi, entre les parasols et les bassines. Mbuyi s'arrête devant les petits tas de tomates de Tatu Kasonga.",
      echange: [
        E('Mbuyi', 'Moyo, tatu ! Bungi kayi ?', "Bonjour, papa ! C'est combien ?"),
        E('Tatu Kasonga', 'Nkama itanu.', 'Cinq cents.'),
        E('Mbuyi', "Nkama itanu ! Ndi ne makuta kakese.", "Cinq cents ! J'ai peu d'argent.")
      ]
    },
    situations: [
      S("Tu veux savoir le prix d'un tas de tomates.", ['Bungi kayi, tatu ?', 'Nkama itanu, tatu.', 'Ndi ne makuta kakese.'], 0, "« Bungi kayi ? », combien ? « Nkama itanu », c'est le vendeur qui le dira."),
      S("Ta mère cherche ton père. Il est parti au marché.", ['Tatu udi ku cisalu.', 'Tatu udi mu musoko.', 'Mamu udi ku cisalu.'], 0, "cisalu, le marché, et c'est de papa qu'on parle : tatu udi ku cisalu."),
      S("Le vendeur te demande si tu as de quoi payer. Tu n'as que quelques billets.", ['Ndi ne makuta kakese.', 'Mushinga kayi ?', 'Cinunu ne nkama itanu.'], 0, "makuta kakese, un peu d'argent. « Mushinga kayi ? » demanderait le prix, que tu connais déjà."),
      S("Tu aides ta tante à son étal. Un client demande le prix du sac : c'est mille cinq cents francs.", ['Cinunu ne nkama itanu.', 'Nkama itanu.', 'Lukama ne makumi abidi.'], 0, "cinunu, mille, ne, et, nkama itanu, cinq cents. Nkama itanu seul ferait perdre mille francs à ta tante !")
    ],
    plusLoin: [
      M('bungi munyi ?', 'combien ? (autre façon de demander)'),
      M('nkama ibidi', 'deux cents'),
      M('binunu bibidi', 'deux mille', true),
      M('bisalu', 'les marchés (pluriel de cisalu)'),
      M('kusumbisha', 'vendre (mot à mot « faire acheter »)')
    ]
  },
  // l3 : Les nombres qui s'accordent
  {
    scene: {
      decor: 'marche', moment: 'matin', paysage: 'terre-rouge',
      personnages: [
        mbuyi('parle', 'droite', 'Bibote bisatu bungi kayi ?'),
        Pe('Mamu Mbelu', 'adulte', 'f', 'pagne', 'miel', 'foulard', 'montre', 'gauche', 'banane', 'Nkama ibidi.')
      ],
      objets: ['banane', 'bassine'],
      recit: "Plus loin, sous un parasol délavé, Mamu Mbelu vend des bananes bien mûres. Mbuyi en compte trois du doigt.",
      echange: [
        E('Mbuyi', 'Bibote bisatu bungi kayi ?', "Trois bananes, c'est combien ?"),
        E('Mamu Mbelu', 'Nkama ibidi.', 'Deux cents.'),
        E('Mbuyi', 'Mmushinga mutekete ! Ndi nsumba.', "C'est bon marché ! J'achète.", true)
      ]
    },
    situations: [
      S("La vendeuse te demande mille francs pour une toute petite mesure d'arachides. Tu trouves que c'est beaucoup trop.", ['Mmushinga mukole be !', 'Mmushinga mutekete !', 'Ndi mfuta cinunu.'], 0, "mukole, dur : le prix est dur, c'est cher. Mutekete, tendre, voudrait dire que c'est bon marché."),
      S("Ton ami demande ce que fait ta mère au marché. Elle y vend des bananes.", ['Mamu udi upana bibote.', 'Ndi nsumba bibote.', 'Mamu udi ku cisalu.'], 0, "upana, de kupana, vendre. « Mamu udi ku cisalu » dit seulement où elle est, pas ce qu'elle fait."),
      S("Tu as choisi trois bananes chez la vendeuse. Tu le lui dis.", ['Ndi nsumba bibote bisatu.', 'Ndi nsumba bibote bibidi.', 'Mamu udi upana bibote.'], 0, "bisatu, trois, avec le bi- de bibote. Bibidi, ce serait deux."),
      S("Au moment de payer, tu tends deux billets de cent francs et tu annonces la somme.", ['Ndi mfuta nkama ibidi.', 'Ndi mfuta cinunu.', 'Bungi kayi ?'], 0, "ndi mfuta, je paie, et nkama ibidi, deux cents. Cinunu, ce serait mille.")
    ],
    phrases: [
      P('Ndi nsumba bibote bibidi.', "J'achète deux bananes."),
      P('Mmushinga mutekete !', "C'est bon marché !", { vf: ["Ce n'est pas cher !"], av: true }),
      P('Ndi mfuta cinunu.', 'Je paie mille francs.', { vf: ['Je paie mille.'] }),
      P('Udi upana bibote anyi ?', 'Tu vends des bananes ?', { vf: ['Est-ce que tu vends des bananes ?'] })
    ]
  },
  // l4 : L'assiette de haricots
  {
    scene: {
      decor: 'marche', moment: 'matin', paysage: 'terre-rouge',
      personnages: [
        mbuyi('parle', 'droite', 'Tuasakidila be, mamu !', 'banane'),
        Pe('Mamu Kapinga', 'aine', 'f', 'pagne', 'cacao', 'foulard', 'assis', 'gauche', null, 'Moyo, muananyi ! Cinunu.')
      ],
      objets: ['haricots', 'assiette', 'argent'],
      recit: "Il ne reste plus que les haricots sur la liste de Mbuyi. Il s'arrête devant l'étal de Mamu Kapinga, où les haricots attendent, rangés en assiettes bien pleines."
    },
    situations: [
      S("La vendeuse annonce un prix trop élevé. Tu lui demandes de baisser.", ['Puekesha, mamu.', 'Angataku, mamu.', 'Mpeshaku nsakidilu, mamu.'], 0, "puekesha, fais descendre (le prix). Le nsakidilu, on le demande seulement quand l'affaire est conclue."),
      S("L'affaire est conclue. Tu demandes à la vendeuse le petit supplément, comme le veut l'usage.", ['Mpeshaku nsakidilu, mamu !', 'Puekesha, mamu !', 'Bungi kayi, mamu ?'], 0, "Le prix est fixé, tu as payé : c'est le moment de « Mpeshaku nsakidilu », donne-moi le petit plus."),
      S("Tu tiens l'étal de ta mère. Ton client a payé ; tu lui tends son sachet.", ['Angataku.', 'Mpeshaku.', 'Puekesha.'], 0, "angataku, prends donc. Mpeshaku, c'est le client qui demande qu'on lui donne."),
      S("Une vieille maman te glisse une banane en plus dans ton sac. Tu la remercies de tout cœur.", ['Tuasakidila be, mamu !', 'Puekesha, mamu !', 'Waya bimpe, muananyi.'], 0, "tuasakidila be, merci beaucoup. « Waya bimpe, muananyi », c'est elle qui te le dira quand tu partiras.")
    ]
  }
];
