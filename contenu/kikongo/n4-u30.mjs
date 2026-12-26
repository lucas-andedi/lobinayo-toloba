import { m, p, ch, tr, r, sc, si, pl, lv, unite, P, T, A, TAB, EX } from './n2-aides.mjs';

// ── U30, Kinshasa (Ngaba) : la fin du mois chez Tata Lutumba et Mama Ndamba ──
const LUTUMBA = P('Tata Lutumba', 'adulte', 'm', 'chemise', 'ebene', 'ras');
const NDAMBA = P('Mama Ndamba', 'adulte', 'f', 'pagne', 'brun', 'foulard');
const KILEMBE = P('Kilembe', 'ado', 'f', 'tshirt', 'cannelle', 'nattes');
const KISIMBA = P('Mama Kisimba', 'adulte', 'f', 'robe', 'cacao', 'chignon');

export const u30 = unite({
  id: 'u30',
  titre: "L'argent du ménage",
  objectif: "Parler du salaire et des dépenses, distinguer ce dont on a besoin de ce qu'on veut, mettre de l'argent de côté, emprunter, prêter et acheter à crédit.",
  grammaire: ['g-besoin'],
  culture: {
    titre: 'À Kinshasa, le budget se fait à la table du salon',
    texte:
      "Dans beaucoup de foyers de Kinshasa, la paie arrive en fin de mois, quand elle arrive à l'heure. Ce jour-là, on s'assoit au salon avec un cahier : le loyer, l'école des enfants, le sac de riz, le charbon, l'électricité, le transport. Ce qui reste est souvent mince. Les dollars et les francs congolais circulent ensemble, et il faut toujours savoir combien vaut le dollar au marché de change du coin.\n\n" +
      "Pour mettre de côté, peu de familles passent par la banque. On préfère la tontine, le likelemba, où chaque membre verse la même somme et reçoit à son tour le gros paquet. Et chez le boutiquier du quartier, on achète souvent à crédit : il note le nom et la somme dans un cahier, et l'on rembourse à la paie. Ce cahier-là, tout le monde le connaît, et personne n'aime y voir son nom trop longtemps."
  }
}, [
  // ═══════════ L1 : la paie ═══════════
  lv('u30-l1', 'La fin du mois', 'vocabulaire', [
    m('lufutu', 'lufutu', 'salaire', 'nom', { autres: ['paie'], note: "De kufuta, payer. Beaucoup disent aussi « salaire » en français.", av: true }),
    m('nsatu', 'nsatu', 'besoin', 'nom', { pl: 'bansatu', cl: '1a/2 (Ø/ba-)', note: "Kele na nsatu ya… : avoir besoin de… Bansatu ya dibuta : les besoins de la famille." }),
    m('mvwama', 'mvwama', 'riche', 'nom', { autres: ['personne riche'], pl: 'bamvwama', cl: '1a/2 (Ø/ba-)', note: "Muntu ya mvwama, ou simplement mvwama : un riche." }),
    m('povre', 'povre', 'pauvre', 'nom', { autres: ['personne pauvre'], pl: 'bapovre', cl: '1a/2 (Ø/ba-)', note: "Du français. Bapovre : les pauvres." }),
    m('kimvwama', 'kimvwama', 'richesse', 'nom', { autres: ['trésor', 'fortune'], note: "Ce qu'on a de précieux. Dibuta kele kimvwama : la famille est une richesse." }),
    m('mpaku', 'mpaku', 'taxe', 'nom', { autres: ['impôt'], pl: 'bampaku', cl: '1a/2 (Ø/ba-)', note: "Kufuta mpaku : payer la taxe, l'impôt." })
  ], {
    phrases: [
      p('Tata me baka lufutu na yandi.', 'Papa a touché son salaire.', { av: true }),
      p('Lufutu ya ngonda yai kele fioti.', 'Le salaire de ce mois est petit.', { av: true }),
      p('Dibuta kele na bansatu mingi.', 'La famille a beaucoup de besoins.'),
      p('Beto kele na nsatu ya loso.', 'Nous avons besoin de riz.'),
      p('Beto kele bamvwama ve.', 'Nous ne sommes pas riches.'),
      p('Beto kele bapovre ve mpi.', 'Nous ne sommes pas pauvres non plus.', { av: true }),
      p('Tata fwete futa mpaku ya kisalu.', 'Papa doit payer la taxe de son commerce.', { vf: ['Papa doit payer la taxe du travail.'] }),
      p('Bana kele kimvwama ya dibuta.', 'Les enfants sont la richesse de la famille.'),
      p('Mbongo me konda na nsuka ya ngonda.', "L'argent manque à la fin du mois."),
      p('Mvwama mpi ke tanga mbongo na yandi.', 'Même le riche compte son argent.', { av: true })
    ],
    scene: sc('salon', 'soir', 'immeubles',
      [LUTUMBA('assis', 'droite', 'argent', 'Lufutu me kuma.'), NDAMBA('ecrit', 'gauche', null, 'Beto kele na nsatu ya loso.'), KILEMBE('ecoute', 'gauche')],
      ['cahier', 'table'],
      "Le 30 du mois, huit heures du soir, à Ngaba. Tata Lutumba pose sur la table l'enveloppe de sa paie. Mama Ndamba ouvre le vieux cahier à carreaux où elle note tout ; Kilembe, quinze ans, fait semblant de lire à côté.",
      [
        r('Tata Lutumba', 'Lufutu me kuma. Tanga yo, mama.', 'La paie est arrivée. Compte-la, maman.', { av: true }),
        r('Mama Ndamba', 'Ntete, beto kele na nsatu ya loso mpi makala.', "D'abord, il nous faut du riz et du charbon."),
        r('Kilembe', 'Mpi mono? Mono kele na nsatu ya sapatu!', 'Et moi ? J’ai besoin de chaussures !')
      ]),
    situations: [
      si("Ta mère prépare la liste du marché et demande ce qui manque à la cuisine. Il n'y a plus d'huile.", ['Beto kele na nsatu ya mafuta.', 'Beto kele bamvwama.', 'Beto me futa mpaku.'], 0, "Kele na nsatu ya… : avoir besoin de…"),
      si("Ton petit frère croit que votre voisin au gros 4x4 est un ministre. Tu dis simplement que c'est un riche.", ['Yandi kele mvwama.', 'Yandi kele povre.', 'Yandi kele mpaku.'], 0, "Mvwama : un riche. Povre, c'est le contraire, et mpaku, la taxe !"),
      si("Ton oncle demande si ton père a déjà été payé ce mois-ci. Oui, hier.", ['Ee, yandi bakaka lufutu mazono.', 'Ee, yandi futaka mpaku mazono.', 'Ve, yandi kele mvwama.'], 0, "Kubaka lufutu : toucher son salaire. Payer la taxe, c'est l'inverse : l'argent sort.", { av: true }),
      si("Au marché, l'agent de la commune réclame à la vendeuse ce qu'elle doit pour sa place.", ['Futa mpaku na nge, mama.', 'Futa lufutu na nge, mama.', 'Nge kele povre, mama.'], 0, "Mpaku : la taxe que l'on paie. Le lufutu, on le reçoit.")
    ],
    plusLoin: [
      pl('bansatu ya dibuta', 'les besoins de la famille'),
      pl('mbongo mingi', 'beaucoup d’argent'),
      pl('dolare', 'le dollar', { av: true }),
      pl('busukami', 'la pauvreté (kikongo du Kongo-Central)', { av: true }),
      pl('kufuta mfuka', 'rembourser une dette')
    ]
  }),

  // ═══════════ L2 : mettre de côté ═══════════
  lv('u30-l2', 'Mettre de côté', 'vocabulaire', [
    m('kulunda-mbongo', 'kulunda mbongo', 'économiser', 'expression', { autres: ["mettre de l'argent de côté", 'épargner'], note: "Mot à mot « garder l'argent ». Kulunda, c'est garder, protéger.", av: true }),
    m('kubebisa-mbongo', 'kubebisa mbongo', 'gaspiller', 'expression', { autres: ["gaspiller l'argent", 'dépenser pour rien'], note: "Mot à mot « abîmer l'argent ».", av: true }),
    m('banke', 'banke', 'banque', 'nom', { pl: 'babanke', cl: '1a/2 (Ø/ba-)', note: "Du français. Kutula mbongo na banke : mettre de l'argent à la banque." }),
    m('kusumba-na-mfuka', 'kusumba na mfuka', 'acheter à crédit', 'expression', { note: "Mot à mot « acheter avec une dette ». Chez le boutiquier, on paie à la fin du mois.", av: true }),
    m('ya-ntalu', 'ya ntalu', 'cher', 'expression', { autres: ['précieux', 'de valeur'], note: "Mot à mot « de prix ». Sapatu ya ntalu : des chaussures chères." }),
    m('nzengolo', 'nzengolo', 'décision', 'nom', { autres: ['choix'], pl: 'banzengolo', cl: '1a/2 (Ø/ba-)', note: "Kubaka nzengolo : prendre une décision." })
  ], {
    phrases: [
      p('Mama ke lunda mbongo konso ngonda.', 'Maman met de l’argent de côté chaque mois.', { av: true }),
      p('Bebisa mbongo na nge ve.', 'Ne gaspille pas ton argent.', { av: true }),
      p('Tata ke tula mbongo na banke.', "Papa met de l'argent à la banque."),
      p('Beto ke sumba na mfuka na magazini.', 'Nous achetons à crédit à la boutique.', { av: true }),
      p('Sapatu yai kele ya ntalu mingi.', 'Ces chaussures sont très chères.'),
      p('Beto fwete baka nzengolo bubu.', "Nous devons prendre une décision aujourd'hui."),
      p('Likelemba ke sadisa beto kulunda mbongo.', 'La tontine nous aide à économiser.', { av: true }),
      p('Mfuka ya magazini kele nene.', 'La dette à la boutique est grosse.'),
      p('Nzengolo yai kele ya mbote.', 'Cette décision est bonne.'),
      p('Kana nge ke lunda mbongo, nge ta sumba.', 'Si tu économises, tu pourras acheter.', { av: true })
    ],
    scene: sc('rue', 'matin', 'immeubles',
      [NDAMBA('parle', 'droite', null, 'Mfuka ya magazini kele nene.'), KISIMBA('ecoute', 'gauche', null, 'Lunda mbongo na likelemba!')],
      ['boutique', 'argent'],
      "Dimanche matin, devant la boutique du quartier. Mama Ndamba vient de rembourser le cahier de crédit ; il ne lui reste presque rien. Sa voisine Mama Kisimba, qui tient la caisse de la tontine du marché, a une idée.",
      [
        r('Mama Ndamba', 'Mfuka ya magazini kele nene. Mbongo me mana.', "La dette à la boutique est grosse. L'argent est fini."),
        r('Mama Kisimba', 'Kota na likelemba. Lunda mbongo na likelemba!', "Entre dans la tontine. Économise avec la tontine !", { av: true }),
        r('Mama Ndamba', 'Mbote. Mono ta baka nzengolo ti tata.', 'Bien. Je vais prendre la décision avec mon mari.')
      ]),
    situations: [
      si("Ton cousin dépense tout son argent en jeux sur son téléphone. Tu lui donnes un conseil.", ['Bebisa mbongo na nge ve, lunda yo.', 'Bebisa mbongo na nge mingi.', 'Sumba na mfuka konso kilumbu.'], 0, "Kubebisa mbongo : gaspiller. Kulunda : garder, mettre de côté.", { av: true }),
      si("Au marché, la vendeuse annonce un prix énorme pour un pagne. Tu le fais remarquer à ta mère.", ['Lele yai kele ya ntalu mingi.', 'Lele yai kele ya mpamba.', 'Lele yai kele nzengolo.'], 0, "Ya ntalu : cher, de prix. Ya mpamba voudrait dire gratuit."),
      si("Ton père n'a pas encore été payé, mais il faut du sucre. Ta mère dit qu'elle va le prendre à crédit chez le boutiquier.", ['Mono ta sumba yo na mfuka.', 'Mono ta tula yo na banke.', 'Mono ta lunda yo.'], 0, "Kusumba na mfuka : acheter à crédit, payer plus tard.", { av: true }),
      si("Ta famille hésite depuis une semaine : déménager ou rester. Ta tante dit qu'il faut trancher.", ['Beno fwete baka nzengolo.', 'Beno fwete futa mpaku.', 'Beno fwete bebisa mbongo.'], 0, "Kubaka nzengolo : prendre une décision.")
    ],
    plusLoin: [
      pl('kutula mbongo na banke', "placer de l'argent à la banque"),
      pl('kumanisa mbongo', 'dépenser tout son argent'),
      pl('ya mpamba', 'gratuit, pour rien (déjà vu)'),
      pl('kudefisa', 'prêter (déjà vu)'),
      pl('kubaka nzengolo', 'prendre une décision')
    ]
  }),

  // ═══════════ L3 : grammaire, j'ai besoin de… ═══════════
  lv('u30-l3', "J'ai besoin de…", 'grammaire', [
    m('kuzanga', 'kuzanga', 'manquer de', 'verbe', { autres: ['ne pas avoir', 'être privé de'], note: "C'est la personne qui « manque » : mono me zanga mbongo, je n'ai plus d'argent. Avec kukonda, c'est la chose qui manque : mbongo me konda." })
  ], {
    fiche: 'g-besoin',
    phrases: [
      p('Mono kele na nsatu ya sapatu.', "J'ai besoin de chaussures."),
      p('Beto kele na nsatu ya kusumba makala.', "Nous avons besoin d'acheter du charbon."),
      p('Telefone ya mpa kele nsatu ve.', "Un nouveau téléphone n'est pas un besoin.", { av: true }),
      p('Mama me zanga mbongo.', "Maman n'a plus d'argent."),
      p('Mbongo me konda sambu na sapatu.', "Il manque de l'argent pour les chaussures."),
      p('Nge kele na nsatu ya inki?', 'De quoi as-tu besoin ?'),
      p('Madia kele mfunu kuluta sapatu.', 'La nourriture est plus importante que les chaussures.', { av: true }),
      p('Beto me zanga ata kima ve.', 'Nous ne manquons de rien.', { av: true })
    ],
    exercices: [
      tr('Mono kele na nsatu ___ sapatu.', "J'ai besoin de chaussures.", ['ya', 'na', 'ti'], 0, "Kele na nsatu ya + la chose : avoir besoin de."),
      ch("Comment dis-tu « nous avons besoin d'acheter du charbon » ?", ['Beto kele na nsatu ya kusumba makala.', 'Beto kele na nsatu ya sumba makala.', 'Beto kele nsatu kusumba makala.'], 0, "Après nsatu ya, le verbe garde ku- : nsatu ya kusumba."),
      ch('« Mama me zanga mbongo » veut dire…', ["Maman n'a plus d'argent.", "Maman a gaspillé l'argent.", "Maman a trouvé de l'argent."], 0, "Kuzanga : manquer de. C'est maman qui manque d'argent."),
      tr('Mbongo me ___ sambu na sapatu.', "Il manque de l'argent pour les chaussures.", ['konda', 'zanga', 'lunda'], 0, "Avec kukonda, c'est la chose qui manque : mbongo me konda. Avec kuzanga, c'est la personne : mono me zanga mbongo."),
      ch('Pour demander « de quoi as-tu besoin ? », tu dis…', ['Nge kele na nsatu ya inki?', 'Inki kele na nsatu ya nge?', 'Nge ke zola nsatu?'], 0, "Le mot interrogatif reste à la place de la réponse : nsatu ya inki ?"),
      ch('Quelle phrase parle d’un désir, pas d’un besoin ?', ['Mono ke zola telefone ya mpa.', 'Mono kele na nsatu ya madia.', 'Mono kele na nsatu ya nkisi.'], 0, "Kuzola : vouloir, désirer. Nsatu : ce dont on ne peut pas se passer."),
      tr('Beto me zanga ata kima ___.', 'Nous ne manquons de rien.', ['ve', 'mingi', 'kaka'], 0, "Ata kima… ve : rien du tout. Le ve se met à la fin.", { av: true })
    ],
    scene: sc('salon', 'soir', 'immeubles',
      [NDAMBA('montre', 'droite', 'cahier', 'Nsatu to luzolo?'), KILEMBE('assis', 'gauche', null, 'Mono kele na nsatu ya sapatu.')],
      ['cahier'],
      "Le cahier ouvert sur la table, Mama Ndamba a tracé deux colonnes : à gauche ce dont la famille a besoin, à droite ce qu'elle voudrait. Elle tend le stylo à Kilembe.",
      [
        r('Mama Ndamba', 'Kilembe, nsatu to luzolo? Tala malembe.', 'Kilembe, besoin ou envie ? Réfléchis bien.', { av: true }),
        r('Kilembe', 'Mono kele na nsatu ya sapatu. Sapatu na mono me pasuka.', "J'ai besoin de chaussures. Les miennes sont déchirées.", { av: true }),
        r('Mama Ndamba', 'Mbote. Kansi telefone ya mpa kele nsatu ve.', "D'accord. Mais un nouveau téléphone, ce n'est pas un besoin.", { av: true })
      ]),
    situations: [
      si("Le pharmacien demande ce qu'il te faut. Tu as besoin d'un médicament pour la toux.", ['Mono kele na nsatu ya nkisi ya kukosola.', 'Mono ke zola kukosola.', 'Mono me zanga kukosola.'], 0, "Kele na nsatu ya + la chose. Les deux autres phrases disent que tu veux tousser !", { av: true }),
      si("Ton ami veut aller au cinéma, mais tu n'as plus un franc.", ['Mono me zanga mbongo.', 'Mono kele mvwama.', 'Mono ke lunda mbongo na banke.'], 0, "Kuzanga : manquer de. Mono me zanga mbongo : je n'ai plus d'argent."),
      si("Ta grand-mère demande si votre famille a ce qu'il faut. Tout va bien.", ['Beto me zanga ata kima ve, nkaka.', 'Beto kele na nsatu ya kima yonso, nkaka.', 'Mbongo me konda, nkaka.'], 0, "Ata kima ve : rien. On ne manque de rien.", { av: true })
    ]
  }),

  // ═══════════ L4 : dialogue, les chaussures de Kilembe ═══════════
  lv('u30-l4', 'Les chaussures de Kilembe', 'dialogue', [
    m('ngonda-ke-landa', 'ngonda ke landa', 'le mois prochain', 'expression', { note: "Mot à mot « le mois (qui) suit ». Mposo ke landa : la semaine prochaine.", av: true })
  ], {
    phrases: [],
    dialogue: {
      contexte: "Samedi, au marché Gambela. Kilembe a repéré des baskets blanches. Son père l'accompagne, la paie déjà bien entamée dans la poche.",
      personnes: { A: 'Kilembe', B: 'Tata Lutumba' },
      repliques: [
        r('A', 'Tata, tala sapatu yai! Yo kele kitoko mingi.', 'Papa, regarde ces chaussures ! Elles sont trop belles.'),
        r('B', 'Ntalu ikwa?', 'Combien ?'),
        r('A', 'Mafunda makumi zole.', 'Vingt mille francs.'),
        r('B', 'Yo kele ya ntalu mingi. Mono kele ti mafunda kumi kaka.', "C'est très cher. Je n'ai que dix mille."),
        r('A', 'Beto lenda sumba yo na mfuka?', 'On peut les acheter à crédit ?', { av: true }),
        r('B', 'Ve. Mfuka ya magazini kele diaka nene.', "Non. La dette à la boutique est encore grosse."),
        r('A', 'Ebuna inki beto ta sala?', 'Alors qu’est-ce qu’on va faire ?'),
        r('B', 'Sumba sapatu yai ya mafunda kumi. Yo mpi kele kitoko.', "Achète celles-ci à dix mille. Elles sont belles aussi."),
        r('A', 'Mbote… Mpi ngonda ke landa?', "D'accord… Et le mois prochain ?", { av: true }),
        r('B', 'Ngonda ke landa, kana nge ke lunda mbongo na nge, beto ta tala.', 'Le mois prochain, si tu mets ton argent de côté, on verra.', { av: true })
      ]
    },
    exercices: [
      ch('Combien coûtent les chaussures que Kilembe veut ?', ['Vingt mille francs', 'Dix mille francs', 'Deux mille francs'], 0, "« Mafunda makumi zole » : vingt mille."),
      ch('Combien le père a-t-il sur lui ?', ['Dix mille francs', 'Vingt mille francs', 'Rien du tout'], 0, "« Mono kele ti mafunda kumi kaka. »"),
      ch('Pourquoi refuse-t-il le crédit ?', ['La dette à la boutique est encore grosse.', "Le vendeur n'accepte pas.", 'Kilembe a déjà des chaussures.'], 0, "« Mfuka ya magazini kele diaka nene. »"),
      ch('Que doit faire Kilembe pour le mois prochain ?', ['Mettre son argent de côté', 'Travailler au marché', 'Demander à sa mère'], 0, "« Kana nge ke lunda mbongo na nge, beto ta tala. »")
    ],
    scene: sc('marche', 'midi', 'immeubles',
      [KILEMBE('montre', 'droite', 'chaussures', 'Tala sapatu yai!'), LUTUMBA('parle', 'gauche', null, 'Ntalu ikwa?')],
      ['chaussures', 'argent'],
      "Midi au marché Gambela, dans l'allée des chaussures. Les vendeurs crient leurs prix sous les parasols. Kilembe s'est arrêtée net devant une paire de baskets blanches accrochées à un fil."),
    situations: [
      si("Le vendeur te fait un prix trop élevé. Tu le lui dis poliment.", ['Tata, yo kele ya ntalu mingi.', 'Tata, yo kele ya mpamba.', 'Tata, mono me zanga ata kima ve.'], 0, "Ya ntalu mingi : très cher. Ensuite on peut marchander."),
      si("Ton ami veut un ballon mais n'a pas assez. Tu lui conseilles d'attendre le mois prochain.", ['Vingila ngonda ke landa.', 'Sumba yo bubu na mfuka.', 'Bebisa mbongo na nge.'], 0, "Ngonda ke landa : le mois prochain. Attendre et économiser, plutôt que s'endetter.", { av: true }),
      si("Ton père demande combien il te reste sur ton argent de poche. Il te reste juste mille francs.", ['Mono kele ti funda mosi kaka.', 'Mono kele ti mafunda makumi zole.', 'Mono me lunda mafunda kumi.'], 0, "Kaka : seulement. Funda mosi : mille.")
    ]
  })
], {
  images: {},
  noms: ['lutumba', 'ndamba', 'kilembe', 'kisimba', 'ngaba', 'gambela'],
  fiche: {
    id: 'g-besoin',
    titre: "J'ai besoin de…, il me manque… : nsatu, kuzanga et kukonda",
    resume: "Kele na nsatu ya + nom ou verbe en ku- : avoir besoin de ; kuzanga : manquer de (la personne est le sujet) ; kukonda : manquer (la chose est le sujet) ; kuzola : vouloir, ce qui n'est pas toujours un besoin.",
    blocs: [
      T("Faire un budget, c'est trier : ce dont on a besoin, ce qu'on veut, ce qui manque. Le kikongo ya leta a un mot pour le besoin : nsatu. On dit kele na nsatu ya…, mot à mot « être avec le besoin de… ». Après ya, on peut mettre une chose ou un verbe qui garde son ku- : beto kele na nsatu ya loso, nous avons besoin de riz ; beto kele na nsatu ya kusumba makala, nous avons besoin d'acheter du charbon."),
      TAB(['Pour dire…', 'Kikongo', 'Exemple'], [
        ['avoir besoin de', 'kele na nsatu ya …', 'Mono kele na nsatu ya sapatu.'],
        ['vouloir', 'kuzola', 'Mono ke zola telefone ya mpa.'],
        ['manquer de (la personne)', 'kuzanga', 'Mama me zanga mbongo.'],
        ['manquer (la chose)', 'kukonda', 'Mbongo me konda.'],
        ['ne manquer de rien', 'kuzanga ata kima ve', 'Beto me zanga ata kima ve.']
      ]),
      T("Kuzanga et kukonda disent la même idée, mais à l'envers. Avec kuzanga, celui qui n'a pas est le sujet : mono me zanga mbongo (je n'ai plus d'argent). Avec kukonda, c'est la chose : mbongo me konda (l'argent manque). Les deux s'emploient surtout avec me : la chose est déjà finie."),
      T("Pour demander : nge kele na nsatu ya inki ?, de quoi as-tu besoin ? Le mot inki prend la place de la réponse, comme toujours."),
      EX(
        ['Beto kele na nsatu ya kusumba makala.', "Nous avons besoin d'acheter du charbon."],
        ['Mama me zanga mbongo.', "Maman n'a plus d'argent."],
        ['Mbongo me konda sambu na sapatu.', "Il manque de l'argent pour les chaussures."],
        ['Nge kele na nsatu ya inki?', 'De quoi as-tu besoin ?']
      ),
      A("Un test simple avant d'acheter : peux-tu dire « mono kele na nsatu ya… » sans mentir ? Si tu ne peux dire que « mono ke zola… », c'est une envie. Elle peut attendre ngonda ke landa, le mois prochain.")
    ]
  }
});
