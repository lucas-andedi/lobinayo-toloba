// Unité 23, version 2. Le feuilleton : à Bukavu, Cikuru et son voisin Bwira,
// deux élèves de 13 ans. Le bois ramassé sur la colline avec Mama Kahasha (et
// les allumettes de Bwira), le salongo du samedi au bord du lac Kivu, la leçon
// de Mwalimu Nsimire, puis l'arbre que chaque élève plante dans la cour.
import { P, E, S, L, p } from './h.mjs';

export const images = {};

const cikuru = (pose, regard, bulle, tenue = 'tshirt', tient = null) => P('Cikuru', 'ado', 'f', tenue, 'cacao', 'tresses', pose, regard, tient, bulle);
const bwira = (pose, regard, bulle, tenue = 'tshirt', tient = null) => P('Bwira', 'ado', 'm', tenue, 'brun', 'courts', pose, regard, tient, bulle);
const kahasha = (pose, regard, bulle) => P('Mama Kahasha', 'adulte', 'f', 'pagne', 'ebene', 'foulard', pose, regard, null, bulle);
const nsimire = (pose, regard, bulle) => P('Mwalimu Nsimire', 'adulte', 'f', 'robe', 'cannelle', 'chignon', pose, regard, null, bulle);

export default [
  // l1 : La forêt de la colline
  {
    scene: {
      decor: 'champ', moment: 'matin', paysage: 'collines-lac',
      personnages: [
        kahasha('parle', 'droite', 'Tunatafuta kuni na uyoga.'),
        cikuru('ecoute', 'gauche', null),
        bwira('montre', 'gauche', 'Mama, nina kibiriti!'),
      ],
      objets: ['arbre', 'palmier'],
      recit: "Samedi, sept heures, sur une colline au-dessus de Bukavu. Mama Kahasha emmène sa fille Cikuru et le petit voisin Bwira ramasser du bois mort et des champignons. Bwira sort fièrement une boîte d'allumettes de sa poche.",
      echange: [
        E('Mama Kahasha', 'Leo tunatafuta kuni na uyoga.', "Aujourd'hui, nous cherchons du bois et des champignons."),
        E('Bwira', 'Mama, nina kibiriti!', "Maman, j'ai des allumettes !"),
        E('Mama Kahasha', 'Hapana! Usiunguze pori!', 'Non ! Ne brûle pas la brousse !'),
      ],
    },
    situations: [
      S("Ton petit frère veut allumer les herbes sèches pour s'amuser. Tu l'en empêches.", ['Usiunguze pori!', 'Unguza pori!', 'Tunacuma uyoga.'], "Usi-…-e : la défense, « ne… pas ». Unguza, sans -si-, voudrait dire « brûle ! »."),
      S("Ta grand-mère demande ce que vous allez chercher dans la forêt pour la cuisine.", ['Tunatafuta kuni msituni.', 'Tunanunua kuni sokoni.', 'Tunapanda miti msituni.'], "Kuni : le bois de chauffe. Msituni : dans la forêt."),
      S("Tu montres à ton ami les graines que ton père va semer.", ['Mbegu hizi ni za mahindi.', 'Majani haya ni ya muhogo.', 'Kuni hizi ni za mama.'], "Mbegu : les graines, les semences."),
    ],
    phrases: [
      p('Moto unaunguza miti.', 'Le feu brûle les arbres.'),
      p('Mama anabeba kuni kicwani.', 'Maman porte le bois sur la tête.'),
    ],
    plusLoin: [
      L('mkaa', 'charbon de bois'),
      L('mbolea', 'engrais, fumier'),
      L('mmomonyoko', 'érosion'),
      L('ukame', 'sécheresse'),
      L('sokwe', 'grand singe, chimpanzé'),
      L('jangwa', 'désert'),
    ],
  },
  // l2 : Les ordures du lac
  {
    scene: {
      decor: 'fleuve', moment: 'matin', paysage: 'collines-lac',
      personnages: [
        cikuru('montre', 'droite', 'Watu wanacafua ziwa!'),
        bwira('porte', 'gauche', 'Tusafishe pamoja.', 'tshirt', 'seau'),
      ],
      objets: ['bidon', 'balai'],
      recit: "Le samedi suivant, c'est le salongo. Sur la rive du lac Kivu, des sachets et des bouteilles en plastique flottent entre les pirogues. Cikuru et Bwira arrivent avec un seau et un balai.",
      echange: [
        E('Cikuru', 'Tazama! Watu wanacafua ziwa!', 'Regarde ! Les gens polluent le lac !'),
        E('Bwira', 'Tusafishe pamoja.', 'Nettoyons ensemble.'),
        E('Cikuru', 'Na usitupe ucafu ziwani tena!', "Et ne jette plus d'ordures dans le lac !"),
      ],
    },
    situations: [
      S("Un passant jette un sachet dans le lac sous tes yeux.", ['Usitupe ucafu ziwani!', 'Tupa ucafu ziwani!', 'Maji ya ziwa ni safi.'], "Usitupe : ne jette pas. Tupa, sans -si-, l'encouragerait à jeter !"),
      S("Ta mère demande où vous mettez les ordures de la maison.", ['Tunatupa ucafu katika yalala.', 'Tunatupa ucafu ziwani.', 'Tunasafisha cumba.'], "Yalala : le dépotoir, l'endroit prévu pour les ordures."),
      S("Le chef de quartier appelle les jeunes au salongo. Tu entraînes tes amis.", ['Tukinge mazingira yetu!', 'Tucafue mazingira yetu!', 'Tukae nyumbani leo!'], "Kukinga : protéger. Kucafua, c'est salir."),
      S("Ton petit frère demande pourquoi il y a tant de moustiques près du tas d'ordures.", ['Ucafu unaleta mbu.', 'Maji safi yanaleta mbu.', 'Mbu hawapendi ucafu.'], "Ucafu : la saleté, les ordures. Elles attirent les moustiques."),
    ],
    phrases: [
      p('Safisha cumba cako!', 'Nettoie ta chambre !'),
      p('Kila Jumamosi tunasafisha mtaa.', 'Chaque samedi, nous nettoyons le quartier.'),
    ],
    plusLoin: [
      L('plastiki', 'plastique'),
      L('usafi', 'propreté'),
      L('takataka', 'déchets (en Tanzanie)'),
      L('jalala', 'dépotoir (en Tanzanie)'),
      L('pipa', 'fût, tonneau'),
    ],
  },
  // l3 : Il faut, il est interdit
  {
    scene: {
      decor: 'cour-ecole', moment: 'matin', paysage: 'collines-lac',
      personnages: [
        nsimire('parle', 'droite', 'Tunapashwa kukinga mazingira.'),
        bwira('ecoute', 'gauche', 'Imekatazwa kukata miti?', 'uniforme'),
        cikuru('ecoute', 'gauche', null, 'uniforme'),
      ],
      objets: ['ecole', 'arbre'],
      recit: "Lundi, au rassemblement du matin. Mwalimu Nsimire a entendu parler du salongo de ses élèves. Elle profite de l'occasion pour parler de la nature à toute l'école.",
      echange: [
        E('Mwalimu Nsimire', 'Tunapashwa kukinga mazingira.', "Nous devons protéger l'environnement."),
        E('Bwira', 'Mwalimu, imekatazwa kukata miti?', 'Maîtresse, il est interdit de couper les arbres ?'),
        E('Mwalimu Nsimire', 'Ndiyo. Kupanda miti ni vizuri.', "Oui. Planter des arbres, c'est bien."),
      ],
    },
    situations: [
      S("Tu lis à ton petit frère la pancarte clouée sur un arbre.", ['Imekatazwa kukata miti.', 'Kukata miti ni vizuri.', 'Tunapashwa kukata miti.'], "Imekatazwa : c'est interdit."),
      S("Ta mère te rappelle ce que tu dois faire avant d'aller jouer.", ['Unapashwa kusafisha cumba cako.', 'Unapashwa kucafua cumba cako.', 'Imekatazwa kusafisha cumba.'], "Unapashwa : tu dois. Kusafisha : nettoyer."),
      S("On te demande ce que tu penses de ceux qui brûlent la brousse.", ['Kuunguza pori ni vibaya.', 'Kuunguza pori ni vizuri.', 'Tunapashwa kuunguza pori.'], "Vibaya : mal. L'infinitif kuunguza pori est le sujet de la phrase."),
    ],
    phrases: [
      p('Watoto wanapashwa kusaidia wazazi.', 'Les enfants doivent aider leurs parents.'),
    ],
  },
  // l4 : Un arbre pour chaque élève (dialogue)
  {
    scene: {
      decor: 'cour-ecole', moment: 'midi', paysage: 'collines-lac',
      personnages: [
        nsimire('montre', 'droite', 'Mucimbe shimo hapa.'),
        cikuru('porte', 'gauche', 'Tunaanza namna gani?', 'uniforme', 'arbre'),
      ],
      objets: ['seau'],
      recit: "Vendredi après-midi, dans la cour de l'école, au-dessus du lac. Une rangée de jeunes arbres attend contre le mur. Cikuru choisit le sien et le serre dans ses bras.",
    },
    situations: [
      S("La maîtresse demande par quoi on commence pour planter un arbre.", ['Kwanza, kucimba shimo.', 'Kwanza, kumwagilia mti.', 'Kwanza, kukata tawi.'], "On creuse d'abord le trou : kucimba shimo."),
      S("Ton ami ne comprend pas à quoi servent les arbres de la cour.", ['Miti inatupatia kivuli na hewa safi.', 'Miti inatupatia ucafu na mbu.', 'Miti inatupatia feza nyingi.'], "Kivuli : l'ombre. Hewa safi : l'air pur."),
      S("Tu promets à la maîtresse de t'occuper de ton arbre.", ['Nitamwagilia mti wangu kila siku.', 'Nitakata mti wangu kesho.', 'Nitaunguza mti wangu.'], "Kumwagilia : arroser."),
    ],
  },
];
