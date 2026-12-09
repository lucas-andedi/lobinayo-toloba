// Unité 15, version vivante : Mama Solange, ses enfants Patou et Fifi, entre la parcelle, le champ de Mont-Ngafula et le marché de Matete.
// Les mangues du manguier, le maïs au champ, le repas de la grand-mère, puis la vente de la récolte.
import { P, R, Pe, Sc, Q, M } from '../lib.mjs';

export default {
  'u15-l1': {
    scene: Sc('parcelle', 'matin', 'collines-lac', [
      Pe('Patou', 'ado', 'm', 'tshirt', 'brun', 'courts', 'montre', 'droite', null, 'Manga oyo ezali motane!'),
      Pe('Fifi', 'enfant', 'f', 'robe', 'brun', 'nattes', 'porte', 'gauche', 'bassine', 'Pesa ngai moko!'),
      Pe('Mama Solange', 'adulte', 'f', 'pagne', 'cacao', 'foulard', 'rit', 'gauche', null, null),
    ], ['mangue', 'arbre', 'avocat'],
    "Samedi matin, à Mont-Ngafula. Sous le manguier de la parcelle, Patou fait tomber les mangues avec un long bâton ; sa petite sœur Fifi les ramasse dans une bassine.",
    [
      R('Patou', 'Fifi, tala! Manga oyo ezali motane!', 'Fifi, regarde ! Cette mangue est mûre !'),
      R('Fifi', 'Pesa ngai moko!', "Donne-m'en une !"),
      R('Mama Solange', 'Bana, bolya te. Tokoteka yango.', 'Les enfants, ne les mangez pas. On va les vendre.'),
      R('Patou', 'Mama, moko kaka!', 'Maman, une seule !'),
    ]),
    phrases: [
      P('Payipayi oyo ezali monene.', 'Cette papaye est grosse.'),
      P('Pesa ngai bitabe mitano.', 'Donne-moi cinq petites bananes.'),
      P('Savoka ezali na zando lelo.', "Il y a des avocats au marché aujourd'hui."),
      P('Nalingi lilala moko.', 'Je veux une orange.'),
    ],
    situations: [
      Q("Au marché, tu vois un fruit que tu ne connais pas. Tu demandes à la vendeuse ce que c'est.",
        ['Mbuma nini oyo?', 'Ntalo boni?', 'Ezali elengi?'],
        "« Mbuma nini oyo ? » : c'est quel fruit ? Le prix et le goût, tu les demanderas ensuite."),
      Q("Ta mère te demande ce que tu veux pour le goûter. Tu veux un avocat avec du pain.",
        ['Savoka na lipa.', 'Lipa na mai.', 'Safu na mungwa.'],
        "Savoka : l'avocat. Na relie les deux : avocat et pain."),
      Q("Ton petit frère mord dans un safou cru et fait la grimace. Tu lui expliques qu'il faut d'abord le cuire.",
        ['Balyaka safu bongo te.', 'Safu ezali elengi mingi.', 'Safu ezali mbuma ya zamba.'],
        "« Balyaka safu bongo te » : on ne mange pas le safou comme ça. On le ramollit d'abord dans l'eau chaude ou sur la braise."),
      Q("La vendeuse te demande combien de petites bananes tu veux. Tu en veux cinq.",
        ['Bitabe mitano.', 'Etabe mitano.', 'Mitano bitabe.'],
        "Etabe fait bitabe au pluriel, et le nombre vient après le nom."),
    ],
    plusLoin: [
      M('ndimo', 'citron'),
      M('kokoti', 'noix de coco'),
      M('mbila', 'noix de palme, palmier à huile'),
      M('linanasi', 'ananas (autre forme)'),
    ],
  },

  'u15-l2': {
    scene: Sc('champ', 'matin', 'savane', [
      Pe('Mama Solange', 'adulte', 'f', 'pagne', 'cacao', 'foulard', 'montre', 'droite', null, 'Masangu ekoli malamu!'),
      Pe('Patou', 'ado', 'm', 'tshirt', 'brun', 'courts', 'porte', 'gauche', 'mais', 'Tokobuka lelo?'),
    ], ['mais', 'manioc', 'arachide'],
    "Sept heures du matin, au champ de Mama Solange, sur la colline. La houe sur l'épaule, elle fait le tour de ses rangs de maïs et d'arachides avec Patou.",
    [
      R('Mama Solange', 'Patou, tala! Masangu ekoli malamu!', 'Patou, regarde ! Le maïs a bien poussé !'),
      R('Patou', 'Tokobuka lelo?', "On récolte aujourd'hui ?"),
      R('Mama Solange', 'Te, lobi. Lelo tokolona nguba.', "Non, demain. Aujourd'hui, on plante des arachides."),
      R('Patou', 'Pesa ngai nkongo, mama.', 'Donne-moi la houe, maman.'),
    ]),
    phrases: [
      P('Ndunda ezali kitoko lelo.', "Les légumes sont beaux aujourd'hui."),
      P('Moloni azali kolona masangu.', 'Le cultivateur plante du maïs.'),
      P('Tobukaki nguba poso eleki.', 'Nous avons récolté les arachides la semaine dernière.'),
      P('Mwana akoli mingi.', "L'enfant a beaucoup grandi."),
    ],
    situations: [
      Q("Ton oncle te demande ce que ta mère fait au champ en ce moment. Elle plante du maïs.",
        ['Azali kolona masangu.', 'Azali kobuka masangu.', 'Azali kolya masangu.'],
        "Kolona : planter. Kobuka, c'est récolter : ce sera dans quelques mois."),
      Q("Tu vas aider au champ et tu as besoin de l'outil pour retourner la terre.",
        ['Pesa ngai nkongo.', 'Pesa ngai kaye.', 'Pesa ngai katini.'],
        "Nkongo : la houe. Avec un cahier ou un seau, tu n'iras pas loin."),
      Q("Ta tante revient du village et te trouve plus grand. Que dit-elle ?",
        ['Okoli mingi!', 'Olingi mingi!', 'Okokola mingi!'],
        "Okoli : tu as grandi. Okokola, c'est « tu grandiras »."),
      Q("Un voisin te demande ce que fait ton grand-père. Il cultive la terre.",
        ['Azali moloni.', 'Azali moteki.', 'Azali molakisi.'],
        "Moloni : cultivateur. Moteki vend, molakisi enseigne."),
    ],
    plusLoin: [
      M('biteku-teku', 'amarante (légume-feuille)'),
      M('matembele', 'feuilles de patate douce'),
      M('fumbwa', 'fumbwa (feuilles sauvages en sauce)'),
      M('mbika', 'graines de courge'),
      M('dongodongo', 'gombo'),
    ],
  },

  'u15-l3': {
    scene: Sc('cuisine-cour', 'soir', 'collines-lac', [
      Pe('Koko Mama', 'aine', 'f', 'pagne', 'ebene', 'gris', 'assis', 'droite', null, 'Nalambeli bino fufu.'),
      Pe('Patou', 'ado', 'm', 'tshirt', 'brun', 'courts', 'porte', 'gauche', 'seau', 'Namemeli yo mai.'),
      Pe('Fifi', 'enfant', 'f', 'robe', 'brun', 'nattes', 'mange', 'gauche', null, null),
    ], ['mbabula', 'marmite', 'fufu'],
    "Le soir, dans la cuisine de la cour. La grand-mère des enfants, que tout le monde appelle Koko Mama, a préparé le repas pendant que Patou rapportait l'eau du robinet du quartier.",
    [
      R('Patou', 'Koko, namemeli yo mai.', "Grand-mère, je t'ai apporté de l'eau."),
      R('Koko Mama', 'Matondi! Nalambeli bino fufu.', 'Merci ! Je vous ai fait du fufu.'),
      R('Fifi', 'Mpe nasombeli yo safu!', "Et moi, je t'ai acheté des safous !"),
      R('Koko Mama', 'Bana na ngai, bozali malamu mingi!', 'Mes enfants, vous êtes vraiment gentils !'),
    ]),
    phrases: [],
    situations: [
      Q("Tu reviens du marché avec des oranges pour ta grand-mère. Tu les lui donnes.",
        ['Nasombeli yo malala.', 'Osombeli ngai malala.', 'Nasombi malala.'],
        "Nasombeli yo : je t'ai acheté (pour toi). « Osombeli ngai », c'est elle qui t'aurait acheté."),
      Q("Ta mère a soif, elle est occupée au mbabula. Elle te demande de l'eau.",
        ['Memela ngai mai.', 'Mema mai.', 'Nakomemela yo mai.'],
        "C'est ta mère qui parle : « memela ngai mai », apporte-moi de l'eau."),
      Q("Ton ami te demande qui a préparé ce bon repas. C'est ta tante, pour toute la famille.",
        ['Mama leki alambeli biso.', 'Tolambeli mama leki.', 'Mama leki alei biso.'],
        "Alambeli biso : elle a cuisiné pour nous. « Alei biso » voudrait dire qu'elle nous a mangés !"),
      Q("La vendeuse du coin te vend toujours tes arachides moins cher. Tu le racontes.",
        ['Atekelaka ngai nguba na ntalo moke.', 'Nasombelaka ye nguba.', 'Atekaka nguba te.'],
        "Atekelaka ngai : elle me vend (d'habitude). -el- dit à qui, -aka dit que c'est une habitude."),
    ],
  },

  'u15-l4': {
    scene: Sc('marche', 'matin', 'aucun', [
      Pe('Mama Solange', 'adulte', 'f', 'pagne', 'cacao', 'foulard', 'parle', 'droite', null, 'Soki osombi ebele…'),
      Pe('Mama Ntumba', 'adulte', 'f', 'robe', 'noisette', 'chignon', 'ecoute', 'gauche', 'argent', 'Saki moko ntalo boni?'),
      Pe('Patou', 'ado', 'm', 'tshirt', 'brun', 'courts', 'porte', 'gauche', 'arachide', null),
    ], ['arachide', 'mais', 'argent'],
    "Jeudi, six heures du matin, au marché de Matete. Les sacs de la récolte sont alignés devant Mama Solange, et les premières clientes, celles qui tiennent des restaurants, sont déjà là."),
    situations: [
      Q("Au marché, la vendeuse veut savoir si tu achètes pour toi ou pour revendre. Tu achètes beaucoup.",
        ['Nakosomba ebele.', 'Nakosomba moke.', 'Nakosomba te.'],
        "Ebele : beaucoup, une grande quantité."),
      Q("Ton frère et toi partagez un ananas. Tu lui en donnes la moitié.",
        ['Zwa ndambo.', 'Zwa nyonso.', 'Zwa moko te.'],
        "Ndambo : la moitié, une partie. « Zwa nyonso », ce serait tout lui donner."),
      Q("Le vendeur te demande dans quoi il doit mettre tes arachides.",
        ['Na saki.', 'Na sani.', 'Na mesa.'],
        "Saki : le sac. Des arachides dans une assiette, pour la route, ce ne serait pas pratique."),
      Q("Une vendeuse t'explique pourquoi elle a gardé de bons prix : elle veut beaucoup de clients.",
        ['Nalingi basombi ebele.', 'Nalingi bateki ebele.', 'Nalingi mbongo te.'],
        "Mosombi, pluriel basombi : les clients. Bateki, ce sont les vendeurs, ses concurrents !"),
    ],
  },
};
