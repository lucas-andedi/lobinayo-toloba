// Niveau 2, unité 19 : Compter et calculer (contrat §8).
// Feuilleton : à Masina, Joël aide son oncle, Noko Kabongo, à tenir sa petite boutique : compter la caisse, rendre la monnaie, noter les dettes.
import { L, P, C, T, R } from './lib.mjs';

const tx = (texte) => ({ type: 'texte', texte });
const ast = (texte) => ({ type: 'astuce', texte });
const tab = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exs = (...l) => ({ type: 'exemples', exemples: l.map(([texte, fr, o]) => ({ texte, fr, ...(o ?? {}) })) });

export const fiches = [
  {
    id: 'g-calcul',
    titre: 'Ajouter, enlever, multiplier, partager',
    resume: "Na pour ajouter, longola pour enlever (etikali : il reste), mbala pour multiplier, kokabola pour partager ; ya devant le nombre pour le rang.",
    blocs: [
      tx("À l'école, les calculs se font en français. Mais au marché, dans la boutique ou entre amis qui partagent une course de taxi, on calcule en lingala. Il suffit de quelques mots que tu connais déjà presque tous."),
      tab(['Opération', 'Lingala', 'Mot à mot'], [
        ['2 + 3 = 5', 'mibale na misato ezali mitano', 'deux et trois, c\'est cinq'],
        ['5 − 3 = 2', 'soki olongoli misato na mitano, etikali mibale', 'si tu enlèves trois de cinq, il reste deux'],
        ['3 × 2 = 6', 'misato mbala mibale ezali motoba', 'trois fois deux, c\'est six'],
        ['10 : 2 = 5', 'kabola zomi na bato mibale : moko na moko akozwa mitano', 'partage dix entre deux : chacun aura cinq'],
      ]),
      tx("Pour le reste d'une soustraction, retiens etikali, « il reste », de kotikala, rester : « etikali nkama mitano », il reste cinq cents. Pour un partage, moko na moko veut dire « chacun » : « moko na moko akozwa nkoto moko », chacun aura mille."),
      tx("Les grands nombres se construisent comme ceux que tu connais : nkoto zomi, dix mille ; nkoto nkama, cent mille ; et au-delà, milio, un million. Au marché, les prix se disent le plus souvent en français, « deux mille cinq cents », mais il faut comprendre les deux."),
      tx("Pour le rang, le petit ya, encore lui : ya liboso, le premier ; ya mibale, le deuxième ; ya misato, le troisième ; ya nsuka, le dernier. « Ndako ya misato », la troisième maison. Attention : premier se dit ya liboso, « de devant », et pas ya moko."),
      exs(
        ['Mibale na misato ezali mitano.', 'Deux plus trois font cinq.'],
        ['Soki olongoli misato na mitano, etikali mibale.', 'Si tu enlèves trois de cinq, il reste deux.'],
        ['Misato mbala mibale ezali motoba.', 'Trois fois deux font six.'],
        ['Moko na moko akozwa mitano.', 'Chacun recevra cinq.'],
        ['Ndako ya misato na loboko ya mobali.', 'La troisième maison à droite.'],
      ),
      ast("Mbala, tu le connais depuis l'unité 4 : « mbala misato », trois fois. Multiplier, c'est simplement dire combien de fois : misato mbala mibale, trois, deux fois."),
    ],
  },
];

export const images = {
  dolare: 'argent', mosolo: 'argent',
};

export const propres = ['Joël', 'Kabongo', 'Merdi', 'Pétronie'];

export default {
  id: 'u19',
  titre: 'Compter et calculer',
  objectif: "Compter jusqu'au million, additionner, soustraire, multiplier et partager, rendre la monnaie et parler de dettes.",
  grammaire: ['g-calcul'],
  culture: {
    titre: 'Deux monnaies dans la poche',
    texte: "À Kinshasa, on vit avec deux monnaies. Le franc congolais sert pour le pain, le taxi-bus, le crédit téléphonique ; le dollar américain pour les grosses sommes : le loyer, les frais scolaires, un téléphone neuf. Au coin des rues, des changeurs assis derrière des piles de billets de francs échangent les dollars toute la journée. Et un billet de dollar déchiré ou trop usé, personne n'en veut : le vendeur le retourne, le regarde à la lumière, et souvent le rend.\n\nPour mettre de l'argent de côté, beaucoup de mamans du marché font le likelemba : chaque semaine, chacune verse la même somme, et à tour de rôle, une des participantes reçoit tout l'argent d'un coup. Les petites boutiques de quartier, elles, tiennent un cahier des dettes, où le patron note ce que chaque voisin doit encore.",
  },
  lecons: [
    {
      id: 'u19-l1', titre: 'Les grands nombres', type: 'vocabulaire',
      nouveaux: [
        L('motango', 'motango', 'nombre', 'nom', { autresFr: ['montant', 'somme', 'compte'], pluriel: 'mitango', classe: '3/4 (mo-/mi-)', note: "Vient de kotanga, compter." }),
        L('milio', 'milio', 'million', 'nom', { pluriel: 'bamilio', classe: '9/10 (pluriel en ba-)', note: "Du français. « Milio moko » : un million.", aVerifier: true }),
        L('dolare', 'dolare', 'dollar', 'nom', { pluriel: 'badolare', classe: '9/10 (pluriel en ba-)', note: "Le dollar américain, qu'on utilise à Kinshasa à côté du franc congolais. On l'écrit aussi dollar.", aVerifier: true }),
        L('mosolo', 'mosolo', 'argent', 'nom', { autresFr: ['fortune', 'richesse'], pluriel: 'misolo', classe: '3/4 (mo-/mi-)', note: "Plus fort que mbongo : la fortune, les biens. « Mosolo ya kelasi » : les frais scolaires." }),
        L('kokokisa', 'kokokisa', 'compléter', 'verbe', { autresFr: ['réunir (une somme)', 'atteindre'], ex: ['Nakokokisa mbongo lobi.', 'Je réunirai la somme demain.'], note: "Faire que ça suffise : de kokoka, suffire." }),
        L('motuya', 'motuya', 'valeur', 'nom', { autresFr: ['prix', 'montant'], pluriel: 'mituya', classe: '3/4 (mo-/mi-)', ex: ['Motuya na yango ezali boni?', 'Ça vaut combien ?'] }),
        L('elongo', 'elongo', 'ensemble', 'adverbe', { autresFr: ['au total'], ex: ['Nyonso elongo ezali nkoto zomi.', 'En tout, ça fait dix mille.'] }),
        L('moko-moko', 'moko moko', 'un par un', 'expression', { autresFr: ['un à un', 'chacun son tour'], ex: ['Tanga yango moko moko.', 'Compte-les un par un.'] }),
      ],
      phrases: [
        P('Tanga mbongo moko moko.', "Compte l'argent billet par billet."),
        P('Motango ezali boni?', 'Le montant est de combien ?', { vfr: ['Ça fait combien en tout ?'] }),
        P('Nyonso elongo ezali nkoto zomi.', 'En tout, ça fait dix mille.'),
        P('Ezali dolare zomi.', 'Ça fait dix dollars.'),
        P('Tata azali na mosolo mingi.', 'Papa a beaucoup d’argent.', { vfr: ['Papa est riche.'] }),
        P('Nakokokisa mbongo lobi.', 'Je réunirai la somme demain.'),
      ],
      exercices: [],
    },
    {
      id: 'u19-l2', titre: 'Partager et rendre', type: 'vocabulaire',
      nouveaux: [
        L('kokabola', 'kokabola', 'partager', 'verbe', { autresFr: ['diviser', 'distribuer'], ex: ['Bokabola lipa.', 'Partagez le pain.'] }),
        L('kozongisa', 'kozongisa', 'rendre', 'verbe', { autresFr: ['rapporter', 'rembourser', 'rendre la monnaie'], ex: ['Zongisa ngai mbongo na ngai.', 'Rends-moi mon argent.'], note: "Mot à mot « faire revenir », de kozonga." }),
        L('litomba', 'litomba', 'bénéfice', 'nom', { autresFr: ['profit', 'avantage'], pluriel: 'matomba', classe: '5/6 (li-/ma-)' }),
        L('kobungisa', 'kobungisa', 'perdre', 'verbe', { autresFr: ['égarer', 'oublier'], ex: ['Nabungisi mbongo na ngai.', "J'ai perdu mon argent."], note: "Perdre quelque chose : de kobunga, se perdre." }),
        L('kobomba', 'kobomba', 'garder', 'verbe', { autresFr: ['mettre de côté', 'économiser', 'cacher'], ex: ['Nabombaka mbongo mpo na kelasi.', "Je mets de l'argent de côté pour l'école."] }),
        L('kokamata', 'kokamata', 'prendre', 'verbe', { autresFr: ['saisir', 'tenir'], ex: ['Kamata mbongo na yo.', 'Prends ton argent.'], note: "Très courant à Kinshasa, à côté de kozwa." }),
        L('kotikala', 'kotikala', 'rester', 'verbe', { autresFr: ['demeurer'], ex: ['Etikali nkama mitano.', 'Il reste cinq cents.'], note: "Tu le connais par « tikala malamu ». En calcul : « etikali », il reste." }),
      ],
      phrases: [
        P('Mibale na misato ezali mitano.', 'Deux plus trois font cinq.'),
        P('Bokabola lipa.', 'Partagez le pain.'),
        P('Zongisa ngai mbongo na ngai.', 'Rends-moi mon argent.'),
        P('Nabungisi mbongo na ngai.', "J'ai perdu mon argent."),
        P('Nabombaka mbongo mpo na kelasi.', "Je mets de l'argent de côté pour l'école."),
        P('Etikali nkama mitano.', 'Il reste cinq cents.'),
      ],
      exercices: [],
    },
    {
      id: 'u19-l3', titre: 'Le compte est bon', type: 'grammaire', fiche: 'g-calcul',
      nouveaux: [
        L('libunga', 'libunga', 'erreur', 'nom', { autresFr: ['faute', 'oubli'], pluriel: 'mabunga', classe: '5/6 (li-/ma-)', ex: ['Nasali libunga.', 'Je me suis trompé.'], note: "De kobunga, se tromper. « Kosala libunga » : faire une erreur." }),
        L('ya-liboso', 'ya liboso', 'premier', 'expression', { autresFr: ['première'], ex: ['Mwana ya liboso.', "L'aîné (le premier enfant)."] }),
        L('ya-nsuka', 'ya nsuka', 'dernier', 'expression', { autresFr: ['dernière'], ex: ['Ngai nazali ya nsuka.', 'Je suis le dernier.'] }),
      ],
      phrases: [
        P('Soki olongoli misato na mitano, etikali mibale.', 'Si tu enlèves trois de cinq, il reste deux.'),
        P('Misato mbala mibale ezali motoba.', 'Trois fois deux font six.'),
        P('Moko na moko akozwa mitano.', 'Chacun recevra cinq.'),
        P('Ndako ya misato na loboko ya mobali.', 'La troisième maison à droite.'),
        P('Osali libunga na motango.', 'Tu t’es trompé dans le calcul.'),
        P('Ngai nazali ya nsuka.', 'Je suis le dernier.', { vfr: ['Je suis la dernière.'] }),
        P('Zomi mbala zomi ezali nkama.', 'Dix fois dix font cent.'),
        P('Nkoto mibale na nkama mitano.', 'Deux mille cinq cents.'),
      ],
      exercices: [
        T('Mibale na misato ___ mitano.', 'Deux plus trois font cinq.', ['ezali', 'azali', 'nazali'], 0, "Un nombre est une chose : e-. Ezali : c'est, ça fait."),
        C("« Misato mbala minei », c'est :", ['3 × 4', '3 + 4', '4 − 3'], 0, "Mbala : fois. Trois, quatre fois : douze."),
        T('Soki olongoli mibale na mitano, ___ misato.', 'Si tu enlèves deux de cinq, il reste trois.', ['etikali', 'ebakisi', 'ekabwani'], 0, "Etikali : il reste, de kotikala."),
        C('Comment dit-on « le troisième » ?', ['ya misato', 'misato', 'mbala misato'], 0, "Ya devant le nombre en fait un rang. Mbala misato, c'est « trois fois »."),
        C("« Moko na moko akozwa mitano » veut dire :", ['Chacun recevra cinq', 'Une seule personne recevra cinq', 'Cinq personnes recevront un'], 0, "Moko na moko : chacun."),
        T('Ozali mwana ya ___?', 'Tu es le premier enfant ?', ['liboso', 'moko', 'nsuka'], 0, "Premier se dit ya liboso. Ya nsuka, c'est le dernier."),
        C("Que veut dire « ya nsuka » ?", ['le dernier', 'le premier', 'celui du milieu'], 0, "Nsuka : la fin. Ya nsuka : celui de la fin, le dernier."),
        T('Zomi mbala zomi ezali ___.', 'Dix fois dix font cent.', ['nkama', 'nkoto', 'ntuku'], 0, "Cent : nkama. Nkoto, c'est mille, et ntuku, une dizaine."),
      ],
    },
    {
      id: 'u19-l4', titre: 'Le cahier des dettes', type: 'dialogue',
      nouveaux: [
        L('nyongo', 'nyongo', 'dette', 'nom', { autresFr: ['crédit'], pluriel: 'banyongo', classe: '9/10 (pluriel en ba-)', note: "« Kozala na nyongo » : avoir une dette, devoir de l'argent." }),
        L('kodefa', 'kodefa', 'emprunter', 'verbe', { ex: ['Nadefi mbongo epai ya noko.', "J'ai emprunté de l'argent à mon oncle."] }),
        L('kodefisa', 'kodefisa', 'prêter', 'verbe', { autresFr: ['faire crédit'], ex: ['Defisa ngai nkoto moko.', 'Prête-moi mille francs.'], note: "Mot à mot « faire emprunter », de kodefa." }),
      ],
      phrases: [],
      dialogue: {
        contexte: "Samedi soir, dans la petite boutique de Noko Kabongo, à Masina. L'oncle est sorti ; Joël tient seul le comptoir quand arrive Mama Pétronie, une voisine.",
        personnes: { A: 'Joël', B: 'Mama Pétronie' },
        repliques: [
          R('B', 'Joël, pesa ngai lipa misato mpe mafuta.', "Joël, donne-moi trois pains et de l'huile."),
          R('A', 'Nkoto mibale na nkama motoba, mama.', 'Deux mille six cents, madame.'),
          R('B', 'Nazali na nkoto mibale kaka. Defisa ngai nkama motoba.', "Je n'ai que deux mille. Fais-moi crédit de six cents."),
          R('A', 'Noko alingi nyongo te…', "Mon oncle n'aime pas les dettes…"),
          R('B', 'Nakozongisa yango lobi, solo!', 'Je les rendrai demain, promis !'),
          R('A', 'Malamu. Nakokoma nyongo na kaye.', "D'accord. J'écris la dette dans le cahier."),
          R('B', 'Matondi. Tala mbongo.', "Merci. Voici l'argent."),
          R('A', 'Mama, opesi ngai nkoto misato! Nyongo ezali te.', "Madame, vous m'avez donné trois mille ! Il n'y a pas de dette."),
          R('B', 'Solo? Nasali libunga!', 'C’est vrai ? Je me suis trompée !'),
          R('A', 'Nazongisi yo nkama minei. Matondi, mama!', 'Je vous rends quatre cents. Merci, madame !'),
        ],
      },
      exercices: [
        C("Qu'achète Mama Pétronie ?", ["Du pain et de l'huile", 'Du riz et du sel', 'Du poisson'], 0, "« Lipa misato mpe mafuta » : trois pains et de l'huile."),
        C('Combien coûtent ses achats ?', ['Deux mille six cents francs', 'Deux mille francs', 'Trois mille francs'], 0, "« Nkoto mibale na nkama motoba »."),
        C("Pourquoi n'y a-t-il finalement pas de dette ?", ['Elle a donné trois mille francs sans s’en rendre compte', 'Joël lui fait cadeau', 'Le prix a baissé'], 0, "« Opesi ngai nkoto misato ! » : vous m'avez donné trois mille."),
        C('Combien Joël lui rend-il ?', ['Quatre cents francs', 'Mille francs', 'Six cents francs'], 0, "Trois mille moins deux mille six cents : « nkama minei », quatre cents."),
      ],
    },
  ],
};
