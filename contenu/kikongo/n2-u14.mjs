import { m, p, ch, tr, r, sc, si, pl, lv, unite, P, T, A, TAB, EX } from './n2-aides.mjs';

// ── U14, Matadi : Nkenge et Vangu, de la première pluie au projet de voir la mer ──
const NKENGE = P('Nkenge', 'ado', 'f', 'robe', 'brun', 'nattes');
const VANGU = P('Vangu', 'ado', 'm', 'tshirt', 'ebene', 'courts');
const LUKENI = P('Tata Lukeni', 'adulte', 'm', 'chemise', 'cacao', 'ras');

export const u14 = unite({
  id: 'u14',
  titre: 'La nature et les saisons',
  objectif: "Parler du temps qu'il fait, des deux saisons, du fleuve, des arbres et des collines, et situer un moment de l'année avec les mois.",
  grammaire: ['g-ordinaux'],
  culture: {
    titre: 'Deux saisons, et un ciel gris en juillet',
    texte:
      "Au Kongo-Central, l'année se partage en deux. La saison des pluies s'installe vers octobre et dure jusqu'en mai, avec des orages violents en fin d'après-midi et, vers janvier ou février, quelques semaines plus sèches qu'on appelle la petite saison sèche. Puis vient la grande saison sèche, de juin à septembre : il ne pleut presque plus, mais le soleil se cache derrière un ciel gris, et les matins sont frais, surtout sur les hauteurs de Mbanza-Ngungu. Les gens de Kinshasa qui arrivent en juillet s'étonnent d'y avoir besoin d'un pull.\n\n" +
      "Matadi, elle, doit son nom à ses rochers : en kikongo, matadi veut dire « les pierres ». La ville s'accroche à des collines de roche au-dessus du fleuve, juste en aval des rapides qui empêchent les bateaux de monter plus haut. Un peu plus loin, à Moanda et à Banana, le fleuve rejoint l'océan : c'est le seul bout de côte du pays, une quarantaine de kilomètres de plage."
  }
}, [
  // ═══════════ L1 : le temps qu'il fait ═══════════
  lv('u14-l1', 'La pluie arrive', 'vocabulaire', [
    m('nsungi', 'nsungi', 'saison', 'nom', { autres: ['époque', 'période'], pl: 'bansungi', cl: '1a/2 (Ø/ba-)', note: "Nsungi ya mvula : la saison des pluies. Beaucoup de gens disent aussi ntangu ya mvula, « le temps de la pluie ».", av: true }),
    m('sivu', 'sivu', 'saison sèche', 'nom', { autres: ['saison fraîche'], note: "La grande saison sèche, de juin à septembre, quand le ciel est gris et les matins frais.", av: true }),
    m('mupepe', 'mupepe', 'vent', 'nom', { autres: ['air', 'brise'], pl: 'mipepe', cl: '3/4 (mu-/mi-)', note: "Mupepe kele ngolo : le vent souffle fort." }),
    m('matuti', 'matuti', 'nuages', 'nom', { autres: ['nuage'], note: "Surtout employé au pluriel : matuti kele mingi, il y a beaucoup de nuages.", av: true }),
    m('nzazi', 'nzazi', 'tonnerre', 'nom', { autres: ['foudre', 'éclair'], note: "Le grondement de l'orage, et la foudre qui tombe.", av: true }),
    m('kuyuma', 'kuyuma', 'sécher', 'verbe', { autres: ['être sec', 'devenir sec'], note: "Me yuma : c'est sec. Ntoto me yuma : la terre est sèche." }),
    m('mwini', 'mwini', 'lumière du jour', 'nom', { autres: ['soleil', 'clarté'], note: "La clarté du soleil. Pour le soleil lui-même, on dit le plus souvent ntangu.", av: true }),
    m('dibungi', 'dibungi', 'brouillard', 'nom', { autres: ['brume'], note: "Fréquent les matins de saison sèche, sur les collines.", av: true })
  ], {
    phrases: [
      p('Nsungi ya mvula me yantika.', 'La saison des pluies a commencé.', { av: true }),
      p('Mupepe kele ngolo bubu.', "Le vent est fort aujourd'hui."),
      p('Matuti kele mingi na zulu.', 'Il y a beaucoup de nuages dans le ciel.'),
      p('Mono ke wa nzazi.', "J'entends le tonnerre."),
      p('Na sivu, madidi kele mingi.', 'En saison sèche, il fait frais.', { av: true }),
      p('Ntoto me yuma mingi.', 'La terre est très sèche.'),
      p('Mvula ke noka ngolo na nkokila.', 'Il pleut fort le soir.'),
      p('Ntangu ke basika, dibungi ke mana.', 'Le soleil se lève, le brouillard se dissipe.', { av: true }),
      p('Kana mupepe kele ngolo, mvula ta noka.', 'Quand le vent est fort, la pluie va tomber.', { av: true }),
      p('Mwini ke kota na nzo.', 'La lumière du jour entre dans la maison.', { av: true })
    ],
    scene: sc('parcelle', 'soir', 'fleuve',
      [VANGU('montre', 'droite', null, 'Tala matuti!'), NKENGE('porte', 'gauche', 'bassine', 'Mvula ta noka!')],
      ['nuage', 'arbre'],
      "Début octobre, à Matadi. Après des mois de ciel gris, le vent se lève d'un coup sur les collines au-dessus du fleuve. Nkenge court décrocher le linge pendant que son voisin Vangu regarde arriver de gros nuages noirs.",
      [
        r('Vangu', 'Tala matuti! Mupepe kele ngolo.', 'Regarde les nuages ! Le vent est fort.'),
        r('Nkenge', 'Mvula ta noka! Kwisa kusadisa mono.', "La pluie va tomber ! Viens m'aider."),
        r('Vangu', 'Mono ke wa nzazi. Nsungi ya mvula me yantika!', "J'entends le tonnerre. La saison des pluies a commencé !", { av: true })
      ]),
    situations: [
      si("Le ciel est noir et le vent se lève. Ta mère a étendu le linge dans la cour. Tu la préviens.", ['Mvula ta noka!', 'Ntoto me yuma.', 'Mupepe kele ve.'], 0, "Mvula ta noka : la pluie va tomber. Ta marque ce qui va arriver."),
      si("En juillet, à Mbanza-Ngungu, ton cousin de Kinshasa grelotte le matin. Tu lui expliques pourquoi.", ['Na sivu, madidi kele mingi.', 'Na sivu, mvula ke noka mingi.', 'Nsungi ya mvula me yantika.'], 0, "Juillet, c'est le sivu, la saison sèche et fraîche. Il n'y pleut presque pas."),
      si("Pendant l'orage, un grand bruit roule dans le ciel. Ton petit frère sursaute ; tu lui dis ce que c'est.", ['Yo kele nzazi.', 'Yo kele mupepe.', 'Yo kele dibungi.'], 0, "Nzazi : le tonnerre. Le vent ne gronde pas comme ça, et le brouillard ne fait aucun bruit."),
      si("Après trois mois sans pluie, la terre de la parcelle est toute dure. Tu le dis à ton père.", ['Ntoto me yuma mingi.', 'Ntoto kele ti masa mingi.', 'Mvula ke noka mingi.'], 0, "Me yuma : c'est devenu sec. Les deux autres phrases disent le contraire.")
    ],
    plusLoin: [
      pl('mvula ya ngolo', 'une grosse pluie, un orage'),
      pl('ntangu ya mvula', 'le temps des pluies'),
      pl('kuduma', 'tonner, gronder', { av: true }),
      pl('mukiama', 'arc-en-ciel', { av: true })
    ]
  }),

  // ═══════════ L2 : le fleuve, les rochers, les arbres ═══════════
  lv('u14-l2', 'Le fleuve et les collines', 'vocabulaire', [
    m('nti', 'nti', 'arbre', 'nom', { autres: ['bois', 'plante'], pl: 'banti', cl: '1a/2 (Ø/ba-)', note: "Na nsi ya nti : à l'ombre, sous l'arbre." }),
    m('matiti', 'matiti', 'herbe', 'nom', { autres: ['herbes', 'mauvaises herbes'], note: "Toujours au pluriel. Kukatula matiti : désherber." }),
    m('dibanga', 'dibanga', 'pierre', 'nom', { autres: ['caillou', 'rocher'], pl: 'mabanga', cl: '5/6 (di-/ma-)', note: "Au pluriel, mabanga. Dans le kikongo des villages, les pierres se disent matadi : c'est le nom de la ville." }),
    m('mongo', 'mongo', 'montagne', 'nom', { autres: ['colline', 'mont'], pl: 'bamongo', cl: '1a/2 (Ø/ba-)', av: true }),
    m('mubu', 'mubu', 'mer', 'nom', { autres: ['océan'], note: "Pour voir le mubu au Congo, il faut aller à Moanda." }),
    m('kisanga', 'kisanga', 'île', 'nom', { pl: 'bisanga', cl: '7/8 (ki-/bi-)', av: true }),
    m('lweka', 'lweka', 'bord', 'nom', { autres: ['côté', 'rive'], note: "Na lweka ya nzadi : au bord du fleuve. Na lweka ya nzo : à côté de la maison.", av: true }),
    m('kukula', 'kukula', 'grandir', 'verbe', { autres: ['pousser', 'croître'], note: "Pour un enfant comme pour une plante : mwana me kula, l'enfant a grandi. On entend aussi kukola.", av: true }),
    m('nseke', 'nseke', 'plaine', 'nom', { autres: ['savane', 'campagne'], note: "Le pays ouvert, sans forêt, qu'on traverse entre Matadi et Mbanza-Ngungu.", av: true })
  ], {
    phrases: [
      p('Nti yai kele nene mingi.', 'Cet arbre est immense.', { vf: ['Cet arbre est très grand.'] }),
      p('Bankombo ke dia matiti.', "Les chèvres mangent l'herbe."),
      p('Matadi kele mbanza ya mabanga.', 'Matadi est une ville de pierres.'),
      p('Mongo kele na lweka ya nzadi.', 'La colline est au bord du fleuve.'),
      p('Nzadi ke kwenda tii na mubu.', "Le fleuve va jusqu'à la mer."),
      p('Kisanga kele na kati ya nzadi.', 'Il y a une île au milieu du fleuve.'),
      p('Banti ke kula nswalu na nsungi ya mvula.', 'Les arbres poussent vite à la saison des pluies.', { av: true }),
      p('Beto mata na zulu ya mongo!', 'Montons en haut de la colline !'),
      p('Vanda na nsi ya nti.', "Assieds-toi à l'ombre de l'arbre.", { vf: ["Assieds-toi sous l'arbre."] }),
      p('Nseke kele ti matiti mingi.', "La plaine est couverte d'herbe.", { av: true })
    ],
    scene: sc('fleuve', 'matin', 'fleuve',
      [LUKENI('montre', 'droite', null, 'Tala nzadi!'), NKENGE('ecoute', 'gauche', null, 'Mubu kele ntama?'), VANGU('assis', 'gauche')],
      ['arbre', 'montagne'],
      "Samedi matin. Tata Lukeni, le professeur de géographie, a emmené quelques élèves sur une colline de rochers qui domine le fleuve. En bas, l'eau file vers l'aval, large et brune.",
      [
        r('Tata Lukeni', 'Tala nzadi! Yo ke kwenda tii na mubu.', "Regardez le fleuve ! Il va jusqu'à la mer."),
        r('Nkenge', 'Mubu kele ntama?', 'La mer est loin ?'),
        r('Tata Lukeni', 'Ee, na Moanda. Kansi tala mabanga yai: Matadi kele mabanga!', "Oui, à Moanda. Mais regardez ces rochers : Matadi, ce sont des pierres !"),
        r('Vangu', 'Mpi nti yai kele nene mingi!', 'Et cet arbre est immense !')
      ]),
    situations: [
      si("Ta petite sœur a trop chaud au soleil. Tu lui proposes de s'asseoir à l'ombre.", ['Vanda na nsi ya nti.', 'Vanda na zulu ya nti.', 'Mata na zulu ya mongo.'], 0, "Na nsi ya nti : sous l'arbre, à l'ombre. Na zulu ya nti, ce serait dans les branches !"),
      si("Un ami de Kikwit te demande où va le fleuve Congo.", ['Nzadi ke kwenda tii na mubu.', 'Nzadi ke kwenda tii na mongo.', 'Nzadi kele ntama ve.'], 0, "Le fleuve finit dans la mer, mubu, à Banana, près de Moanda."),
      si("Un berger cherche où mener ses chèvres. Tu lui montres un coin plein d'herbe.", ['Matiti kele mingi kuna.', 'Mabanga kele mingi kuna.', 'Banti kele mingi kuna.'], 0, "Les chèvres mangent matiti, l'herbe. Les pierres ne les nourriront pas."),
      si("Depuis la colline, tu montres à ton cousin une île au milieu du fleuve.", ['Kisanga kele na kati ya nzadi.', 'Mongo kele na kati ya nzadi.', 'Kisanga kele na lweka ya nzadi.'], 0, "Na kati ya : au milieu de. Na lweka ya, c'est au bord.")
    ],
    plusLoin: [
      pl('nsitu', 'forêt épaisse', { av: true }),
      pl('kumena', 'pousser, germer', { av: true }),
      pl('lweka ya mubu', 'le bord de mer, la plage', { av: true }),
      pl('zulu ya mongo', 'le sommet de la colline')
    ]
  }),

  // ═══════════ L3 : grammaire, le premier, le deuxième ═══════════
  lv('u14-l3', 'Le premier mois, la deuxième fois', 'grammaire', [
    m('kukuma', 'kukuma', 'arriver', 'verbe', { autres: ['atteindre', 'parvenir'], note: "Me kuma : être arrivé. Sivu me kuma : la saison sèche est arrivée." })
  ], {
    fiche: 'g-ordinaux',
    phrases: [
      p('Mvula ke yantika na ngonda ya kumi.', 'La pluie commence en octobre.', { vf: ['La pluie commence au dixième mois.'] }),
      p('Sivu ke kuma na ngonda ya sambanu.', 'La saison sèche arrive en juin.', { av: true }),
      p('Mono kele mwana ya ntete.', "Je suis l'aîné.", { vf: ['Je suis le premier enfant.'] }),
      p('Yandi me kuma ya zole.', 'Il est arrivé deuxième.', { av: true }),
      p('Yai kele mbala ya ntete.', "C'est la première fois."),
      p('Kilumbu ya nsuka ya ngonda.', 'Le dernier jour du mois.'),
      p('Beto ta kwenda na ngonda ya nsambwadi.', 'Nous irons en juillet.', { vf: ['Nous irons au septième mois.'] }),
      p('Mposo ya zole, beto ta vutuka.', 'La deuxième semaine, nous reviendrons.')
    ],
    exercices: [
      ch('Comment dit-on « le premier mois » ?', ['ngonda ya ntete', 'ngonda mosi', 'ntete ngonda'], 0, "Pour un rang : ya + ntete. Ngonda mosi, c'est « un mois »."),
      ch('« Ngonda ya sambanu », c’est…', ['juin', 'juillet', 'six mois'], 0, "Le sixième mois de l'année : juin. Six mois se dirait bangonda sambanu."),
      tr('Yai kele mbala ya ___.', "C'est la première fois.", ['ntete', 'mosi', 'nsuka'], 0, "Premier se dit ntete. Mosi sert à compter (un), pas à ranger."),
      tr('Kilumbu ya ___ ya ngonda.', 'Le dernier jour du mois.', ['nsuka', 'ntete', 'zole'], 0, "Nsuka, la fin : ya nsuka, le dernier."),
      ch('Quelle différence entre « bana zole » et « mwana ya zole » ?', ['deux enfants / le deuxième enfant', 'le deuxième enfant / deux enfants', 'aucune'], 0, "Le nombre seul compte : bana zole. Avec ya devant, il donne le rang : mwana ya zole."),
      tr('Sivu ke kuma na ngonda ya ___.', 'La saison sèche arrive en juin.', ['sambanu', 'tanu', 'nsambwadi'], 0, "Juin est le sixième mois : sambanu."),
      ch('Comment dit-on « décembre » avec les nombres ?', ['ngonda ya kumi na zole', 'ngonda ya kumi', 'ngonda ya zole'], 0, "Décembre est le douzième mois : kumi na zole, dix et deux.")
    ],
    scene: sc('salle-de-classe', 'matin', 'fleuve',
      [LUKENI('ecrit', 'droite', 'craie'), NKENGE('parle', 'gauche', null, 'Ngonda ya sambanu!'), VANGU('assis', 'gauche')],
      ['tableau-noir', 'calendrier'],
      "Lundi, en classe. Tata Lukeni a accroché un grand calendrier à côté du tableau et colorie les mois : en bleu ceux de la pluie, en gris ceux de la saison sèche.",
      [
        r('Tata Lukeni', 'Sivu ke kuma na ngonda ya inki?', 'La saison sèche arrive à quel mois ?'),
        r('Nkenge', 'Ngonda ya sambanu!', 'Au sixième mois, en juin !'),
        r('Tata Lukeni', 'Mbote. Mpi mvula ke yantika na ngonda ya inki?', 'Bien. Et la pluie commence à quel mois ?'),
        r('Vangu', 'Na ngonda ya kumi.', 'Au dixième mois, en octobre.')
      ]),
    situations: [
      si("Ta mère te demande si c'est la première fois que tu pars à Moanda. C'est bien la première.", ['Ee, yai kele mbala ya ntete.', 'Ee, mono kwendaka mbala mingi.', 'Ve, yai kele mbala ya zole.'], 0, "Mbala ya ntete : la première fois. Mbala mingi voudrait dire « souvent »."),
      si("Tu présentes ta famille : tu es le deuxième enfant.", ['Mono kele mwana ya zole.', 'Mono kele ti bana zole.', 'Mono kele mwana ya ntete.'], 0, "Ya zole : le deuxième. Mono kele ti bana zole voudrait dire que tu as deux enfants !"),
      si("Ton ami te demande quand vous partez en vacances. Vous partez en juillet.", ['Beto ta kwenda na ngonda ya nsambwadi.', 'Beto kwendaka na ngonda ya nsambwadi.', 'Beto ta kwenda bangonda nsambwadi.'], 0, "Juillet, le septième mois : ngonda ya nsambwadi. Ta pour le futur ; kwendaka raconterait un voyage déjà fait.")
    ]
  }),

  // ═══════════ L4 : dialogue, une nuit après la pluie ═══════════
  lv('u14-l4', 'Les étoiles après la pluie', 'dialogue', [
    m('mbwetete', 'mbwetete', 'étoile', 'nom', { pl: 'bambwetete', cl: '1a/2 (Ø/ba-)', av: true }),
    m('kupela', 'kupela', 'briller', 'verbe', { autres: ["s'allumer", 'luire'], note: "Bambwetete ke pela : les étoiles brillent.", av: true })
  ], {
    phrases: [],
    dialogue: {
      contexte: "Neuf heures du soir. L'orage est passé ; Nkenge et Vangu sont sortis dans la cour, où l'air sent la terre mouillée.",
      personnes: { A: 'Nkenge', B: 'Vangu' },
      repliques: [
        r('A', 'Vangu, tala zulu! Mvula me mana.', 'Vangu, regarde le ciel ! La pluie est finie.'),
        r('B', 'Ee. Tala ngonda ti bambwetete!', 'Oui. Regarde la lune et les étoiles !'),
        r('A', 'Bambwetete ke pela mingi na mpimpa yai.', 'Les étoiles brillent fort cette nuit.'),
        r('B', 'Na sivu, matuti kele mingi. Beto ke mona bambwetete ve.', "En saison sèche, il y a beaucoup de nuages. On ne voit pas les étoiles."),
        r('A', 'Mpi beto ta kwenda na Moanda na sivu?', 'Et nous irons à Moanda pendant la saison sèche ?'),
        r('B', 'Ee, na ngonda ya nsambwadi. Mono ta mona mubu mbala ya ntete!', 'Oui, en juillet. Je verrai la mer pour la première fois !'),
        r('A', 'Mubu kele nene kuluta nzadi?', 'La mer est plus grande que le fleuve ?'),
        r('B', 'Tata Lukeni ke tuba nde mubu kele nene mingi kuluta nzadi.', 'Tata Lukeni dit que la mer est bien plus grande que le fleuve.'),
        r('A', 'Mono mpi ke zola kumona yo!', 'Moi aussi, je veux la voir !'),
        r('B', 'Kwisa ti beto! Beto ta kwenda yonso.', 'Viens avec nous ! On ira tous ensemble.')
      ]
    },
    exercices: [
      ch('Quel temps fait-il ce soir-là ?', ['La pluie est finie, le ciel est dégagé.', 'Il pleut très fort.', 'Il y a du brouillard.'], 0, "« Mvula me mana » : la pluie est finie ; on voit la lune et les étoiles."),
      ch("D'après Vangu, pourquoi voit-on peu les étoiles en saison sèche ?", ['Il y a beaucoup de nuages.', 'Il fait trop chaud.', 'Les nuits sont trop courtes.'], 0, "« Na sivu, matuti kele mingi. »"),
      ch('Quand iront-ils à Moanda ?', ['En juillet', 'En octobre', 'En décembre'], 0, "« Na ngonda ya nsambwadi » : au septième mois, en juillet."),
      ch('Que va voir Vangu pour la première fois ?', ['La mer', 'Le fleuve', 'Une île'], 0, "« Mono ta mona mubu mbala ya ntete ! »")
    ],
    scene: sc('parcelle', 'nuit', 'fleuve',
      [NKENGE('montre', 'droite', null, 'Vangu, tala zulu!'), VANGU('rit', 'gauche', null, 'Tala ngonda ti bambwetete!')],
      ['lune'],
      "Neuf heures du soir, après l'orage. Les toits gouttent encore, mais le ciel s'est vidé d'un coup au-dessus du fleuve."),
    situations: [
      si("Il a plu tout l'après-midi, et maintenant c'est fini. Tu le dis à ta mère, qui attend pour sortir.", ['Mvula me mana.', 'Mvula ke noka ngolo.', 'Mvula ta noka.'], 0, "Me mana : c'est fini. Les deux autres phrases la feraient rester à la maison."),
      si("Tu montres les étoiles à ton petit frère.", ['Tala bambwetete!', 'Tala matuti!', 'Tala mabanga!'], 0, "Bambwetete : les étoiles. Matuti, ce sont les nuages, et mabanga, les pierres."),
      si("Ton ami de Kikwit te demande si la mer est plus grande que le fleuve. Tu le confirmes.", ['Ee, mubu kele nene kuluta nzadi.', 'Ve, nzadi kele nene kuluta mubu.', 'Mubu kele ntama ve.'], 0, "Kuluta compare : la mer dépasse le fleuve.")
    ]
  })
], {
  images: { matuti: 'nuage', nti: 'arbre', mongo: 'montagne', mwini: 'soleil' },
  noms: ['nkenge', 'vangu', 'lukeni', 'moanda'],
  fiche: {
    id: 'g-ordinaux',
    titre: 'Le premier, le deuxième : les rangs et les mois',
    resume: "Pour donner un rang, on met ya devant le nombre : mwana ya zole, le deuxième enfant. Premier se dit ya ntete, dernier ya nsuka. Les mois se comptent de la même façon.",
    blocs: [
      T("Tu sais déjà compter : bana zole, deux enfants. Pour ranger, c'est-à-dire dire « le premier, le deuxième, le troisième », on prend le même nombre et on le relie au nom par ya : mwana ya zole, le deuxième enfant ; mbala ya tatu, la troisième fois. Seul « premier » a son mot à lui : ntete, que tu connais déjà au sens de « d'abord »."),
      TAB(['Compter', 'Ranger', 'Français'], [
        ['mbala mosi', 'mbala ya ntete', 'une fois / la première fois'],
        ['bana zole', 'mwana ya zole', 'deux enfants / le deuxième enfant'],
        ['bilumbu tatu', 'kilumbu ya tatu', 'trois jours / le troisième jour'],
        ['bamposo iya', 'mposo ya iya', 'quatre semaines / la quatrième semaine'],
        ['(pas de nombre)', 'kilumbu ya nsuka', 'le dernier jour']
      ]),
      T("Les mois suivent cette règle : ngonda ya ntete, le premier mois, c'est janvier ; ngonda ya zole, février ; et ainsi de suite jusqu'à ngonda ya kumi na zole, décembre. C'est ainsi qu'on les compte dans les textes en kikongo ya leta, et tout le monde les comprend."),
      TAB(['Mois', 'Kikongo ya leta', 'Mois', 'Kikongo ya leta'], [
        ['janvier', 'ngonda ya ntete', 'juillet', 'ngonda ya nsambwadi'],
        ['février', 'ngonda ya zole', 'août', 'ngonda ya nana'],
        ['mars', 'ngonda ya tatu', 'septembre', 'ngonda ya uvwa'],
        ['avril', 'ngonda ya iya', 'octobre', 'ngonda ya kumi'],
        ['mai', 'ngonda ya tanu', 'novembre', 'ngonda ya kumi na mosi'],
        ['juin', 'ngonda ya sambanu', 'décembre', 'ngonda ya kumi na zole']
      ]),
      EX(
        ['Sivu ke kuma na ngonda ya sambanu.', 'La saison sèche arrive en juin.', true],
        ['Yai kele mbala ya ntete.', "C'est la première fois."],
        ['Mono kele mwana ya ntete.', "Je suis l'aîné."],
        ['Kilumbu ya nsuka ya ngonda.', 'Le dernier jour du mois.']
      ),
      A("Dans la conversation, beaucoup de gens disent tout simplement le nom français du mois : « na juillet ». Ne t'en étonne pas. Mais retiens la règle avec ya : elle sert pour tout le reste : les enfants d'une famille (mwana ya ntete, l'aîné), les jours, les semaines, les places dans une file. Attention à ne pas confondre : mbala mosi, une fois ; mbala ya ntete, la première fois.")
    ]
  }
});
