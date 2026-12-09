// Unité 16, version 2. Le feuilleton : un soir dans la cour de Mama Kyungu,
// à Likasi. Mwenze cherche le couteau et le charbon, son petit frère Kalenga
// pile le kisamvu, la sauce mijote, puis Mwenze tourne le bukari du soir.
import { P, E, S, L, p } from './h.mjs';

export const images = {
  sufuria: 'marmite', mbabula: 'mbabula', kinu: 'mortier', kijiko: 'cuillere', ndoo: 'seau',
  kitunguu: 'oignon', pilipili: 'piment', mafuta: 'huile',
};

const kyungu = (pose, regard, bulle, tient = null) => P('Mama Kyungu', 'adulte', 'f', 'pagne', 'cacao', 'foulard', pose, regard, tient, bulle);
const mwenze = (pose, regard, bulle, tient = null) => P('Mwenze', 'ado', 'f', 'tshirt', 'brun', 'nattes', pose, regard, tient, bulle);
const kalenga = (pose, regard, bulle, tient = null) => P('Kalenga', 'enfant', 'm', 'tshirt', 'brun', 'ras', pose, regard, tient, bulle);

export default [
  // l1 : Les ustensiles
  {
    scene: {
      decor: 'cuisine-cour', moment: 'soir', paysage: 'terre-rouge',
      personnages: [
        kyungu('parle', 'droite', 'Mwenze, kisu kiko wapi?'),
        mwenze('montre', 'gauche', 'Kiko jikoni, mama.'),
      ],
      objets: ['mbabula', 'marmite', 'mortier', 'seau'],
      recit: "Cinq heures du soir à Likasi. Mama Kyungu prépare le repas dans la cour et envoie sa fille Mwenze chercher ce qui manque.",
      echange: [
        E('Mama Kyungu', 'Mwenze, kisu kiko wapi?', 'Mwenze, où est le couteau ?'),
        E('Mwenze', 'Kiko jikoni, mama.', 'Il est à la cuisine, maman.'),
        E('Mama Kyungu', 'Na mkaa?', 'Et le charbon ?'),
        E('Mwenze', 'Mkaa ni kidogo sana!', 'Il reste très peu de charbon !'),
      ],
    },
    situations: [
      S("Ta mère veut couper la viande et cherche l'outil. Tu sais qu'il est à la cuisine.", ['Kisu kiko jikoni.', 'Kijiko kiko jikoni.', 'Kisu hiki ni kikali.'], "Kisu : le couteau. Kijiko, c'est la cuillère."),
      S("Le brasero est froid : il n'y a plus de charbon à la maison.", ['Hakuna mkaa leo.', 'Mbabula ina moto.', 'Mkaa ni ghali sana.'], "Hakuna mkaa : il n'y a pas de charbon. « Mbabula ina moto », ce serait le contraire."),
      S("Ta tante demande si le seau est vide. Il est plein d'eau.", ['Hapana, ndoo ina maji.', 'Ndiyo, hakuna maji.', 'Sufuria ni kubwa sana.'], "Ndoo ina maji : il y a de l'eau dans le seau."),
    ],
    phrases: [
      p('Mkaa ni ghali sana.', 'Le charbon est très cher.'),
      p('Vijiko vyote viko wapi?', 'Où sont toutes les cuillères ?'),
    ],
    plusLoin: [
      L('mwiko', 'spatule en bois (pour tourner)'),
      L('chungu', 'marmite en terre cuite'),
      L('kikaango', 'poêle'),
      L('birika', 'bouilloire'),
      L('chujio', 'passoire'),
      L('sinia', 'plateau'),
    ],
  },
  // l2 : Préparer le repas
  {
    scene: {
      decor: 'cuisine-cour', moment: 'soir', paysage: 'terre-rouge',
      personnages: [
        kalenga('debout', 'droite', 'Ninatwanga kisamvu.'),
        kyungu('parle', 'gauche', 'Mwenze, kata vitunguu.'),
        mwenze('assis', 'gauche', 'Nitaweka pilipili?', 'oignon'),
      ],
      objets: ['mortier', 'oignon', 'piment', 'huile'],
      recit: "Kalenga pile les feuilles de manioc au mortier, à grands coups de pilon. Mwenze, assise sur un tabouret, coupe les oignons et s'essuie les yeux.",
      echange: [
        E('Kalenga', 'Ninatwanga kisamvu.', 'Je pile les feuilles de manioc.'),
        E('Mama Kyungu', 'Vizuri! Mwenze, kata vitunguu.', 'Très bien ! Mwenze, coupe les oignons.'),
        E('Mwenze', 'Haya. Nitaweka pilipili?', "D'accord. Je mettrai du piment ?"),
        E('Mama Kyungu', 'Ndiyo, lakini kidogo.', 'Oui, mais un peu seulement.'),
      ],
    },
    situations: [
      S("Ton petit frère s'apprête à vider tout le paquet de piment dans la sauce.", ['Usiweke pilipili nyingi!', 'Weka pilipili nyingi!', 'Pilipili ni tamu!'], "Usiweke : ne mets pas. Nyingi : beaucoup."),
      S("Ta mère te demande ce que tu fais au mortier.", ['Ninatwanga kisamvu.', 'Ninakata vitunguu.', 'Ninachemsha maji.'], "Kutwanga : piler, au mortier."),
      S("Tu veux préparer le thé. Ta petite sœur demande par quoi commencer.", ['Chemsha maji kwanza.', 'Kaanga samaki kwanza.', 'Kata vitunguu kwanza.'], "Pour le thé, on fait d'abord bouillir l'eau : chemsha maji."),
    ],
    phrases: [
      p('Kata nyama kidogo.', 'Coupe un peu de viande.'),
      p('Nyanya na vitunguu viko wapi?', 'Où sont les tomates et les oignons ?'),
    ],
    plusLoin: [
      L('kumenya', 'éplucher'),
      L('kusaga', 'moudre'),
      L('kitunguu saumu', 'ail'),
      L('kuoka', 'cuire au four'),
      L('mafuta ya mawese', 'huile de palme'),
    ],
  },
  // l3 : Je coupe ? Cuisinons !
  {
    scene: {
      decor: 'cuisine-cour', moment: 'soir', paysage: 'terre-rouge',
      personnages: [
        mwenze('parle', 'droite', 'Mama, nionje mchuzi?', 'cuillere'),
        kyungu('rit', 'gauche', 'Usiweke chumvi nyingi.'),
      ],
      objets: ['marmite', 'mbabula'],
      recit: "La sauce mijote sur le brasero et sent bon jusque dans la rue. Mwenze tient déjà la cuillère.",
      echange: [
        E('Mwenze', 'Mama, nionje mchuzi?', 'Maman, je goûte la sauce ?'),
        E('Mama Kyungu', 'Ndiyo, onja.', 'Oui, goûte.'),
        E('Mwenze', 'Ni mtamu! Niweke chumvi?', 'Elle est bonne ! Je mets du sel ?'),
        E('Mama Kyungu', 'Kidogo. Usiweke chumvi nyingi.', 'Un peu. Ne mets pas trop de sel.'),
      ],
    },
    situations: [
      S("Tu veux aider ta mère et tu lui proposes de couper les oignons.", ['Nikate vitunguu?', 'Kata vitunguu!', 'Mama anakata vitunguu.'], "Nikate ? : je coupe ? C'est une proposition. « Kata ! » serait un ordre."),
      S("Ton petit frère veut manger avec les mains sales.", ['Lazima uoshe mikono kwanza.', 'Lazima nioshe mikono kwanza.', 'Tuandae chakula cha jioni.'], "Uoshe : que TU laves. « Nioshe », ce serait toi qui dois te laver."),
      S("Tu as besoin du couteau que tient ton frère.", ['Nipe kisu, tafadhali.', 'Nikupe kisu?', 'Mpe kisu.'], "Nipe : donne-moi. « Nikupe ? », c'est toi qui lui proposerais le couteau."),
      S("Il est six heures du soir. Tu proposes à ta sœur de préparer le repas ensemble.", ['Tuandae chakula cha jioni.', 'Mama anataka nikoroge ugali.', 'Onja mchuzi kwanza.'], "Tuandae : préparons. Le subjonctif en tu- sert à proposer."),
    ],
    phrases: [
      p('Nichemshe maji?', "Je fais bouillir l'eau ?"),
    ],
  },
  // l4 : Le bukari du soir (dialogue)
  {
    scene: {
      decor: 'cuisine-cour', moment: 'soir', paysage: 'terre-rouge',
      personnages: [
        mwenze('porte', 'droite', 'Nikoroge sasa?', 'marmite'),
        kyungu('parle', 'gauche', 'Ndiyo, koroga sana.'),
      ],
      objets: ['mbabula', 'mais'],
      recit: "Six heures et demie. L'eau bout dans la grande marmite, le sac de farine de maïs est ouvert, et Mwenze retrousse ses manches.",
    },
    situations: [
      S("Le brasero s'est éteint et l'eau ne bout plus.", ['Washa mbabula tena.', 'Zima mbabula.', 'Mbabula ina moto.'], "Kuwasha : allumer. Tena : encore, de nouveau."),
      S("Ton frère veut croquer une mangue encore verte.", ['Usile, ni bichi!', 'Kula, ni bivu!', 'Ni tamu sana!'], "Bichi : pas mûre. Usile : ne la mange pas."),
      S("Le bukari est prêt. Tu appelles toute la famille.", ['Njooni tule!', 'Njoo ule!', 'Tule kesho!'], "Njooni : venez, à plusieurs. « Njoo ule » ne s'adresse qu'à une personne."),
    ],
  },
];
