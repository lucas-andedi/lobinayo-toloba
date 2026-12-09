// Unité 20, version 2. Le feuilleton : on retrouve Amani et Furaha, les deux
// élèves de l'institut de Goma (unité 2). Un cours sur la paix, un livre
// prêté puis perdu, un débat en classe sur la vérité, et la réconciliation.
import { P, E, S, L, p } from './h.mjs';

export const images = {};

const amani = (pose, regard, bulle, tient = null) => P('Amani', 'ado', 'm', 'uniforme', 'cannelle', 'courts', pose, regard, tient, bulle);
const furaha = (pose, regard, bulle, tient = null) => P('Furaha', 'ado', 'f', 'uniforme', 'brun', 'nattes', pose, regard, tient, bulle);
const musafiri = (pose, regard, bulle) => P('Mwalimu Musafiri', 'adulte', 'm', 'chemise', 'ebene', 'courts', pose, regard, null, bulle);

export default [
  // l1 : Paix, vérité, amitié
  {
    scene: {
      decor: 'salle-de-classe', moment: 'matin', paysage: 'volcan',
      personnages: [
        musafiri('parle', 'droite', 'Amani ni nini?'),
        furaha('rit', 'gauche', 'Ni Amani, rafiki yangu!'),
        amani('parle', 'gauche', 'Amani ni urafiki na upendo.'),
      ],
      objets: ['tableau-noir', 'cahier'],
      recit: "Lundi matin, dans un institut de Goma. Mwalimu Musafiri écrit un seul mot au tableau : AMANI. Toute la classe se retourne vers Amani en riant.",
      echange: [
        E('Mwalimu Musafiri', 'Amani ni nini?', "Qu'est-ce que la paix ?"),
        E('Furaha', 'Ni Amani, rafiki yangu!', "C'est Amani, mon ami !"),
        E('Amani', 'Hapana! Amani ni urafiki na upendo.', "Non ! La paix, c'est l'amitié et l'amour."),
        E('Mwalimu Musafiri', 'Vizuri sana!', 'Très bien !'),
      ],
    },
    situations: [
      S("Ton petit frère a cassé un verre et accuse le chat. Tu lui demandes d'être honnête.", ['Sema ukweli!', 'Sema uongo!', 'Tunataka amani.'], "Sema ukweli : dis la vérité. Uongo, c'est le mensonge."),
      S("À la radio, on te demande ce que tu souhaites pour ta ville. Tu souhaites la paix.", ['Tunataka amani.', 'Tunataka haki.', 'Uongo si mzuri.'], "Amani : la paix. Haki, c'est la justice."),
      S("Tu parles de ton meilleur ami et de votre amitié, qui est forte.", ['Urafiki wetu ni mkubwa.', 'Upendo wa mama ni mkubwa.', 'Kila mtu ana haki.'], "Urafiki : l'amitié."),
    ],
    phrases: [
      p('Watu wote wanataka uhuru.', 'Tout le monde veut la liberté.'),
      p('Upendo wa mama ni mkubwa.', "L'amour d'une mère est grand."),
    ],
    plusLoin: [
      L('imani', 'foi'),
      L('heshima', 'respect'),
      L('umoja', 'unité'),
      L('uvumilivu', 'patience'),
      L('wema', 'bonté'),
      L('busara', 'sagesse'),
    ],
  },
  // l2 : Ce que je ressens
  {
    scene: {
      decor: 'cour-ecole', moment: 'midi', paysage: 'volcan',
      personnages: [
        furaha('parle', 'droite', 'Kitabu changu kiko wapi?'),
        amani('ecoute', 'gauche', 'Kiko nyumbani.'),
      ],
      objets: ['ecole'],
      recit: "À la récréation, Furaha réclame le livre de géographie qu'elle a prêté à Amani la semaine dernière. Amani regarde ailleurs : en vérité, il l'a perdu.",
      echange: [
        E('Furaha', 'Amani, kitabu changu kiko wapi?', 'Amani, où est mon livre ?'),
        E('Amani', 'Kiko nyumbani.', "Il est à la maison."),
        E('Furaha', 'Tena? Nina hasira sana!', "Encore ? Je suis très en colère !"),
      ],
    },
    situations: [
      S("Ton amie a l'air triste. Tu lui demandes pourquoi.", ['Kwa nini una huzuni?', 'Kwa nini una furaha?', 'Nina huzuni.'], "Huzuni : la tristesse. Furaha, c'est la joie."),
      S("Tu retrouves ton cousin après un an d'absence. Tu es content de le voir.", ['Nimefurahi kukuona!', 'Ninasikitika sana.', 'Baba ana hasira.'], "Nimefurahi kukuona : je suis content de te voir."),
      S("Dans le bus, tu as marché sur le pied d'une dame. Tu t'excuses.", ['Samahani, ninasikitika sana.', 'Nimefurahi kukuona.', 'Usiwe na hofu.'], "Ninasikitika : je suis désolé."),
    ],
    phrases: [
      p('Hasira si nzuri.', "La colère, ce n'est pas bon."),
      p('Furaha ana furaha.', 'Furaha est contente.'),
    ],
    plusLoin: [
      L('wivu', 'jalousie'),
      L('aibu', 'honte'),
      L('upweke', 'solitude'),
      L('wasiwasi', 'inquiétude'),
      L('kiburi', 'orgueil'),
      L('shukrani', 'gratitude'),
    ],
  },
  // l3 : Je pense que…
  {
    scene: {
      decor: 'salle-de-classe', moment: 'matin', paysage: 'volcan',
      personnages: [
        musafiri('montre', 'droite', 'Unafikiri nini, Furaha?'),
        furaha('parle', 'gauche', 'Ukweli ni muhimu.'),
        amani('ecoute', 'gauche', 'Ninakubali. Ni kweli.'),
      ],
      objets: ['tableau-noir'],
      recit: "Le lendemain, débat en classe : vaut-il mieux dire la vérité, même quand elle fâche ? Amani, assis au fond, baisse les yeux.",
      echange: [
        E('Mwalimu Musafiri', 'Unafikiri nini, Furaha?', "Qu'en penses-tu, Furaha ?"),
        E('Furaha', 'Ninafikiri kwamba ukweli ni muhimu.', 'Je pense que la vérité est importante.'),
        E('Mwalimu Musafiri', 'Na wewe, Amani?', 'Et toi, Amani ?'),
        E('Amani', 'Ninakubali. Ni kweli.', "Je suis d'accord. C'est vrai."),
      ],
    },
    situations: [
      S("Ton ami dit que le match d'hier était difficile. Tu es d'accord.", ['Ninakubali, ni kweli.', 'Sikubali.', 'Si kweli!'], "Ninakubali : je suis d'accord."),
      S("Tu veux connaître l'avis de ta sœur sur ta nouvelle chemise.", ['Unafikiri nini?', 'Ninafikiri kwamba uko sahihi.', 'Mimi sikubali.'], "Unafikiri nini ? : qu'en penses-tu ?"),
      S("Quelqu'un raconte que ton ami a volé un téléphone. Tu sais que c'est faux.", ['Si kweli!', 'Ni kweli!', 'Ninakubali.'], "Si kweli : ce n'est pas vrai."),
    ],
    phrases: [
      p('Kwa maoni yangu, amani ni muhimu.', "À mon avis, la paix est importante."),
    ],
  },
  // l4 : Pardon, Furaha (dialogue)
  {
    scene: {
      decor: 'rue', moment: 'soir', paysage: 'volcan',
      personnages: [
        amani('parle', 'droite', 'Furaha, samahani.', 'cartable'),
        furaha('ecoute', 'gauche', 'Ulisema uongo, Amani!'),
      ],
      objets: ['boutique'],
      recit: "Le soir, à la sortie des cours. Amani rattrape Furaha dans la rue, sous le volcan qui fume au loin. Il a décidé de tout lui avouer.",
    },
    situations: [
      S("Tu t'es disputé avec ton ami. Tu lui demandes pardon.", ['Nisamehe, rafiki yangu.', 'Ninakusamehe.', 'Hakuna ugomvi.'], "Nisamehe : pardonne-moi. « Ninakusamehe » : je te pardonne, c'est la réponse."),
      S("Ton ami te demande sincèrement pardon. Tu acceptes.", ['Ndiyo, ninakusamehe.', 'Nisamehe.', 'Sikubali.'], "Ninakusamehe : je te pardonne."),
      S("Ta mère te demande de ne plus rentrer tard. Tu le lui promets.", ['Ni ahadi, mama.', 'Ni ugomvi, mama.', 'Ni uongo, mama.'], "Ahadi : la promesse."),
    ],
  },
];
