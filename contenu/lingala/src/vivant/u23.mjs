// Unité 23, version vivante : Gédéon, Ruth et Maître Bosenge, à la Tshopo (Kisangani).
// Les champignons de la forêt, le salongo du samedi, le règlement lu en classe, puis l'arbre planté après le feu.
import { R, Pe, Sc, Q, M } from '../lib.mjs';

export default {
  'u23-l1': {
    scene: Sc('champ', 'matin', 'fleuve', [
      Pe('Ruth', 'ado', 'f', 'tshirt', 'noisette', 'nattes', 'montre', 'droite', null, 'Tala, mayebu ebele awa!'),
      Pe('Gédéon', 'ado', 'm', 'tshirt', 'ebene', 'ras', 'porte', 'gauche', 'bassine', 'Tolokota yango noki!'),
    ], ['arbre', 'palmier', 'pluie'],
    "Dimanche, sept heures du matin, à la lisière de la forêt derrière la Tshopo. Il a plu toute la nuit sur Kisangani. Ruth et Gédéon sont partis tôt avec une bassine : après la pluie, les champignons sortent au pied des arbres.",
    [
      R('Ruth', 'Tala, mayebu ebele awa!', 'Regarde, plein de champignons ici !'),
      R('Gédéon', 'Tolokota yango noki!', 'Ramassons-les vite !'),
      R('Ruth', 'Kasi bobuka bitapi ya nzete te.', "Mais ne cassez pas les branches de l'arbre."),
    ]),
    situations: [
      Q("En forêt, ton cousin te montre des champignons au pied d'un arbre. Tu proposes de les ramasser.",
        ['Tolokota mayebu!', 'Tobwaka mayebu!', 'Totonga mayebu!'],
        "Kolokota : ramasser. Les jeter ou les « construire » n'aurait pas de sens !"),
      Q("Ton petit frère demande ce qui tient l'arbre debout, sous la terre.",
        ['Misisa.', 'Nkasa.', 'Bitapi.'],
        "Misisa : les racines. Nkasa sont les feuilles, bitapi les branches, et elles sont en l'air."),
      Q("En pleine saison sèche, ta mère te montre le manguier jauni de la parcelle.",
        ['Nkasa ekauki.', 'Nkasa ezali sika.', 'Nkasa ezali elengi.'],
        "Kokauka : sécher. Les feuilles jaunies ont séché."),
    ],
    plusLoin: [
      M('mafuta ya nzoi', 'le miel'),
      M('likio', 'la grosse chenille'),
      M('ebambi', 'une autre sorte de chenille'),
      M('lititi', "un brin d'herbe"),
    ],
  },

  'u23-l2': {
    scene: Sc('rue', 'matin', 'fleuve', [
      Pe('Maître Bosenge', 'adulte', 'm', 'chemise', 'cacao', 'courts', 'parle', 'droite', null, 'Lelo topetola kartie!'),
      Pe('Gédéon', 'ado', 'm', 'tshirt', 'ebene', 'ras', 'porte', 'gauche', 'seau', 'Bosoto oyo tobwaka wapi?'),
      Pe('Ruth', 'ado', 'f', 'tshirt', 'noisette', 'nattes', 'debout', 'gauche', 'balai', null),
    ], ['balai', 'seau'],
    "Samedi, huit heures, avenue de l'école. C'est le salongo : les habitants du quartier et les élèves nettoient la rue et dégagent le caniveau bouché par les sachets. Maître Bosenge distribue les balais.",
    [
      R('Maître Bosenge', 'Lelo topetola kartie!', "Aujourd'hui, nettoyons le quartier !"),
      R('Gédéon', 'Bosoto oyo tobwaka wapi?', 'Ces ordures, on les jette où ?'),
      R('Maître Bosenge', 'Bwaka yango na fulu.', 'Jette-les au dépotoir.'),
    ]),
    situations: [
      Q("Dans le taxi-bus, ton voisin jette son sachet vide par la fenêtre.",
        ['Kobwaka bosoto na nzela te!', 'Bwaka bosoto na nzela!', 'Petola nzela te!'],
        "L'infinitif suivi de te interdit : kobwaka … te. Les deux autres l'encouragent à salir !"),
      Q("Ton petit frère sort des toilettes et file droit vers la table.",
        ['Sukola maboko na sabuni liboso!', 'Lya noki liboso!', 'Kosukola maboko te!'],
        "D'abord le savon ! La dernière phrase lui interdirait de se laver les mains."),
      Q("Ta petite sœur joue avec une boîte d'allumettes près des herbes sèches.",
        ['Kosakana na zalimeti te!', 'Sakana na zalimeti!', 'Pelisa moto!'],
        "Kosakana … te : ne joue pas. Sakana ! et pelisa moto ! l'inviteraient au danger."),
    ],
    plusLoin: [
      M('salongo', 'le nettoyage collectif du quartier'),
      M('bopeto', 'la propreté'),
      M('mai ya mbindo', "l'eau sale"),
      M('kotumba zamba', 'brûler la brousse (pour défricher)'),
    ],
  },

  'u23-l3': {
    scene: Sc('salle-de-classe', 'matin', 'aucun', [
      Pe('Maître Bosenge', 'adulte', 'm', 'chemise', 'cacao', 'courts', 'parle', 'droite', 'livre', 'Esengeli tobatela zingazinga.'),
      Pe('Ruth', 'ado', 'f', 'uniforme', 'noisette', 'nattes', 'assis', 'gauche', null, 'Mpe soki moto abwaki bosoto?'),
    ], ['tableau-noir'],
    "Lundi, huit heures, en classe de 5e primaire. Maître Bosenge lit le nouveau règlement de l'école, écrit au tableau. Ruth lève la main.",
    [
      R('Maître Bosenge', 'Esengeli tobatela zingazinga.', 'Il faut protéger notre environnement.'),
      R('Ruth', 'Mpe soki moto abwaki bosoto?', "Et si quelqu'un jette des ordures ?"),
      R('Maître Bosenge', 'Mobeko epekisi yango.', "Le règlement l'interdit."),
    ]),
    situations: [
      Q("Ton ami veut boire l'eau de la rivière telle quelle. Tu lui expliques ce qu'il faut faire.",
        ['Esengeli kotokisa mai liboso.', 'Esengeli komela yango mbangu.', 'Ebongi te kotokisa mai.'],
        "Kotokisa : faire bouillir. Il faut le faire avant de boire ; la troisième phrase dit l'inverse."),
      Q("Un panneau à l'entrée du bois dit qu'on n'a pas le droit d'y couper les arbres. Tu le traduis à ton petit frère.",
        ['Bapekisi kokata nzete awa.', 'Bapekisi kolona nzete awa.', 'Esengeli kokata nzete awa.'],
        "Kopekisa : interdire. Ce qui est interdit, c'est couper, pas planter."),
      Q("Ta mère te rappelle ce que tu dois faire avant de manger.",
        ['Osengeli kosukola maboko.', 'Osengeli kolala.', 'Osengeli kokoma mokanda.'],
        "Osengeli : tu dois. Avant de manger, on se lave les mains."),
    ],
  },

  'u23-l4': {
    scene: Sc('cour-ecole', 'matin', 'fleuve', [
      Pe('Ruth', 'ado', 'f', 'uniforme', 'noisette', 'nattes', 'montre', 'droite', null, 'Bongo, tima libulu awa.'),
      Pe('Gédéon', 'ado', 'm', 'uniforme', 'ebene', 'ras', 'porte', 'gauche', 'seau', 'Libulu oyo ekoki?'),
    ], ['arbre', 'eau'],
    "Lundi, dix heures, derrière l'école. De l'autre côté de la clôture, le petit bois est noir, les troncs encore fumants. Maître Bosenge a apporté de jeunes plants ; chaque groupe en plante un."),
    situations: [
      Q("Tu as fini de creuser le trou pour l'avocatier. Tu appelles ton père.",
        ['Tata, natimi libulu!', 'Tata, nabwaki libulu!', 'Tata, nabungisi libulu!'],
        "Kotima : creuser. On ne jette pas un trou, et on ne le perd pas !"),
      Q("Ta sœur demande si l'on peut jeter une allumette allumée dans l'herbe sèche.",
        ['Te, ebongi te!', 'Ee, ebongi!', 'Ee, esengeli!'],
        "Ebongi te : ce n'est pas bien. Les deux autres disent oui."),
      Q("L'arbre est planté. Tu dis à tes camarades d'en prendre bien soin.",
        ['Tobatela yango malamu!', 'Tozikisa yango malamu!', 'Tokata yango malamu!'],
        "Kobatela : protéger, prendre soin. Le brûler ou le couper, ce serait tout défaire."),
    ],
  },
};
