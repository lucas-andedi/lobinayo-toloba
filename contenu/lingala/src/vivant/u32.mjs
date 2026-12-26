// Unité 32, version vivante : Nelly, 16 ans, et ses parents, Papa Mukendi et Mama Fifi, à Lemba (Kinshasa).
// La demande dans la cour, la discussion au salon, la permission avec ses conditions, puis le retour en retard.
import { R, Pe, Sc, Q, M } from '../lib.mjs';

export default {
  'u32-l1': {
    scene: Sc('parcelle', 'soir', 'fleuve', [
      Pe('Nelly', 'ado', 'f', 'robe', 'cannelle', 'tresses', 'parle', 'droite', null, 'Nasengi ndingisa…'),
      Pe('Papa Mukendi', 'adulte', 'm', 'chemise', 'cacao', 'courts', 'assis', 'gauche', null, null),
      Pe('Mama Fifi', 'adulte', 'f', 'pagne', 'brun', 'chignon', 'ecoute', 'gauche', null, 'Yoka toli ya tata na yo.'),
    ], ['chaise', 'lampe'],
    "Jeudi soir à Lemba. Après le repas, Nelly vient s'asseoir près de ses parents dans la cour. Samedi, son amie Kevine fête ses seize ans, et tout le monde sait que la fête finira tard.",
    [
      R('Nelly', 'Tata, nasengi ndingisa ya kokende na feti.', "Papa, je te demande la permission d'aller à la fête."),
      R('Papa Mukendi', 'Feti ya nani?', 'La fête de qui ?'),
      R('Nelly', 'Ya Kevine.', 'De Kevine.'),
      R('Mama Fifi', 'Yoka toli ya tata na yo.', 'Écoute le conseil de ton père.'),
    ]),
    situations: [
      Q("Tu veux aller jouer au foot chez ton cousin. Tu demandes à ta mère.",
        ['Nasengi ndingisa ya kokende.', 'Napesi yo ndingisa ya kokende.', 'Natosi yo.'],
        "Kosenga ndingisa : demander la permission. C'est ta mère qui la donne, pas toi !"),
      Q("Ton grand-père t'a parlé longtemps de la vie, et ça t'a servi. Tu le racontes à ton ami.",
        ['Koko apesi ngai toli ya malamu.', 'Koko apesi ngai bonsomi.', 'Koko akebisi ngai te.'],
        "Kopesa toli : donner un conseil."),
      Q("Ton petit frère répond mal à votre oncle. Tu le reprends.",
        ['Pesa noko lokumu!', 'Pesa noko ndingisa!', 'Pesa noko toli!'],
        "Kopesa lokumu : respecter. Ce n'est pas à lui de donner la permission ou des conseils à l'oncle !"),
    ],
    plusLoin: [
      M('kopesa toli', 'conseiller'),
      M('lilako', "le conseil, l'instruction"),
      M('litambwisi', 'les conseils pour se guider'),
      M('mobeko ya ndako', 'la règle de la maison'),
    ],
  },

  'u32-l2': {
    scene: Sc('salon', 'soir', 'aucun', [
      Pe('Papa Mukendi', 'adulte', 'm', 'chemise', 'cacao', 'courts', 'parle', 'droite', null, 'Kobima na butu ezali likama.'),
      Pe('Nelly', 'ado', 'f', 'robe', 'cannelle', 'tresses', 'debout', 'gauche', null, 'Nasosoli te.'),
      Pe('Mama Fifi', 'adulte', 'f', 'pagne', 'brun', 'chignon', 'assis', 'gauche', null, null),
    ], ['television'],
    "Au salon, la télévision est éteinte. Papa Mukendi ne veut pas entendre parler d'une fête la nuit. Nelly croise les bras ; Mama Fifi propose qu'on en parle sans crier.",
    [
      R('Papa Mukendi', 'Kobima na butu ezali likama.', "Sortir la nuit, c'est dangereux."),
      R('Nelly', 'Nasosoli te. Limbola ngai ntina.', 'Je ne comprends pas. Explique-moi pourquoi.'),
      R('Mama Fifi', 'Kanga motema, Nelly. Tosolola elongo.', 'Patience, Nelly. Parlons-en ensemble.'),
    ]),
    situations: [
      Q("Le professeur a parlé trop vite et tu n'as rien compris. Tu lèves la main.",
        ['Nasosoli te, limbola lisusu.', 'Nasosoli malamu, matondi.', 'Kanga motema, molakisi.'],
        "Kososola : comprendre. « Limbola lisusu » : explique encore."),
      Q("Ta petite sœur réclame son repas, mais le riz n'est pas encore cuit.",
        ['Kanga motema mwa moke.', 'Kanga ekuke mwa moke.', 'Limbola ngai ntina.'],
        "Kokanga motema : patienter. Kanga ekuke, c'est fermer la porte !"),
      Q("Tu ne comprends pas pourquoi ton père refuse. Tu lui demandes calmement :",
        ['Limbola ngai ntina, tata.', 'Kanga motema, tata.', 'Nasosoli, tata.'],
        "Ntina : la raison. Tu demandes une explication."),
    ],
    plusLoin: [
      M('bososoli', 'la compréhension'),
      M('ndimbola', "l'explication, le sens"),
      M('motema molai', 'la patience'),
      M('kosolola na kimia', 'discuter calmement'),
    ],
  },

  'u32-l3': {
    scene: Sc('parcelle', 'midi', 'fleuve', [
      Pe('Nelly', 'ado', 'f', 'tshirt', 'cannelle', 'tresses', 'parle', 'droite', null, 'Mama, nakoki kokende?'),
      Pe('Mama Fifi', 'adulte', 'f', 'pagne', 'brun', 'chignon', 'montre', 'gauche', null, 'Okoki, kasi…'),
    ], ['bassine', 'savon'],
    "Samedi midi. Nelly a fait la lessive et balayé la cour sans qu'on le lui demande. Pendant qu'elle étend le linge, son père est parti au travail : la décision revient à sa mère.",
    [
      R('Nelly', 'Mama, nakoki kokende?', 'Maman, je peux y aller ?'),
      R('Mama Fifi', 'Okoki, kasi osengeli kozonga liboso ya ngonga libwa.', 'Tu peux, mais tu dois rentrer avant neuf heures.'),
      R('Nelly', 'Matondi, mama!', 'Merci, maman !'),
    ]),
    situations: [
      Q("Tu veux emprunter le vélo de ton grand frère. Tu lui demandes :",
        ['Nakoki kozwa nkinga na yo?', 'Okoki kozwa nkinga na ngai?', 'Nazwi nkinga na yo.'],
        "Nakoki… ? : est-ce que je peux… ? La troisième réponse dit que tu l'as déjà pris !"),
      Q("Ta petite sœur veut sortir seule le soir. Tu lui rappelles la règle.",
        ['Okoki kobima na butu te.', 'Okoki kobima na butu.', 'Tika nabima na butu.'],
        "Te à la fin : tu ne peux pas."),
      Q("Ton père hésite à te laisser aller au match. Tu insistes gentiment.",
        ['Tika nakende, nabondeli yo.', 'Tika kokende, nabondeli yo.', 'Kende, nabondeli yo.'],
        "Tika nakende : laisse-moi aller. Tika kokende voudrait dire « arrête d'y aller » ; kende, « va-t'en »."),
    ],
  },

  'u32-l4': {
    scene: Sc('parcelle', 'nuit', 'fleuve', [
      Pe('Papa Mukendi', 'adulte', 'm', 'chemise', 'cacao', 'courts', 'assis', 'droite', null, 'Nelly, ngonga nini sikawa?'),
      Pe('Nelly', 'ado', 'f', 'robe', 'cannelle', 'tresses', 'debout', 'gauche', 'telephone', 'Limbisa ngai, tata.'),
    ], ['lampe', 'chaise'],
    "Dix heures du soir. Le quartier est calme, on entend juste une radio au loin. Nelly pousse doucement le portail ; son père est là, assis dans la cour, la lampe à ses pieds."),
    situations: [
      Q("Ta mère te demande pourquoi tu n'as pas répondu à ses appels. Ta batterie était vide.",
        ['Telefone na ngai ekufaki.', 'Telefone na ngai ezalaki kitoko.', 'Nabungisaki ndingisa.'],
        "Kokufa : pour un téléphone, s'éteindre."),
      Q("Tu es rentré en retard et tu promets que ça ne se reproduira pas.",
        ['Ekosalema lisusu te.', 'Ekosalema lisusu.', 'Esalemaki te.'],
        "Ekosalema lisusu te : ça n'arrivera plus."),
      Q("Après la discussion, tu vas te coucher. Tu dis à ton père :",
        ['Lala malamu, tata.', 'Kende malamu, tata.', 'Mbote, tata.'],
        "Lala malamu : bonne nuit. Kende malamu se dit à celui qui part ; mbote, en arrivant."),
    ],
  },
};
