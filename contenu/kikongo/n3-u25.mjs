import { m, p, ch, tr, r, sc, si, pl, lv, unite, P, T, A, TAB, EX } from './n2-aides.mjs';

// ── U25, de Kikwit à Bandundu : Luvuezo et son père, la piste, puis la baleinière ──
const LUVUEZO = P('Luvuezo', 'ado', 'f', 'robe', 'miel', 'tresses');
const KINZONZI = P('Tata Kinzonzi', 'adulte', 'm', 'chemise', 'brun', 'casquette');
const MVUEZOLO = P('Kapitene Mvuezolo', 'adulte', 'm', 'tshirt', 'ebene', 'casquette');

export const u25 = unite({
  id: 'u25',
  titre: 'Routes, pistes et fleuve',
  objectif: "Parler de la route, de la piste et du pont, de la rivière, du port et de la baleinière ; dire l'état des routes et expliquer pourquoi (parce que, c'est pourquoi, même si).",
  grammaire: ['g-cause'],
  culture: {
    titre: 'Bandundu, où les rivières servent de routes',
    texte:
      "Dans l'ancienne province de Bandundu, les grandes rivières, le Kwango, le Kwilu, le Kasaï, sont des routes à part entière. Les baleinières, de longues barques en bois couvertes d'une bâche et poussées par un moteur, descendent vers Kinshasa chargées de sacs de manioc, de maïs, d'huile de palme et de passagers assis sur les marchandises. Le voyage dure plusieurs jours ; on dort à bord et l'on achète du poisson aux pêcheurs qui s'approchent en pirogue.\n\n" +
      "Sur terre, la grande route goudronnée relie Kinshasa à Kikwit, mais les pistes en terre qui mènent aux villages deviennent, à la saison des pluies, des rivières de boue. Les camions s'y enfoncent, les passagers descendent pousser, et un pont de bois emporté peut couper un village pendant des semaines. Au Kongo-Central, c'est le fleuve et la mer qui commandent : Matadi est le grand port du pays, d'où le chemin de fer et la route montent vers Kinshasa."
  }
}, [
  // ═══════════ L1 : la piste et le pont ═══════════
  lv('u25-l1', 'La piste sous la pluie', 'vocabulaire', [
    m('nzila-ya-ntoto', 'nzila ya ntoto', 'piste', 'expression', { autres: ['route en terre', 'chemin de terre'], note: "Mot à mot « chemin de terre ». Une route goudronnée se dit souvent nzila ya gudron." }),
    m('kiamvu', 'kiamvu', 'pont', 'nom', { pl: 'biamvu', cl: '7/8 (ki-/bi-)', note: "Beaucoup disent aussi pont, à la française. C'est aussi un nom de personne.", av: true }),
    m('potopoto', 'potopoto', 'boue', 'nom', { autres: ['bourbier'], note: "Comme en lingala." }),
    m('kamio', 'kamio', 'camion', 'nom', { pl: 'bakamio', cl: '1a/2 (Ø/ba-)', note: 'Du français.', av: true }),
    m('kukangama', 'kukangama', 'être bloqué', 'verbe', { autres: ['être coincé', "s'embourber", 'rester pris'], note: "Kamio me kangama na potopoto : le camion est embourbé.", av: true }),
    m('kutambusa', 'kutambusa', 'conduire', 'verbe', { autres: ['faire avancer', 'piloter'], note: "De kutambula, marcher, avec -isa : faire marcher. Kutambusa kamio : conduire un camion.", av: true })
  ], {
    phrases: [
      p('Nzila ya ntoto kele mbi na mvula.', 'La piste est mauvaise sous la pluie.'),
      p('Kamio me kangama na potopoto.', 'Le camion est embourbé.', { av: true }),
      p('Kiamvu yai me beba.', 'Ce pont est abîmé.', { av: true }),
      p('Potopoto kele mingi na nzila.', 'Il y a beaucoup de boue sur la route.'),
      p('Tata ke tambusa kamio malembe.', 'Papa conduit le camion doucement.', { av: true }),
      p('Beto fwete pusa kamio!', 'Il faut pousser le camion !'),
      p('Bantu ke bongisa kiamvu.', 'Des gens réparent le pont.', { av: true }),
      p('Mabulu kele mingi na nzila.', 'Il y a beaucoup de trous sur la route.'),
      p('Na sivu, nzila kele mbote.', 'En saison sèche, la route est bonne.'),
      p('Kamio ke luta na zulu ya kiamvu.', 'Le camion passe sur le pont.', { av: true })
    ],
    scene: sc('arret-bus', 'midi', 'savane',
      [LUVUEZO('montre', 'droite', null, 'Kamio me kangama!'), KINZONZI('parle', 'gauche', null, 'Nzila ya ntoto kele mbi.')],
      ['route', 'pont'],
      "Sur la route de Kikwit à Bandundu, en pleine saison des pluies. Le camion de marchandises où voyagent Luvuezo et son père, Tata Kinzonzi, s'arrête : devant eux, un autre camion est enfoncé jusqu'aux roues dans la boue rouge.",
      [
        r('Luvuezo', 'Tata, tala! Kamio me kangama na potopoto.', 'Papa, regarde ! Le camion est embourbé.', { av: true }),
        r('Tata Kinzonzi', 'Ee. Nzila ya ntoto kele mbi na ntangu ya mvula.', 'Oui. La piste est mauvaise à la saison des pluies.'),
        r('Luvuezo', 'Beto fwete pusa kamio!', 'Il faut pousser le camion !')
      ]),
    situations: [
      si("Le camion devant vous est embourbé. Le chauffeur demande l'aide de tous les passagers.", ['Beto pusa kamio!', 'Beto lala na kamio!', 'Beto kwenda na makulu!'], 0, "Beto + verbe : faisons ensemble. Kupusa : pousser."),
      si("Ton père demande pourquoi le camion n'avance plus. Il est pris dans la boue.", ['Kamio me kangama na potopoto.', 'Kamio me kuma na Bandundu.', 'Kamio ke luta na kiamvu.'], 0, "Me kangama : il est bloqué. Les deux autres phrases disent qu'il avance ou qu'il est arrivé.", { av: true }),
      si("Les planches du pont sont cassées. Tu préviens le chauffeur.", ['Keba, kiamvu me beba!', 'Keba, kiamvu kele mpa!', 'Luta nswalu na kiamvu!'], 0, "Me beba : abîmé. Un pont neuf (mpa) ne demanderait pas tant de prudence !", { av: true }),
      si("Un ami de Kinshasa demande si la piste est praticable. En saison sèche, oui.", ['Na sivu, nzila kele mbote.', 'Na sivu, nzila kele mbi.', 'Na mvula, nzila kele mbote.'], 0, "Sivu : la saison sèche. Sous la pluie, la piste devient de la boue.")
    ],
    plusLoin: [
      pl('nzila ya kibende', 'le chemin de fer', { av: true }),
      pl('gudron', 'le goudron, la route goudronnée', { av: true }),
      pl('kutelemisa', 'arrêter (un véhicule)', { av: true }),
      pl('ntoto ya mbwaki', 'la terre rouge', { av: true })
    ]
  }),

  // ═══════════ L2 : le port et la baleinière ═══════════
  lv('u25-l2', 'Au port de Bandundu', 'vocabulaire', [
    m('baleniele', 'baleniele', 'baleinière', 'nom', { pl: 'babaleniele', cl: '1a/2 (Ø/ba-)', note: "Du français. Une longue barque en bois, couverte d'une bâche et poussée par un moteur.", av: true }),
    m('kapitene', 'kapitene', 'capitaine', 'nom', { pl: 'bakapitene', cl: '1a/2 (Ø/ba-)', note: "Du français. Le patron du bateau.", av: true }),
    m('kumatisa', 'kumatisa', 'charger', 'verbe', { autres: ['faire monter', 'embarquer'], note: "De kumata, monter, avec -isa. Le contraire : kulumusa, faire descendre, décharger.", av: true }),
    m('kusabuka', 'kusabuka', 'traverser', 'verbe', { autres: ['passer de l’autre côté'], note: "Surtout pour une rivière : kusabuka nzadi.", av: true }),
    m('kudinda', 'kudinda', 'couler', 'verbe', { autres: ['sombrer', "s'enfoncer dans l'eau"], av: true }),
    m('kubenda', 'kubenda', 'tirer', 'verbe', { note: "Benda bwatu na lweka : tire la pirogue sur la rive." })
  ], {
    phrases: [
      p('Baleniele ke kwenda na Kinshasa.', 'La baleinière va à Kinshasa.', { av: true }),
      p('Bantu ke matisa basaku na baleniele.', 'Les gens chargent les sacs sur la baleinière.', { av: true }),
      p('Kapitene ke tala nzadi.', 'Le capitaine regarde la rivière.', { av: true }),
      p('Beto ta sabuka nzadi na bwatu.', 'Nous traverserons la rivière en pirogue.', { av: true }),
      p('Kana bima kele mingi, baleniele ta dinda.', "S'il y a trop de marchandises, la baleinière coulera.", { av: true }),
      p('Benda bwatu na lweka!', 'Tire la pirogue sur la rive !'),
      p('Kapitene ke lumusa bima na lweka.', 'Le capitaine décharge les marchandises sur la rive.', { av: true }),
      p('Nzadi yai kele nene mingi.', 'Cette rivière est très large.'),
      p('Baleniele ke baka bilumbu mingi tii na Kinshasa.', 'La baleinière met plusieurs jours pour aller à Kinshasa.', { av: true }),
      p('Bana ke tala masuwa ya nene.', 'Les enfants regardent le grand bateau.')
    ],
    scene: sc('fleuve', 'matin', 'fleuve',
      [MVUEZOLO('montre', 'droite', null, 'Beno matisa basaku nswalu!'), LUVUEZO('ecoute', 'gauche'), KINZONZI('parle', 'gauche', null, 'Yo ke baka bilumbu mingi.')],
      ['bateau', 'pirogue'],
      "Le lendemain, au port de Bandundu. Des baleinières attendent au bord de l'eau, leurs bâches bleues tendues sur des arceaux. Les porteurs y montent des sacs de manioc et de maïs pour Kinshasa.",
      [
        r('Kapitene Mvuezolo', 'Beno matisa basaku nswalu! Baleniele ke katuka na midi.', 'Chargez les sacs vite ! La baleinière part à midi.', { av: true }),
        r('Luvuezo', 'Tata, baleniele yai ke kwenda na Kinshasa?', 'Papa, cette baleinière va à Kinshasa ?', { av: true }),
        r('Tata Kinzonzi', 'Ee. Yo ke baka bilumbu mingi.', 'Oui. Ça prend plusieurs jours.')
      ]),
    situations: [
      si("Le capitaine veut que les porteurs chargent les sacs plus vite.", ['Beno matisa basaku nswalu!', 'Beno lumusa basaku nswalu!', 'Beno losa basaku na nzadi!'], 0, "Kumatisa : charger, faire monter. Kulumusa, c'est décharger.", { av: true }),
      si("Ton petit frère demande ce qui arrive si on met trop de sacs dans la baleinière.", ['Yo ta dinda.', 'Yo ta kuma nswalu.', 'Yo ta yuma.'], 0, "Kudinda : couler. Trop chargée, une barque ne va pas plus vite !", { av: true }),
      si("Vous devez aller sur l'autre rive. Ton père dit que vous prendrez une pirogue.", ['Beto ta sabuka nzadi na bwatu.', 'Beto ta sabuka nzadi na kamio.', 'Beto ta loba na bwatu.'], 0, "Kusabuka : traverser. Un camion ne traverse pas la rivière, et kuloba veut dire pêcher.", { av: true }),
      si("La pirogue arrive au bord. Le pêcheur te demande de l'aider à la sortir de l'eau.", ['Ee, beto benda bwatu na lweka!', 'Ee, beto pusa bwatu na kati ya nzadi!', 'Ee, beto losa bwatu!'], 0, "Kubenda : tirer. Na lweka : sur la rive.")
    ],
    plusLoin: [
      pl('nkayi', 'la pagaie (autre mot)', { av: true }),
      pl('nsampa', 'la bâche, la tente', { av: true }),
      pl('motele', 'le moteur', { av: true }),
      pl('bato', 'le bateau (autre mot)', { av: true })
    ]
  }),

  // ═══════════ L3 : grammaire, pourquoi ? parce que… ═══════════
  lv('u25-l3', 'Pourquoi ? Parce que…', 'grammaire', [
    m('kikuma', 'kikuma', 'cause', 'nom', { autres: ['raison', 'motif'], pl: 'bikuma', cl: '7/8 (ki-/bi-)', note: "Kikuma ya inki ? : pour quelle raison ?", av: true }),
    m('yo-yina', 'yo yina', "c'est pourquoi", 'expression', { autres: ["c'est pour ça que", 'donc'], note: "Mot à mot « c'est cela ». Il annonce la conséquence.", av: true })
  ], {
    fiche: 'g-cause',
    phrases: [
      p('Sambu na inki nzila kele mbi?', 'Pourquoi la route est-elle mauvaise ?'),
      p('Sambu mvula nokaka mingi.', "Parce qu'il a beaucoup plu."),
      p('Mvula nokaka mingi, yo yina nzila me beba.', "Il a beaucoup plu, c'est pourquoi la route est abîmée.", { av: true }),
      p('Kiamvu me bwa, yo yina beto ke vingila.', "Le pont s'est effondré, c'est pourquoi nous attendons.", { av: true }),
      p('Kikuma ya mpasi yai kele inki?', 'Quelle est la cause de ce problème ?', { av: true }),
      p('Kamio ke kwenda ve, sambu esanse me konda.', "Le camion n'avance pas, parce qu'il n'y a plus d'essence."),
      p('Ata nzila kele mbi, beto ta kuma.', 'Même si la route est mauvaise, nous arriverons.', { av: true }),
      p('Yo yina bantu ke zola baleniele.', "C'est pour ça que les gens aiment la baleinière.", { av: true })
    ],
    exercices: [
      tr('___ na inki nzila kele mbi?', 'Pourquoi la route est-elle mauvaise ?', ['Sambu', 'Kana', 'Ata'], 0, "Sambu na inki ? : pourquoi ? Mot à mot « pour quoi ? »."),
      ch("Comment réponds-tu « Parce qu'il a beaucoup plu » ?", ['Sambu mvula nokaka mingi.', 'Kana mvula ke noka mingi.', 'Yo yina mvula nokaka mingi.'], 0, "Sambu : parce que, il donne la cause. Kana, c'est « si », et yo yina annonce une conséquence.", { av: true }),
      tr('Mvula nokaka mingi, ___ nzila me beba.', "Il a beaucoup plu, c'est pourquoi la route est abîmée.", ['yo yina', 'sambu', 'kana'], 0, "La cause vient d'abord, puis yo yina et la conséquence.", { av: true }),
      ch('Que veut dire « Ata nzila kele mbi, beto ta kuma » ?', ['Même si la route est mauvaise, nous arriverons.', 'Parce que la route est mauvaise, nous arriverons.', "Si la route est mauvaise, nous n'arriverons pas."], 0, "Ata : même si. On arrivera malgré la route.", { av: true }),
      ch('Lequel annonce la conséquence (« donc, c’est pourquoi ») ?', ['yo yina', 'sambu', 'sambu na inki'], 0, "Sambu donne la cause ; yo yina, la conséquence ; sambu na inki pose la question."),
      tr('Kamio ke kwenda ve, ___ esanse me konda.', "Le camion n'avance pas, parce qu'il n'y a plus d'essence.", ['sambu', 'yo yina', 'ata'], 0, "Après le fait, sambu donne la raison."),
      ch('« Kikuma » veut dire…', ['la cause, la raison', 'le pont', 'la piste'], 0, "Kikuma ya inki ? : pour quelle raison ? Le pont, c'est kiamvu.", { av: true })
    ],
    scene: sc('fleuve', 'midi', 'fleuve',
      [LUVUEZO('parle', 'droite', null, 'Mpi kiamvu?'), KINZONZI('parle', 'gauche', null, 'Kiamvu me bwa.')],
      ['bateau'],
      "Midi moins le quart, sur le quai. Luvuezo s'assoit sur un sac et regarde la rivière. Elle aurait préféré rentrer en camion, comme à l'aller.",
      [
        r('Luvuezo', 'Tata, sambu na inki beto ke kwenda na baleniele?', 'Papa, pourquoi est-ce qu’on prend la baleinière ?', { av: true }),
        r('Tata Kinzonzi', 'Mvula nokaka mingi, yo yina nzila me beba.', "Il a beaucoup plu, c'est pourquoi la route est abîmée.", { av: true }),
        r('Luvuezo', 'Mpi kiamvu?', 'Et le pont ?'),
        r('Tata Kinzonzi', 'Kiamvu me bwa. Kansi nzadi kele mbote.', "Le pont s'est effondré. Mais la rivière, elle, est bonne.", { av: true })
      ]),
    situations: [
      si("Ton professeur demande pourquoi tu es en retard. Le bus est tombé en panne.", ['Sambu bisi bebaka.', 'Yo yina bisi bebaka.', 'Kana bisi me beba.'], 0, "Sambu : parce que. Yo yina et kana ne donnent pas la cause.", { av: true }),
      si("Tu expliques au chauffeur d'une moto que le pont est tombé et que c'est pour ça que tout le monde attend.", ['Kiamvu me bwa, yo yina beto ke vingila.', 'Kiamvu me bwa sambu beto ke vingila.', 'Kiamvu kele mpa, yo yina beto ke vingila.'], 0, "La cause, puis yo yina et la conséquence. La deuxième phrase dirait que le pont est tombé parce que vous attendez !", { av: true }),
      si("Ta mère s'inquiète du voyage. Tu la rassures : même si la route est mauvaise, vous arriverez.", ['Ata nzila kele mbi, beto ta kuma.', 'Sambu nzila kele mbi, beto ta kuma ve.', 'Kana nzila kele mbi, beto ta kuma ve.'], 0, "Ata : même si. Les deux autres phrases annoncent que vous n'arriverez pas.", { av: true })
    ]
  }),

  // ═══════════ L4 : dialogue, la place sur la baleinière ═══════════
  lv('u25-l4', 'Deux places pour Kinshasa', 'dialogue', [
    m('nkatu', 'nkatu', 'pas du tout', 'adverbe', { autres: ['rien', 'aucun', 'jamais'], note: "Renforce la négation : ve, nkatu ! non, pas du tout ! Kima nkatu : rien du tout.", av: true }),
    m('kusoba', 'kusoba', 'changer', 'verbe', { autres: ['échanger', 'faire la monnaie'], note: "Kusoba mbongo : changer de l'argent, faire la monnaie.", av: true })
  ], {
    phrases: [],
    dialogue: {
      contexte: "Sur le quai, Tata Kinzonzi discute le prix du voyage avec le capitaine de la baleinière. Luvuezo garde les sacs.",
      personnes: { A: 'Tata Kinzonzi', B: 'Kapitene Mvuezolo' },
      repliques: [
        r('A', 'Mbote, kapitene. Baleniele na nge ke katuka ntangu ikwa?', "Bonjour, capitaine. Ta baleinière part à quelle heure ?", { av: true }),
        r('B', 'Na midi, kana mvula ke noka ve.', "À midi, s'il ne pleut pas."),
        r('A', 'Beto kele zole, ti basaku tanu ya madioko. Ntalu kele ikwa?', 'Nous sommes deux, avec cinq sacs de manioc. C’est combien ?'),
        r('B', 'Mafunda makumi tanu sambu na beno yonso.', 'Cinquante mille pour le tout.'),
        r('A', 'Yo kele mingi! Lumusa fioti, kapitene.', 'C’est beaucoup ! Baisse un peu, capitaine.'),
        r('B', 'Mafunda makumi iya. Mono ta soba ntalu diaka ve.', 'Quarante mille. Je ne changerai plus le prix.', { av: true }),
        r('A', 'Mbote. Kansi baleniele na nge kele ngolo? Yo ta dinda ve?', 'Bien. Mais ta baleinière est solide ? Elle ne coulera pas ?', { av: true }),
        r('B', 'Ve, nkatu! Mono me sala kisalu yai bamvula makumi zole.', 'Non, pas du tout ! Je fais ce métier depuis vingt ans.', { av: true }),
        r('A', 'Mbote. Luvuezo, nata basaku na baleniele!', 'Bien. Luvuezo, porte les sacs à la baleinière !')
      ]
    },
    exercices: [
      ch('À quelle heure part la baleinière ?', ["À midi, s'il ne pleut pas", 'Le soir', 'Demain matin'], 0, "« Na midi, kana mvula ke noka ve. »"),
      ch('Combien Tata Kinzonzi paie-t-il finalement ?', ['Quarante mille francs', 'Cinquante mille francs', 'Cinq mille francs'], 0, "Le capitaine demande makumi tanu (50), puis baisse à makumi iya (40) mille."),
      ch("Qu'emportent-ils ?", ['Cinq sacs de manioc', 'Des poules', 'Du poisson fumé'], 0, "« Basaku tanu ya madioko » : cinq sacs de manioc."),
      ch('Pourquoi le capitaine est-il sûr de sa baleinière ?', ['Il fait ce métier depuis vingt ans.', 'Elle est neuve.', 'Elle a deux moteurs.'], 0, "« Mono me sala kisalu yai bamvula makumi zole. »")
    ],
    scene: sc('fleuve', 'matin', 'fleuve',
      [KINZONZI('parle', 'droite', null, 'Ntalu kele ikwa?'), MVUEZOLO('parle', 'gauche', null, 'Ve, nkatu!'), LUVUEZO('porte', 'gauche', 'manioc')],
      ['bateau'],
      "Onze heures, sur le quai de Bandundu. Le capitaine Mvuezolo, casquette sur les yeux, compte déjà ses passagers. Tata Kinzonzi s'approche, la liasse de billets dans la poche."),
    situations: [
      si("Le capitaine annonce un prix trop élevé. Tu marchandes.", ['Lumusa fioti, kapitene.', 'Pesa mono mbongo, kapitene.', 'Matondo mingi, kapitene!'], 0, "Kulumusa : faire baisser. On remercie après, pas avant d'avoir le bon prix !"),
      si("Ta mère demande si tu as eu peur sur la baleinière. Pas du tout.", ['Ve, nkatu!', 'Ee, mingi!', 'Mono ke wa nzala.'], 0, "Nkatu renforce le non : pas du tout. La troisième phrase dirait que tu as faim.", { av: true }),
      si("Tu n'as qu'un gros billet et le vendeur de poisson du quai n'a pas de monnaie. Tu demandes à ton voisin de changer ton billet.", ['Nge lenda soba mono mbongo yai?', 'Nge lenda futa mono mbongo yai?', 'Nge lenda tanga mbongo yai?'], 0, "Kusoba mbongo : changer de l'argent, faire la monnaie. Futa, c'est payer ; tanga, compter.", { av: true })
    ]
  })
], {
  images: { kiamvu: 'pont' },
  noms: ['luvuezo', 'kinzonzi', 'mvuezolo', 'kasai', 'kwango'],
  fiche: {
    id: 'g-cause',
    titre: "Pourquoi ? Parce que… C'est pourquoi… : sambu, yo yina, ata",
    resume: "Sambu na inki ? (pourquoi ?) ; sambu… (parce que, la cause) ; … yo yina … (c'est pourquoi, la conséquence) ; ata… (même si).",
    blocs: [
      T("Quand la route est coupée, tout le monde demande pourquoi. La question se fait avec sambu na inki ?, mot à mot « pour quoi ? » : sambu na inki nzila kele mbi ?, pourquoi la route est-elle mauvaise ? La réponse commence par sambu, « parce que » : sambu mvula nokaka mingi, parce qu'il a beaucoup plu."),
      TAB(['Pour…', 'Mot', 'Exemple', 'Français'], [
        ['demander la raison', 'sambu na inki ?', 'Sambu na inki beto ke vingila ?', 'Pourquoi attendons-nous ?'],
        ['donner la cause', 'sambu', 'Sambu kiamvu me bwa.', "Parce que le pont s'est effondré."],
        ['annoncer la conséquence', 'yo yina', 'Mvula nokaka, yo yina nzila me beba.', "Il a plu, c'est pourquoi la route est abîmée."],
        ['malgré un obstacle', 'ata', 'Ata nzila kele mbi, beto ta kuma.', 'Même si la route est mauvaise, nous arriverons.'],
        ['nommer la cause', 'kikuma', 'Kikuma kele inki ?', 'Quelle est la cause ?']
      ]),
      T("Sambu et yo yina disent la même chose dans deux ordres différents. Avec sambu, tu dis d'abord le fait, puis sa cause : nzila me beba, sambu mvula nokaka mingi. Avec yo yina, tu dis d'abord la cause, puis le fait : mvula nokaka mingi, yo yina nzila me beba. Choisis selon ce que tu veux mettre en avant."),
      T("Ata, « même si », annonce un obstacle qui n'empêche rien : ata nzila kele mbi, beto ta kuma. Avec un nom, il veut dire « même » : ata mosi ve, pas même un seul."),
      EX(
        ['Sambu na inki nzila kele mbi?', 'Pourquoi la route est-elle mauvaise ?'],
        ['Sambu mvula nokaka mingi.', "Parce qu'il a beaucoup plu."],
        ['Kiamvu me bwa, yo yina beto ke vingila.', "Le pont s'est effondré, c'est pourquoi nous attendons.", true],
        ['Ata nzila kele mbi, beto ta kuma.', 'Même si la route est mauvaise, nous arriverons.', true]
      ),
      A("Une flèche pour t'en souvenir : cause → yo yina → conséquence. Et dans l'autre sens : conséquence ← sambu ← cause. Sambu regarde en arrière, yo yina regarde en avant.")
    ]
  }
});
