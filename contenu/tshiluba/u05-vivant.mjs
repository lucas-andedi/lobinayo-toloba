// Unité 5, version 2. Le feuilleton : la famille de Kalala, à Kananga, et ce
// qu'on y mange. Kalala déjeune au malewa avec son ami Kabasele, prend son
// petit déjeuner en famille, accompagne sa mère et sa petite sœur au marché,
// puis rentre de l'école affamé.
import { P, Pe, E, S, M } from './h.mjs';

export const images = {
  bidia: 'fufu', mayi: 'eau', munyinyi: 'viande', mushipa: 'poisson', nzolo: 'poulet', matamba: 'pondu',
  ciomba: 'manioc', losa: 'riz', mukele: 'sel', mafuta: 'huile', mabele: 'lait', diampa: 'pain',
  tumbele: 'arachide', nsukadi: 'sucre', mbuji: 'chevre'
};

const kalala = (pose, regard, bulle = null, tenue = 'tshirt', tient = null) => Pe('Kalala', 'ado', 'm', tenue, 'ebene', 'ras', pose, regard, tient, bulle);
const ntumba = (pose, regard, bulle = null, tient = null) => Pe('Mamu Ntumba', 'adulte', 'f', 'pagne', 'brun', 'foulard', pose, regard, tient, bulle);

export default [
  // l1 : Bidia et compagnie
  {
    scene: {
      decor: 'malewa', moment: 'midi', paysage: 'terre-rouge',
      personnages: [
        kalala('mange', 'droite', 'Ndi ndia bidia ne matamba.'),
        Pe('Kabasele', 'ado', 'm', 'sport', 'cacao', 'courts', 'mange', 'gauche', null, 'Meme, mushipa !')
      ],
      objets: ['fufu', 'pondu', 'poisson', 'eau'],
      recit: "Samedi midi, près du marché de Kananga. Kalala et son ami Kabasele se sont assis sur le banc d'un petit malewa, les assiettes fumantes devant eux.",
      echange: [
        E('Kalala', 'Ndi ndia bidia ne matamba.', 'Je mange du bidia avec des feuilles de manioc.'),
        E('Kabasele', 'Meme, mushipa !', 'Moi, du poisson !'),
        E('Kalala', 'Udi unua mayi anyi ?', "Tu bois de l'eau ?"),
        E('Kabasele', 'Eyo, tuasakidila.', 'Oui, merci.')
      ]
    },
    situations: [
      S("Au malewa, la maman qui sert te demande ce que tu prends. Tu veux du bidia avec du poisson.", ['Ndi ndia bidia ne mushipa.', 'Ndi nnua mayi.', 'Tatu udi udia munyinyi.'], 0, "ndi ndia, je mange, puis ce que tu veux : bidia ne mushipa. « Ndi nnua mayi » parle seulement de boire."),
      S("Ton ami tient un gobelet. Tu veux savoir s'il boit de l'eau.", ['Udi unua mayi anyi ?', 'Ndi nnua mayi.', 'Udi udia bidia anyi ?'], 0, "udi unua, tu bois, et anyi pour la question. « Ndi nnua mayi » parlerait de toi."),
      S("Ta tante demande ce que mangent les enfants dans la cour. Ils mangent du poisson.", ['Bana badi badia mushipa.', 'Tudi tudia mushipa.', 'Bana badi badia munyinyi.'], 0, "Les enfants : bana badi badia. mushipa, le poisson ; munyinyi, c'est la viande."),
      S("Au mariage de ta cousine, ton voisin de table demande ce que mange ton père, assis au bout. Il mange de la viande.", ['Tatu udi udia munyinyi.', 'Tatu udi udia nzolo.', 'Ndi ndia munyinyi.'], 0, "munyinyi, la viande. nzolo, c'est le poulet, et « ndi ndia » parlerait de toi.")
    ],
    phrases: [
      P('Ndi ndia nzolo.', 'Je mange du poulet.'),
      P('Mamu udi unua mayi.', "Maman boit de l'eau."),
      P('Udi udia munyinyi anyi ?', 'Tu manges de la viande ?', { vf: ['Est-ce que tu manges de la viande ?'] }),
      P('Bidia ne mushipa.', 'Du bidia et du poisson.', { vf: ['Du bidia avec du poisson.'] })
    ],
    plusLoin: [
      M('dimuma', 'un fruit (pluriel : mamuma)'),
      M('nyama', 'animal ; la viande de gibier', true),
      M('lukunde', 'un haricot (pluriel : nkunde)'),
      M('kukanga', 'frire, griller', true)
    ]
  },
  // l2 : Au menu
  {
    scene: {
      decor: 'cuisine-cour', moment: 'matin', paysage: 'terre-rouge',
      personnages: [
        ntumba('parle', 'droite', 'Udi udia diampa anyi losa ?'),
        kalala('assis', 'gauche', 'Diampa, mamu.', 'uniforme', 'pain'),
        Pe('Tatu Mulumba', 'adulte', 'm', 'chemise', 'ebene', 'courts', 'assis', 'gauche', 'verre')
      ],
      objets: ['mbabula', 'lait', 'pain'],
      recit: "Six heures et demie, avant l'école. Dans la cuisine dehors, l'eau du café chauffe sur le brasero. Tatu Mulumba boit déjà sa tasse ; Kalala tend la main vers le pain.",
      echange: [
        E('Mamu Ntumba', 'Udi udia diampa anyi losa ?', 'Tu manges du pain ou du riz ?'),
        E('Kalala', 'Diampa, mamu.', 'Du pain, maman.'),
        E('Tatu Mulumba', 'Meme ndi nnua kafe ne mabele.', 'Moi, je bois du café au lait.')
      ]
    },
    situations: [
      S("Ta mère te demande si tu veux du pain ou du riz. Tu as envie de riz.", ['Losa, mamu.', 'Diampa, mamu.', 'Mukele ne mafuta.'], 0, "losa, le riz ; diampa, le pain. « Mukele ne mafuta », du sel et de l'huile, ce n'est pas un petit déjeuner !"),
      S("Ta mère t'envoie à la boutique chercher deux pains. Tu le dis au boutiquier.", ['Ndi nsumba mampa abidi.', 'Ndi nnua kafe ne mabele.', 'Mamu udi upana bilunga.'], 0, "mampa, les pains (pluriel de diampa), et abidi, deux, qui prend le a- de mampa."),
      S("À la cuisine, ta tante goûte la sauce et te demande ce qui manque. Il faut du sel et de l'huile.", ['Mukele ne mafuta.', 'Kafe ne mabele.', 'Losa ne mushipa.'], 0, "mukele, le sel ; mafuta, l'huile. Le café au lait n'a rien à faire dans la sauce."),
      S("Ton cousin de Kinshasa goûte le bidia et demande avec quoi il est fait.", ['Bidia bia ciomba.', 'Diampa ne kafe.', 'Losa ne mushipa.'], 0, "ciomba, le manioc : c'est la farine de manioc qui fait le bidia.")
    ],
    phrases: [
      P('Tatu udi unua kafe.', 'Papa boit du café.'),
      P('Ndi ndia losa ne nzolo.', 'Je mange du riz avec du poulet.', { vf: ['Je mange du riz et du poulet.'] }),
      P('Mamu udi upana mafuta.', "Maman vend de l'huile.")
    ],
    plusLoin: [
      M('masangu', 'maïs'),
      M('luepu', 'sel (autre mot que mukele)'),
      M('bunga', 'farine', true),
      M('maluvu', 'vin de palme, boisson fermentée', true),
      M('biomba', 'les tubercules de manioc (pluriel de ciomba)')
    ]
  },
  // l3 : Les familles de mots
  {
    scene: {
      decor: 'marche', moment: 'matin', paysage: 'terre-rouge',
      personnages: [
        Pe('Mbombo', 'enfant', 'f', 'robe', 'ebene', 'nattes', 'parle', 'droite', null, 'Mamu, ndi ne nzala !'),
        ntumba('ecoute', 'gauche', 'Udi musue tumbele anyi ?', 'bassine'),
        kalala('rit', 'gauche')
      ],
      objets: ['arachide', 'bassine', 'banane'],
      recit: "Samedi matin, au marché de Kananga. Kalala porte le panier de sa mère. Sa petite sœur Mbombo tire sur le pagne de Mamu Ntumba devant les tas d'arachides grillées.",
      echange: [
        E('Mbombo', 'Mamu, ndi ne nzala !', "Maman, j'ai faim !"),
        E('Mamu Ntumba', 'Udi musue tumbele anyi ?', 'Tu veux des arachides ?'),
        E('Kalala', 'Eyo ! Tudi basue tumbele.', 'Oui ! Nous voulons des arachides.', true)
      ]
    },
    situations: [
      S("Tu rentres d'un match de foot sous le soleil de midi. Tu as la gorge sèche.", ['Ndi ne nyota.', 'Ndi ne nzala.', 'Ndi musue kudia bidia.'], 0, "nyota, la soif ; nzala, la faim. Avec la gorge sèche, c'est de l'eau qu'il te faut."),
      S("Ta mère demande pourquoi les petits pleurnichent à midi. Ils ont faim.", ['Bana badi ne nzala.', 'Ndi ne nzala.', 'Mamu udi ulamba biakudia.'], 0, "Ce sont les enfants qui ont faim : bana badi ne nzala, « les enfants sont avec la faim »."),
      S("Un ami frappe et demande ta mère. Elle est en train de faire la cuisine.", ['Mamu udi ulamba biakudia.', 'Mamu udi ku cisalu.', 'Mamu udi upana bibote.'], 0, "ulamba, de kulamba, cuisiner : elle prépare à manger. Elle n'est donc ni au marché ni en train de vendre."),
      S("La vendeuse te demande ce qui te ferait plaisir. Tu veux des arachides.", ['Ndi musue tumbele.', 'Ndi ne nyota.', 'Ndi nsumba bibote bisatu.'], 0, "ndi musue, je veux, et tumbele, les arachides. Les bananes ne sont pas sur sa bâche.")
    ],
    phrases: [
      P('Bana badi ne nyota.', 'Les enfants ont soif.'),
      P('Ndi musue kunua mayi.', "Je veux boire de l'eau."),
      P('Mamu udi ulamba bidia.', 'Maman prépare le bidia.')
    ]
  },
  // l4 : J'ai faim, maman !
  {
    scene: {
      decor: 'cuisine-cour', moment: 'midi', paysage: 'terre-rouge',
      personnages: [
        kalala('parle', 'droite', 'Mamu, ndi ne nzala be !', 'uniforme'),
        ntumba('parle', 'gauche', 'Mbuji ! Bimpe be !')
      ],
      objets: ['marmite', 'mbabula', 'mortier', 'poisson'],
      recit: "Midi, à Kananga. Kalala rentre de l'école, le cartable sur le dos. Dans la cuisine dehors, sa mère, Mamu Ntumba, tourne le bidia au-dessus du brasero."
    },
    situations: [
      S("Tu veux savoir s'il reste du poisson pour le repas.", ['Kudi mushipa anyi ?', 'Kakuena mushipa to.', 'Ndi ndia mushipa.'], 0, "kudi, il y a, et anyi pour la question. « Kakuena mushipa to » affirme qu'il n'y en a pas.", true),
      S("Ton petit frère réclame de la viande, mais il n'y en a plus.", ['Kakuena munyinyi to.', 'Kudi munyinyi.', 'Ndi musue munyinyi.'], 0, "kakuena… to, il n'y a pas. Kudi dirait le contraire, et « ndi musue » répète ce qu'il veut, lui."),
      S("Ta tante te sert un café et demande comment tu le veux. Tu le veux avec un peu de sucre.", ['Ne nsukadi kakese.', 'Ne mabele.', 'Kakuena nsukadi to.'], 0, "ne nsukadi kakese, avec un peu de sucre. Ne mabele, ce serait avec du lait."),
      S("Ta mère demande où est ton père. Il est au marché, il achète une chèvre.", ['Udi ku cisalu, udi usumba mbuji.', 'Udi ku cisalu, udi upana mbuji.', 'Udi mu musoko.'], 0, "usumba, il achète ; upana, il vend. Papa ramène la chèvre, il ne la vend pas !")
    ]
  }
];
