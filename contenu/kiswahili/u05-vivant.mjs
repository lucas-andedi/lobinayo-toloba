// Unité 5, version 2. Le feuilleton : les repas d'Ilunga, à Lubumbashi.
// Le dîner de la veille, le thé du matin, la récréation au malewa avec Grâce,
// et le retour de l'école à midi, le ventre vide.
import { P, E, S, L, p } from './h.mjs';

export const images = {
  ugali: 'fufu', kisamvu: 'pondu', samaki: 'poisson', nyama: 'viande', maharagwe: 'haricots', wali: 'riz',
  maji: 'eau', chai: 'the', maziwa: 'lait', mkate: 'pain', sukari: 'sucre', chumvi: 'sel',
};

const ilunga = (pose, regard, bulle, tenue = 'tshirt', tient = null) => P('Ilunga', 'ado', 'm', tenue, 'cacao', 'ras', pose, regard, tient, bulle);
const kabedi = (pose, regard, bulle, tient = null) => P('Maman Kabedi', 'adulte', 'f', 'pagne', 'brun', 'foulard', pose, regard, tient, bulle);
const kapinga = (pose, regard, bulle, tient = null) => P('Kapinga', 'enfant', 'f', 'robe', 'cacao', 'nattes', pose, regard, tient, bulle);

export default [
  // l1 : Le repas
  {
    scene: {
      decor: 'cuisine-cour', moment: 'soir', paysage: 'terre-rouge',
      personnages: [
        ilunga('parle', 'droite', 'Mama, tunakula nini?'),
        kabedi('porte', 'gauche', 'Bukari na samaki.', 'marmite'),
        P('Baba Kyungu', 'adulte', 'm', 'chemise', 'ebene', 'courts', 'assis', 'gauche', null, 'Na mboga?'),
      ],
      objets: ['mbabula', 'assiette', 'poisson'],
      recit: "Le soir, dans la cour d'une parcelle de Lubumbashi. Maman Kabedi retire la marmite du brasero ; elle a préparé le bukari, la boule de farine de maïs, que le kiswahili standard appelle ugali.",
      echange: [
        E('Ilunga', 'Mama, tunakula nini?', "Maman, qu'est-ce qu'on mange ?"),
        E('Maman Kabedi', 'Bukari na samaki.', 'Du bukari avec du poisson.'),
        E('Baba Kyungu', 'Na mboga?', 'Et des légumes ?'),
        E('Maman Kabedi', 'Ndiyo, na mboga pia.', 'Oui, des légumes aussi.'),
      ],
    },
    situations: [
      S("Ton ami te demande ce que vous mangez ce soir. C'est du fufu avec du poisson.", ['Tunakula ugali na samaki.', 'Tunakula wali na nyama.', 'Unakula nyama?'], "Fufu, c'est « ugali » (à Lubumbashi « bukari », au Kivu « bugali ») ; le poisson, « samaki ». Wali na nyama, ce serait du riz et de la viande."),
      S("Tu reçois un invité. Tu veux savoir s'il mange de la viande.", ['Unakula nyama?', 'Ninakula nyama.', 'Wanakula nyama.'], "Tu lui poses la question à lui : u-na-kula, tu manges ?"),
      S("Ta petite sœur demande ce qu'il y a au menu : du poisson et des légumes.", ['Chakula ni samaki na mboga.', 'Ninakula ugali.', 'Watoto wanakula wali.'], "« Chakula ni… » : le repas, c'est… Tu annonces le menu."),
    ],
    phrases: [
      p('Unakula samaki?', 'Tu manges du poisson ?'),
      p('Mama anakula wali na maharagwe.', 'Maman mange du riz et des haricots.'),
      p('Sisi tunakula mboga.', 'Nous mangeons des légumes.'),
      p('Baba anakula ugali na nyama.', 'Papa mange du fufu avec de la viande.', { var: ['Baba anakula bukari na nyama.', 'Baba anakula bugali na nyama.'] }),
    ],
    plusLoin: [
      L('muhogo', 'manioc'),
      L('ndizi', 'banane'),
      L('kuku', 'poulet, poule'),
      L('yai', 'œuf'),
      L('mchele', 'riz cru'),
      L('kiazi', 'pomme de terre ; patate douce'),
      L('karanga', 'arachide'),
      L('mafuta', 'huile'),
    ],
  },
  // l2 : J'ai faim !
  {
    scene: {
      decor: 'cuisine-cour', moment: 'matin', paysage: 'terre-rouge',
      personnages: [
        kabedi('parle', 'droite', 'Unataka chai au maziwa?', 'the'),
        ilunga('assis', 'gauche', 'Chai, tafadhali.', 'uniforme', 'pain'),
        kapinga('parle', 'gauche', 'Mimi nina njaa!'),
      ],
      objets: ['mbabula', 'verre'],
      recit: "Six heures du matin, avant l'école. Ilunga, déjà en uniforme, s'assoit près du brasero ; Maman Kabedi verse le thé, et la petite Kapinga réclame sa part de pain.",
      echange: [
        E('Maman Kabedi', 'Unataka chai au maziwa?', 'Tu veux du thé ou du lait ?'),
        E('Ilunga', 'Chai, tafadhali. Na mkate.', "Du thé, s'il te plaît. Et du pain."),
        E('Kapinga', 'Mimi nina njaa!', "Moi, j'ai faim !"),
        E('Maman Kabedi', 'Haya, mkate na chai.', 'Voilà, du pain et du thé.'),
      ],
    },
    situations: [
      S("Tu rentres d'un match de foot en plein soleil. Tu as très soif.", ['Nina kiu sana.', 'Nina njaa sana.', 'Ninakunywa chai.'], "La soif, c'est « kiu » ; la faim, « njaa »."),
      S("Au malewa, tu demandes poliment de l'eau.", ['Ninataka maji, tafadhali.', 'Ninakunywa maji.', 'Unataka maji?'], "« Ninataka… tafadhali » : je voudrais…, s'il te plaît. « Unataka maji ? », c'est la question de celui qui sert."),
      S("Tu proposes à ton invité du thé ou du lait.", ['Unataka chai au maziwa?', 'Ninataka chai au maziwa.', 'Nina kiu sana.'], "Tu lui demandes ce qu'il veut : u-na-taka, tu veux ?"),
      S("Ton petit frère n'a rien mangé depuis ce matin. Il le dit à maman.", ['Mama, nina njaa!', 'Mama, nina kiu!', 'Mama, ninakula mkate.'], "Il a faim : « nina njaa ». « Nina kiu », ce serait la soif."),
    ],
    phrases: [
      p('Una njaa?', 'Tu as faim ?'),
      p('Ninataka mkate na chai.', 'Je veux du pain et du thé.'),
      p('Mama anakunywa chai.', 'Maman boit du thé.'),
    ],
    plusLoin: [
      L('kahawa', 'café'),
      L('juisi', 'jus'),
      L('soda', 'boisson gazeuse'),
      L('uji', 'bouillie'),
      L('kikombe', 'tasse'),
      L('glasi', 'verre'),
    ],
  },
  // l3 : J'ai, je n'ai pas ; je veux, je ne veux pas
  {
    scene: {
      decor: 'malewa', moment: 'matin', paysage: 'terre-rouge',
      personnages: [
        P('Grâce', 'ado', 'f', 'uniforme', 'noisette', 'tresses', 'parle', 'droite', null, 'Ilunga, unataka chai?'),
        ilunga('ecoute', 'gauche', 'Hapana, asante. Sina pesa.', 'uniforme'),
        P('Mama Odile', 'adulte', 'f', 'pagne', 'cannelle', 'chignon', 'porte', 'gauche', 'the', 'Haya! Chai ni tamu sana.'),
      ],
      objets: ['verre', 'pain'],
      recit: "Dix heures, la récréation. Devant l'école, Mama Odile tient un petit malewa : du thé, du pain, des beignets. Grâce a quelques billets dans sa poche ; Ilunga, lui, n'a rien.",
      echange: [
        E('Grâce', 'Ilunga, unataka chai?', 'Ilunga, tu veux du thé ?'),
        E('Ilunga', 'Hapana, asante. Sina pesa.', "Non, merci. Je n'ai pas d'argent."),
        E('Grâce', 'Mimi nina pesa. Chai mbili, mama!', "Moi, j'ai de l'argent. Deux thés, maman !"),
        E('Mama Odile', 'Haya! Chai ni tamu sana.', "Voilà ! Le thé est bien sucré."),
      ],
    },
    situations: [
      S("Ta tante veut te resservir, mais tu as assez mangé.", ['Nimeshiba, asante.', 'Nina njaa, asante.', 'Ninapenda samaki sana.'], "« Nimeshiba » : j'ai assez mangé. C'est la façon polie de refuser."),
      S("On t'offre du thé, mais tu n'en veux pas.", ['Sitaki chai, asante.', 'Ninataka chai, asante.', 'Chai haina sukari.'], "Le négatif de « ninataka » est « sitaki » : je ne veux pas."),
      S("Tu goûtes la sauce de ta grand-mère : elle est délicieuse.", ['Chakula ni kitamu sana!', 'Chakula hakina chumvi.', 'Nimeshiba.'], "« Kitamu » : bon au goût. « Hakina chumvi » dirait qu'il manque du sel."),
      S("Le thé qu'on t'a servi n'a pas de sucre. Tu le signales.", ['Chai haina sukari.', 'Chai ni tamu sana.', 'Sitaki sukari.'], "« Haina » : il n'a pas. Chai haina sukari, le thé n'a pas de sucre."),
    ],
    phrases: [
      p('Sina pesa.', "Je n'ai pas d'argent."),
      p('Ninapenda chai na sukari.', "J'aime le thé avec du sucre.", { vfr: ["J'aime le thé sucré."] }),
      p('Chakula ni kitamu sana.', 'La nourriture est très bonne.', { vfr: ["C'est très bon."] }),
    ],
  },
  // l4 : Le retour de l'école (dialogue)
  {
    scene: {
      decor: 'cuisine-cour', moment: 'midi', paysage: 'terre-rouge',
      personnages: [
        ilunga('parle', 'droite', 'Mama, nina njaa sana!', 'uniforme', 'cartable'),
        kabedi('debout', 'gauche', 'Haya. Karibu chakula!'),
      ],
      objets: ['mbabula', 'marmite', 'riz', 'haricots'],
      recit: "Midi. Ilunga pousse le portail, le cartable encore sur le dos. Sous le soleil, sa mère surveille la marmite posée sur le brasero.",
    },
    situations: [
      S("Ta mère est devant le feu. Tu veux savoir ce qu'elle prépare.", ['Unapika nini?', 'Ninapika sasa.', 'Unakula nini?'], "« Unapika nini ? » : qu'est-ce que tu cuisines ? « Unakula nini ? » demanderait ce qu'elle mange."),
      S("Ton fils rentre affamé, mais le repas n'est pas prêt. Tu lui demandes un peu de patience.", ['Pole, mwanangu. Ninapika sasa.', 'Karibu chakula!', 'Nimeshiba!'], "« Ninapika sasa » : je suis en train de cuisiner. « Karibu chakula », c'est quand le repas est servi."),
      S("Le repas est servi et un voisin passe le portail.", ['Karibu chakula!', 'Kwaheri, baba!', 'Ninapika sasa.'], "On ne laisse pas regarder celui qui arrive pendant le repas : « Karibu chakula ! », viens manger."),
    ],
  },
];
