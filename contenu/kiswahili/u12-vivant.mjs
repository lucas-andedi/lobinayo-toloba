// Unité 12, version 2. Le feuilleton : à Kolwezi, la grande sœur de Kapinga
// se marie. Le choix des couleurs avec sa mère, Mama Odile ; l'habillage du
// matin ; des chaussures trop petites au marché ; enfin le pagne de la noce
// chez Mama Kabedi.
import { P, E, S, L, p } from './h.mjs';

export const images = {
  shati: 'chemise', suruali: 'pantalon', kitenge: 'pagne', kiatu: 'chaussures', kofia: 'chapeau',
};

const kapinga = (pose, regard, bulle, tenue = 'tshirt', tient = null) => P('Kapinga', 'ado', 'f', tenue, 'brun', 'nattes', pose, regard, tient, bulle);
const odile = (pose, regard, bulle, tient = null) => P('Mama Odile', 'adulte', 'f', 'pagne', 'cacao', 'foulard', pose, regard, tient, bulle);

export default [
  // l1 : Les couleurs
  {
    scene: {
      decor: 'salon', moment: 'soir', paysage: 'terre-rouge',
      personnages: [
        odile('parle', 'droite', 'Dada yako anapenda rangi gani?'),
        kapinga('parle', 'gauche', 'Nyekundu na nyeusi!'),
      ],
      objets: ['television', 'lampe'],
      recit: "Un soir à Kolwezi. La grande sœur de Kapinga se marie dans un mois, et sa mère, Mama Odile, veut que toute la famille porte les couleurs choisies par la mariée.",
      echange: [
        E('Mama Odile', 'Dada yako anapenda rangi gani?', 'Ta grande sœur aime quelles couleurs ?'),
        E('Kapinga', 'Nyekundu na nyeusi!', 'Le rouge et le noir !'),
        E('Mama Odile', 'Na wewe?', 'Et toi ?'),
        E('Kapinga', 'Mimi ninapenda kijani.', "Moi, j'aime le vert."),
      ],
    },
    situations: [
      S("Ta cousine veut savoir de quelle couleur est ton nouveau téléphone. Il est noir.", ['Simu yangu ni nyeusi.', 'Simu yangu ni nyeupe.', 'Simu yako ni ya rangi gani?'], "-eusi, c'est noir ; simu est de la famille n- : nyeusi. Nyeupe, ce serait blanc."),
      S("Tu veux savoir de quelle couleur est la voiture de ton oncle.", ['Gari lake ni la rangi gani?', 'Gari lake ni jeupe.', 'Ninapenda rangi ya kijani.'], "« Ni la rangi gani ? » : de quelle couleur ? Le -a s'accorde avec gari : la."),
      S("Le vendeur te demande ta couleur préférée. C'est le vert.", ['Ninapenda rangi ya kijani.', 'Ninapenda rangi ya njano.', 'Ninapenda rangi nyekundu.'], "Kijani, c'est le vert ; njano, le jaune ; nyekundu, le rouge."),
    ],
    phrases: [
      p('Mpira wangu ni wa njano.', 'Mon ballon est jaune.'),
      p('Viti vyekundu viko wapi?', 'Où sont les chaises rouges ?'),
    ],
    plusLoin: [
      L('kijivu', 'gris'),
      L('rangi ya waridi', 'rose'),
      L('zambarau', 'violet'),
      L('rangi ya machungwa', 'orange (la couleur)'),
      L('dhahabu', 'or ; doré'),
    ],
  },
  // l2 : Les habits
  {
    scene: {
      decor: 'chambre', moment: 'matin', paysage: 'terre-rouge',
      personnages: [
        odile('parle', 'droite', 'Vizuri. Vaa koti lako pia.'),
        kapinga('debout', 'gauche', 'Ninavaa shati jeupe.', 'chemise', 'pantalon'),
      ],
      objets: ['lit', 'chaussures'],
      recit: "Sept heures, un matin froid de juillet. Avant d'aller au marché avec sa mère, Kapinga choisit ses habits sur le lit.",
      echange: [
        E('Mama Odile', 'Unavaa nini leo?', "Qu'est-ce que tu mets aujourd'hui ?"),
        E('Kapinga', 'Ninavaa shati jeupe na suruali nyeusi.', 'Je mets une chemise blanche et un pantalon noir.'),
        E('Mama Odile', 'Vizuri. Vaa koti lako pia.', 'Bien. Mets aussi ta veste.'),
      ],
    },
    situations: [
      S("Ta mère te demande ce que tu mets pour aller à l'église. Une chemise blanche.", ['Ninavaa shati jeupe.', 'Ninavaa shati jeusi.', 'Ninataka viatu vyeusi.'], "Jeupe : blanc. Jeusi : noir."),
      S("Ce matin, il fait frais, et ton petit frère sort en tee-shirt.", ['Vaa koti lako.', 'Vaa kofia nyekundu.', 'Koti lako ni la rangi gani?'], "Vaa koti : mets ta veste. Un chapeau ne le protégera pas du froid."),
      S("Tu trouves un chapeau rouge oublié sur une chaise. Tu demandes à qui il est.", ['Kofia nyekundu ni ya nani?', 'Kofia yangu ni nyekundu.', 'Ninataka kofia nyekundu.'], "« Ni ya nani ? » : c'est à qui ?"),
      S("Ta tante porte un pagne neuf, très beau. Tu le lui dis.", ['Kitenge chako ni kizuri sana.', 'Kitenge changu ni kipya.', 'Mama amevaa kitenge kipya.'], "Chako : ton (pagne). Kizuri : beau."),
    ],
    phrases: [
      p('Kitenge chako ni kizuri sana.', 'Ton pagne est très beau.'),
      p('Baba amevaa suruali ya kahawia.', 'Papa porte un pantalon marron.'),
    ],
    plusLoin: [
      L('kanga', 'pagne léger imprimé d\'une phrase'),
      L('kikwembe', 'pagne (au Katanga)', { v: true }),
      L('soksi', 'chaussettes'),
      L('mkanda', 'ceinture'),
      L('sketi', 'jupe'),
      L('tai', 'cravate'),
    ],
  },
  // l3 : C'est trop grand !
  {
    scene: {
      decor: 'marche', moment: 'midi', paysage: 'terre-rouge',
      personnages: [
        kapinga('assis', 'droite', 'Viatu hivi ni vidogo mno!', 'chemise', 'chaussures'),
        odile('parle', 'droite', 'Jaribu hivi. Vinakutosha?'),
        P('Muuzaji', 'adulte', 'm', 'tshirt', 'ebene', 'casquette', 'ecoute', 'gauche', null, null),
      ],
      objets: ['chaussures', 'chapeau'],
      recit: "Midi, au marché. Kapinga essaie des chaussures pour la noce, assise sur un tabouret. La première paire lui serre les orteils.",
      echange: [
        E('Kapinga', 'Viatu hivi ni vidogo mno!', 'Ces chaussures sont trop petites !'),
        E('Mama Odile', 'Jaribu hivi. Vinakutosha?', 'Essaie celles-ci. Elles te vont ?'),
        E('Kapinga', 'Ndiyo, vinanitosha!', 'Oui, elles me vont !'),
      ],
    },
    situations: [
      S("Au marché, la chemise que tu essaies est beaucoup trop large.", ['Shati hili ni kubwa mno.', 'Shati hili ni dogo mno.', 'Shati hili linanitosha.'], "Kubwa mno : trop grand. Dogo, c'est petit."),
      S("Tu as acheté des chaussures hier, mais elles te serrent. Tu les rapportes au vendeur.", ['Ninataka kubadilisha viatu hivi.', 'Ninataka viatu vyeusi.', 'Viatu hivi vinanitosha.'], "Kubadilisha : échanger. « Vinanitosha » voudrait dire qu'elles te vont."),
      S("Le vendeur te demande si le pantalon que tu essaies te va. Il te va bien.", ['Ndiyo, inanitosha.', 'Hapana, ni ndogo mno.', 'Jaribu suruali nyeusi.'], "Suruali est de la famille n- : i-na-ni-tosha, il me va."),
    ],
    phrases: [
      p('Kofia nyeupe, viatu vyeupe.', 'Un chapeau blanc, des chaussures blanches.'),
    ],
  },
  // l4 : Un pagne pour le mariage (dialogue)
  {
    scene: {
      decor: 'marche', moment: 'midi', paysage: 'terre-rouge',
      personnages: [
        P('Mama Kabedi', 'adulte', 'f', 'pagne', 'ebene', 'foulard', 'montre', 'droite', 'pagne', 'Kuna hiki, chekundu na cheusi.'),
        kapinga('rit', 'gauche', 'Hiki ni kizuri sana!'),
      ],
      objets: ['pagne', 'argent'],
      recit: "Plus loin dans le marché, l'étal de Mama Kabedi croule sous les piles de pagnes pliés. Kapinga cherche le tissu de la noce.",
    },
    situations: [
      S("Ton amie sort de chez le couturier dans son nouvel ensemble. Tu lui fais un compliment.", ['Umependeza sana!', 'Umeumia sana!', 'Ni ghali mno!'], "Umependeza : tu es élégante. C'est le compliment qu'on fait à quelqu'un de bien habillé."),
      S("La vendeuse te montre un pagne bleu, mais tu n'aimes pas le bleu.", ['Kuna rangi nyingine?', 'Ninapenda bluu sana.', 'Bei gani?'], "Rangi nyingine : une autre couleur."),
      S("Tu veux te voir avec le pagne sur l'épaule. Tu cherches un miroir.", ['Kioo kiko wapi?', 'Kitenge kiko wapi?', 'Kioo ni kizuri.'], "Kioo : le miroir. Kiko wapi ? : où est-il ?"),
    ],
  },
];
