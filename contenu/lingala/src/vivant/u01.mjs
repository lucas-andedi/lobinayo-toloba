// Unité 1, version vivante : un matin dans une parcelle de Lemba.
// Christelle salue le vieux voisin, sa grand-mère et son petit frère, puis Patrick qui part au travail.
import { P, R, Pe, Sc, Q, M } from '../lib.mjs';

export default {
  'u01-l1': {
    scene: Sc('parcelle', 'matin', 'aucun', [
      Pe('Christelle', 'ado', 'f', 'pagne', 'brun', 'tresses', 'salue', 'droite', null, 'Mbote, tata!'),
      Pe('Tata Albert', 'aine', 'm', 'chemise', 'ebene', 'gris', 'salue', 'gauche', 'radio', 'Mbote na yo. Sango nini?'),
      Pe('Mama Rose', 'adulte', 'f', 'pagne', 'cacao', 'foulard', 'parle', 'gauche', null, 'Mbote na bino!'),
    ], ['balai', 'seau'],
    "Sept heures du matin dans une parcelle de Lemba. Christelle balaie la cour quand Tata Albert, le vieux voisin du fond, sort avec sa petite radio. Sur le pas de la porte, Mama Rose, la mère de Christelle, salue tout le monde.",
    [
      R('Christelle', 'Mbote, tata!', 'Bonjour, papa !'),
      R('Tata Albert', 'Mbote na yo. Sango nini?', 'Bonjour à toi. Quoi de neuf ?'),
      R('Mama Rose', 'Mbote na bino!', 'Bonjour à vous deux !'),
    ]),
    phrases: [
      P('Mbote, tata na mama.', 'Bonjour, papa et maman.'),
      P('Mama, sango nini?', 'Maman, quoi de neuf ?', { vfr: ['Quelles nouvelles, maman ?'] }),
      P('Malamu, mama.', 'Bien, maman.', { vfr: ["D'accord, maman."] }),
      P('Mbote na bino, bamama.', 'Bonjour, mesdames.', { vfr: ['Bonjour, les mamans.'] }),
    ],
    situations: [
      Q("Tu passes devant la parcelle d'une voisine de l'âge de ta mère. Elle est assise devant sa porte. Tu la salues.",
        ['Mbote, mama!', 'Mbote, tata!', 'Mbote na bino!'],
        "Une femme de l'âge de ta mère, tu l'appelles mama. « Tata » est pour un homme, et « mbote na bino » pour saluer plusieurs personnes à la fois."),
      Q("Tu entres dans la cour : Tata Albert et deux voisines sont assis ensemble. Tu salues tout le monde d'un coup.",
        ['Mbote na bino!', 'Mbote na yo!', 'Mbote, mama!'],
        "Bino, c'est vous, quand ils sont plusieurs. « Mbote na yo » ne vise qu'une personne, et « mbote, mama » oublierait Tata Albert."),
      Q("Ton camarade de classe revient de Kikwit après les vacances. Tu veux savoir ce qu'il y a de neuf.",
        ['Sango nini?', 'Malamu.', 'Mbote, mama.'],
        "« Sango nini ? », c'est : quelles nouvelles ? « Malamu » est une réponse, et « mbote, mama » salue une dame."),
    ],
    plusLoin: [
      M('losako', 'salutation, salut'),
      M('mozalani', 'voisin, voisine'),
      M('koyamba', "accueillir, recevoir quelqu'un"),
      M('kopesa mbote', "transmettre le bonjour de quelqu'un"),
    ],
  },

  'u01-l2': {
    scene: Sc('parcelle', 'matin', 'aucun', [
      Pe('Tata Albert', 'aine', 'm', 'chemise', 'ebene', 'gris', 'salue', 'droite', 'chapeau', 'Tikala malamu!'),
      Pe('Christelle', 'ado', 'f', 'pagne', 'brun', 'tresses', 'salue', 'gauche', 'balai', 'Kende malamu, tata!'),
    ], ['seau'],
    "Tata Albert a fini d'écouter les nouvelles. Il met son chapeau pour aller au marché et s'arrête près de Christelle, qui balaie encore devant le portail.",
    [
      R('Tata Albert', 'Ozali malamu?', 'Tu vas bien ?'),
      R('Christelle', 'Ee, nazali malamu mingi. Matondi!', 'Oui, je vais très bien. Merci !'),
      R('Tata Albert', 'Tikala malamu!', 'Au revoir !'),
      R('Christelle', 'Kende malamu, tata!', 'Bonne route, papa !'),
    ]),
    phrases: [
      P('Tozali kaka.', 'On fait aller.', { vfr: ['Ça va comme ci comme ça.'] }),
      P('Mama azali malamu?', 'Maman va bien ?', { vfr: ['Ta maman va bien ?'] }),
      P('Ee, azali malamu.', 'Oui, elle va bien.', { vfr: ['Oui, il va bien.'] }),
    ],
    situations: [
      Q("Ta voisine te demande « Ozali malamu ? ». Tu vas très bien.",
        ['Ee, nazali malamu mingi.', 'Nazali malamu te.', 'Kende malamu.'],
        "« Nazali malamu mingi » : je vais très bien. « Nazali malamu te » dirait le contraire, et « kende malamu » sert à dire au revoir à quelqu'un qui s'en va."),
      Q("Ton oncle est venu te voir. Il se lève et repart chez lui ; toi, tu restes à la maison.",
        ['Kende malamu!', 'Tikala malamu!', 'Mbote na yo!'],
        "Celui qui reste dit « kende malamu », va bien, à celui qui part. « Tikala malamu », c'est la phrase de celui qui s'en va."),
      Q("La vendeuse de pain te rend ta monnaie avec un sourire. Tu la remercies chaleureusement.",
        ['Matondi mingi, mama!', 'Mbote, mama!', 'Nazali malamu te.'],
        "« Matondi mingi » : merci beaucoup. « Mbote » est pour saluer en arrivant."),
      Q("Ta visite chez ta tante est finie. Tu passes le portail ; elle reste assise dans la cour.",
        ['Tikala malamu, mama!', 'Kende malamu, mama!', 'Sango nini, mama?'],
        "C'est toi qui pars : tu dis « tikala malamu », reste bien, à celle qui reste. C'est elle qui te dira « kende malamu »."),
    ],
    plusLoin: [
      M('iyo', 'oui (plus soutenu que ee)'),
      M('matondo mingi', 'merci beaucoup'),
      M('melesi', 'merci (venu du français)'),
      M('butu elamu', 'bonne nuit'),
      M('bonana', 'bonne année'),
    ],
  },

  'u01-l3': {
    scene: Sc('parcelle', 'matin', 'aucun', [
      Pe('Koko', 'aine', 'f', 'pagne', 'cacao', 'gris', 'assis', 'droite', null, 'Nazali malamu, matondi.'),
      Pe('Dieumerci', 'enfant', 'm', 'tshirt', 'cannelle', 'ras', 'court', 'gauche', null, 'Limbisa ngai, koko!'),
      Pe('Christelle', 'ado', 'f', 'pagne', 'brun', 'tresses', 'salue', 'gauche', null, 'Mbote, koko! Boni?'),
    ], ['chaise', 'balai'],
    "Huit heures. Koko, la grand-mère de Christelle, s'est installée sur sa chaise sous le manguier. Dieumerci, le petit frère, traverse la cour en courant et cogne la chaise au passage.",
    [
      R('Christelle', 'Mbote, koko! Boni?', 'Bonjour, grand-mère ! Ça va ?'),
      R('Koko', 'Nazali malamu, matondi.', 'Je vais bien, merci.'),
      R('Dieumerci', 'Limbisa ngai, koko!', 'Pardon, grand-mère !'),
      R('Christelle', 'Leki, nabondeli yo!', "Petit frère, s'il te plaît !"),
    ]),
    phrases: [
      P('Limbisa ngai, yaya.', 'Pardon, grand frère.', { vfr: ['Pardon, grande sœur.'] }),
      P('Mbote, koko. Ozali malamu?', 'Bonjour, grand-mère. Tu vas bien ?', { vfr: ['Bonjour, grand-père. Tu vas bien ?'] }),
      P('Ngai nazali malamu, leki.', 'Moi, je vais bien, petit frère.', { vfr: ['Moi, je vais bien, petite sœur.'] }),
    ],
    situations: [
      Q("Le garçon qui vend du crédit au coin de la rue a quelques années de plus que toi. Tu lui dis bonjour.",
        ['Mbote, yaya!', 'Mbote, leki!', 'Mbote, koko!'],
        "Un peu plus âgé que toi, sans être de la génération de tes parents : c'est un yaya. Leki est pour un plus jeune, koko pour un grand-parent."),
      Q("Ta petite cousine de six ans t'apporte ton cahier que tu avais oublié dehors. Tu la remercies.",
        ['Matondi, leki!', 'Matondi, yaya!', 'Limbisa ngai, leki!'],
        "Plus jeune que toi, c'est leki. Pour remercier, matondi ; « limbisa ngai » servirait à t'excuser."),
      Q("Dans le taxi-bus, tu marches sur le pied d'un vieil homme.",
        ['Limbisa ngai, koko!', 'Nabondeli yo, koko!', 'Mbote, koko!'],
        "Pour t'excuser : limbisa ngai, pardonne-moi. « Nabondeli yo » sert à demander quelque chose poliment."),
      Q("Tu veux que ta grande sœur te prête son téléphone. Tu commences ta demande poliment.",
        ['Yaya, nabondeli yo.', 'Yaya, limbisa ngai.', 'Yaya, kende malamu.'],
        "« Nabondeli yo », mot à mot « je te supplie », c'est le s'il te plaît. Tu n'as rien fait de mal, pas besoin de « limbisa ngai »."),
    ],
  },

  'u01-l4': {
    scene: Sc('parcelle', 'matin', 'aucun', [
      Pe('Patrick', 'adulte', 'm', 'chemise', 'noisette', 'courts', 'salue', 'droite', null, 'Mbote, leki!'),
      Pe('Christelle', 'ado', 'f', 'pagne', 'brun', 'tresses', 'debout', 'gauche', 'balai', 'Kende malamu, yaya!'),
    ], ['seau', 'chaise'],
    "Un peu plus tard, toujours à Lemba. Patrick, le jeune voisin, sort en chemise repassée pour aller au travail ; Christelle n'a pas encore fini de balayer la cour."),
    situations: [
      Q("Le matin, ta tante sort de sa chambre. Tu veux savoir si elle a bien dormi.",
        ['Olamuki malamu?', 'Tokomonana!', 'Kende malamu!'],
        "« Olamuki malamu ? », tu t'es bien réveillée ? C'est le bonjour du matin à la maison. Les deux autres phrases servent à se quitter."),
      Q("Ton ami s'en va ; vous vous reverrez ce soir au terrain.",
        ['Tokomonana!', 'Olamuki malamu?', 'Sango nini?'],
        "« Tokomonana », nous nous verrons : c'est l'au revoir de ceux qui se retrouvent bientôt."),
      Q("Ton voisin te demande « Ndenge nini ? ». Tu vas bien.",
        ['Nazali malamu, matondi.', 'Ndenge nini?', 'Limbisa ngai.'],
        "« Ndenge nini ? » demande comment tu vas : tu réponds que ça va et tu remercies. Lui renvoyer la question sans répondre serait bizarre."),
    ],
  },
};
