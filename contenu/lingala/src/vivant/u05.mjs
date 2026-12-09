// Unité 5, version vivante : Fiston, à Matonge.
// Le repas du soir, le marché du samedi avec sa mère, le poulet du dimanche, puis la malewa de Maman Thérèse.
import { P, R, Pe, Sc, Q, M } from '../lib.mjs';

export default {
  'u05-l1': {
    scene: Sc('cuisine-cour', 'soir', 'aucun', [
      Pe('Mama Jeanne', 'adulte', 'f', 'pagne', 'cacao', 'foulard', 'porte', 'droite', 'marmite', 'Tala fufu na pondu.'),
      Pe('Fiston', 'ado', 'm', 'sport', 'brun', 'courts', 'ecoute', 'gauche', null, 'Te, mama.'),
    ], ['mbabula', 'fufu', 'pondu', 'eau'],
    "Sept heures du soir à Matonge. Fiston rentre de l'entraînement de foot ; dans la cour, sa mère retire la marmite du mbabula.",
    [
      R('Mama Jeanne', 'Fiston, olei?', 'Fiston, tu as mangé ?'),
      R('Fiston', 'Te, mama.', 'Non, maman.'),
      R('Mama Jeanne', 'Tala fufu na pondu.', 'Voilà du fufu et du pondu.'),
      R('Fiston', 'Pesa ngai mai, nabondeli yo.', "Donne-moi de l'eau, s'il te plaît."),
    ]),
    phrases: [
      P('Nalingi komela mai.', "Je veux boire de l'eau."),
      P('Tolei loso na mbisi.', 'Nous avons mangé du riz avec du poisson.', { vfr: ['On a mangé du riz au poisson.'] }),
      P('Mbisi oyo ezali malamu.', 'Ce poisson est bon.'),
    ],
    situations: [
      Q("Ta tante t'a servi à manger, mais tu n'as encore rien bu de la journée.",
        ['Pesa ngai mai.', 'Pesa ngai fufu.', 'Nalingi kolya loso.'],
        "Mai, c'est l'eau. Le fufu et le riz, tu les as déjà dans ton assiette."),
      Q("Ton grand frère rentre tard du travail. Tu veux savoir s'il a déjà mangé.",
        ['Olei?', 'Olingi mai?', 'Bilei ezali malamu.'],
        "« Olei ? » : tu as mangé ? C'est aussi une façon très kinoise de prendre des nouvelles."),
      Q("Le repas est fini. Tu veux dire à ta mère que c'était bon.",
        ['Bilei ezali malamu, mama.', 'Nalingi kolya fufu, mama.', 'Pesa ngai mai, mama.'],
        "« Bilei ezali malamu » : la nourriture est bonne. Demander encore du fufu, ce serait recommencer le repas."),
    ],
    plusLoin: [
      M('nzungu', 'marmite, casserole'),
      M('kopo', 'verre, gobelet, tasse'),
      M('lutu', 'cuillère'),
      M('mbeli', 'couteau'),
      M('supu', 'soupe, sauce'),
      M('sukali', 'sucre'),
    ],
  },

  'u05-l2': {
    scene: Sc('marche', 'matin', 'aucun', [
      Pe('Mama Jeanne', 'adulte', 'f', 'pagne', 'cacao', 'foulard', 'parle', 'droite', null, 'Tosomba nsoso?'),
      Pe('Fiston', 'ado', 'm', 'tshirt', 'brun', 'courts', 'porte', 'gauche', 'bassine', 'Ee! Mpe makemba!'),
      Pe('La vendeuse', 'adulte', 'f', 'pagne', 'ebene', 'foulard', 'assis', 'gauche', 'poulet'),
    ], ['banane-plantain', 'chikwangue', 'poisson-sale'],
    "Samedi matin, au marché du quartier. Fiston porte la bassine de sa mère ; devant l'étal de la vendeuse de poulets, Mama Jeanne fait ses comptes à voix basse.",
    [
      R('Mama Jeanne', 'Tosomba nsoso?', 'On achète un poulet ?'),
      R('Fiston', 'Ee! Mpe makemba!', 'Oui ! Et des bananes plantains !'),
      R('Mama Jeanne', 'Makemba ezali ntalo makasi.', 'Les bananes plantains sont trop chères.'),
      R('Fiston', 'Bongo, somba kwanga!', 'Alors, achète de la chikwangue !'),
    ]),
    phrases: [
      P('Pesa ngai mungwa moke.', 'Donne-moi un peu de sel.'),
      P('Tosomba nyama.', 'Achetons de la viande.', { vfr: ['On achète de la viande.'] }),
      P('Kwanga ntalo boni?', 'La chikwangue, c’est combien ?', { vfr: ['Combien coûte la chikwangue ?'] }),
    ],
    situations: [
      Q("Chez la vendeuse de poisson, tu cherches du poisson salé pour le pondu.",
        ['Pesa ngai makayabu.', 'Pesa ngai madesu.', 'Pesa ngai mungwa.'],
        "Makayabu : le poisson salé. Madesu, ce sont des haricots, et mungwa du sel."),
      Q("Ta mère te demande ce que tu as envie de manger dimanche. Tu rêves de poulet.",
        ['Nalingi nsoso.', 'Nalingi nyama te.', 'Mama asombi nsoso.'],
        "« Nalingi nsoso » : je veux du poulet. « Mama asombi nsoso » raconte qu'elle en a déjà acheté."),
      Q("Tu goûtes la sauce de ta grande sœur : elle est beaucoup trop salée.",
        ['Mungwa ezali mingi!', 'Pesa ngai mungwa.', 'Loso na madesu ezali malamu.'],
        "« Mungwa ezali mingi » : il y a trop de sel. Redemander du sel n'arrangerait rien."),
    ],
    plusLoin: [
      M('litungulu', 'oignon'),
      M('pilipili', 'piment'),
      M('mafuta', 'huile'),
      M('ngulu', 'porc, cochon'),
      M('ntaba', 'chèvre'),
      M('nguba', 'arachide'),
      M('manga', 'mangue'),
    ],
  },

  'u05-l3': {
    scene: Sc('cuisine-cour', 'midi', 'aucun', [
      Pe('Fiston', 'ado', 'm', 'chemise', 'brun', 'courts', 'parle', 'droite', null, 'Mama, nazali na nzala!'),
      Pe('Mama Jeanne', 'adulte', 'f', 'pagne', 'cacao', 'foulard', 'debout', 'gauche', null, 'Naino te. Nazali kolamba.'),
    ], ['mbabula', 'marmite', 'poulet'],
    "Dimanche, au retour de l'église. Le poulet acheté la veille mijote sur le mbabula, et Fiston tourne autour de la marmite depuis une heure. Un peu plus tard, son assiette est vide.",
    [
      R('Fiston', 'Mama, nazali na nzala!', "Maman, j'ai faim !"),
      R('Mama Jeanne', 'Naino te. Nazali kolamba.', "Pas encore. Je suis en train de cuisiner."),
      R('Mama Jeanne', 'Olingi lisusu?', 'Tu en veux encore ?'),
      R('Fiston', 'Natondi, matondi mama. Ezali elengi!', "Je n'ai plus faim, merci maman. C'est délicieux !"),
    ]),
    phrases: [
      P('Nazali na mposa ya mai.', "J'ai soif."),
      P('Nalingi lisusu te.', "Je n'en veux plus.", { vfr: ['Je ne veux plus rien.'] }),
    ],
    situations: [
      Q("La voisine te propose du fufu, mais tu sors à peine de table.",
        ['Natondi, matondi.', 'Nazali na nzala.', 'Naino te.'],
        "« Natondi » : je suis rassasié. C'est la façon polie de refuser une assiette."),
      Q("Tu rentres de l'école à midi, en plein soleil, la gorge sèche.",
        ['Nazali na mposa ya mai.', 'Nazali na nzala te.', 'Natondi.'],
        "« Mposa ya mai », l'envie d'eau : la soif."),
      Q("Ta mère te demande si tu as fini tes devoirs. Tu ne les as même pas commencés.",
        ['Naino te.', 'Ee, natondi.', 'Nalingi lisusu te.'],
        "« Naino te » : pas encore. Les deux autres parlent de nourriture."),
      Q("Ton ami te demande si la sauce de sa mère te plaît. Elle est délicieuse.",
        ['Ezali elengi mingi!', 'Ezali mabe.', 'Nazali na nzala te.'],
        "« Elengi » : délicieux, agréable. « Ezali mabe » vexerait toute la famille."),
    ],
  },

  'u05-l4': {
    scene: Sc('malewa', 'midi', 'aucun', [
      Pe('Fiston', 'ado', 'm', 'uniforme', 'brun', 'courts', 'assis', 'droite', null, 'Nazali na nzala makasi.'),
      Pe('Maman Thérèse', 'adulte', 'f', 'pagne', 'ebene', 'foulard', 'porte', 'gauche', 'assiette', 'Tala sani na yo.'),
    ], ['riz', 'haricots', 'poisson-sale', 'eau'],
    "Lundi midi, près du rond-point Victoire. Sous la bâche de sa malewa, Maman Thérèse sert les élèves qui sortent de l'école ; Fiston n'a rien avalé depuis le matin."),
    situations: [
      Q("Tu as envie de chenilles. Tu demandes à la maman de la malewa si elle en a.",
        ['Ozali na mbinzo?', 'Mbinzo te.', 'Pesa ngai kaka mai.'],
        "« Ozali na mbinzo ? » : tu as des chenilles ? « Mbinzo te », c'est elle qui le dira s'il n'y en a pas."),
      Q("La maman te demande si tu veux une boisson. Tu veux juste de l'eau.",
        ['Te, pesa ngai kaka mai.', 'Ee, pesa ngai masanga.', 'Tala sani na yo.'],
        "« Kaka mai » : juste de l'eau. Masanga, ce serait une boisson, souvent de la bière."),
      Q("Ton assiette est vide. Tu veux faire plaisir à la cuisinière.",
        ['Bilei na yo ezali elengi mingi!', 'Nazali na nzala makasi.', 'Sani moko, nkoto mibale.'],
        "Lui dire que sa cuisine est délicieuse, c'est le plus beau des mercis."),
      Q("Avant de commander, tu veux connaître le prix d'une assiette.",
        ['Sani moko, ntalo boni?', 'Tala sani na yo.', 'Pesa ngai sani.'],
        "« Ntalo boni ? » : c'est combien ? « Tala sani na yo » est ce que dit la maman en te servant."),
    ],
  },
};
