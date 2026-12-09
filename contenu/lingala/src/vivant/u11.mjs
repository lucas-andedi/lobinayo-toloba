// Unité 11, version vivante : une semaine agitée à Kalamu.
// Le téléphone de Rachel volé au marché Gambela, le feu dans la cuisine de Mama Josée, la chute de Dieumerci, puis Dieumerci perdu au Grand Marché.
import { P, R, Pe, Sc, Q, M } from '../lib.mjs';

export default {
  'u11-l1': {
    scene: Sc('marche', 'midi', 'immeubles', [
      Pe('Rachel', 'ado', 'f', 'tshirt', 'brun', 'tresses', 'montre', 'droite', null, 'Moyibi! Moyibi!'),
      Pe('Mama Rose', 'adulte', 'f', 'pagne', 'cacao', 'foulard', 'parle', 'droite', 'bassine', 'Bato, bokanga ye!'),
      Pe('Le policier', 'adulte', 'm', 'chemise', 'ebene', 'casquette', 'court', 'gauche', null, 'Kobanga te!'),
    ], ['tomate', 'argent'],
    "Samedi midi, au marché Gambela, à Kalamu. Rachel tenait son téléphone à la main en choisissant des tomates ; un garçon le lui arrache et file entre les étals.",
    [
      R('Rachel', 'Moyibi! Moyibi!', 'Au voleur ! Au voleur !'),
      R('Mama Rose', 'Bato, bokanga ye!', 'Vous tous, attrapez-le !'),
      R('Le policier', 'Kobanga te! Akimi wapi?', "N'aie pas peur ! Il s'est enfui par où ?"),
      R('Rachel', 'Kuna! Ayibi telefone na ngai!', 'Là-bas ! Il a volé mon téléphone !'),
    ]),
    phrases: [
      P('Kanga ye!', 'Attrape-le !', { vfr: ['Attrape-la !'] }),
      P('Nazali kobanga mingi.', "J'ai très peur."),
      P('Benga polisi!', 'Appelle la police !', { vfr: ['Appelle un policier !'] }),
      P('Telefone na yo ezali wapi?', 'Où est ton téléphone ?'),
    ],
    situations: [
      Q("Un homme arrache le sac d'une maman juste devant toi et part en courant. Tu cries pour alerter le marché.",
        ['Moyibi! Moyibi!', 'Kobanga te!', 'Matondi mingi!'],
        "« Moyibi ! » : au voleur ! « Kobanga te », c'est pour rassurer quelqu'un, pas pour donner l'alerte."),
      Q("Ta petite sœur tremble encore après avoir vu le voleur. Tu la rassures.",
        ['Kobanga te.', 'Nazali kobanga mingi.', 'Kima!'],
        "« Kobanga te » : n'aie pas peur. « Kima ! » lui dirait de s'enfuir, et « nazali kobanga mingi » qu'elle n'est pas la seule à avoir peur."),
      Q("Ton oncle te demande pourquoi tu n'as plus de téléphone.",
        ['Bayibi telefone na ngai.', 'Nasombi telefone sika.', 'Telefone na ngai ezali awa.'],
        "« Bayibi telefone na ngai » : on m'a volé mon téléphone. Ba- (ils, on) : tu ne sais pas qui."),
      Q("Le voleur passe juste à côté de deux jeunes. Tu leur cries de l'attraper.",
        ['Bokanga ye!', 'Bokima!', 'Bobenga ye.'],
        "Kokanga : attraper. « Bokima ! » leur dirait de s'enfuir, « bobenga ye » de l'appeler."),
    ],
    plusLoin: [
      M('boyibi', 'le vol (l\'action de voler)'),
      M('mobungi', 'voyou, délinquant'),
      M('kobunda', 'se battre'),
      M('etumba', 'bagarre, dispute, guerre'),
      M('mobulu', 'désordre, trouble'),
      M('boloko', 'prison'),
    ],
  },

  'u11-l2': {
    scene: Sc('cuisine-cour', 'soir', 'fleuve', [
      Pe('Mama Josée', 'adulte', 'f', 'pagne', 'noisette', 'foulard', 'court', 'droite', null, 'Moto! Moto!'),
      Pe('Rachel', 'ado', 'f', 'tshirt', 'brun', 'tresses', 'porte', 'droite', 'seau', 'Yaka mbangu!'),
      Pe('Papa Ndombe', 'adulte', 'm', 'chemise', 'ebene', 'courts', 'montre', 'gauche', null, 'Tia zelo na moto!'),
    ], ['mbabula', 'feu', 'marmite'],
    "Sept heures du soir, dans la parcelle que la famille de Rachel partage avec Mama Josée. Une braise saute du mbabula sur un tas de cartons, et les flammes montent déjà contre le mur de la cuisine.",
    [
      R('Mama Josée', 'Moto! Moto!', 'Au feu ! Au feu !'),
      R('Rachel', 'Yaka mbangu! Pesa ngai katini!', 'Viens vite ! Donne-moi un seau !'),
      R('Papa Ndombe', 'Tia zelo na moto!', 'Mets du sable sur le feu !'),
      R('Mama Josée', 'Tozimisi moto. Matondi!', 'On a éteint le feu. Merci !'),
    ]),
    phrases: [
      P('Likama ya motuka na balabala.', "Un accident de voiture sur l'avenue."),
      P('Mwana akimi mbangu.', "L'enfant s'est enfui à toute vitesse."),
    ],
    situations: [
      Q("Des flammes sortent de la cuisine des voisins. Tu alertes toute la parcelle.",
        ['Moto! Moto!', 'Moyibi! Moyibi!', 'Mbote na bino!'],
        "« Moto ! » : au feu ! « Moyibi ! » ferait chercher un voleur qui n'existe pas."),
      Q("Les flammes grandissent et ton grand frère arrive en marchant. Tu lui dis de se dépêcher.",
        ['Yaka mbangu!', 'Yaka malembe.', 'Kende malamu!'],
        "Mbangu : vite. Malembe, c'est tout le contraire : doucement."),
      Q("Il n'y a plus d'eau. Tu dis aux voisins de jeter du sable sur le feu.",
        ['Botia zelo na moto.', 'Bozimisa mwinda.', 'Botia mungwa na moto.'],
        "Kotia : mettre. « Bozimisa mwinda » : éteignez la lumière, et du sel ne sert à rien contre le feu !"),
      Q("C'est fini. La voisine, encore inquiète, te demande où en est le feu.",
        ['Tozimisi moto.', 'Moto ezali kozika.', 'Molinga ezali mingi.'],
        "« Tozimisi moto » : nous avons éteint le feu. Les deux autres disent que ça brûle encore !"),
    ],
    plusLoin: [
      M('likala', 'braise (pluriel makala : du charbon)'),
      M('putulu', 'cendre, poussière'),
      M('kopela', 'brûler, s\'allumer'),
      M('mosungi', 'secouriste, pompier'),
      M('mobikisi', 'sauveteur'),
    ],
  },

  'u11-l3': {
    scene: Sc('terrain-foot', 'soir', 'fleuve', [
      Pe('Dieumerci', 'enfant', 'm', 'sport', 'brun', 'ras', 'assis', 'droite', null, 'Nakwei, nazoki!'),
      Pe('Rachel', 'ado', 'f', 'tshirt', 'brun', 'tresses', 'parle', 'gauche', null, 'Kolela te!'),
      Pe('Papa Ndombe', 'adulte', 'm', 'chemise', 'ebene', 'courts', 'montre', 'gauche', null, 'Salisa ye!'),
    ], ['ballon', 'velo'],
    "Le lendemain, sur le terrain de terre derrière l'école. Dieumerci est tombé de son vélo en voulant dribbler sans freiner ; son genou saigne et il ne retient plus ses larmes.",
    [
      R('Dieumerci', 'Yaya, nakwei, nazoki!', 'Grande sœur, je suis tombé, je me suis blessé !'),
      R('Rachel', 'Kolela te, nakosalisa yo.', "Ne pleure pas, je vais t'aider."),
      R('Papa Ndombe', 'Makila ezali kobima. Salisa ye!', 'Ça saigne. Aide-le !'),
      R('Rachel', 'Ee, tata. Yaka awa, Dieumerci.', 'Oui, papa. Viens là, Dieumerci.'),
    ]),
    phrases: [],
    situations: [
      Q("Tu as glissé dans la rue et tu n'arrives pas à te relever. Tu appelles un passant.",
        ['Salisa ngai!', 'Nasalisi yo.', 'Benga ye.'],
        "« Salisa ngai » : aide-moi. « Nasalisi yo », c'est « je t'ai aidé », et « benga ye », « appelle-le »."),
      Q("Une moto arrive vite derrière ton petit frère qui traverse. Tu le préviens.",
        ['Keba!', 'Kolela te!', 'Yaka malembe.'],
        "« Keba ! » : attention ! Il n'y a pas une seconde à perdre en explications."),
      Q("Ta voisine te demande si tu as vu son fils au marché. Tu l'as vu.",
        ['Ee, namoni ye.', 'Ee, amoni ngai.', 'Ee, namoni yo.'],
        "Namoni ye : je l'ai vu. « Amoni ngai », ce serait « il m'a vu » ; « namoni yo », « je t'ai vue »."),
      Q("Ton petit cousin pleure, il s'est égratigné le bras. Tu le consoles.",
        ['Kolela te, nakosalisa yo.', 'Kolela, nakosalisa yo te.', 'Kende malamu.'],
        "Kolela te : ne pleure pas. La deuxième phrase dit tout le contraire : « pleure, je ne t'aiderai pas »."),
    ],
  },

  'u11-l4': {
    scene: Sc('marche', 'midi', 'immeubles', [
      Pe('Mama Rose', 'adulte', 'f', 'pagne', 'cacao', 'foulard', 'parle', 'droite', null, 'Mwana na ngai abungi!'),
      Pe('Le policier', 'adulte', 'm', 'chemise', 'ebene', 'casquette', 'ecoute', 'gauche', null, 'Kobanga te.'),
      Pe('Dieumerci', 'enfant', 'm', 'tshirt', 'brun', 'ras', 'debout', 'gauche', null, null),
    ], ['pagne', 'bassine'],
    "Mercredi, au Grand Marché de Kinshasa. Mama Rose achète des pagnes ; le temps de compter son argent, elle a lâché la main de Dieumerci, et il a disparu dans la foule."),
    situations: [
      Q("Dans la foule du marché, tu ne vois plus ta petite cousine. Tu l'expliques à une vendeuse.",
        ['Leki na ngai abungi.', 'Leki na ngai azoki.', 'Leki na ngai alali.'],
        "Kobunga : se perdre. « Azoki » dirait qu'elle est blessée, « alali » qu'elle dort."),
      Q("Un visiteur cherche la maison de ton oncle. Tu connais le chemin et tu lui dis de te suivre.",
        ['Landa ngai.', 'Luka ngai.', 'Simba ngai.'],
        "Kolanda : suivre. « Luka ngai » : cherche-moi ; « simba ngai » : tiens-moi."),
      Q("Vous allez traverser le boulevard. Tu dis à ton petit frère de te tenir la main.",
        ['Simba loboko na ngai.', 'Landa loboko na ngai.', 'Tala loboko na ngai.'],
        "Kosimba : tenir, saisir. « Tala loboko na ngai », c'est seulement regarder ta main."),
      Q("Ta mère t'appelle de la cour : elle a besoin de toi. Tu réponds que tu arrives tout de suite.",
        ['Nayei mbala moko!', 'Nakoya lobi.', 'Nakei.'],
        "« Nayei mbala moko » : j'arrive tout de suite. « Nakoya lobi » : je viendrai demain ; « nakei » : je m'en vais."),
    ],
  },
};
