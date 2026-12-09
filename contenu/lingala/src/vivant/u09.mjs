// Unité 9, version vivante : le week-end de Plamedi, à Kalamu.
// La veille du mariage, la fête du samedi soir, l'appel à la grand-mère le dimanche, et le récit à Sarah le lundi.
import { P, R, Pe, Sc, Q, M } from '../lib.mjs';

export default {
  'u09-l1': {
    scene: Sc('salon', 'soir', 'aucun', [
      Pe('Plamedi', 'ado', 'm', 'tshirt', 'cacao', 'afro', 'montre', 'droite', null, 'Lelo ezali mokolo nini?'),
      Pe('Mama Clarisse', 'adulte', 'f', 'pagne', 'ebene', 'foulard', 'assis', 'gauche', null, 'Lelo ezali mokolo ya mitano.'),
    ], ['calendrier', 'television', 'pluie'],
    "Vendredi soir à Kalamu. La pluie tambourine sur la tôle depuis une heure ; Plamedi regarde le calendrier accroché au mur du salon et compte les jours.",
    [
      R('Plamedi', 'Mama, lelo ezali mokolo nini?', "Maman, on est quel jour aujourd'hui ?", { aVerifier: true }),
      R('Mama Clarisse', 'Lelo ezali mokolo ya mitano.', "Aujourd'hui, c'est vendredi."),
      R('Plamedi', 'Bongo lobi ekoya ezali libala!', "Alors demain, c'est le mariage !"),
      R('Mama Clarisse', 'Ee. Lata elamba ya sika!', 'Oui. Et tu mettras ton habit neuf !'),
    ]),
    phrases: [
      P('Lelo ezali mokolo ya poso.', "Aujourd'hui, c'est samedi."),
      P('Poso oyo nazali na ntango te.', "Cette semaine, je n'ai pas le temps."),
      P('Eyenga tolalaka mingi.', 'Le dimanche, nous dormons beaucoup.', { vfr: ['Le dimanche, on dort beaucoup.'] }),
    ],
    situations: [
      Q("Ton ami veut jouer au foot cet après-midi, mais tu dois aider ta mère jusqu'au soir.",
        ['Nazali na ntango te.', 'Nazali na mbongo te.', 'Lelo ezali eyenga.'],
        "« Nazali na ntango te » : je n'ai pas le temps. Il ne t'a pas demandé d'argent."),
      Q("Ta petite sœur demande quel jour on est. C'est dimanche.",
        ['Lelo ezali eyenga.', 'Lobi ekoya ezali eyenga.', 'Lelo ezali mokolo ya liboso.'],
        "Lelo, aujourd'hui ; eyenga, dimanche. « Mokolo ya liboso », c'est lundi."),
      Q("Ta cousine promet de passer te voir. Tu veux savoir quand.",
        ['Okoya ntango nini?', 'Outi wapi?', 'Okei wapi?'],
        "« Ntango nini ? » : quand ? Les deux autres questions portent sur le lieu."),
    ],
    plusLoin: [
      M('mokolo ya mibale', 'mardi'),
      M('mokolo ya misato', 'mercredi'),
      M('mokolo ya minei', 'jeudi'),
      M('mokolo ya mitano', 'vendredi'),
      M('lomingo', 'dimanche'),
      M('ngonga', 'heure ; cloche'),
    ],
  },

  'u09-l2': {
    scene: Sc('parcelle', 'soir', 'aucun', [
      Pe('Yaya Fabrice', 'adulte', 'm', 'costume', 'brun', 'courts', 'parle', 'droite', null, 'Plamedi, yaka kobina!'),
      Pe('Plamedi', 'ado', 'm', 'chemise', 'cacao', 'afro', 'mange', 'gauche', 'assiette', 'Naino te, nazali kolya!'),
    ], ['chaise', 'table', 'lampe'],
    "Samedi soir, la parcelle de l'oncle est couverte de bâches. Yaya Fabrice, le cousin qui se marie, danse au milieu de la cour ; Plamedi n'a pas encore fini son assiette.",
    [
      R('Yaya Fabrice', 'Plamedi, yaka kobina!', 'Plamedi, viens danser !'),
      R('Plamedi', 'Naino te, nazali kolya!', 'Pas encore, je mange !'),
      R('Yaya Fabrice', 'Bilenge nyonso bazali kobina!', 'Tous les jeunes dansent !'),
      R('Plamedi', 'Malamu, nasilisi!', "D'accord, j'ai fini !"),
    ]),
    phrases: [
      P('Libala ebandi.', 'Le mariage a commencé.', { vfr: ['La fête a commencé.'] }),
      P('Bana balingi kosakana.', 'Les enfants veulent jouer.'),
      P('Namoni yo!', 'Je te vois !', { vfr: ["Je t'ai vu !"] }),
    ],
    situations: [
      Q("La rumba commence. Tu invites ta cousine à danser.",
        ['Yaka kobina!', 'Yaka koyemba!', 'Yaka kolya!'],
        "Kobina : danser. Koyemba, c'est chanter, et kolya, manger."),
      Q("Tu viens de terminer ton devoir de mathématiques.",
        ['Nasilisi!', 'Nabandi!', 'Nayoki.'],
        "« Nasilisi » : j'ai fini. « Nabandi » dirait que tu viens seulement de commencer."),
      Q("Ton petit frère te parle, mais la musique est trop forte : tu n'as rien entendu.",
        ['Nayoki te.', 'Nayoki malamu.', 'Namoni yo.'],
        "Koyoka : entendre. « Nayoki te » : je n'ai pas entendu."),
    ],
    plusLoin: [
      M('nzembo', 'chanson, cantique'),
      M('mbonda', 'tambour'),
      M('miziki', 'musique'),
      M('lisano', 'jeu, match'),
      M('ndembo', 'ballon'),
      M('moyembi', 'chanteur, chanteuse'),
    ],
  },

  'u09-l3': {
    scene: Sc('salon', 'midi', 'aucun', [
      Pe('Plamedi', 'ado', 'm', 'chemise', 'cacao', 'afro', 'parle', 'face', 'telephone', 'Nakendeki na libala!'),
    ], ['chaise', 'television'],
    "Dimanche après-midi, au retour de l'église. Plamedi appelle sa grand-mère, qui habite à Matete, sur le téléphone de sa mère ; on entend sa voix dans le haut-parleur.",
    [
      R('Koko', 'Lobi okendeki wapi?', 'Hier, tu es allé où ?'),
      R('Plamedi', 'Nakendeki na libala!', 'Je suis allé au mariage !'),
      R('Koko', 'Bobinaki mingi?', 'Vous avez beaucoup dansé ?'),
      R('Plamedi', 'Ee, tobinaki mingi!', 'Oui, on a beaucoup dansé !'),
    ]),
    phrases: [
      P('Lobi tobinaki mingi.', 'Hier, nous avons beaucoup dansé.'),
      P('Obotamaki na Mbandaka?', 'Tu es né à Mbandaka ?', { vfr: ['Tu es née à Mbandaka ?'] }),
      P('Poso eleki nakendeki na Matete.', 'La semaine dernière, je suis allé à Matete.', { vfr: ['La semaine dernière, je suis allée à Matete.'] }),
    ],
    situations: [
      Q("Ta grand-mère veut savoir où tu étais hier soir. Tu étais au mariage.",
        ['Nakendeki na libala.', 'Nakokende na libala.', 'Nazali na libala.'],
        "C'est passé : la finale -aki, nakendeki. Avec ko- au milieu, ce serait demain."),
      Q("Un nouveau camarade te demande où tu es né. Tu es né à Kisangani.",
        ['Nabotamaki na Kisangani.', 'Nafandi na Kisangani.', 'Nakokende na Kisangani.'],
        "Kobotama, naître, au passé : nabotamaki."),
      Q("Ta mère te demande si tu as vu ton oncle au marché hier. Non, tu ne l'as pas vu.",
        ['Te, namonaki ye te.', 'Ee, namonaki ye.', 'Nakomona ye lobi.'],
        "Au passé comme au présent, te se met à la fin : namonaki ye te."),
      Q("Tu racontes à ton ami que ton grand-père, dans sa jeunesse, habitait à Mbandaka.",
        ['Kala, koko afandaki na Mbandaka.', 'Lobi, koko akokende na Mbandaka.', 'Koko afandi na Mbandaka.'],
        "Kala : autrefois, avec le verbe au passé, afandaki. « Afandi », c'est là où il habite aujourd'hui."),
    ],
  },

  'u09-l4': {
    scene: Sc('cour-ecole', 'matin', 'aucun', [
      Pe('Sarah', 'ado', 'f', 'uniforme', 'brun', 'tresses', 'parle', 'droite', null, 'Mbote, Plamedi!'),
      Pe('Plamedi', 'ado', 'm', 'uniforme', 'cacao', 'afro', 'rit', 'gauche', 'cartable', 'Kitoko mingi!'),
    ], ['ecole'],
    "Lundi, sept heures moins le quart, dans la cour d'une école de Kalamu. Les élèves attendent la sonnerie près du mât du drapeau ; Sarah repère Plamedi, qui bâille encore."),
    situations: [
      Q("Ton amie rentre d'une semaine chez sa tante. Tu veux savoir comment ça s'est passé.",
        ['Poso eleki ezalaki ndenge nini?', 'Poso ekoya okosala nini?', 'Lelo ezali mokolo nini?'],
        "Poso eleki : la semaine passée. « Poso ekoya », ce serait la semaine prochaine."),
      Q("Tu promets à ton cousin de lui téléphoner demain.",
        ['Nakobenga yo lobi.', 'Nabengaki yo lobi.', 'Benga ngai lobi.'],
        "Pour demain, le futur : nakobenga. « Nabengaki », je t'ai appelé, parlerait d'hier."),
      Q("Ton ami part voir sa grand-mère. Tu lui demandes de la saluer de ta part.",
        ['Pesa ye mbote.', 'Benga ye.', 'Kende malamu.'],
        "« Pesa ye mbote » : donne-lui le bonjour. « Kende malamu » est gentil, mais ne salue pas la grand-mère."),
      Q("Ton camarade te raconte qu'il a serré la main d'un grand chanteur. Tu as du mal à le croire.",
        ['Ya solo?', 'Kitoko mingi!', 'Pesa ye mbote.'],
        "« Ya solo ? » : c'est vrai ?"),
    ],
  },
};
