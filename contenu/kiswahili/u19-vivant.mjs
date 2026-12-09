// Unité 19, version 2. Le feuilleton : Ngoie, à Lubumbashi. Les grands
// nombres au tableau de Mwalimu Kasongo, les devoirs de calcul de son petit
// frère Mutombo, la monnaie à rendre dans la boutique de sa mère, Mama
// Mwamini, puis les comptes de Mzee Mwamba, le voisin.
import { P, E, S, L, p } from './h.mjs';

export const images = {};

const ngoie = (pose, regard, bulle, tenue = 'uniforme', tient = null) => P('Ngoie', 'ado', 'f', tenue, 'brun', 'nattes', pose, regard, tient, bulle);

export default [
  // l1 : Les grands nombres
  {
    scene: {
      decor: 'salle-de-classe', moment: 'matin', paysage: 'terre-rouge',
      personnages: [
        P('Mwalimu Kasongo', 'adulte', 'm', 'chemise', 'cacao', 'courts', 'montre', 'droite', 'craie', 'Laki moja ni nini?'),
        ngoie('salue', 'gauche', 'Ni elfu mia moja, mwalimu.'),
      ],
      objets: ['tableau-noir', 'craie'],
      recit: "Lundi matin, à Lubumbashi. En cours de calcul, Mwalimu Kasongo écrit au tableau des nombres de plus en plus longs, et Ngoie lève la main.",
      echange: [
        E('Mwalimu Kasongo', 'Laki moja ni nini?', "Qu'est-ce que laki moja ?"),
        E('Ngoie', 'Ni elfu mia moja, mwalimu.', "C'est cent mille, maître."),
        E('Mwalimu Kasongo', 'Sawa! Na milioni moja?', 'Exact ! Et un million ?'),
        E('Ngoie', 'Ni laki kumi!', "C'est dix laki !"),
      ],
    },
    situations: [
      S("Ton petit frère te demande comment on dit 100 000.", ['Laki moja.', 'Elfu moja.', 'Milioni moja.'], "Laki : cent mille. Elfu moja, c'est mille ; milioni moja, un million."),
      S("Un ami veut noter ton numéro de téléphone. Tu le lui écris sur un papier.", ['Andika nambari hii.', 'Hesabu kutoka moja hadi kumi.', 'Ninapenda hesabu.'], "Nambari : le numéro."),
      S("Ton ami propose de faire les devoirs ensemble après l'école. Tu es d'accord.", ['Sawa!', 'Mara tatu!', 'Sifuri!'], "Sawa : d'accord."),
    ],
    phrases: [
      p('Nimekuja mara tatu.', 'Je suis venu trois fois.'),
      p('Sifuri si kitu.', "Zéro, ce n'est rien."),
    ],
    plusLoin: [
      L('bilioni', 'milliard'),
      L('asilimia', 'pour cent, pourcentage'),
      L('tarakimu', 'chiffre'),
      L('namba', 'numéro, nombre'),
      L('kipimo', 'mesure'),
    ],
  },
  // l2 : Plus, moins, fois
  {
    scene: {
      decor: 'salon', moment: 'soir', paysage: 'terre-rouge',
      personnages: [
        P('Mutombo', 'enfant', 'm', 'uniforme', 'brun', 'ras', 'ecrit', 'droite', 'cahier', 'Ni sita!'),
        ngoie('parle', 'gauche', 'Jibu lako ni sahihi!', 'tshirt'),
      ],
      objets: ['cahier', 'lampe', 'stylo'],
      recit: "Le soir, sous la lampe du salon, Ngoie aide son petit frère Mutombo à faire ses devoirs de calcul.",
      echange: [
        E('Mutombo', 'Kumi toa nne ni ngapi?', 'Dix moins quatre, ça fait combien ?'),
        E('Ngoie', 'Hesabu kwa vidole.', 'Compte sur tes doigts.'),
        E('Mutombo', 'Ni sita!', 'Six !'),
        E('Ngoie', 'Jibu lako ni sahihi!', 'Ta réponse est juste !'),
      ],
    },
    situations: [
      S("Ton camarade a trouvé la bonne réponse. Tu le lui dis.", ['Jibu lako ni sahihi.', 'Una makosa mawili.', 'Swali hili ni gumu.'], "Sahihi : juste."),
      S("Tu ne comprends pas un exercice. Tu dis au maître qu'il est difficile.", ['Mwalimu, swali hili ni gumu.', 'Mwalimu, jibu langu ni sahihi.', 'Mwalimu, kumi toa nne ni sita.'], "Swali hili ni gumu : cette question est difficile."),
      S("Ton petit frère demande combien font dix moins quatre.", ['Kumi toa nne ni sita.', 'Kumi jumlisha nne ni kumi na nne.', 'Kumi gawanya kwa mbili ni tano.'], "Moins : toa. Jumlisha, c'est plus."),
    ],
    phrases: [
      p('Jibu ni sabini na mbili.', 'La réponse est soixante-douze.'),
      p('Maswali yote ni magumu.', 'Toutes les questions sont difficiles.'),
    ],
    plusLoin: [
      L('jedwali', 'tableau ; table de multiplication'),
      L('mazoezi', 'exercices, entraînement'),
      L('kuomba', 'demander (une faveur), prier'),
      L('alama', 'note, point'),
    ],
  },
  // l3 : Rendre la monnaie
  {
    scene: {
      decor: 'rue', moment: 'midi', paysage: 'terre-rouge',
      personnages: [
        P('Mama Mwamini', 'adulte', 'f', 'pagne', 'cacao', 'foulard', 'parle', 'droite', null, 'Chenji ni ngapi?'),
        ngoie('parle', 'gauche', 'Zimebaki elfu mbili.', 'tshirt', 'argent'),
      ],
      objets: ['boutique', 'sucre', 'argent'],
      recit: "Samedi midi. Ngoie aide sa mère, Mama Mwamini, dans leur petite boutique au coin de la rue. Une cliente achète du sucre et tend un billet de cinq mille.",
      echange: [
        E('Mama Mwamini', 'Bei ni elfu tatu, amenipa elfu tano.', "Le prix est de trois mille, elle m'a donné cinq mille."),
        E('Mama Mwamini', 'Chenji ni ngapi?', 'Combien de monnaie ?'),
        E('Ngoie', 'Zimebaki elfu mbili.', 'Il reste deux mille.'),
      ],
    },
    situations: [
      S("Le vendeur oublie de te rendre ta monnaie.", ['Nipe chenji yangu, tafadhali.', 'Chenji ni elfu mbili.', 'Ninataka elfu moja zaidi.'], "Nipe chenji yangu : donne-moi ma monnaie."),
      S("Après tes achats, ta mère demande combien il te reste. Il te reste trois mille.", ['Zimebaki elfu tatu.', 'Ninataka elfu tatu zaidi.', 'Nipe chenji yangu.'], "Zimebaki : il reste."),
      S("En classe, tu veux poser une question au maître.", ['Mwalimu, nina swali.', 'Mwalimu, nina jibu.', 'Mwalimu, nina makosa.'], "Nina swali : j'ai une question."),
    ],
    phrases: [
      p('Rudisha chenji yake.', 'Rends-lui sa monnaie.'),
    ],
  },
  // l4 : À la boutique (dialogue)
  {
    scene: {
      decor: 'rue', moment: 'midi', paysage: 'terre-rouge',
      personnages: [
        P('Mzee Mwamba', 'aine', 'm', 'chemise', 'ebene', 'gris', 'parle', 'droite', null, 'Jumla ni ngapi?'),
        ngoie('parle', 'gauche', 'Elfu saba na mia tano.', 'tshirt', 'huile'),
      ],
      objets: ['boutique', 'sucre', 'huile', 'argent'],
      recit: "Un peu plus tard. Mzee Mwamba, le voisin, entre dans la boutique en saluant, comme chaque samedi, et pose son panier sur le comptoir.",
    },
    situations: [
      S("À la boutique, tu veux savoir combien tu dois en tout.", ['Jumla ni ngapi?', 'Chenji ni ngapi?', 'Deni ni ngapi?'], "Jumla : le total."),
      S("Tu n'as pas assez d'argent aujourd'hui. Tu promets de payer demain.", ['Nitalipa kesho.', 'Utalipa kesho.', 'Nimelipa jana.'], "Nitalipa : je paierai. « Utalipa », ce serait l'autre qui paie."),
      S("Ton ami a payé tout ce qu'il te devait. Il demande s'il reste quelque chose. Il ne reste rien.", ['Hakuna deni.', 'Una deni kubwa.', 'Jumla ni elfu kumi.'], "Hakuna deni : il n'y a pas de dette."),
    ],
  },
];
