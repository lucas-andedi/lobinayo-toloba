// Unité 17, version vivante : Rodrigue et son père, Papa Lokwa, pêcheur à Kinkole.
// Le départ de la pirogue au crépuscule, l'histoire de chasse du père, la journée au champ racontée, puis le silure du matin.
import { P, R, Pe, Sc, Q, M } from '../lib.mjs';

export default {
  'u17-l1': {
    scene: Sc('fleuve', 'soir', 'fleuve', [
      Pe('Papa Lokwa', 'adulte', 'm', 'tshirt', 'ebene', 'casquette', 'montre', 'droite', null, 'Bwaka ndobo na mai.'),
      Pe('Rodrigue', 'ado', 'm', 'tshirt', 'cacao', 'ras', 'assis', 'gauche', null, 'Tata, mbisi ezali?'),
    ], ['pirogue', 'poisson', 'riviere'],
    "Six heures du soir, à Kinkole. Le soleil tombe derrière les arbres de l'autre rive. Papa Lokwa pousse sa pirogue dans le courant ; pour la première fois, son fils Rodrigue part pêcher avec lui.",
    [
      R('Rodrigue', 'Tata, mbisi ezali mingi awa?', "Papa, il y a beaucoup de poissons ici ?"),
      R('Papa Lokwa', 'Ee. Bwaka ndobo na mai.', 'Oui. Lance la ligne dans l’eau.'),
      R('Rodrigue', 'Nazali kobanga kozinda!', "J'ai peur de couler !"),
      R('Papa Lokwa', 'Kobanga te. Fanda malamu.', "N'aie pas peur. Assieds-toi bien."),
    ]),
    phrases: [
      P('Ngolo azali monene mingi.', 'Le silure est très gros.'),
      P('Babomi mbisi bazongi na ntongo.', 'Les pêcheurs sont rentrés au matin.'),
      P('Nazangi mbongo lelo.', "Je n'ai pas d'argent aujourd'hui."),
      P('Kobwaka bilei na mai te.', "Ne jette pas la nourriture dans l'eau."),
    ],
    situations: [
      Q("Ta ligne se tend d'un coup et la canne plie. Ton cousin te crie quoi faire.",
        ['Benda makasi!', 'Bwaka yango!', 'Kende malamu!'],
        "Kobenda : tirer. Si tu lâches tout, le poisson repartira avec la ligne."),
      Q("Ta mère demande pourquoi vous rentrez sans poisson après toute une nuit sur le fleuve.",
        ['Tozangi mbisi lelo.', 'Tolei mbisi lelo.', 'Totekaki mbisi lelo.'],
        "Kozanga : manquer, ne pas avoir. Tozangi mbisi : nous n'avons pas eu de poisson."),
      Q("Un ami de la ville te demande quel métier fait ton père, qui part chaque nuit sur le fleuve.",
        ['Azali mobomi mbisi.', 'Azali moloni.', 'Azali mosoni.'],
        "Mobomi mbisi : le pêcheur. Moloni cultive la terre, mosoni coud les habits."),
      Q("Ton petit frère jette son sachet vide dans le fleuve. Tu l'arrêtes.",
        ['Kobwaka saki na mai te!', 'Bwaka saki na mai!', 'Benda saki na mai!'],
        "Pour interdire : l'infinitif complet, puis te. « Bwaka », tout seul, l'encouragerait."),
    ],
    plusLoin: [
      M('ndobani', 'hameçon (autre forme)'),
      M('mpoka', 'poisson-chat (autre espèce)'),
      M('libongo', 'clarias, poisson-chat qui respire l’air'),
      M('mopepi', 'pêcheur (au panier)'),
    ],
  },

  'u17-l2': {
    scene: Sc('fleuve', 'nuit', 'fleuve', [
      Pe('Papa Lokwa', 'adulte', 'm', 'tshirt', 'ebene', 'casquette', 'parle', 'droite', null, 'Natiaki motambo na zamba.'),
      Pe('Rodrigue', 'ado', 'm', 'tshirt', 'cacao', 'ras', 'ecoute', 'gauche', null, 'Ozwaki nyama?'),
    ], ['pirogue', 'lune', 'lampe'],
    "Minuit, au milieu du fleuve. Le poisson ne mord pas. Pour passer le temps, Papa Lokwa raconte à Rodrigue sa jeunesse au village, près de Bikoro, quand il chassait avec son propre père.",
    [
      R('Papa Lokwa', 'Na Bikoro, natiaki motambo na zamba.', "À Bikoro, je posais des pièges dans la forêt."),
      R('Rodrigue', 'Ozwaki nyama?', 'Tu as attrapé des bêtes ?'),
      R('Papa Lokwa', 'Mbala moko, mboloko. Akimaki mbangu!', "Une fois, une antilope. Elle s'est enfuie à toute vitesse !"),
      R('Rodrigue', 'Mpe bondoki?', 'Et le fusil ?'),
    ]),
    phrases: [
      P('Koko azalaki na likonga.', 'Grand-père avait une lance.'),
      P('Mwana abombani na nse ya mbeto.', "L'enfant s'est caché sous le lit."),
      P('Bato ya mboka balyaka nyama ya zamba.', 'Les gens du village mangent du gibier.'),
      P('Motambo ekangi mpuku.', 'Le piège a attrapé un rat.'),
    ],
    situations: [
      Q("Ton oncle revient du village et raconte qu'il a posé des pièges. Que dit-il ?",
        ['Natiaki mitambo.', 'Nabwakaki mitambo.', 'Nasombaki mitambo.'],
        "Kotia motambo : poser un piège. Motambo fait mitambo au pluriel."),
      Q("Vous jouez à cache-cache. Ta petite cousine a disparu. Tu demandes où elle s'est cachée.",
        ['Abombani wapi?', 'Abungi wapi?', 'Akei wapi?'],
        "Kobombana : se cacher. « Abungi » dirait qu'elle s'est perdue pour de vrai."),
      Q("Au marché, une vendeuse propose de la viande fumée d'antilope. Tu expliques à ta sœur ce que c'est.",
        ['Ezali nyama ya zamba.', 'Ezali nyama ya ngulu.', 'Ezali mbisi ya ebale.'],
        "Nyama ya zamba : le gibier, la viande de brousse."),
      Q("Ton ami entend une détonation au loin, dans la forêt. Tu lui expliques.",
        ['Mobomi nyama abeti bondoki.', 'Mobomi mbisi abeti ndobo.', 'Moloni abeti nkongo.'],
        "Kobeta bondoki : tirer un coup de fusil. C'est le chasseur."),
    ],
    plusLoin: [
      M('mobomi nyama', 'chasseur'),
      M('nguma', 'python'),
      M('nsimbiliki', 'aulacode'),
      M('mbwa ya zamba', 'loup (« chien de la forêt »)'),
    ],
  },

  'u17-l3': {
    scene: Sc('champ', 'soir', 'savane', [
      Pe('Rodrigue', 'ado', 'm', 'tshirt', 'cacao', 'ras', 'parle', 'droite', null, 'Tosalaki tii na mpokwa.'),
      Pe('Mama Lokwa', 'adulte', 'f', 'pagne', 'brun', 'foulard', 'porte', 'gauche', 'mais', 'Nalembi mingi!'),
    ], ['mais', 'manioc', 'soleil'],
    "Samedi, six heures du soir, au champ de la famille, derrière Kinkole. Rodrigue et sa mère, Mama Lokwa, ont travaillé depuis l'aube ; sur le chemin du retour, Rodrigue raconte la journée au voisin qu'ils croisent.",
    [
      R('Rodrigue', 'Liboso, tokataki matiti na mopanga.', "D'abord, nous avons coupé l'herbe à la machette."),
      R('Rodrigue', 'Nsima, tolonaki masangu.', 'Ensuite, nous avons planté le maïs.'),
      R('Rodrigue', 'Tosalaki tii na mpokwa.', "Nous avons travaillé jusqu'au soir."),
      R('Mama Lokwa', 'Nalembi mingi! Tozonga na ndako.', 'Je suis très fatiguée ! Rentrons à la maison.'),
    ]),
    phrases: [],
    situations: [
      Q("Ton professeur demande ce que tu faisais hier quand il a appelé chez toi. Tu dormais.",
        ['Nazalaki kolala.', 'Nakolala.', 'Nalalaka.'],
        "Ce qui était en cours à ce moment-là : nazalaki + infinitif."),
      Q("Ton ami te demande jusqu'à quand vous avez dansé à la fête.",
        ['Tobinaki tii na ntongo.', 'Tobinaki mpo na ntongo.', 'Tobinaki soki ntongo.'],
        "Tii na : jusqu'à. Vous avez dansé jusqu'au matin !"),
      Q("Ta mère te voit rentrer du champ couvert de terre. Tu lui dis que tu es épuisé.",
        ['Nalembi mingi.', 'Nalali mingi.', 'Nalei mingi.'],
        "Kolemba : se fatiguer. « Nalali mingi », ce serait avoir beaucoup dormi."),
      Q("Tu racontes le début de ta journée à ta grand-mère. Tu as quitté la maison à six heures.",
        ['Nalongwaki na ndako na ntongo.', 'Nakolongwa na ndako na ntongo.', 'Nalongwaka na ndako na ntongo.'],
        "Une étape de ta journée d'hier : -aki. Les autres parlent de demain ou de tes habitudes."),
    ],
  },

  'u17-l4': {
    scene: Sc('fleuve', 'matin', 'fleuve', [
      Pe('Daniel', 'ado', 'm', 'chemise', 'noisette', 'courts', 'salue', 'droite', null, 'Bozwaki mbisi?'),
      Pe('Rodrigue', 'ado', 'm', 'tshirt', 'cacao', 'ras', 'porte', 'gauche', 'poisson', 'Ngolo moko abendaki ndobo!'),
      Pe('Papa Lokwa', 'adulte', 'm', 'tshirt', 'ebene', 'casquette', 'rit', 'gauche', null, null),
    ], ['pirogue', 'poisson', 'soleil'],
    "Six heures du matin, sur la berge de Kinkole. Les pirogues accostent une à une, et les mamans se pressent pour acheter le poisson frais. Rodrigue saute de la pirogue en tenant à deux mains un énorme silure."),
    situations: [
      Q("Ton ami t'annonce qu'il a eu la meilleure note de la classe, lui qui ne travaillait jamais.",
        ['Nakamwi!', 'Nalembi!', 'Nazangi!'],
        "Kokamwa : s'étonner. « Nakamwi ! » : je n'en reviens pas !"),
      Q("Ta tante te demande quand ton père rentrera de la pêche.",
        ['Na nsuka ya butu.', 'Na nsuka ya mbisi.', 'Na nsuka ya bwato.'],
        "Nsuka : la fin. Na nsuka ya butu : à la fin de la nuit, au petit matin."),
      Q("Ta mère te demande comment s'est passée la pêche. D'abord, vous n'avez rien eu.",
        ['Liboso, eloko te.', 'Liboso, mbisi ebele.', 'Nsima, eloko te.'],
        "Liboso : d'abord. Eloko te : rien."),
      Q("Ton cousin raconte qu'un gros poisson a mordu au lever du soleil.",
        ['Ntango moi ebimaki, mbisi abendaki ndobo.', 'Ntango moi ekobima, mbisi akobenda ndobo.', 'Soki moi ebimi, mbisi akobenda ndobo.'],
        "Un récit d'hier : ntango + -aki. Les deux autres parlent de demain."),
    ],
  },
};
