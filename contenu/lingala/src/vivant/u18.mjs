// Unité 18, version vivante : Nathan, sa mère Mama Esther et sa petite sœur Divine, de Kinshasa à Mbandaka.
// Le taxi-bus pour aller acheter les billets, le choix entre le bateau et l'avion, la comparaison du soir, puis la moto-taxi à Mbandaka.
import { P, R, Pe, Sc, Q, M } from '../lib.mjs';

export default {
  'u18-l1': {
    scene: Sc('arret-bus', 'matin', 'immeubles', [
      Pe('Le receveur', 'ado', 'm', 'tshirt', 'ebene', 'casquette', 'montre', 'droite', null, 'Gombe! Gombe!'),
      Pe('Mama Esther', 'adulte', 'f', 'pagne', 'cacao', 'foulard', 'parle', 'gauche', null, 'Tike ezali ntalo boni?'),
      Pe('Nathan', 'ado', 'm', 'chemise', 'cacao', 'courts', 'debout', 'gauche', null, 'Mama, tokota!'),
    ], ['taxi-bus', 'argent', 'route'],
    "Lundi, sept heures du matin, au rond-point Victoire. Mama Esther et son fils Nathan doivent aller à Gombe acheter les billets pour Mbandaka. Un taxi-bus jaune et bleu s'arrête ; le receveur, à moitié sorti par la portière, crie la destination.",
    [
      R('Le receveur', 'Gombe! Gombe!', 'Gombe ! Gombe !'),
      R('Mama Esther', 'Tike ezali ntalo boni?', 'Combien coûte le ticket ?'),
      R('Le receveur', 'Nkama mitano. Bokota mbangu!', 'Cinq cents. Montez vite !'),
      R('Nathan', 'Mama, tokota!', 'Maman, montons !'),
    ]),
    phrases: [
      P('Ezali ngonga ya misato.', 'Il est trois heures.'),
      P('Bisi ezali na bato ebele.', 'Le bus est plein de monde.'),
      P('Kota mbangu!', 'Monte vite !'),
      P('Taxi ezali kokende na Gombe?', 'Ce taxi va à Gombe ?'),
    ],
    situations: [
      Q("Un taxi-bus s'arrête devant toi. Tu veux savoir s'il va au marché central avant de monter.",
        ['Taxi ezali kokende na zando?', 'Taxi ezali ntalo boni?', 'Taxi ezali wapi?'],
        "Demande d'abord où il va : « ezali kokende na zando ? ». Le prix viendra ensuite."),
      Q("Ton arrêt approche. Tu préviens le chauffeur que tu descends ici.",
        ['Nakokita awa, sofele!', 'Nakokota awa, sofele!', 'Nakokende awa, sofele!'],
        "Kokita : descendre. Kokota, c'est monter : le contraire !"),
      Q("Un passant regarde ta montre. Il veut connaître l'heure.",
        ['Ezali ngonga boni?', 'Ezali mosika boni?', 'Ezali ntalo boni?'],
        "Ngonga : l'heure. « Ngonga boni ? » : quelle heure ?"),
      Q("Le chauffeur roule beaucoup trop vite et tous les passagers ont peur. Tu le lui dis.",
        ['Tambwisa malembe, sofele!', 'Tambwisa mbangu, sofele!', 'Tambwisa noki, sofele!'],
        "Malembe : doucement. Les deux autres lui demandent d'aller encore plus vite !"),
    ],
    plusLoin: [
      M('motele', 'moteur'),
      M('masini', 'machine, moteur'),
      M('kokumba', 'transporter, porter'),
      M('mokumbi', 'transporteur, porteur'),
    ],
  },

  'u18-l2': {
    scene: Sc('fleuve', 'midi', 'fleuve', [
      Pe('Mama Esther', 'adulte', 'f', 'pagne', 'cacao', 'foulard', 'montre', 'droite', null, 'Masuwa to mpepo?'),
      Pe('Nathan', 'ado', 'm', 'chemise', 'cacao', 'courts', 'parle', 'gauche', null, 'Mpepo, mama!'),
    ], ['bateau', 'avion', 'riviere'],
    "Midi, au port de Kinshasa. Un gros bateau se charge pour Mbandaka : sacs de farine, matelas, chèvres, passagers assis sur les ballots. Au-dessus du fleuve, un avion monte dans le ciel. Mama Esther hésite.",
    [
      R('Mama Esther', 'Masuwa to mpepo?', 'Le bateau ou l’avion ?'),
      R('Nathan', 'Mpepo, mama! Mobembo ya masuwa ezali molai.', "L'avion, maman ! Le voyage en bateau est long."),
      R('Mama Esther', 'Kasi tike ya mpepo ezali ntalo makasi.', "Mais le billet d'avion coûte très cher."),
      R('Nathan', 'Tala, mpepo ezali kopumbwa!', "Regarde, un avion décolle !"),
    ]),
    phrases: [
      P('Bato ebele bazali na masuwa.', 'Il y a beaucoup de monde sur le bateau.'),
      P('Tokokende na libanda ya mpepo.', "Nous irons à l'aéroport."),
      P('Ndeke ezali kopumbwa.', "L'oiseau s'envole."),
      P('Mpepo ekokita na Mbandaka.', "L'avion atterrira à Mbandaka."),
    ],
    situations: [
      Q("Ton cousin part demain pour Kisangani. Tu lui souhaites un bon voyage.",
        ['Mobembo malamu!', 'Tikala malamu!', 'Mbote na yo!'],
        "« Mobembo malamu » : bon voyage. « Tikala malamu » se dit à celui qui reste."),
      Q("Ton ami demande comment ta famille ira à Mbandaka. Vous prendrez l'avion.",
        ['Tokokende na mpepo.', 'Tokokende na masuwa.', 'Tokokende na nkinga.'],
        "Mpepo : l'avion. À vélo, Mbandaka, c'est un peu loin !"),
      Q("Au port, une femme demande qui sont les gens assis sur les sacs. Ce sont les passagers.",
        ['Bazali baleki.', 'Bazali basofele.', 'Bazali babomi mbisi.'],
        "Moleki, pluriel baleki : les passagers, ceux qui voyagent."),
      Q("Ta petite sœur montre le ciel et demande ce qu'est ce gros oiseau blanc qui fait du bruit.",
        ['Ezali mpepo.', 'Ezali ndeke.', 'Ezali mopepe.'],
        "Mpepo : l'avion. Mopepe, c'est le vent, qu'on ne voit pas !"),
    ],
    plusLoin: [
      M('engbunduka', 'train'),
      M('mokumba', 'charge, poids'),
      M('mpunda', 'cheval, âne'),
      M('mobembisi', 'voyage (autre forme)'),
    ],
  },

  'u18-l3': {
    scene: Sc('salon', 'soir', 'aucun', [
      Pe('Divine', 'enfant', 'f', 'robe', 'cacao', 'nattes', 'parle', 'droite', null, 'Mpepo eleki masuwa?'),
      Pe('Nathan', 'ado', 'm', 'tshirt', 'cacao', 'courts', 'montre', 'gauche', 'livre', 'Ee, na mbangu!'),
    ], ['television', 'avion', 'bateau'],
    "Le soir, au salon. Divine, la petite sœur de Nathan, ne part pas en voyage avec eux et voudrait bien comprendre pourquoi on prend l'avion plutôt que le bateau. Nathan lui explique avec les images de son livre.",
    [
      R('Divine', 'Nathan, mpepo eleki masuwa?', "Nathan, l'avion va plus vite que le bateau ?"),
      R('Nathan', 'Ee, na mbangu! Mobembo ezali ngonga mibale.', "Oui, en vitesse ! Le voyage dure deux heures."),
      R('Divine', 'Mpe na masuwa?', 'Et en bateau ?'),
      R('Nathan', 'Mikolo ebele! Kasi mpepo eleki na ntalo.', "Des jours et des jours ! Mais l'avion coûte plus cher."),
    ]),
    phrases: [],
    situations: [
      Q("Ton petit frère veut savoir qui est le plus grand, toi ou ton cousin. C'est ton cousin.",
        ['Aleki ngai na bolai.', 'Naleki ye na bolai.', 'Tozali ndenge moko.'],
        "Aleki ngai : il me dépasse. « Naleki ye », ce serait toi le plus grand."),
      Q("Au marché, le vendeur annonce un prix fou pour une simple chemise. Tu protestes.",
        ['Ntalo eleki!', 'Ntalo ezali malamu!', 'Ntalo ndenge moko!'],
        "« Ntalo eleki ! » : c'est trop cher ! Eleki, tout seul, veut dire « c'est trop »."),
      Q("Ta tante te montre deux pagnes et te demande lequel tu préfères. Pour toi, ils sont identiques.",
        ['Ezali ndenge moko.', 'Oyo eleki oyo.', 'Ezali ndenge nini?'],
        "Ndenge moko : pareil. « Ndenge nini ? » demanderait comment."),
      Q("Ton ami de Paris demande si Kinshasa est plus grande que Mbandaka.",
        ['Ee, Kinshasa eleki Mbandaka na bonene.', 'Te, Mbandaka eleki Kinshasa na bonene.', 'Ee, Kinshasa eleki Mbandaka na ntalo.'],
        "Na bonene : en grandeur. Kinshasa, avec ses millions d'habitants, dépasse de loin Mbandaka."),
    ],
  },

  'u18-l4': {
    scene: Sc('rue', 'midi', 'fleuve', [
      Pe('Nathan', 'ado', 'm', 'chemise', 'cacao', 'courts', 'salue', 'droite', null, 'Wewa! Okoki komema biso?'),
      Pe('Le wewa', 'adulte', 'm', 'tshirt', 'ebene', 'casquette', 'assis', 'gauche', null, 'Ee. Afandi wapi?'),
      Pe('Mama Esther', 'adulte', 'f', 'pagne', 'cacao', 'foulard', 'porte', 'gauche', 'bassine', null),
    ], ['moto', 'route', 'arbre'],
    "Midi, devant l'aéroport de Mbandaka. Il fait lourd, l'air sent le fleuve. Une dizaine de motos-taxis attendent les passagers ; Nathan fait signe au premier conducteur."),
    situations: [
      Q("Le wewa te demande où tourner. La maison est à droite.",
        ['Baluka na loboko ya mobali.', 'Baluka na loboko ya mwasi.', 'Kende liboso.'],
        "Loboko ya mobali : à droite. Loboko ya mwasi, c'est à gauche."),
      Q("Ta grand-mère t'explique que la maison de ton oncle est au milieu du quartier.",
        ['Ezali na katikati ya mboka.', 'Ezali na nsuka ya mboka.', 'Ezali na libanda ya mboka.'],
        "Katikati : le milieu. Nsuka, c'est le bout, la fin."),
      Q("Un touriste te demande dans quelle direction se trouve Kisangani depuis Mbandaka : vers l'est, en remontant le fleuve.",
        ['Na esti.', 'Na westi.', 'Na sudi.'],
        "Esti : l'est. Kisangani est en amont, à l'est de Mbandaka."),
      Q("Tu veux savoir combien de temps prendra le trajet en moto.",
        ['Ekozwa miniti boni?', 'Ezali ngonga ya boni?', 'Ekozwa mbongo boni?'],
        "Miniti boni : combien de minutes. « Ngonga ya boni » parlerait de l'heure qu'il est.", { aVerifier: true }),
    ],
  },
};
