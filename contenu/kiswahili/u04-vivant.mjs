// Unité 4, version 2. Le feuilleton : le samedi de Mapendo, à Goma. Sa mère
// compte les bouches à nourrir, puis Mapendo fait le marché Virunga : un seau,
// de la farine, et enfin les tomates de Mama Sifa.
import { P, E, S, L, p } from './h.mjs';

export const images = { feza: 'argent', soko: 'marche', nyanya: 'tomate' };

const mapendo = (pose, regard, bulle, tient = null) => P('Mapendo', 'ado', 'f', 'pagne', 'noisette', 'tresses', pose, regard, tient, bulle);

export default [
  // l1 : De un à dix
  {
    scene: {
      decor: 'parcelle', moment: 'matin', paysage: 'volcan',
      personnages: [
        P('Mama Kavira', 'adulte', 'f', 'pagne', 'brun', 'foulard', 'parle', 'droite', null, 'Sisi ni watu sita.'),
        mapendo('ecoute', 'gauche', 'Wazazi wawili, watoto ine.', 'bassine'),
      ],
      objets: ['assiette', 'mbabula'],
      recit: "Samedi, sept heures, dans une parcelle de Goma. Avant d'envoyer Mapendo au marché, Mama Kavira compte les bouches à nourrir pour savoir combien acheter.",
      echange: [
        E('Mama Kavira', 'Sisi ni watu sita.', 'Nous sommes six.'),
        E('Mapendo', 'Wazazi wawili, watoto ine.', 'Deux parents et quatre enfants.'),
        E('Mama Kavira', 'Ndiyo. Watoto ine.', 'Oui. Quatre enfants.'),
      ],
    },
    situations: [
      S("Ta mère demande combien d'enfants il y a chez la voisine. Il y en a trois.", ['Watoto watatu.', 'Watoto watano.', 'Wazazi wawili.'], "Trois, c'est « tatu » ; avec des personnes, il prend wa- : watoto watatu."),
      S("Le maître demande combien vous êtes dans ta famille. Vous êtes six.", ['Sisi ni watu sita.', 'Sisi ni watu saba.', 'Mimi ni mtoto wa tatu.'], "Six se dit « sita ». « Saba », c'est sept."),
      S("On te demande quelle est ta place parmi les enfants. Tu es le troisième.", ['Mimi ni mtoto wa tatu.', 'Sisi ni watu watatu.', 'Watoto watatu.'], "« Mtoto wa tatu » : l'enfant de trois, le troisième. « Watoto watatu » voudrait dire trois enfants."),
      S("Tu joues à cache-cache et tu comptes de six à dix à voix haute.", ['Sita, saba, munane, tisa, kumi.', 'Moja, mbili, tatu, ine, tano.', 'Kumi na moja.'], "De six à dix : sita, saba, munane, tisa, kumi."),
    ],
    phrases: [
      p('Watoto ine na wazazi wawili.', 'Quatre enfants et deux parents.'),
      p('Marafiki watatu.', 'Trois amis.'),
      p('Sisi ni watoto saba.', 'Nous sommes sept enfants.'),
      p('Wanafunzi tisa.', 'Neuf élèves.'),
    ],
    plusLoin: [
      L('sifuri', 'zéro'),
      L('nusu', 'moitié, demi'),
      L('robo', 'quart'),
      L('kwanza', "premier ; d'abord"),
    ],
  },
  // l2 : Combien ?
  {
    scene: {
      decor: 'marche', moment: 'matin', paysage: 'volcan',
      personnages: [
        mapendo('parle', 'droite', 'Bei gani, kaka?'),
        P('Kasereka', 'adulte', 'm', 'tshirt', 'ebene', 'casquette', 'montre', 'gauche', 'seau', 'Ni dola tano.'),
      ],
      objets: ['seau', 'bassine'],
      recit: "Au marché Virunga, Mapendo s'arrête devant l'étal de Kasereka, qui vend des seaux et des bassines en plastique. Il lui faut un seau neuf pour la maison.",
      echange: [
        E('Mapendo', 'Bei gani, kaka?', "C'est combien, grand frère ?"),
        E('Kasereka', 'Ni dola tano.', "C'est cinq dollars."),
        E('Mapendo', 'Ni gali sana! Nina dola mbili.', "C'est trop cher ! J'ai deux dollars."),
        E('Kasereka', 'Hapana, dola ine.', 'Non, quatre dollars.'),
      ],
    },
    situations: [
      S("Au marché, tu veux connaître le prix d'un pagne.", ['Bei gani, mama?', 'Ni dola tano.', 'Unauzisha nini, mama?'], "« Bei gani ? » : quel prix ? « Ni dola tano », c'est la réponse de la vendeuse."),
      S("Le vendeur annonce un prix beaucoup trop élevé.", ['Ni gali sana!', 'Ni rahisi, kaka.', 'Asante sana.'], "« Gali » : cher. « Rahisi » dirait que c'est bon marché."),
      S("Tu passes devant un étal couvert d'une bâche ; tu ne vois pas la marchandise.", ['Unauzisha nini, mama?', 'Bei gani?', 'Nina dola mbili.'], "Avant de demander le prix, il faut savoir ce qu'elle vend : « Unauzisha nini ? »."),
      S("Le vendeur te demande combien tu as. Tu as deux dollars.", ['Nina dola mbili.', 'Ni dola mbili.', 'Una dola mbili?'], "« Nina » : j'ai. « Ni dola mbili » annoncerait un prix."),
    ],
    phrases: [
      p('Una feza?', "Tu as de l'argent ?"),
      p('Unanunua nini?', "Qu'est-ce que tu achètes ?"),
      p('Bei ni rahisi sana.', 'Le prix est très bas.', { vfr: ["Ce n'est vraiment pas cher."] }),
    ],
    plusLoin: [
      L('cenji', 'la monnaie (rendue)'),
      L('noti', 'billet de banque'),
      L('fungu', 'tas (de marchandise)'),
      L('kilo', 'kilo'),
      L('mteja', 'client'),
      L('deni', 'dette'),
    ],
  },
  // l3 : Les grands nombres
  {
    scene: {
      decor: 'marche', moment: 'matin', paysage: 'volcan',
      personnages: [
        P('Mama Kahambu', 'adulte', 'f', 'pagne', 'cacao', 'foulard', 'parle', 'droite', null, 'Ni faranga elfu tano.'),
        mapendo('parle', 'gauche', 'Elfu ine, tafazali.', 'argent'),
      ],
      objets: ['bassine', 'mais'],
      recit: "Plus loin, Mama Kahambu vend de la farine de maïs dans de grands sacs ouverts. Mapendo compte ses billets avant de demander le prix d'un petit sac.",
      echange: [
        E('Mapendo', 'Ni faranga ngapi?', 'Ça fait combien de francs ?'),
        E('Mama Kahambu', 'Ni faranga elfu tano.', "C'est cinq mille francs."),
        E('Mapendo', 'Elfu ine, tafazali.', "Quatre mille, s'il te plaît."),
        E('Mama Kahambu', 'Elfu ine na mia tano.', 'Quatre mille cinq cents.'),
      ],
    },
    situations: [
      S("Un nouveau camarade veut savoir ton âge. Tu as quinze ans.", ['Nina miaka kumi na tano.', 'Una miaka mingapi?', 'Ni faranga kumi na tano.'], "Pour l'âge, on dit « j'ai… années » : nina miaka kumi na tano."),
      S("Le chauffeur demande mille francs. Tu lui tends l'argent en annonçant la somme.", ['Faranga elfu moja.', 'Faranga mia moja.', 'Faranga elfu kumi.'], "Mille, c'est « elfu moja ». « Mia moja », c'est cent ; « elfu kumi », dix mille."),
      S("Tu veux savoir l'âge du petit frère de ton ami ; tu le lui demandes à lui.", ['Una miaka mingapi?', 'Ni faranga ngapi?', 'Nina miaka kumi.'], "« Una miaka mingapi ? » : tu as combien d'années ? « Ni faranga ngapi ? » demande un prix."),
    ],
    phrases: [
      p('Ni faranga elfu mbili na mia tano.', "C'est deux mille cinq cents francs."),
      p('Babu ana miaka makumi saba.', 'Grand-père a soixante-dix ans.'),
      p('Una dola makumi tano?', 'Tu as cinquante dollars ?'),
    ],
  },
  // l4 : Les tomates du marché Virunga (dialogue)
  {
    scene: {
      decor: 'marche', moment: 'matin', paysage: 'volcan',
      personnages: [
        mapendo('parle', 'droite', 'Nyanya ni bei gani?'),
        P('Mama Sifa', 'adulte', 'f', 'pagne', 'brun', 'foulard', 'assis', 'gauche', null, 'Haya, faranga mia munane.'),
      ],
      objets: ['tomate', 'bassine', 'oignon'],
      recit: "Dernier arrêt : Mama Sifa, assise derrière ses bassines de tomates rangées en petits tas de cinq.",
    },
    situations: [
      S("La vendeuse accepte enfin ton prix. Tu la remercies et tu annonces combien tu en prends.", ['Asante. Ninanunua nyanya kumi.', 'Punguza kidogo, mama.', 'Ni gali sana!'], "L'affaire est faite : tu remercies et tu achètes. Marchander encore serait de trop."),
      S("Le prix des tomates te paraît trop haut. Tu demandes une baisse.", ['Punguza kidogo, mama.', 'Karibu tena, mama!', 'Haya, mia saba.'], "« Punguza kidogo » : baisse un peu. C'est la phrase du marchandage."),
      S("Tu es la vendeuse. Une cliente vient de payer et s'en va.", ['Asante sana. Karibu tena!', 'Punguza kidogo!', 'Nyanya ni bei gani?'], "« Karibu tena ! » : reviens encore. C'est ainsi qu'on garde ses clientes."),
    ],
  },
];
