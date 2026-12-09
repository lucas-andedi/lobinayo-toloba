import { m, p, ch, tr, r, sc, si, pl, lv, unite, P, T, A, TAB, EX } from './n2-aides.mjs';

// ── U12, Mbanza-Ngungu : Mavinga et Nsakala s'habillent pour un mariage ──
const MAVINGA = P('Mavinga', 'ado', 'f', 'robe', 'miel', 'nattes');
const NSAKALA = P('Nsakala', 'ado', 'm', 'tshirt', 'brun', 'courts');
const KINKELA = P('Mama Kinkela', 'adulte', 'f', 'pagne', 'cacao', 'foulard');
const NTOTILA = P('Tata Ntotila', 'aine', 'm', 'chemise', 'ebene', 'gris');

export const u12 = unite({
  id: 'u12',
  titre: 'Couleurs et vêtements',
  objectif: "Dire les couleurs, nommer ses habits, essayer un vêtement, dire qu'il est trop grand ou trop petit, et commander une tenue chez le tailleur.",
  grammaire: ['g-qualites'],
  culture: {
    titre: 'Un seul pagne pour toute la famille',
    texte:
      "Pour un mariage, un deuil ou la fête d'un groupe de mamans de l'église, on ne s'habille pas chacun de son côté. La famille, ou le groupe, choisit un pagne, et chacun en achète sa part pour se faire coudre sa tenue : une robe, une jupe et un haut, une chemise pour les hommes. Le jour venu, on reconnaît de loin la famille de la mariée ou celle du défunt à la couleur de ses habits. Les tailleurs du quartier, assis devant leur machine à coudre au bord de la rue, travaillent alors jusque tard dans la nuit.\n\n" +
      "Ils ont un autre grand moment dans l'année : la rentrée. Partout au Congo, l'uniforme scolaire est le même, chemise blanche et bas bleu marine, et beaucoup de parents le font coudre plutôt que de l'acheter tout fait. En kikongo, on parle de simisi ya mpembe pour la chemise blanche ; pour le bleu, beaucoup de gens disent simplement bule, venu du français."
  }
}, [
  // ═══════════ L1 : les couleurs ═══════════
  lv('u12-l1', 'Les couleurs', 'vocabulaire', [
    m('langi', 'langi', 'couleur', 'nom', { pl: 'balangi', cl: '1a/2 (Ø/ba-)', note: "Langi ya inki ? : quelle couleur ? Le même mot se dit en lingala et en swahili.", av: true }),
    m('mpembe', 'mpembe', 'blanc', 'adjectif', { autres: ['blanche', 'blancs', 'blanches'], note: "Après le nom, avec ya : simisi ya mpembe, une chemise blanche. Après kele, seul : yo kele mpembe, c'est blanc." }),
    m('ndombe', 'ndombe', 'noir', 'adjectif', { autres: ['noire', 'noirs', 'noires', 'foncé'], note: "Sapatu ya ndombe : des chaussures noires." }),
    m('mbwaki', 'mbwaki', 'rouge', 'adjectif', { autres: ['rouges'], note: "Lele ya mbwaki : un pagne rouge. On entend aussi, selon les endroits, d'autres mots pour le rouge : demande autour de toi.", av: true }),
    m('bule', 'bule', 'bleu', 'adjectif', { autres: ['bleue', 'bleus', 'bleues'], note: "Vient du français « bleu ». Bule ya ndombe : bleu foncé, bleu marine, comme le bas de l'uniforme.", av: true }),
    m('lele', 'lele', 'pagne', 'nom', { autres: ['tissu', 'étoffe', 'vêtement'], pl: 'balele', cl: '1a/2 (Ø/ba-)', note: "Le tissu, et surtout le pagne. Pour parler des habits en général, beaucoup de gens disent bilele : bilele na mono, mes vêtements.", av: true }),
    m('simisi', 'simisi', 'chemise', 'nom', { pl: 'basimisi', cl: '1a/2 (Ø/ba-)', note: "Vient du français. Simisi ya mpembe : la chemise blanche de l'uniforme.", av: true }),
    m('sapatu', 'sapatu', 'chaussures', 'nom', { autres: ['chaussure', 'souliers'], pl: 'basapatu', cl: '1a/2 (Ø/ba-)', note: "Vient du portugais sapato, comme le sapato du lingala. Un seul mot pour une chaussure ou une paire." })
  ], {
    phrases: [
      p('Simisi yai kele mpembe.', 'Cette chemise est blanche.'),
      p('Mono ke zola lele ya mbwaki.', 'Je voudrais un pagne rouge.', { vf: ['Je veux un pagne rouge.'] }),
      p('Sapatu na nge kele ndombe.', 'Tes chaussures sont noires.'),
      p('Langi yai kele kitoko.', 'Cette couleur est belle.'),
      p('Lele ya bule kele ntalu ikwa?', 'Combien coûte le pagne bleu ?'),
      p('Simisi ya mpembe ti sapatu ya ndombe.', 'Une chemise blanche et des chaussures noires.'),
      p('Nge ke zola langi ya inki?', 'Tu veux quelle couleur ?', { vf: ['Quelle couleur veux-tu ?'] }),
      p('Mbwaki ve, mono ke zola bule.', 'Pas le rouge, je veux du bleu.'),
      p('Bana ya nzo-nkanda kele ti simisi ya mpembe.', 'Les élèves ont une chemise blanche.')
    ],
    scene: sc('marche', 'matin', 'savane',
      [MAVINGA('montre', 'droite', null, 'Mono ke zola lele ya mbwaki.'), KINKELA('parle', 'gauche', 'pagne', 'Langi yai kele kitoko!'), NSAKALA('debout', 'gauche')],
      ['pagne', 'chemise', 'chaussures'],
      "Samedi matin, au marché de Mbanza-Ngungu. Dans deux semaines, la grande sœur de Mavinga se marie, et la famille a choisi un pagne rouge et noir. Mavinga et son cousin Nsakala commencent par l'étal de Mama Kinkela, couvert de pagnes pliés.",
      [
        r('Mavinga', 'Mama, mono ke zola lele ya mbwaki.', 'Maman, je voudrais un pagne rouge.'),
        r('Mama Kinkela', 'Tala yai! Langi yai kele kitoko!', 'Regarde celui-ci ! Cette couleur est belle !'),
        r('Nsakala', 'Mono, mono ke sosa simisi ya mpembe.', 'Moi, je cherche une chemise blanche.'),
        r('Mama Kinkela', 'Basimisi kele kuna, pene-pene ya basapatu.', 'Les chemises sont là-bas, près des chaussures.')
      ]),
    situations: [
      si("Au marché, tu cherches une chemise blanche pour l'école. Tu le dis au vendeur.", ['Mono ke sosa simisi ya mpembe.', 'Mono ke sosa simisi ya ndombe.', 'Mono ke sosa sapatu ya mpembe.'], 0, "Simisi : la chemise ; mpembe : blanc. Ndombe, c'est noir, et sapatu, ce sont des chaussures."),
      si("La vendeuse déplie un pagne devant toi. Tu le trouves très beau.", ['Lele yai kele kitoko mingi!', 'Lele yai kele ndombe ve.', 'Nge ke zola langi ya inki?'], 0, "Kitoko mingi : très beau. La troisième phrase, c'est la vendeuse qui pourrait te la poser."),
      si("Ton ami hésite devant les chemises. Tu lui demandes quelle couleur il veut.", ['Nge ke zola langi ya inki?', 'Langi yai kele kitoko.', 'Mono ke zola bule.'], 0, "Langi ya inki ? : quelle couleur ? Inki reste à la place de la réponse."),
      si("Le vendeur te tend des chaussures noires, mais toi, tu les voulais blanches.", ['Ndombe ve, mono ke zola mpembe.', 'Ee, mono ke zola ndombe.', 'Sapatu yai kele kitoko.'], 0, "Ndombe ve : pas les noires. Puis tu dis ce que tu veux : mpembe.")
    ],
    plusLoin: [
      pl('vere', 'vert (du français)', { av: true }),
      pl('jone', 'jaune (du français)', { av: true }),
      pl('ya matiti', "vert, de la couleur de l'herbe", { av: true }),
      pl('nsuki', 'les cheveux')
    ]
  }),

  // ═══════════ L2 : essayer ═══════════
  lv('u12-l2', "C'est trop grand !", 'vocabulaire', [
    m('pantalo', 'pantalo', 'pantalon', 'nom', { pl: 'bapantalo', cl: '1a/2 (Ø/ba-)', note: "Vient du français. On entend aussi patalo.", av: true }),
    m('lobe', 'lobe', 'robe', 'nom', { pl: 'balobe', cl: '1a/2 (Ø/ba-)', note: "Vient du français « robe ».", av: true }),
    m('mpu', 'mpu', 'chapeau', 'nom', { autres: ['bonnet', 'casquette', 'coiffe'], pl: 'bampu', cl: '1a/2 (Ø/ba-)', note: "Le mot ancien pour tout ce qui couvre la tête ; chez les Bakongo, la mpu était aussi la coiffe du chef.", av: true }),
    m('kulwata', 'kulwata', "s'habiller", 'verbe', { autres: ['porter (un habit)', 'mettre (un habit)', 'enfiler'], ex: ['Tata ke lwata simisi ya mpembe.', 'Papa porte une chemise blanche.'], note: "Kulwata simisi : mettre une chemise, la porter. Me lwata : être habillé.", av: true }),
    m('kukatula', 'kukatula', 'enlever', 'verbe', { autres: ['ôter', 'retirer'], note: "Le contraire de kulwata : katula mpu na nge, enlève ton chapeau. Sert aussi pour retirer une chose d'un endroit.", av: true }),
    m('kumeka', 'kumeka', 'essayer', 'verbe', { autres: ['tenter', 'goûter'], note: "Meka simisi yai : essaie cette chemise. Kumeka madia : goûter un plat." }),
    m('kufwana', 'kufwana', 'aller bien (à quelqu’un)', 'verbe', { autres: ['convenir', 'suffire', 'être égal'], note: "Yo ke fwana nge : ça te va. Veut aussi dire « suffire, être assez ».", av: true }),
    m('mpa', 'mpa', 'neuf', 'adjectif', { autres: ['nouveau', 'nouvelle', 'neuve'], note: "Après le nom, avec ya : lobe ya mpa, une robe neuve. Le contraire : ya ntama, vieux, d'autrefois.", av: true }),
    m('mukaba', 'mukaba', 'ceinture', 'nom', { pl: 'mikaba', cl: '3/4 (mu-/mi-)', av: true })
  ], {
    phrases: [
      p('Meka simisi yai!', 'Essaie cette chemise !'),
      p('Pantalo yai kele nene mingi.', 'Ce pantalon est trop grand.'),
      p('Sapatu yai ke fwana mono ve.', 'Ces chaussures ne me vont pas.', { av: true }),
      p('Mono ke lwata lobe ya mpa.', 'Je mets une robe neuve.', { vf: ['Je porte une robe neuve.'] }),
      p('Katula mpu na nge.', 'Enlève ton chapeau.'),
      p('Tata ke lwata simisi ya mpembe.', 'Papa porte une chemise blanche.'),
      p('Lobe yai kele fioti mingi.', 'Cette robe est trop petite.'),
      p('Mukaba ya ndombe kele wapi?', 'Où est la ceinture noire ?'),
      p('Nge me lwata sapatu ya mpa!', 'Tu as mis des chaussures neuves !'),
      p('Simisi yai ke fwana nge mbote.', 'Cette chemise te va bien.', { av: true })
    ],
    scene: sc('marche', 'matin', 'savane',
      [NSAKALA('debout', 'droite', null, 'Pantalo yai kele nene mingi!'), MAVINGA('rit', 'gauche', null, 'Meka simisi yai!')],
      ['pantalon', 'chemise', 'chaussures', 'chapeau'],
      "Un peu plus loin, chez le vendeur d'habits tout faits. Nsakala a enfilé un pantalon par-dessus son short, derrière un pagne tendu en guise de cabine. Le pantalon lui tombe sur les chaussures, et Mavinga ne peut pas s'empêcher de rire.",
      [
        r('Mavinga', 'Nsakala, meka simisi yai!', 'Nsakala, essaie cette chemise !'),
        r('Nsakala', 'Simisi ke fwana mono. Kansi pantalo yai kele nene mingi!', 'La chemise me va. Mais ce pantalon est trop grand !'),
        r('Mavinga', 'Katula yo. Meka pantalo ya ndombe.', 'Enlève-le. Essaie le pantalon noir.')
      ]),
    situations: [
      si("Tu essaies des chaussures, mais tes orteils sont écrasés : elles sont trop petites.", ['Sapatu yai kele fioti mingi.', 'Sapatu yai kele nene mingi.', 'Sapatu yai kele kitoko.'], 0, "Fioti mingi : trop petit. Nene mingi, ce serait trop grand."),
      si("Ton petit frère entre dans l'église avec son chapeau sur la tête. Tu lui dis de l'enlever.", ['Katula mpu na nge.', 'Lwata mpu na nge.', 'Meka mpu na nge.'], 0, "Katula : enlever. Lwata, c'est mettre, et meka, essayer."),
      si("Ta sœur sort de la chambre avec sa robe neuve. Elle lui va très bien.", ['Lobe yai ke fwana nge mbote!', 'Lobe yai kele nene mingi!', 'Katula lobe yai!'], 0, "Ke fwana nge mbote : elle te va bien. Les deux autres phrases la vexeraient !"),
      si("Le vendeur te tend un pantalon. Tu veux l'essayer avant de payer.", ['Mono lenda meka yo?', 'Mono lenda katula yo?', 'Mono ke lwata yo ve.'], 0, "Meka : essayer. Lenda, devant le verbe, pour demander poliment si tu peux.")
    ],
    plusLoin: [
      pl('kazaka', 'veste', { av: true }),
      pl('sosete', 'chaussettes (du français)', { av: true }),
      pl('sanduku', 'malle, caisse (pour ranger les habits)'),
      pl('kuzibula', 'ouvrir')
    ]
  }),

  // ═══════════ L3 : grammaire, décrire et comparer ═══════════
  lv('u12-l3', 'Plus beau que celui-là', 'grammaire', [
    m('kitalatala', 'kitalatala', 'miroir', 'nom', { autres: ['glace'], pl: 'bitalatala', cl: '7/8 (ki-/bi-)', note: "Vient de kutala, regarder : « ce qui fait regarder ». Tala na kitalatala : regarde-toi dans le miroir.", av: true }),
    m('kutunga', 'kutunga', 'coudre', 'verbe', { autres: ['construire', 'bâtir'], note: "Kutunga lobe : coudre une robe. Le même verbe veut dire construire : kutunga nzo, bâtir une maison." })
  ], {
    fiche: 'g-qualites',
    phrases: [
      p('Mono ke zola simisi ya mpembe.', 'Je veux une chemise blanche.'),
      p('Basimisi yonso kele mpembe.', 'Toutes les chemises sont blanches.'),
      p('Lobe yai kele kitoko kuluta yina.', 'Cette robe-ci est plus belle que celle-là.'),
      p('Nsakala kele nene kuluta Mavinga.', 'Nsakala est plus grand que Mavinga.'),
      p('Lele yai kele kitoko kuluta yonso.', 'Ce pagne est le plus beau de tous.', { av: true }),
      p('Tata Ntotila ke tunga lobe ya mbwaki.', 'Tata Ntotila coud une robe rouge.'),
      p('Tala na kitalatala.', 'Regarde-toi dans le miroir.'),
      p('Sapatu ya mpa kele ntalu mingi.', 'Les chaussures neuves sont chères.', { av: true })
    ],
    exercices: [
      tr('Mono ke zola simisi ___ mpembe.', 'Je veux une chemise blanche.', ['ya', 'na', 'ti'], 0, "Quand la couleur suit le nom, on les relie par ya : simisi ya mpembe."),
      ch('Comment dit-on « cette chemise est blanche » ?', ['Simisi yai kele mpembe.', 'Mpembe simisi yai kele.', 'Simisi yai ya kele mpembe.'], 0, "Après kele, la couleur vient seule, sans ya."),
      tr('Nsakala kele nene ___ Mavinga.', 'Nsakala est plus grand que Mavinga.', ['kuluta', 'mingi', 'kaka'], 0, "Kuluta, « dépasser », sert à comparer : grand en dépassant Mavinga."),
      ch('« Pantalo yai kele nene mingi » veut dire…', ['Ce pantalon est trop grand.', 'Ce pantalon est plus grand.', 'Ce pantalon est neuf.'], 0, "Mingi après la qualité : très, trop. Quand on essaie un habit, on comprend « trop »."),
      ch('Au pluriel, « des chemises blanches » se dit…', ['basimisi ya mpembe', 'basimisi ya bampembe', 'simisi ya bampembe'], 0, "La couleur ne change pas au pluriel : seul le nom prend ba-."),
      tr('Lele yai kele kitoko kuluta ___.', 'Ce pagne est le plus beau de tous.', ['yonso', 'mingi', 'mpa'], 0, "Kuluta yonso : en dépassant tout, donc « le plus… de tous »."),
      ch('Où se place la couleur ?', ['Après le nom', 'Avant le nom', 'Au début de la phrase'], 0, "Comme presque tout ce qui décrit un nom : simisi ya mpembe, lele ya mbwaki, nzo ya nene.")
    ],
    scene: sc('rue', 'midi', 'savane',
      [MAVINGA('montre', 'droite', 'pagne', 'Nge lenda tunga lobe?'), NTOTILA('assis', 'gauche')],
      ['pagne', 'robe'],
      "Midi, dans la rue qui descend vers la gare de Mbanza-Ngungu. Tata Ntotila coud devant sa boutique, sa machine posée sur une table. Mavinga lui apporte son morceau de pagne rouge et noir.",
      [
        r('Mavinga', 'Tata, nge lenda tunga lobe na lele yai?', 'Tata, tu peux coudre une robe avec ce pagne ?'),
        r('Tata Ntotila', 'Ee. Lele yai kele kitoko kuluta yina ya mazono.', "Oui. Ce pagne est plus beau que celui d'hier."),
        r('Mavinga', 'Mono ke zola lobe ya mbwaki ti mukaba ya ndombe.', 'Je voudrais une robe rouge avec une ceinture noire.')
      ]),
    situations: [
      si("Deux pagnes sont posés devant toi. Tu dis à la vendeuse que celui-ci est plus beau que celui-là.", ['Lele yai kele kitoko kuluta yina.', 'Lele yina kele kitoko kuluta yai.', 'Lele yai kele kitoko ve.'], 0, "Yai : celui-ci, près de toi. Yina : celui-là. Kuluta compare les deux."),
      si("Le vendeur veut donner le grand pantalon à toi plutôt qu'à ton frère. Mais c'est ton frère le plus grand.", ['Yandi kele nene kuluta mono.', 'Mono kele nene kuluta yandi.', 'Yandi kele fioti kuluta mono.'], 0, "Celui qui dépasse se met en premier : yandi kele nene kuluta mono, il est plus grand que moi."),
      si("Tu commandes une robe rouge chez le tailleur.", ['Pardo, tata, tunga lobe ya mbwaki.', 'Pardo, tata, tunga simisi ya mbwaki.', 'Pardo, tata, lobe ya mbwaki kele wapi?'], 0, "Tunga : coudre. Lobe, la robe ; simisi, c'est une chemise.")
    ]
  }),

  // ═══════════ L4 : dialogue, chez le tailleur ═══════════
  lv('u12-l4', 'Chez le tailleur', 'dialogue', [
    m('kubongisa', 'kubongisa', 'arranger', 'verbe', { autres: ['réparer', 'préparer', 'mettre en ordre'], note: "Bongisa simisi : arranger une chemise. Bongisa nzo : ranger la maison." }),
    m('nsinga', 'nsinga', 'fil', 'nom', { autres: ['corde', 'ficelle'], pl: 'bansinga', cl: '1a/2 (Ø/ba-)', note: "Le fil à coudre comme la corde : nsinga ya mpembe, du fil blanc.", av: true })
  ], {
    phrases: [],
    dialogue: {
      contexte: "Une semaine plus tard, Mavinga revient chez Tata Ntotila chercher sa robe pour le mariage.",
      personnes: { A: 'Mavinga', B: 'Tata Ntotila' },
      repliques: [
        r('A', 'Mbote, tata Ntotila! Lobe na mono me mana?', 'Bonjour, Tata Ntotila ! Ma robe est prête ?', { av: true }),
        r('B', 'Ee, tala yo! Meka yo, tala na kitalatala.', 'Oui, la voici ! Essaie-la, regarde-toi dans le miroir.'),
        r('A', 'Yo kele kitoko mingi! Kansi yo kele nene fioti na divumu.', 'Elle est très belle ! Mais elle est un peu large à la taille.'),
        r('B', 'Yo kele mpasi ve. Mono ta bongisa yo nswalu.', "Ce n'est pas difficile. Je vais l'arranger tout de suite."),
        r('A', 'Nge ta sala yo na nsinga ya mbwaki?', 'Tu vas prendre du fil rouge ?'),
        r('B', 'Ee, nsinga ya mbwaki, bonso lele.', 'Oui, du fil rouge, comme le pagne.'),
        r('B', 'Tala diaka. Yo ke fwana nge mbote mpenza.', 'Regarde encore. Elle te va vraiment bien.'),
        r('A', 'Matondo, tata! Mono fwete futa ikwa diaka?', 'Merci, Tata ! Je dois payer combien encore ?'),
        r('B', 'Lobe kele mafunda kumi. Nge futaka mafunda tanu, ebuna mafunda tanu diaka.', "La robe fait dix mille. Tu as payé cinq mille, il reste donc cinq mille."),
        r('A', 'Tala mbongo. Matondo mingi!', "Voici l'argent. Merci beaucoup !")
      ]
    },
    exercices: [
      ch('Quel est le problème de la robe ?', ['Elle est un peu large à la taille.', 'Elle est trop courte.', "Elle n'a pas la bonne couleur."], 0, "« Yo kele nene fioti na divumu » : elle est un peu grande au ventre, à la taille."),
      ch('Avec quel fil le tailleur arrange-t-il la robe ?', ['Du fil rouge, comme le pagne', 'Du fil blanc', 'Du fil noir'], 0, "« Nsinga ya mbwaki, bonso lele. »"),
      ch('Combien Mavinga doit-elle encore payer ?', ['Cinq mille francs', 'Dix mille francs', 'Mille francs'], 0, "La robe coûte mafunda kumi (dix mille) ; elle a déjà payé mafunda tanu, il en reste mafunda tanu.")
    ],
    scene: sc('rue', 'soir', 'savane',
      [MAVINGA('rit', 'droite', 'robe', 'Yo kele kitoko mingi!'), NTOTILA('parle', 'gauche', null, 'Mono ta bongisa yo nswalu.')],
      ['robe', 'chaise'],
      "Fin d'après-midi, une semaine plus tard. La robe rouge et noire attend Mavinga, pendue à un clou devant la boutique de Tata Ntotila."),
    situations: [
      si("Ta robe neuve est trop large. Tu demandes au tailleur s'il peut l'arranger.", ['Nge lenda bongisa yo, tata?', 'Nge lenda katula yo, tata?', 'Nge lenda lwata yo, tata?'], 0, "Bongisa : arranger, réparer. Katula, ce serait l'enlever, et lwata, la porter lui-même !"),
      si("Le tailleur te demande quelle couleur de fil il doit prendre pour ta chemise blanche.", ['Nsinga ya mpembe.', 'Nsinga ya mbwaki.', 'Lele ya mpembe.'], 0, "Pour une chemise blanche, du fil blanc : nsinga ya mpembe. Lele, c'est le tissu."),
      si("Tu viens chercher ta robe. Tu as déjà payé une partie et tu demandes ce qui reste à payer.", ['Mono fwete futa ikwa diaka?', 'Ntalu kele mingi!', 'Lobe kele wapi?'], 0, "Fwete futa ikwa diaka : je dois payer combien encore ? Diaka : encore, en plus.")
    ]
  })
], {
  images: { lele: 'pagne', simisi: 'chemise', sapatu: 'chaussures', pantalo: 'pantalon', lobe: 'robe', mpu: 'chapeau' },
  noms: ['mavinga', 'nsakala', 'kinkela', 'ntotila'],
  fiche: {
    id: 'g-qualites',
    titre: 'Une chemise blanche : décrire et comparer',
    resume: "La couleur ou la qualité se met après le nom avec ya (simisi ya mpembe) ; après kele, elle vient seule ; pour comparer, kuluta.",
    blocs: [
      T("Tu le sais déjà pour les possessifs : en kikongo ya leta, ce qui précise un nom vient après lui. Les couleurs et les qualités suivent la même règle. On dit d'abord la chose, puis ya, puis la qualité : simisi ya mpembe, une chemise blanche, mot à mot « chemise de blanc ». Lele ya mbwaki, un pagne rouge ; sapatu ya mpa, des chaussures neuves ; nzo ya nene, une grande maison."),
      TAB(['Devant un nom (avec ya)', 'Après kele (sans ya)', 'Traduction'], [
        ['simisi ya mpembe', 'simisi kele mpembe', 'une chemise blanche / la chemise est blanche'],
        ['lele ya mbwaki', 'lele kele mbwaki', 'un pagne rouge / le pagne est rouge'],
        ['sapatu ya ndombe', 'sapatu kele ndombe', 'des chaussures noires / les chaussures sont noires'],
        ['lobe ya kitoko', 'lobe kele kitoko', 'une belle robe / la robe est belle'],
        ['pantalo ya nene', 'pantalo kele nene', 'un grand pantalon / le pantalon est grand']
      ]),
      T("Bonne nouvelle : rien ne s'accorde. Le français dit « blanc, blanche, blancs, blanches » ; le kikongo ya leta dit mpembe partout. Au pluriel, seul le nom change : basimisi ya mpembe, des chemises blanches."),
      T("Pour renforcer, ajoute mingi après la qualité : nene mingi, très grand ou trop grand, selon la situation. Pour adoucir, fioti : nene fioti, un peu grand. Pour comparer, prends kuluta, « dépasser » : Nsakala kele nene kuluta Mavinga, Nsakala est plus grand que Mavinga. Et kuluta yonso, « en dépassant tout », donne le plus… de tous."),
      EX(
        ['Basimisi yonso kele mpembe.', 'Toutes les chemises sont blanches.'],
        ['Pantalo yai kele nene mingi.', 'Ce pantalon est trop grand.'],
        ['Lobe yai kele kitoko kuluta yina.', 'Cette robe-ci est plus belle que celle-là.'],
        ['Lele yai kele kitoko kuluta yonso.', 'Ce pagne est le plus beau de tous.', true]
      ),
      A("Pour ne pas te tromper de place, pense à une étiquette qu'on accroche après le nom : la chose d'abord, l'étiquette ensuite. Et ya fait le crochet. Une seule exception à retenir : konso, chaque, qui se met devant (konso kilumbu, chaque jour).")
    ]
  }
});
