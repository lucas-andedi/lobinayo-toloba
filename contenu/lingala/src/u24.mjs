// Niveau 3, unité 24 : Les artisans (contrat §10).
// Feuilleton : à Mbandaka, pendant les vacances, Elikya passe ses journées chez son oncle, Noko Bofeko, menuisier ;
// elle rencontre le forgeron du quartier, regarde sa grand-mère tresser des paniers, l'accompagne au marché, puis fait réparer une chaise.
// Vocabulaire du programme national (livre de 3e année, « Misala mya maboko », « Litunga lya kekele ») :
// misala ya maboko, mokabinda, motuli, mosoni, mosali mbeki, kitunga (litunga), kekele, mabaya, wenge, esaleli, kotonga.
import { L, P, C, T, R } from './lib.mjs';

const tx = (texte) => ({ type: 'texte', texte });
const ast = (texte) => ({ type: 'astuce', texte });
const tab = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exs = (...l) => ({ type: 'exemples', exemples: l.map(([texte, fr, o]) => ({ texte, fr, ...(o ?? {}) })) });

export const fiches = [
  {
    id: 'g-metiers',
    titre: 'Celui qui fait : les noms de métier en mo-…-i',
    resume: "Prends un verbe, enlève ko-, mets mo- devant et change le -a final en -i : kotula, forger → motuli, le forgeron. Au pluriel, ba- : batuli.",
    blocs: [
      tx("Tu connais déjà beaucoup de noms de métiers sans le savoir : moteki, la vendeuse ; mosoni, le couturier ; molakisi, l'enseignant. Ils sont tous fabriqués de la même façon, à partir d'un verbe. C'est une des règles les plus utiles du lingala, parce qu'elle te permet de comprendre des mots que tu n'as jamais appris."),
      tab(['Le verbe', 'Celui qui le fait', 'Au pluriel'], [
        ['kosala, travailler', 'mosali, le travailleur', 'basali'],
        ['koteka, vendre', 'moteki, le vendeur', 'bateki'],
        ['kosona, coudre', 'mosoni, le couturier', 'basoni'],
        ['kotula, forger', 'motuli, le forgeron', 'batuli'],
        ['kotonga, bâtir', 'motongi, le maçon', 'batongi'],
        ['kolona, cultiver', 'moloni, le cultivateur', 'baloni'],
        ['kolakisa, enseigner', 'molakisi, l’enseignant', 'balakisi'],
        ['kosomba, acheter', 'mosombi, le client', 'basombi'],
      ]),
      tx("La recette : ko- s'en va, mo- arrive devant, et le -a de la fin devient -i. Au pluriel, mo- devient ba-, comme pour tous les noms de personnes. Si le métier a un complément, il suit simplement : mobomi mbisi, celui qui tue les poissons, le pêcheur ; mosali mbeki, celle qui fait les pots, la potière ; motongi bitunga, celle qui tresse les paniers."),
      tx("Le même jeu existe pour les choses, avec e- devant : de kosalela, se servir de, vient esaleli, ce qui sert à travailler, l'outil. Pluriel : bisaleli."),
      exs(
        ['Motuli azali kotula mopanga.', 'Le forgeron forge une machette.'],
        ['Motongi azali kotonga ndako.', 'Le maçon construit une maison.'],
        ['Koko azali motongi bitunga.', 'Grand-mère est vannière.'],
        ['Moloni asalelaka nkongo.', 'Le cultivateur se sert d’une houe.'],
      ),
      ast("Attention au piège : moloni est celui qui cultive, mais molona est la plante cultivée. Le -i final désigne la personne qui fait l'action."),
    ],
  },
];

export const images = {
  mokabinda: 'menuisier',
};

export const propres = ['Elikya', 'Bofeko', 'Lokondo', 'Bokanga', 'Mpia'];

export default {
  id: 'u24',
  titre: 'Les artisans',
  objectif: "Parler des artisans (menuisier, forgeron, potière, vannière, couturier), de leurs outils et de ce qu'ils fabriquent.",
  grammaire: ['g-metiers'],
  culture: {
    titre: 'Ce que fabriquent les mains',
    texte: "Dans toutes les villes du Congo, les artisans travaillent à ciel ouvert. Le long des avenues de Kinshasa ou de Mbandaka, les menuisiers alignent sur le trottoir les lits, les armoires et les chaises qu'ils viennent de finir, et l'odeur de la sciure se mêle à celle des beignets. Les bois durs de la forêt, comme le wengé, servent aux meubles qui durent toute une vie.\n\nLe forgeron, lui, donne une seconde vie au métal : avec de vieux morceaux de voitures et de camions, il fabrique des houes, des machettes, des couteaux, en tapant le fer rougi au feu de charbon. Dans les villages, ce sont souvent les femmes qui façonnent les pots en terre, où l'eau reste fraîche, et qui tressent les paniers et les nattes avec des lianes et des fibres de palmier. Le livre de lecture de 3e année appelle tout cela misala ya maboko, le travail des mains.",
  },
  lecons: [
    {
      id: 'u24-l1', titre: 'Le menuisier et le forgeron', type: 'vocabulaire',
      nouveaux: [
        L('mokabinda', 'mokabinda', 'menuisier', 'nom', { autresFr: ['charpentier'], pluriel: 'bakabinda', classe: '1/2 (mo-/ba-)', note: "Le mot du livre de lecture de 3e année ; on entend aussi kabinda, et le mot français menuisier.", aVerifier: true }),
        L('libaya', 'libaya', 'planche', 'nom', { pluriel: 'mabaya', classe: '5/6 (li-/ma-)', note: "Au pluriel, mabaya veut dire aussi le bois de construction : « kiti ya mabaya », une chaise en bois." }),
        L('malato', 'malato', 'marteau', 'nom', { pluriel: 'bamalato' }),
        L('monsete', 'monsete', 'clou', 'nom', { pluriel: 'minsete', classe: '3/4 (mo-/mi-)', aVerifier: true }),
        L('motuli', 'motuli', 'forgeron', 'nom', { pluriel: 'batuli', classe: '1/2 (mo-/ba-)' }),
        L('kotula', 'kotula', 'forger', 'verbe', { ex: ['Motuli atuli nkongo.', 'Le forgeron a forgé une houe.'] }),
        L('ebende', 'ebende', 'fer', 'nom', { autresFr: ['métal'], pluriel: 'bibende', classe: '7/8 (e-/bi-)' }),
      ],
      phrases: [
        P('Noko Bofeko azali mokabinda.', 'Oncle Bofeko est menuisier.'),
        P('Mokabinda asali kiti na mabaya.', 'Le menuisier a fabriqué une chaise en bois.'),
        P('Pesa ngai malato na minsete.', 'Passe-moi le marteau et les clous.'),
        P('Abeti monsete na malato.', 'Il a enfoncé le clou au marteau.'),
        P('Motuli azali kotula mopanga.', 'Le forgeron forge une machette.'),
        P('Motuli asalaka na ebende.', 'Le forgeron travaille le fer.'),
        P('Nkongo ya ebende ezali makasi.', 'La houe en fer est solide.'),
        P('Libaya oyo ezali molai mingi.', 'Cette planche est très longue.'),
        P('Moto ya motuli ezali makasi.', 'Le feu du forgeron est très fort.'),
        P('Mokabinda akati mabaya.', 'Le menuisier a coupé les planches.'),
      ],
      exercices: [],
    },
    {
      id: 'u24-l2', titre: 'Pots, paniers et nattes', type: 'vocabulaire',
      nouveaux: [
        L('mbeki', 'mbeki', 'pot en terre', 'nom', { autresFr: ['jarre', 'poterie'], pluriel: 'bambeki', classe: '9/10 (pluriel en ba-)', note: "Celle qui les fabrique est mosali mbeki, la potière, comme dans le livre de 3e année." }),
        L('kitunga', 'kitunga', 'panier', 'nom', { pluriel: 'bitunga', classe: '7/8 (ki-/bi-)', note: "Le livre de lecture de 3e année dit aussi litunga, pluriel matunga." }),
        L('litoko', 'litoko', 'natte', 'nom', { pluriel: 'matoko', classe: '5/6 (li-/ma-)' }),
        L('nsinga', 'nsinga', 'fil', 'nom', { autresFr: ['corde', 'ficelle', 'liane'], pluriel: 'bansinga', classe: '9/10 (pluriel en ba-)' }),
        L('kekele', 'kekele', 'liane à tresser', 'nom', { autresFr: ['rotin'], note: "La liane de la forêt dont on fait les paniers et les meubles légers. Le mot vient du livre de lecture de 3e année.", aVerifier: true }),
        L('ntonga', 'ntonga', 'aiguille', 'nom', { autresFr: ['piqûre'], pluriel: 'bantonga', classe: '9/10 (pluriel en ba-)', note: "L'aiguille du couturier, et aussi la piqûre du centre de santé (unité 27)." }),
        L('esaleli', 'esaleli', 'outil', 'nom', { autresFr: ['instrument'], pluriel: 'bisaleli', classe: '7/8 (e-/bi-)' }),
      ],
      phrases: [
        P('Mama Bokanga asalaka mbeki na mabele.', 'Maman Bokanga fabrique des pots en terre.'),
        P('Mbeki oyo ezali na mai ya malili.', "Dans ce pot, l'eau est fraîche."),
        P('Koko atongaka bitunga na kekele.', 'Grand-mère tresse des paniers en liane.'),
        P('Kitunga oyo ezali makasi.', 'Ce panier est solide.'),
        P('Tofandi na litoko.', 'Nous sommes assis sur la natte.'),
        P('Mosoni azali kotonga elamba na ntonga.', "Le couturier coud un habit à l'aiguille."),
        P('Pesa ngai nsinga mpe ntonga.', "Passe-moi le fil et l'aiguille."),
        P('Bisaleli ya mokabinda ezali ebele.', "Le menuisier a beaucoup d'outils."),
        P('Kitunga ya koko ezali ntalo te.', "Le panier de grand-mère n'est pas cher."),
        P('Mama asombi mbeki mibale na zando.', 'Maman a acheté deux pots au marché.'),
      ],
      exercices: [],
    },
    {
      id: 'u24-l3', titre: 'Qui fait quoi ?', type: 'grammaire', fiche: 'g-metiers',
      nouveaux: [
        L('motongi', 'motongi', 'maçon', 'nom', { autresFr: ['bâtisseur', 'constructeur'], pluriel: 'batongi', classe: '1/2 (mo-/ba-)', note: "De kotonga, bâtir. « Motongi bitunga » : celle qui tresse les paniers, la vannière." }),
        L('kosalela', 'kosalela', 'utiliser', 'verbe', { autresFr: ['se servir de', 'travailler pour'], ex: ['Motuli asalelaka malato.', 'Le forgeron se sert d’un marteau.'] }),
        L('mosala-ya-maboko', 'mosala ya maboko', 'artisanat', 'expression', { autresFr: ['travail manuel'], note: "Mot à mot « le travail des mains ». Le livre de 3e année l'écrit au pluriel : misala mya maboko." }),
      ],
      phrases: [
        P('Motongi azali kotonga ndako.', 'Le maçon construit une maison.'),
        P('Batongi bazali kosala mosala makasi.', 'Les maçons font un travail dur.'),
        P('Moteki ateki bitunga na zando.', 'La vendeuse vend des paniers au marché.'),
        P('Mosoni asalelaka ntonga mpe nsinga.', "Le couturier se sert d'une aiguille et de fil."),
        P('Nalingi mosala ya maboko.', "J'aime le travail manuel."),
        P('Moloni asalelaka nkongo.', "Le cultivateur se sert d'une houe."),
        P('Batuli ya mboka basalaka mipanga.', 'Les forgerons du village fabriquent des machettes.'),
        P('Mosombi azali koluka kitunga.', 'Le client cherche un panier.'),
      ],
      exercices: [
        C("Celui qui forge (kotula), c'est :", ['motuli', 'motula', 'batula'], 0, "Mo- devant, -i à la fin : motuli."),
        T('Mosoni azali ___ elamba.', 'Le couturier coud un habit.', ['kosona', 'kotula', 'kolona'], 0, "Mosoni vient de kosona, coudre."),
        C('Le pluriel de motongi (maçon) :', ['batongi', 'mitongi', 'motongi'], 0, "Les noms de personnes en mo- font leur pluriel en ba- : batongi."),
        C('De quel verbe vient molakisi (enseignant) ?', ['kolakisa, enseigner', 'kolala, dormir', 'kolanda, suivre'], 0, "Molakisi : celui qui enseigne, kolakisa."),
        T('Moteki ___ bitunga na zando.', 'La vendeuse vend des paniers au marché.', ['ateki', 'asombi', 'atongi'], 0, "Moteki vient de koteka, vendre : ateki, elle vend."),
        C('Comment appelle-t-on celui qui cultive (kolona) ?', ['moloni', 'molona', 'balona'], 0, "Moloni : le cultivateur. Attention, molona, c'est la plante !"),
        T('Motuli ___ malato.', "Le forgeron se sert d'un marteau.", ['asalelaka', 'asalaka', 'asombaka'], 0, "Kosalela : se servir de. Asalaka voudrait dire « il fabrique », asombaka « il achète »."),
        C('« Mosala ya maboko » veut dire :', ["le travail manuel, l'artisanat", 'le travail des champs', 'le travail de bureau'], 0, "Maboko : les mains (pluriel de loboko)."),
      ],
    },
    {
      id: 'u24-l4', titre: 'La chaise cassée', type: 'dialogue',
      nouveaux: [
        L('kobukana', 'kobukana', 'se casser', 'verbe', { autresFr: ['se briser', 'se rompre'], ex: ['Kiti ebukani.', 'La chaise est cassée.'] }),
        L('wenge', 'wenge', 'wengé', 'nom', { note: "Un grand arbre de la forêt, au bois brun très dur, qu'on aime pour les meubles. Le livre de 3e année : mokabinda asali kiti na mabaya ya wenge." }),
      ],
      phrases: [],
      dialogue: {
        contexte: "Fin d'après-midi, dans l'atelier de Noko Bofeko, au bord de l'avenue, à Mbandaka. Elikya arrive en courant, une chaise à la main.",
        personnes: { A: 'Elikya', B: 'Noko Bofeko' },
        repliques: [
          R('A', 'Noko, kiti ya mama ebukani!', 'Tonton, la chaise de maman est cassée !'),
          R('B', 'Ebukani ndenge nini?', 'Elle a cassé comment ?'),
          R('A', 'Leki na ngai abinaki likolo na yango.', 'Mon petit frère a dansé dessus.'),
          R('B', 'Bana! Memela ngai yango.', 'Ces enfants ! Apporte-la-moi.'),
          R('A', 'Okokoka kobongisa yango?', 'Tu pourras la réparer ?'),
          R('B', 'Ee. Nakotia libaya ya sika ya wenge.', 'Oui. Je vais mettre une planche neuve en wengé.'),
          R('A', 'Wenge ezali makasi?', 'Le wengé, c’est solide ?'),
          R('B', 'Makasi mingi! Ekobukana lisusu te.', 'Très dur ! Elle ne cassera plus.'),
          R('A', 'Matondi, noko! Nafuta boni?', 'Merci, tonton ! Je te dois combien ?'),
          R('B', 'Eloko te. Kasi kobina likolo na yango te!', 'Rien du tout. Mais on ne danse pas dessus !'),
        ],
      },
      exercices: [
        C("Qu'est-il arrivé à la chaise de maman ?", ['Elle est cassée', 'Elle est perdue', 'Elle a été vendue'], 0, "« Kiti ya mama ebukani » : la chaise de maman est cassée."),
        C('Qui a cassé la chaise ?', ["Le petit frère d'Elikya", 'Elikya', "L'oncle Bofeko"], 0, "« Leki na ngai abinaki likolo na yango » : il a dansé dessus."),
        C("Avec quel bois l'oncle va-t-il la réparer ?", ['Du wengé', 'Du bambou', 'Du fer'], 0, "« Libaya ya sika ya wenge » : une planche neuve en wengé."),
        C('Combien Elikya doit-elle payer ?', ['Rien', 'Mille francs', 'Cent francs'], 0, "« Eloko te » : rien du tout."),
      ],
    },
  ],
};
