// Unité 30, version 2. Le feuilleton : à Lubumbashi, commune Kenya, la famille
// de Bwana Kapya. Le soir du salaire, on fait les comptes du mois ; au marché,
// Mama Musonda parle de son prêt de la banque ; Kalaba, 16 ans, met de côté
// pour un vélo ; et le 24 du mois, il va prendre à crédit chez Mama Mwape.
import { P, E, S, L, p } from './h.mjs';

export const images = {};

const kapya = (pose, regard, bulle, tient = null) => P('Bwana Kapya', 'adulte', 'm', 'chemise', 'ebene', 'ras', pose, regard, tient, bulle);
const musonda = (pose, regard, bulle) => P('Mama Musonda', 'adulte', 'f', 'pagne', 'brun', 'foulard', pose, regard, null, bulle);
const kalaba = (pose, regard, bulle, tient = null) => P('Kalaba', 'ado', 'm', 'tshirt', 'cacao', 'courts', pose, regard, tient, bulle);
const mwape = (pose, regard, bulle) => P('Mama Mwape', 'adulte', 'f', 'robe', 'cannelle', 'chignon', pose, regard, null, bulle);

export default [
  // l1 : Le salaire
  {
    scene: {
      decor: 'salon', moment: 'soir', paysage: 'terre-rouge',
      personnages: [
        kapya('assis', 'droite', 'Nimepata mshahara.', 'argent'),
        musonda('parle', 'gauche', 'Tusitumie yote!'),
        kalaba('ecoute', 'gauche', null),
      ],
      objets: ['table', 'cahier'],
      recit: "Le dernier vendredi du mois, à Lubumbashi. Bwana Kapya rentre de l'usine avec son salaire dans une enveloppe. Il pose les billets sur la table du salon, et Mama Musonda sort le cahier des comptes.",
      echange: [
        E('Bwana Kapya', 'Leo nimepata mshahara.', "Aujourd'hui, j'ai touché mon salaire."),
        E('Mama Musonda', 'Asante. Lakini garama ya shule ni kubwa.', 'Merci. Mais les frais scolaires sont élevés.'),
        E('Bwana Kapya', 'Ndiyo. Tusitumie feza yote, tuweke akiba kidogo.', "Oui. Ne dépensons pas tout, mettons un peu de côté."),
      ],
    },
    situations: [
      S("Ton grand frère vient d'être payé et veut tout dépenser en habits. Tu lui conseilles d'en garder.", ['Weka akiba kidogo!', 'Tumia feza yote!', 'Nunua viatu vingi!'], "Kuweka akiba : mettre de côté. Les deux autres le poussent à tout dépenser."),
      S("Ta voisine demande quand ton père touche son salaire. C'est à la fin du mois.", ['Mwisho wa mwezi.', 'Mwanzo wa juma.', 'Kila siku.'], "Mwisho wa mwezi : la fin du mois."),
      S("Ton camarade cherche son billet de mille francs partout. Tu l'as vu le glisser dans sa poche.", ['Iko katika mfuko wako.', 'Iko katika banke.', 'Iko juu ya meza.'], "Mfuko : la poche. Il l'a sur lui !"),
    ],
    phrases: [
      p('Tunatumia feza nyingi kwa cakula.', "Nous dépensons beaucoup d'argent pour la nourriture."),
      p('Mshahara ni mdogo, mahitaji ni mengi.', 'Le salaire est petit, les besoins nombreux.'),
    ],
    plusLoin: [
      L('makuta', "l'argent (mot de la rue, de l'ancienne monnaie)"),
      L('malipo', 'paiement'),
      L('noti', 'billet de banque'),
      L('mfanyakazi', 'travailleur, employé'),
      L('kodi', 'impôt, taxe'),
      L('faida', 'bénéfice (unité 15)'),
    ],
  },
  // l2 : Emprunter et prêter
  {
    scene: {
      decor: 'marche', moment: 'matin', paysage: 'terre-rouge',
      personnages: [
        musonda('parle', 'droite', 'Nimepata mkopo wa banke.'),
        mwape('ecoute', 'gauche', null),
      ],
      objets: ['bassine', 'poisson'],
      recit: "Samedi matin, au marché Mzee. Mama Musonda vend du poisson salé derrière son étal. Sa voisine d'étal, Mama Mwape, lui demande comment elle a pu acheter autant de marchandise ce mois-ci.",
      echange: [
        E('Mama Mwape', 'Umenunua samaki wengi! Feza imetoka wapi?', "Tu as acheté beaucoup de poisson ! D'où vient l'argent ?"),
        E('Mama Musonda', 'Nimepata mkopo wa banke.', "J'ai obtenu un prêt de la banque."),
        E('Mama Mwape', 'Vizuri. Lakini deni ni mzigo, dada.', "C'est bien. Mais une dette, c'est un fardeau, ma sœur."),
      ],
    },
    situations: [
      S("Tu as oublié ton argent pour le taxi. Tu demandes à un ami de t'en prêter.", ['Unaweza kunikopesha feza?', 'Unaweza kunilipa feza?', 'Unaweza kunipa deni?'], "Kukopesha : prêter. Kulipa, c'est payer (une dette, un achat)."),
      S("Ton oncle doit trouver de l'argent pour le toit de sa maison. Tu expliques ce qu'il va faire.", ['Atakopa feza banke.', 'Atakopesha feza banke.', 'Atatumia feza ya banke yote.'], "Kukopa : emprunter. Kukopesha, c'est prêter : c'est la banque qui prête, lui emprunte."),
      S("Un vieux monsieur du quartier n'a plus rien pour manger. Ta mère te dit de lui porter un plat.", ['Mzee huyu ni maskini.', 'Mzee huyu ni tajiri.', 'Mzee huyu ni mgeni.'], "Maskini : pauvre. Tajiri, c'est riche."),
    ],
    phrases: [
      p('Usikope feza nyingi.', "N'emprunte pas trop d'argent."),
      p('Tajiri huyu anakopesha watu.', 'Ce riche prête de l\'argent aux gens.'),
    ],
    plusLoin: [
      L('umaskini', 'pauvreté'),
      L('utajiri', 'richesse'),
      L('mdeni', 'débiteur, celui qui doit'),
      L('kudai', 'réclamer (une dette)'),
      L('bahili', 'avare, radin'),
      L('hasara', 'perte'),
    ],
  },
  // l3 : Pour acheter un vélo
  {
    scene: {
      decor: 'chambre', moment: 'nuit', paysage: 'terre-rouge',
      personnages: [
        kalaba('assis', 'droite', 'Ili ninunue baiskeli.', 'argent'),
        kapya('ecoute', 'gauche', 'Unafanya nini?'),
      ],
      objets: ['lit', 'velo'],
      recit: "Tard le soir. Bwana Kapya trouve son fils assis sur le lit, en train de compter des billets froissés dans une vieille boîte de lait en poudre. Kalaba garde chaque franc qu'on lui donne depuis janvier.",
      echange: [
        E('Bwana Kapya', 'Kalaba, unafanya nini na feza hiyo?', "Kalaba, qu'est-ce que tu fais avec cet argent ?"),
        E('Kalaba', 'Ninaweka akiba ili ninunue baiskeli.', 'Je mets de côté pour acheter un vélo.'),
        E('Bwana Kapya', 'Vizuri sana. Nitakusaidia kidogo.', 'Très bien. Je vais t\'aider un peu.'),
      ],
    },
    situations: [
      S("Ta tante demande pourquoi tu vends des beignets après l'école. Tu veux payer tes frais scolaires.", ['Ili nilipe garama ya shule.', 'Kwa sababu nimelipa garama ya shule.', 'Ili nicelewe shule.'], "Ili + subjonctif : ili nilipe, pour que je paie."),
      S("Ta mère te donne un billet et te dit pour quoi il est. C'est pour le pain.", ['Hii ni feza kwa ajili ya mkate.', 'Hii ni feza kwa sababu ya mkate.', 'Hii ni feza ya mkate wako jana.'], "Kwa ajili ya mkate : pour le pain."),
      S("Ton petit frère emprunte ton stylo. Tu lui dis de le noter pour ne pas oublier de le rendre.", ['Andika ili usisahau.', 'Andika kwa sababu umesahau.', 'Usiandike, utasahau.'], "Ili usisahau : pour ne pas oublier."),
    ],
    phrases: [
      p('Kalaba anaweka akiba ili anunue baiskeli.', 'Kalaba met de côté pour acheter un vélo.'),
    ],
  },
  // l4 : À crédit chez Mama Mwape (dialogue)
  {
    scene: {
      decor: 'rue', moment: 'soir', paysage: 'terre-rouge',
      personnages: [
        kalaba('parle', 'droite', 'Mama anaomba kukopa.'),
        mwape('ecoute', 'gauche', 'Deni lenu ni kubwa.'),
      ],
      objets: ['boutique', 'sucre', 'huile'],
      recit: "Le 24 du mois, six heures du soir. Devant la petite boutique de Mama Mwape, au coin de la rue, des sacs de farine, des bidons d'huile et des paquets de sucre. Kalaba arrive les mains vides.",
    },
    situations: [
      S("Tu n'as pas d'argent sur toi. Tu demandes au boutiquier de te servir et de payer à la fin du mois.", ['Ninaomba kukopa mpaka mwisho wa mwezi.', 'Ninaomba kukopesha mpaka mwisho wa mwezi.', 'Ninaomba kulipa sasa hivi.'], "Kukopa : prendre à crédit. Tu ne prêtes rien, tu empruntes.", { v: true }),
      S("La boutiquière demande quand ton père touche son salaire. C'est vendredi.", ['Atapata mshahara Ijumaa.', 'Alipata mshahara Ijumaa.', 'Anapata mshahara kila siku.'], "Atapata : il touchera (futur)."),
      S("Après une fin de mois difficile, tes parents décident de mieux prévoir les dépenses. Ton père le dit.", ['Tutapanga feza vizuri.', 'Tutatumia feza yote.', 'Tutakopa tena sana.'], "Kupanga feza : organiser son argent, faire son budget."),
    ],
  },
];
