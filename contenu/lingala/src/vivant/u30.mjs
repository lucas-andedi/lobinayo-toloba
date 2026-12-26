// Unité 30, version vivante : Papa Didier, Mama Bibiche et leur fille Gracia, à Masina (Kinshasa), avec Noko Fabrice.
// Le salaire posé sur la table, le budget dicté au marché, l'argent rendu par l'oncle, puis les comptes de fin de mois.
import { R, Pe, Sc, Q, M } from '../lib.mjs';

export default {
  'u30-l1': {
    scene: Sc('salon', 'soir', 'aucun', [
      Pe('Papa Didier', 'adulte', 'm', 'chemise', 'brun', 'courts', 'parle', 'droite', 'argent', 'Nazwi lifuta lelo.'),
      Pe('Mama Bibiche', 'adulte', 'f', 'pagne', 'ebene', 'foulard', 'ecoute', 'gauche', null, null),
      Pe('Gracia', 'ado', 'f', 'tshirt', 'cacao', 'nattes', 'assis', 'gauche', null, 'Tozali bazwi sikawa?'),
    ], ['table', 'cahier'],
    "Le 30 du mois, à Masina. Papa Didier rentre du bureau avec l'enveloppe du salaire et la pose sur la petite table. Gracia lève les yeux de son cahier : ce soir, à la maison, on fait les comptes.",
    [
      R('Papa Didier', 'Nazwi lifuta lelo.', "J'ai touché le salaire aujourd'hui."),
      R('Mama Bibiche', 'Malamu. Kobimisa yango nyonso te!', 'Bien. Ne le dépense pas tout !'),
      R('Gracia', 'Tozali bazwi sikawa?', 'On est riches, maintenant ?'),
      R('Papa Didier', 'Te, mwana na ngai. Kaka mpo na sanza moko!', "Non, ma fille. Pour un mois seulement !"),
    ]),
    situations: [
      Q("Ton grand frère vient de toucher sa première paie et veut tout dépenser en une soirée. Tu le préviens.",
        ['Kobimisa mbongo nyonso te!', 'Kobomba mbongo nyonso te!', 'Kozwa lifuta te!'],
        "Kobimisa mbongo : dépenser. Les deux autres lui disent de ne pas économiser ou de ne pas toucher son salaire !"),
      Q("Ta tante t'explique où elle garde ses économies pour ne pas les laisser à la maison.",
        ['Nabombaka yango na banki.', 'Nabimisaka yango nyonso.', 'Natekaka yango na zando.'],
        "Kobomba na banki : garder à la banque."),
      Q("Chaque mois, ta mère et ses voisines versent la même somme, et l'une d'elles ramasse tout. Ton ami demande ce que c'est.",
        ['Ezali likelemba.', 'Ezali banki.', 'Ezali lifuta.'],
        "Le likelemba : la tontine. Ce n'est ni une banque ni un salaire."),
    ],
    plusLoin: [
      M('bobola', 'la pauvreté'),
      M('nkita', "la richesse, l'épargne"),
      M('lifuti', 'le salaire (autre forme)'),
      M('mobekisi', 'le prêteur, le créancier'),
      M('modefi', "l'emprunteur, le débiteur"),
    ],
  },

  'u30-l2': {
    scene: Sc('marche', 'matin', 'fleuve', [
      Pe('Mama Bibiche', 'adulte', 'f', 'pagne', 'ebene', 'foulard', 'parle', 'droite', null, 'Eteni moko mpo na bilei.'),
      Pe('Gracia', 'ado', 'f', 'tshirt', 'cacao', 'nattes', 'ecrit', 'gauche', 'cahier', 'Manaka oyo ezali malamu!'),
    ], ['tomate', 'oignon', 'bassine'],
    "Samedi matin, au marché de Masina. Entre deux clientes, Mama Bibiche dicte le budget du mois à Gracia, qui l'écrit dans un cahier : le loyer, l'école, la nourriture, la tontine.",
    [
      R('Mama Bibiche', 'Eteni moko mpo na bilei.', 'Une part pour la nourriture.'),
      R('Gracia', 'Mpe eteni mosusu mpo na kelasi.', "Et une autre part pour l'école."),
      R('Mama Bibiche', 'Mpe tokotia mwa mbongo pembeni.', "Et on met un peu d'argent de côté."),
      R('Gracia', 'Manaka oyo ezali malamu, mama!', 'Ce budget est bien, maman !'),
    ]),
    situations: [
      Q("Ton père te demande comment tu vas t'organiser avec ton argent de poche.",
        ['Nakosala manaka.', 'Nakosala likelemba.', 'Nakobimisa yango lelo.'],
        "Kosala manaka : faire un plan. Tout dépenser aujourd'hui n'est pas un plan !"),
      Q("Ta voisine vend du pain devant sa parcelle chaque matin. Tu dis à ton ami ce qu'elle fait.",
        ['Asalaka mombongo.', 'Asalaka manaka.', 'Abombaka mbongo.'],
        "Mombongo : le commerce."),
      Q("Ton petit frère veut acheter des bonbons avec l'argent du pain. Tu l'arrêtes.",
        ['Kobebisa mbongo mpamba te!', 'Kotia mbongo pembeni te!', 'Kosala mombongo te!'],
        "Kobebisa mbongo mpamba : gaspiller l'argent pour rien."),
    ],
    plusLoin: [
      M('bonkita', "l'épargne"),
      M('bamposa', 'les besoins'),
      M('kokabola mbongo', "répartir l'argent"),
      M('bobeki', "l'emprunt"),
    ],
  },

  'u30-l3': {
    scene: Sc('cuisine-cour', 'midi', 'fleuve', [
      Pe('Noko Fabrice', 'adulte', 'm', 'chemise', 'cannelle', 'courts', 'parle', 'droite', 'argent', 'Nazongisi mbongo.'),
      Pe('Mama Bibiche', 'adulte', 'f', 'pagne', 'ebene', 'foulard', 'parle', 'gauche', null, 'Gracia, melisa noko mai.'),
      Pe('Gracia', 'ado', 'f', 'tshirt', 'cacao', 'nattes', 'porte', 'gauche', 'verre', null),
    ], ['mbabula', 'marmite'],
    "Dimanche midi, dans la cuisine de la cour. Noko Fabrice, le frère de Papa Didier, arrive avec une enveloppe : il rend l'argent qu'on lui a prêté le mois dernier. Mama Bibiche le fait asseoir.",
    [
      R('Noko Fabrice', 'Nazongisi mbongo oyo bodefisaki ngai.', "Je rends l'argent que vous m'avez prêté."),
      R('Mama Bibiche', 'Matondi. Gracia, melisa noko mai.', "Merci. Gracia, donne de l'eau à tonton."),
      R('Gracia', 'Ee, mama. Yebisa ngai soki alingi bilei.', "Oui, maman. Dis-moi s'il veut manger."),
    ]),
    situations: [
      Q("Ton camarade a oublié son argent pour le taxi-bus. Tu lui en avances.",
        ['Nakodefisa yo mbongo.', 'Nakodefa yo mbongo.', 'Nakozongisa yo mbongo.'],
        "Kodefisa : prêter. Kodefa, c'est emprunter ; kozongisa, rendre."),
      Q("Ta petite sœur a soif et le seau est trop lourd pour elle. Ta mère te demande de t'en occuper.",
        ['Melisa ye mai.', 'Mela mai.', 'Leisa ye mai.'],
        "Komelisa : faire boire. « Mela mai », c'est boire toi-même ; koleisa, c'est nourrir."),
      Q("Tu veux savoir à quelle heure part le bus. Tu demandes au chauffeur :",
        ['Yebisa ngai ngonga ya bisi.', 'Yeba ngonga ya bisi.', 'Zongisa ngai ngonga ya bisi.'],
        "Koyebisa : dire, faire savoir. Yeba voudrait dire « sache »."),
    ],
  },

  'u30-l4': {
    scene: Sc('salon', 'soir', 'aucun', [
      Pe('Gracia', 'ado', 'f', 'tshirt', 'cacao', 'nattes', 'assis', 'droite', 'argent', 'Totikali na nkoto zomi.'),
      Pe('Mama Bibiche', 'adulte', 'f', 'pagne', 'ebene', 'foulard', 'rit', 'gauche', null, null),
    ], ['table', 'lampe', 'cahier'],
    "Le 29 au soir. Les billets sont étalés sur la table, en petits tas : le loyer est payé, l'école aussi. Gracia recompte deux fois, n'y croit pas, et recompte encore."),
    situations: [
      Q("C'est le dernier jour du mois et le salaire tombe demain. Tu le rappelles à ton père.",
        ['Sanza ekosuka lobi.', 'Sanza ebandi lobi.', 'Sanza esukaki kala.'],
        "Kosuka : se terminer. « Sanza ebandi lobi » voudrait dire que le mois a commencé hier."),
      Q("Après tes achats, il te reste deux mille francs. Ta mère te demande combien tu as encore.",
        ['Natikali na nkoto mibale.', 'Nabimisi nkoto mibale.', 'Nadefisi nkoto mibale.'],
        "Kotikala na : il me reste. Les autres réponses disent que tu as dépensé ou prêté cet argent."),
      Q("Ton oncle te propose d'acheter une moto à crédit. Tu ne veux pas de dettes.",
        ['Naboyi nyongo.', 'Nalingi nyongo.', 'Nadefisi nyongo.'],
        "Koboya : refuser. Naboyi nyongo : je ne veux pas de dette."),
    ],
  },
};
