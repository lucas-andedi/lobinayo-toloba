import { m, p, ch, tr, r, sc, si, pl, lv, unite, P, T, A, TAB, EX } from './n2-aides.mjs';

// ── U24, Mbanza-Ngungu : les vacances de Diambu chez les artisans ──
const DIAMBU = P('Diambu', 'ado', 'm', 'tshirt', 'brun', 'courts');
const MATUTA = P('Mama Matuta', 'adulte', 'f', 'pagne', 'ebene', 'foulard');
const NKUNKU = P('Tata Nkunku', 'adulte', 'm', 'tshirt', 'cacao', 'ras');
const MAKENGO = P('Tata Makengo', 'adulte', 'm', 'chemise', 'noisette', 'casquette');
const SUNDA = P('Tata Sunda', 'aine', 'm', 'chemise', 'miel', 'gris');

export const u24 = unite({
  id: 'u24',
  titre: 'Les artisans',
  objectif: "Nommer les artisans (forgeron, potière, vannière, menuisier, tailleur), leurs outils et ce qu'ils fabriquent ; dire « celui qui… » ; demander à apprendre un métier.",
  grammaire: ['g-yina'],
  culture: {
    titre: 'À Mbanza-Ngungu, les mains qui fabriquent',
    texte:
      "Dans les villages autour de Mbanza-Ngungu, des femmes façonnent encore les marmites et les cruches en terre sans tour de potier : elles montent la pâte d'argile en boudins, la lissent à la main, la laissent sécher puis la cuisent dans un grand feu de bois. Une eau gardée dans une cruche en terre reste fraîche même en saison sèche. Les paniers, eux, se tressent avec des lianes et des feuilles de palmier : le kitunga que les femmes portent au champ sort de ces mains-là.\n\n" +
      "Le forgeron a longtemps été un homme respecté chez les Kongo : une tradition raconte que le fondateur du royaume était lui-même forgeron. Aujourd'hui, il fabrique surtout des houes, des machettes et des couteaux avec de la ferraille. En ville, sur la grande route, les menuisiers alignent leurs lits et leurs armoires au bord du trottoir, et sous les vérandas, les tailleurs pédalent sur leurs machines : avant Noël et avant les mariages, ils cousent jusque tard dans la nuit."
  }
}, [
  // ═══════════ L1 : le forgeron et la potière ═══════════
  lv('u24-l1', 'Le forgeron et la potière', 'vocabulaire', [
    m('mfuzi', 'mfuzi', 'forgeron', 'nom', { pl: 'bamfuzi', cl: '1a/2 (Ø/ba-)', note: "Vient de kufula, forger.", av: true }),
    m('kufula', 'kufula', 'forger', 'verbe', { autres: ['battre le fer'], av: true }),
    m('kibende', 'kibende', 'fer', 'nom', { autres: ['métal'], av: true }),
    m('matelo', 'matelo', 'marteau', 'nom', { pl: 'bamatelo', cl: '1a/2 (Ø/ba-)', note: 'Du français.', av: true }),
    m('mbumbi', 'mbumbi', 'potier', 'nom', { autres: ['potière'], pl: 'bambumbi', cl: '1a/2 (Ø/ba-)', note: "Vient de kubumba, façonner l'argile.", av: true }),
    m('kubumba', 'kubumba', "façonner l'argile", 'verbe', { autres: ['modeler', 'pétrir'], av: true }),
    m('nzungu-ya-ntoto', 'nzungu ya ntoto', 'marmite en terre', 'expression', { autres: ['pot en terre cuite'], note: "Mot à mot « marmite de terre »." })
  ], {
    phrases: [
      p('Tata Nkunku kele mfuzi.', 'Tata Nkunku est forgeron.'),
      p('Mfuzi ke fula kibende ti matelo.', 'Le forgeron forge le fer au marteau.', { av: true }),
      p('Yandi ke sala bansengo ti bambele.', 'Il fabrique des houes et des couteaux.'),
      p('Mama Matuta kele mbumbi.', 'Mama Matuta est potière.', { av: true }),
      p('Yandi ke bumba ntoto ti maboko.', "Elle façonne l'argile avec les mains.", { av: true }),
      p('Madia ya nzungu ya ntoto kele mbote.', 'Ce qui cuit dans une marmite en terre est bon.', { av: true }),
      p('Tiya ya mfuzi ke pia ngolo.', 'Le feu du forgeron brûle fort.'),
      p('Pesa mono matelo.', 'Donne-moi le marteau.'),
      p('Nkento yina ke tunga bitunga.', 'Cette femme-là tresse des paniers.', { av: true }),
      p('Kibende kele ngolo mingi.', 'Le fer est très dur.', { av: true })
    ],
    scene: sc('parcelle', 'matin', 'savane',
      [NKUNKU('parle', 'droite', null, 'Pesa mono matelo.'), DIAMBU('ecoute', 'gauche', null, 'Nge ke sala inki?')],
      ['feu', 'marmite'],
      "Premier jour des vacances, à Mbanza-Ngungu. Diambu, seize ans, accompagne son oncle Tata Nkunku à la forge, une cour couverte de tôles où le feu ronfle déjà. À côté, sa tante Mama Matuta fait sécher des marmites en terre au soleil.",
      [
        r('Tata Nkunku', 'Diambu, pesa mono matelo.', 'Diambu, passe-moi le marteau.'),
        r('Diambu', 'Tala yo, tata. Nge ke sala inki?', "Le voici, tonton. Qu'est-ce que tu fabriques ?"),
        r('Tata Nkunku', 'Mono ke fula nsengo sambu na mama na nge.', 'Je forge une houe pour ta mère.', { av: true })
      ]),
    situations: [
      si("Le forgeron tient le fer brûlant d'une main et tend l'autre vers toi. Il veut le marteau.", ['Tala matelo, tata.', 'Pesa mono matelo, tata.', 'Tala nsengo, tata.'], 0, "Tala : tiens, voici. Pesa mono, ce serait lui demander de te le donner, à toi."),
      si("Une cliente demande à ta tante si elle fabrique des marmites en terre.", ['Ee, mono ke bumba banzungu ya ntoto.', 'Ee, mono ke fula banzungu ya ntoto.', 'Ve, mono ke sumba banzungu.'], 0, "On façonne l'argile (kubumba) ; on forge le fer (kufula).", { av: true }),
      si("Ton ami demande ce que fabrique le forgeron du marché.", ['Yandi ke sala bansengo ti bambele.', 'Yandi ke tunga basimisi.', 'Yandi ke teka madia.'], 0, "Le forgeron fait des houes et des couteaux. Coudre des chemises, c'est le tailleur."),
      si("Une barre de fer sort du feu. Ton petit frère tend la main.", ['Simba kibende ve, yo ke pia!', 'Simba kibende, yo kele mpembe!', 'Pesa mono kibende!'], 0, "Simba… ve : ne touche pas. Yo ke pia : ça brûle.", { av: true })
    ],
    plusLoin: [
      pl('soka', 'la hache', { av: true }),
      pl('nkonko', 'le marteau (mot ancien)', { av: true }),
      pl('dikala', 'le charbon', { av: true }),
      pl('mpemba', "le kaolin, l'argile blanche", { av: true })
    ]
  }),

  // ═══════════ L2 : le menuisier et le tailleur ═══════════
  lv('u24-l2', 'Le menuisier et le tailleur', 'vocabulaire', [
    m('menizie', 'menizie', 'menuisier', 'nom', { pl: 'bamenizie', cl: '1a/2 (Ø/ba-)', note: 'Du français.', av: true }),
    m('dibaya', 'dibaya', 'planche', 'nom', { autres: ['bois de menuiserie'], pl: 'mabaya', cl: '5/6 (di-/ma-)', note: "Surtout au pluriel : mabaya, les planches, le bois qu'on travaille." }),
    m('mutungi', 'mutungi', 'tailleur', 'nom', { autres: ['couturier', 'couturière'], pl: 'batungi', cl: '1/2 (mu-/ba-)', note: "Vient de kutunga, coudre. On dit aussi kuturie, du français.", av: true }),
    m('ntonga', 'ntonga', 'aiguille', 'nom', { pl: 'bantonga', cl: '1a/2 (Ø/ba-)', av: true }),
    m('sizo', 'sizo', 'ciseaux', 'nom', { pl: 'basizo', cl: '1a/2 (Ø/ba-)', note: 'Du français.', av: true }),
    m('masini-ya-kutunga', 'masini ya kutunga', 'machine à coudre', 'expression', { note: "Masini : la machine ; kutunga : coudre.", av: true }),
    m('metele', 'metele', 'mètre', 'nom', { autres: ['mètre ruban'], pl: 'bametele', cl: '1a/2 (Ø/ba-)', note: 'Du français, comme kilometele.', av: true })
  ], {
    phrases: [
      p('Tata Makengo kele menizie.', 'Tata Makengo est menuisier.', { av: true }),
      p('Menizie ke sala mesa ti mabaya.', 'Le menuisier fabrique une table avec des planches.'),
      p('Mabaya yai kele ngolo.', 'Ces planches sont solides.'),
      p('Mutungi ke tunga simisi na masini ya kutunga.', 'Le tailleur coud une chemise à la machine.', { av: true }),
      p('Pesa mono ntonga ti nsinga.', "Donne-moi l'aiguille et le fil.", { av: true }),
      p('Zenga lele ti sizo.', 'Coupe le pagne avec les ciseaux.', { av: true }),
      p('Mutungi ke pima nitu ti metele.', 'Le tailleur prend les mesures avec le mètre.', { av: true }),
      p('Kiti yai kele mpa.', 'Cette chaise est neuve.'),
      p('Menizie ke bongisa kiti ya nkaka.', 'Le menuisier répare la chaise de grand-mère.'),
      p('Mono ke zola kulonguka kisalu yai.', 'Je veux apprendre ce métier.')
    ],
    scene: sc('marche', 'midi', 'savane',
      [DIAMBU('parle', 'droite'), MAKENGO('porte', 'gauche', 'chaise', 'Ti mabaya ya mfinda.'), SUNDA('assis', 'gauche', null, 'Kwisa awa!')],
      ['table', 'chemise'],
      "Midi, sur la grande route de Mbanza-Ngungu. Devant son atelier, Tata Makengo, le menuisier, sort une chaise neuve. Sous la véranda voisine, le vieux Tata Sunda, tailleur, coud sur sa machine à pédale.",
      [
        r('Diambu', 'Tata Makengo, nge ke sala bakiti ti inki?', 'Tata Makengo, avec quoi fabriques-tu les chaises ?'),
        r('Tata Makengo', 'Ti mabaya ya mfinda.', 'Avec des planches de la forêt.'),
        r('Tata Sunda', 'Diambu, kwisa awa! Mono ta pima nge ti metele.', 'Diambu, viens ici ! Je vais prendre tes mesures.', { av: true })
      ]),
    situations: [
      si("Le pied de votre chaise est cassé. Ta mère demande chez qui aller.", ['Beto kwenda na menizie.', 'Beto kwenda na mutungi.', 'Beto kwenda na munganga.'], 0, "Le menuisier répare les meubles. Le tailleur coud, le médecin soigne.", { av: true }),
      si("Le tailleur cherche de quoi couper le tissu. Tu lui tends ce qu'il faut.", ['Tala sizo, tata.', 'Tala ntonga, tata.', 'Tala matelo, tata.'], 0, "Sizo : les ciseaux. L'aiguille sert à coudre, le marteau au forgeron.", { av: true }),
      si("Ta grand-mère ne trouve plus son aiguille. Elle est sur la table.", ['Ntonga kele na zulu ya mesa.', 'Sizo kele na zulu ya mesa.', 'Ntonga kele na nsi ya mbeto.'], 0, "Ntonga : l'aiguille. Na zulu ya mesa : sur la table.", { av: true }),
      si("Ton oncle demande quel métier tu veux apprendre. Tu aimes travailler le bois.", ['Mono ke zola kulonguka kisalu ya menizie.', 'Mono ke zola kulonguka kisalu ya mutungi.', 'Mono ke zola kulonguka kisalu ya mulobi.'], 0, "Le bois, c'est le menuisier. Mutungi coud, mulobi pêche.", { av: true })
    ],
    plusLoin: [
      pl('kuturie', 'le couturier (du français)', { av: true }),
      pl('buto', 'le bouton', { av: true }),
      pl('sanduku', 'la caisse, la malle', { av: true }),
      pl('mbeto ya mabaya', 'un lit en bois')
    ]
  }),

  // ═══════════ L3 : grammaire, celui qui… ═══════════
  lv('u24-l3', 'Celui qui fabrique', 'grammaire', [
    m('kusadila', 'kusadila', 'utiliser', 'verbe', { autres: ['se servir de', 'employer'], note: "Kusala avec -ila : travailler avec. Menizie ke sadila matelo : le menuisier se sert d'un marteau.", av: true }),
    m('kisadilu', 'kisadilu', 'outil', 'nom', { autres: ['instrument'], pl: 'bisadilu', cl: '7/8 (ki-/bi-)', note: "Ce qui sert à travailler, de kusadila.", av: true }),
    m('kisalu-ya-maboko', 'kisalu ya maboko', 'artisanat', 'expression', { autres: ['travail manuel', 'métier manuel'], note: "Mot à mot « travail des mains ».", av: true })
  ], {
    fiche: 'g-yina',
    phrases: [
      p('Mfuzi kele muntu yina ke fula kibende.', "Le forgeron, c'est celui qui forge le fer.", { av: true }),
      p('Mutungi kele muntu yina ke tunga basimisi.', "Le tailleur, c'est celui qui coud les chemises.", { av: true }),
      p('Nzungu yina mama sumbaka kele ya ntoto.', 'La marmite que maman a achetée est en terre.', { av: true }),
      p('Muntu yina ke sala mesa kele menizie.', 'Celui qui fabrique les tables est menuisier.', { av: true }),
      p('Bisadilu yina menizie ke sadila kele mingi.', "Les outils dont se sert le menuisier sont nombreux.", { av: true }),
      p('Mbumbi ke sadila maboko na yandi.', 'La potière se sert de ses mains.', { av: true }),
      p('Kisalu ya maboko kele ti mfunu.', "L'artisanat est important.", { av: true }),
      p('Bana yina ke longuka kisalu ta nunga.', 'Les enfants qui apprennent un métier réussiront.', { av: true })
    ],
    exercices: [
      tr('Mfuzi kele muntu ___ ke fula kibende.', "Le forgeron, c'est celui qui forge le fer.", ['yina', 'yai', 'nani'], 0, "Yina relie la personne à ce qu'elle fait : muntu yina ke…, la personne qui…", { av: true }),
      ch('« Nzungu yina mama sumbaka » veut dire…', ['la marmite que maman a achetée', 'maman a-t-elle acheté cette marmite ?', 'maman achète une marmite'], 0, "Yina accroche à la marmite ce qu'on en dit : maman l'a achetée (sumbaka, au passé).", { av: true }),
      ch('Comment dis-tu « Celui qui fabrique les tables est menuisier » ?', ['Muntu yina ke sala mesa kele menizie.', 'Menizie ke sala mesa.', 'Nani ke sala mesa?'], 0, "Muntu yina ke sala mesa : celui qui fabrique les tables. La deuxième phrase est juste, mais elle ne dit pas « celui qui ».", { av: true }),
      tr('Mutungi ke ___ ntonga ti nsinga.', "Le tailleur se sert de l'aiguille et du fil.", ['sadila', 'sumba', 'losa'], 0, "Kusadila : utiliser, se servir de.", { av: true }),
      ch('Que veut dire « bisadilu » ?', ['les outils', 'les ateliers', 'les artisans'], 0, "Kisadilu, bisadilu : ce qui sert à travailler, de kusadila."),
      tr('Bana ___ ke longuka kisalu ta nunga.', 'Les enfants qui apprennent un métier réussiront.', ['yina', 'yai', 'ti'], 0, "Bana yina ke… : les enfants qui… Yai voudrait dire « ces enfants-ci ».", { av: true }),
      ch('Dans « nzungu yina mama sumbaka », à quoi sert yina ?', ['À relier la marmite à la suite de la phrase, comme « que » ou « qui »', 'À poser une question', 'À dire « ici »'], 0, "Yina, c'est d'abord « ce… là » ; placé devant une suite de phrase, il joue le rôle de « qui » ou « que ».")
    ],
    scene: sc('parcelle', 'soir', 'savane',
      [MATUTA('assis', 'droite', null, 'Mpi mbumbi?'), DIAMBU('rit', 'gauche', null, 'Yo kele nge, mama!')],
      ['marmite', 'lampe'],
      "Le soir, dans la cour de Mama Matuta. Les marmites sèchent en rangée contre le mur. La tante interroge Diambu sur ce qu'il a vu dans la journée, comme un maître d'école.",
      [
        r('Mama Matuta', 'Diambu, mfuzi kele nani?', "Diambu, qui est le forgeron ?"),
        r('Diambu', 'Mfuzi kele muntu yina ke fula kibende.', "Le forgeron, c'est celui qui forge le fer.", { av: true }),
        r('Mama Matuta', 'Mbote! Mpi mbumbi?', 'Bien ! Et la potière ?'),
        r('Diambu', 'Yo kele nge, mama! Nge ke bumba banzungu.', "C'est toi, tantine ! Tu façonnes des marmites.", { av: true })
      ]),
    situations: [
      si("Ta petite cousine demande ce qu'est un tailleur.", ['Muntu yina ke tunga basimisi.', 'Muntu yina ke fula kibende.', 'Muntu yina ke sala mesa.'], 0, "Le tailleur coud (kutunga). Les autres sont le forgeron et le menuisier.", { av: true }),
      si("Tu montres à ton ami la marmite que ta mère a achetée hier.", ['Tala nzungu yina mama sumbaka mazono.', 'Tala nzungu yina mama ta sumba mbasi.', 'Mama ke sumba nzungu?'], 0, "Sumbaka : a acheté, au passé. Ta sumba mbasi parlerait de demain.", { av: true }),
      si("Ton ami dit que les métiers manuels ne servent à rien. Tu n'es pas d'accord.", ['Kisalu ya maboko kele ti mfunu mingi!', 'Kisalu ya maboko kele mbote ve.', 'Mono ke wakana ti nge.'], 0, "Kele ti mfunu : c'est important. Les deux autres phrases lui donneraient raison.", { av: true })
    ]
  }),

  // ═══════════ L4 : dialogue, apprenti chez le menuisier ═══════════
  lv('u24-l4', 'Apprenti menuisier', 'dialogue', [
    m('vakansi', 'vakansi', 'vacances', 'nom', { note: 'Du français. Na vakansi : pendant les vacances.', av: true }),
    m('nsadisi', 'nsadisi', 'aide', 'nom', { autres: ['assistant', 'apprenti', 'aide'], pl: 'bansadisi', cl: '1a/2 (Ø/ba-)', note: "Celui qui aide, de kusadisa.", av: true })
  ], {
    phrases: [],
    dialogue: {
      contexte: "Le lendemain matin, Diambu revient seul devant l'atelier de Tata Makengo. Il a mis sa plus vieille chemise.",
      personnes: { A: 'Diambu', B: 'Tata Makengo' },
      repliques: [
        r('A', 'Mbote, Tata Makengo. Mono ke zola kulonguka kisalu ya menizie.', 'Bonjour, Tata Makengo. Je voudrais apprendre le métier de menuisier.'),
        r('B', 'Kieleka? Nge kele ti bamvula ikwa?', 'Vraiment ? Tu as quel âge ?'),
        r('A', 'Bamvula kumi na sambanu. Mono kele na vakansi.', 'Seize ans. Je suis en vacances.', { av: true }),
        r('B', 'Mbote. Nge lenda vanda nsadisi na mono.', 'Bien. Tu peux être mon aide.', { av: true }),
        r('A', 'Matondo! Mono fwete sala inki ntete?', "Merci ! Qu'est-ce que je dois faire d'abord ?"),
        r('B', 'Ntete, komba kisika ya kisalu. Na nima, mono ta monisa nge bisadilu.', "D'abord, balaie l'atelier. Ensuite, je te montrerai les outils.", { av: true }),
        r('A', 'Mono ta sala mesa bubu?', "Je vais fabriquer une table aujourd'hui ?"),
        r('B', 'Ve! Malembe. Ntete nge fwete zaba kusadila bisadilu.', "Non ! Doucement. D'abord, tu dois savoir te servir des outils.", { av: true }),
        r('A', 'Mbote, tata. Mono ta keba mpi mono ta longuka.', "D'accord, tonton. Je ferai attention et j'apprendrai."),
        r('B', 'Kana nge kele ti kikesa, nge ta zwa kisalu ya mbote.', 'Si tu es courageux, tu auras un bon métier.')
      ]
    },
    exercices: [
      ch('Que veut apprendre Diambu ?', ['Le métier de menuisier', 'Le métier de forgeron', 'Le métier de tailleur'], 0, "« Mono ke zola kulonguka kisalu ya menizie. »"),
      ch("Que doit-il faire d'abord ?", ["Balayer l'atelier", 'Fabriquer une table', 'Aller au marché'], 0, "« Ntete, komba kisika ya kisalu. »"),
      ch("Pourquoi ne fabriquera-t-il pas de table aujourd'hui ?", ["Il doit d'abord savoir se servir des outils.", "Il n'y a plus de planches.", 'Le menuisier est malade.'], 0, "« Ntete nge fwete zaba kusadila bisadilu. »"),
      ch("Qu'aura Diambu s'il est courageux ?", ['Un bon métier', 'Un vélo', 'Un diplôme'], 0, "« Kana nge kele ti kikesa, nge ta zwa kisalu ya mbote. »")
    ],
    scene: sc('marche', 'matin', 'savane',
      [DIAMBU('salue', 'droite', null, 'Mbote, Tata Makengo.'), MAKENGO('parle', 'gauche', null, 'Nge kele ti bamvula ikwa?')],
      ['table', 'chaise'],
      "Sept heures et demie, sur la grande route. Tata Makengo ouvre les portes en tôle de son atelier ; ça sent la sciure et le vernis. Diambu attend déjà devant."),
    situations: [
      si("Tu veux devenir apprenti chez un tailleur. Tu te présentes à lui.", ['Mono ke zola kulonguka kisalu ya mutungi.', 'Mono ke zola kusumba simisi.', 'Mono ke zola kuteka lele.'], 0, "Kulonguka kisalu : apprendre un métier. Les autres phrases parlent d'acheter et de vendre.", { av: true }),
      si("Ton patron te montre comment tenir le marteau sans te blesser. Tu promets de faire attention.", ['Mono ta keba, tata.', 'Mono ta tina, tata.', 'Mono ta seka, tata.'], 0, "Kukeba : faire attention. Kutina, c'est fuir, et kuseka, rire."),
      si("Un client demande qui est ton patron. C'est Tata Makengo, le menuisier.", ['Tata Makengo, menizie.', 'Tata Sunda, mutungi.', 'Tata Nkunku, mfuzi.'], 0, "Ton patron fait des meubles : c'est le menuisier, menizie.", { av: true })
    ]
  })
], {
  images: { menizie: 'menuisier', mutungi: 'couturier' },
  noms: ['diambu', 'matuta', 'nkunku', 'makengo', 'sunda'],
  fiche: {
    id: 'g-yina',
    titre: 'Celui qui fabrique : yina pour relier deux idées',
    resume: "Yina, « ce… là », sert aussi de « qui » et de « que » : muntu yina ke fula kibende, celui qui forge le fer ; nzungu yina mama sumbaka, la marmite que maman a achetée.",
    blocs: [
      T("Pour expliquer un métier, on dit « celui qui… » : le forgeron, c'est celui qui forge le fer. Tu connais déjà yina, « ce… là » : muntu yina, cette personne-là. Il suffit de le faire suivre d'une phrase pour qu'il devienne notre « qui » : muntu yina ke fula kibende, la personne qui forge le fer. Rien d'autre ne change : le verbe garde son ke, son me, son ta ou son -aka."),
      TAB(['Kikongo ya leta', 'Français'], [
        ['muntu yina ke fula kibende', 'la personne qui forge le fer'],
        ['bana yina ke longuka kisalu', 'les enfants qui apprennent un métier'],
        ['nzungu yina mama sumbaka', 'la marmite que maman a achetée'],
        ['bisadilu yina menizie ke sadila', 'les outils dont se sert le menuisier'],
        ['mesa yina Diambu ta sala', 'la table que Diambu fabriquera']
      ]),
      T("Regarde bien qui fait l'action. Quand le verbe vient juste après yina, c'est la personne ou la chose d'avant qui agit : muntu yina ke sala mesa, la personne QUI fait les tables. Quand un autre sujet s'intercale, c'est lui qui agit, et la chose d'avant subit : nzungu yina mama sumbaka, la marmite QUE maman a achetée."),
      T("Pour dire avec quoi on travaille, deux moyens. Le petit mot ti, « avec » : yandi ke zenga lele ti sizo, il coupe le pagne avec des ciseaux. Ou le verbe kusadila, « se servir de » : mbumbi ke sadila maboko na yandi, la potière se sert de ses mains."),
      EX(
        ['Mfuzi kele muntu yina ke fula kibende.', "Le forgeron, c'est celui qui forge le fer.", true],
        ['Nzungu yina mama sumbaka kele ya ntoto.', 'La marmite que maman a achetée est en terre.', true],
        ['Muntu yina ke sala mesa kele menizie.', 'Celui qui fabrique les tables est menuisier.', true],
        ['Bana yina ke longuka kisalu ta nunga.', 'Les enfants qui apprennent un métier réussiront.', true]
      ),
      A("Une devinette pour t'entraîner : « Muntu yina ke tunga basimisi ? » (mutungi). « Muntu yina ke bumba banzungu ? » (mbumbi). Fais-en d'autres avec les métiers que tu connais : longi, munganga, shofere, mulobi.")
    ]
  }
});
