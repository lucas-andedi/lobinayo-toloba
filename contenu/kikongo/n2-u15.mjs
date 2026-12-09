import { m, p, ch, tr, r, sc, si, pl, lv, unite, P, T, A, TAB, EX } from './n2-aides.mjs';

// ── U15, Kikwit : la récolte de Mama Lufuma et de son fils Nsiala ──
const NSIALA = P('Nsiala', 'ado', 'm', 'tshirt', 'brun', 'courts');
const LUFUMA = P('Mama Lufuma', 'adulte', 'f', 'pagne', 'ebene', 'foulard');
const KAFUTI = P('Tata Kafuti', 'adulte', 'm', 'chemise', 'cannelle', 'casquette');

export const u15 = unite({
  id: 'u15',
  titre: 'Fruits et produits des champs',
  objectif: "Nommer les fruits et les produits des champs, parler du travail de la terre, et vendre sa récolte en discutant le poids et le prix.",
  grammaire: ['g-derives'],
  culture: {
    titre: 'Le Kwilu nourrit Kinshasa',
    texte:
      "Si tu prends la route de Kikwit à Kinshasa, tu croiseras des camions chargés jusqu'au ciel : sacs de manioc séché, de maïs, d'arachides, bidons d'huile de palme, régimes de bananes plantains, avec des passagers assis tout en haut. Le Kwilu et le Kwango font partie des grandes terres qui nourrissent la capitale. Dans les villages, le travail des champs se fait surtout à la main, à la houe, et ce sont très souvent les femmes qui le portent.\n\n" +
      "Le palmier à huile a une longue histoire dans la région. Au début du XXe siècle, une compagnie britannique de savon et d'huile s'installa dans le Kwilu, à Leverville, aujourd'hui Lusanga, et des milliers d'hommes furent employés à couper les noix de palme, souvent dans des conditions très dures. Aujourd'hui encore, l'huile rouge de palme, mafuta ya ngazi, est dans presque toutes les marmites de la région."
  }
}, [
  // ═══════════ L1 : les fruits ═══════════
  lv('u15-l1', 'Les fruits du marché', 'vocabulaire', [
    m('manga', 'manga', 'mangue', 'nom', { autres: ['manguier'], pl: 'bamanga', cl: '1a/2 (Ø/ba-)', note: "Nti ya manga : le manguier, l'arbre qu'on trouve dans presque toutes les parcelles." }),
    m('savoka', 'savoka', 'avocat', 'nom', { pl: 'basavoka', cl: '1a/2 (Ø/ba-)', note: "Le fruit, pas l'homme de loi ! Le même mot se dit en lingala.", av: true }),
    m('nanasi', 'nanasi', 'ananas', 'nom', { pl: 'bananasi', cl: '1a/2 (Ø/ba-)', note: "On entend aussi ananasi.", av: true }),
    m('dikondo', 'dikondo', 'banane plantain', 'nom', { autres: ['plantain', 'banane'], pl: 'makondo', cl: '5/6 (di-/ma-)', note: "La grosse banane qu'on cuit ou qu'on frit. Au pluriel, makondo.", av: true }),
    m('ndimu', 'ndimu', 'citron', 'nom', { autres: ['citron vert'], pl: 'bandimu', cl: '1a/2 (Ø/ba-)', av: true }),
    m('nsafu', 'nsafu', 'safou', 'nom', { autres: ['prune africaine'], pl: 'bansafu', cl: '1a/2 (Ø/ba-)', note: "Le petit fruit violet qu'on fait ramollir dans l'eau chaude ou sur la braise, et qu'on mange avec du manioc." }),
    m('kubuka', 'kubuka', 'cueillir', 'verbe', { autres: ['casser', 'briser', 'récolter'], note: "Le sens premier est « casser » : on casse le fruit de sa tige. Kubuka bamanga : cueillir des mangues.", av: true })
  ], {
    phrases: [
      p('Manga yai kele kitoko mingi.', 'Cette mangue est vraiment belle.'),
      p('Mama ke teka bansafu na zandu.', 'Maman vend des safous au marché.'),
      p('Savoka kele ntalu ikwa?', "Combien coûte l'avocat ?"),
      p('Mono ke zola bamanga tanu.', 'Je voudrais cinq mangues.'),
      p('Nanasi yai kele nene kuluta yina.', 'Cet ananas-ci est plus gros que celui-là.'),
      p('Buka bamanga na nti.', "Cueille les mangues sur l'arbre.", { av: true }),
      p('Makondo kele mingi na zandu bubu.', "Il y a beaucoup de plantains au marché aujourd'hui."),
      p('Pesa mono bandimu zole.', 'Donne-moi deux citrons.'),
      p('Bansafu yai kele ntalu mingi.', 'Ces safous sont chers.'),
      p('Nge ke zola manga to savoka?', 'Tu veux une mangue ou un avocat ?')
    ],
    scene: sc('marche', 'matin', 'savane',
      [KAFUTI('parle', 'droite', null, 'Savoka kele ntalu ikwa?'), LUFUMA('parle', 'gauche', null, 'Nkama tanu.'), NSIALA('porte', 'gauche', 'bassine')],
      ['mangue', 'avocat', 'ananas', 'banane-plantain'],
      "Huit heures au grand marché de Kikwit. Mama Lufuma a étalé ses fruits sur un sac de jute ; son fils Nsiala arrive avec une bassine de mangues sur la tête. Un monsieur en casquette, venu de Kinshasa, s'arrête devant les avocats.",
      [
        r('Tata Kafuti', 'Mbote, mama! Savoka kele ntalu ikwa?', "Bonjour, madame ! Combien coûte l'avocat ?"),
        r('Mama Lufuma', 'Nkama tanu. Bamanga mpi kele kitoko bubu.', "Cinq cents. Les mangues aussi sont belles aujourd'hui."),
        r('Tata Kafuti', 'Pesa mono basavoka tatu ti bamanga tanu.', 'Donnez-moi trois avocats et cinq mangues.'),
        r('Nsiala', 'Beto kele mpi ti nanasi, tata!', 'On a aussi des ananas, monsieur !')
      ]),
    situations: [
      si("Au marché, tu veux acheter cinq mangues.", ['Mono ke zola bamanga tanu.', 'Mono ke teka bamanga tanu.', 'Mono me dia bamanga tanu.'], 0, "Ke zola : je veux. Ke teka voudrait dire que c'est toi qui les vends."),
      si("Ton petit frère est monté dans le manguier. Tu lui demandes de cueillir des mangues.", ['Buka bamanga!', 'Teka bamanga!', 'Dia bamanga!'], 0, "Buka : cueillir. Teka, c'est vendre ; dia, manger, et il les mangerait là-haut !", { av: true }),
      si("La vendeuse attend que ton ami choisisse. Tu lui demandes s'il veut une mangue ou un avocat.", ['Nge ke zola manga to savoka?', 'Nge ke zola manga mpi savoka.', 'Manga kele ntalu ikwa?'], 0, "To : ou. Mpi : et, aussi. La troisième question demande le prix."),
      si("Les safous sont à mille francs le petit tas. Tu trouves que c'est cher.", ['Bansafu yai kele ntalu mingi!', 'Bansafu yai kele kitoko!', 'Pesa mono bansafu!'], 0, "Ntalu mingi : beaucoup de prix, c'est cher.")
    ],
    plusLoin: [
      pl('tangawisi', 'gingembre', { av: true }),
      pl('dipapayi', 'papaye', { av: true }),
      pl('kokoti', 'noix de coco', { av: true }),
      pl('mbuma ya nti', 'les fruits des arbres')
    ]
  }),

  // ═══════════ L2 : au champ ═══════════
  lv('u15-l2', 'Au champ', 'vocabulaire', [
    m('nguba', 'nguba', 'arachide', 'nom', { autres: ['arachides', 'cacahuète'], note: "Le même mot pour la plante et la graine. Nguba ya kuyoka : des arachides grillées." }),
    m('masangu', 'masangu', 'maïs', 'nom', { note: "Toujours au pluriel. Mampa ya masangu : du pain de maïs." }),
    m('madioko', 'madioko', 'manioc', 'nom', { autres: ['tubercules de manioc'], note: "Les racines de manioc, qu'on fait rouir pour faire la chikwangue (kwanga) et le fufu. Les feuilles, c'est le saka-saka.", av: true }),
    m('ndunda', 'ndunda', 'légumes', 'nom', { autres: ['légume', 'légumes-feuilles'], note: "Surtout les légumes verts qu'on cuit en sauce." }),
    m('kukuna', 'kukuna', 'planter', 'verbe', { autres: ['semer'], note: "Kukuna masangu : semer le maïs. Kukuna nti : planter un arbre." }),
    m('kitunga', 'kitunga', 'panier', 'nom', { autres: ['corbeille', 'hotte'], pl: 'bitunga', cl: '7/8 (ki-/bi-)', note: "Le grand panier tressé que les femmes portent au dos ou sur la tête en revenant du champ." }),
    m('ngazi', 'ngazi', 'noix de palme', 'nom', { autres: ['palmier à huile'], note: "Mafuta ya ngazi : l'huile de palme, l'huile rouge.", av: true }),
    m('malenge', 'malenge', 'courge', 'nom', { autres: ['citrouille', 'potiron'], pl: 'bamalenge', cl: '1a/2 (Ø/ba-)', av: true })
  ], {
    phrases: [
      p('Mama ke kuna madioko na kilanga.', 'Maman plante du manioc au champ.'),
      p('Beto ke kuna masangu na nsungi ya mvula.', 'Nous semons le maïs à la saison des pluies.'),
      p('Nguba me yuma na ntangu.', 'Les arachides ont séché au soleil.'),
      p('Nata kitunga ya ndunda.', 'Apporte le panier de légumes.'),
      p('Kitunga yai kele ti madioko mingi.', 'Ce panier est plein de manioc.'),
      p('Malenge yai kele nene mingi.', 'Cette courge est énorme.'),
      p('Mafuta ya ngazi kele mbote.', "L'huile de palme est bonne.", { av: true }),
      p('Bantu ya Kikwit ke dia madioko mingi.', 'Les gens de Kikwit mangent beaucoup de manioc.'),
      p('Kusala kilanga kele mpasi.', 'Le travail des champs est dur.'),
      p('Mbasi beto ta kuna nguba.', 'Demain, nous planterons des arachides.')
    ],
    scene: sc('champ', 'matin', 'savane',
      [LUFUMA('parle', 'droite', null, 'Beto kuna masangu bubu.'), NSIALA('ecoute', 'gauche', 'mais')],
      ['manioc', 'mais', 'arachide'],
      "Six heures et demie, à une heure de marche de Kikwit. Les premières pluies sont tombées la semaine dernière : dans le champ de Mama Lufuma, le manioc planté l'an dernier est déjà haut, et il faut semer le maïs entre les rangs.",
      [
        r('Mama Lufuma', 'Nsiala, beto kuna masangu bubu.', "Nsiala, aujourd'hui on sème le maïs."),
        r('Nsiala', 'Mpi madioko, mama?', 'Et le manioc, maman ?'),
        r('Mama Lufuma', 'Madioko me kula mbote. Beto ta katula yo na sivu.', "Le manioc a bien poussé. On l'arrachera à la saison sèche.", { av: true }),
        r('Nsiala', 'Pesa mono kitunga, mama. Mono ta sadisa nge.', "Donne-moi le panier, maman. Je vais t'aider.")
      ]),
    situations: [
      si("Ta mère te demande ce que vous planterez demain. Ce seront des arachides.", ['Mbasi beto ta kuna nguba.', 'Mazono beto kunaka nguba.', 'Mbasi beto ta dia nguba.'], 0, "Mbasi et ta : demain, ce qui va se faire. Kuna : planter, pas manger."),
      si("Tu reviens du champ avec un panier de légumes et tu le poses devant ta grand-mère.", ['Tala kitunga ya ndunda, nkaka.', 'Tala kitunga ya nguba, nkaka.', 'Kitunga kele wapi, nkaka?'], 0, "Ndunda : les légumes. Nguba, ce sont les arachides."),
      si("Ton ami de Kinshasa croit que cultiver un champ, c'est facile. Tu n'es pas d'accord.", ['Kusala kilanga kele mpasi.', 'Kusala kilanga kele mpamba.', 'Mono ke zola kilanga ve.'], 0, "Mpasi : difficile, pénible. Mpamba voudrait dire que ça ne coûte rien.")
    ],
    plusLoin: [
      pl('nkuna', 'graine, semence', { av: true }),
      pl('soka', 'hache', { av: true }),
      pl('kubola', 'pourrir'),
      pl('mbala', 'patate douce (le même mot que « fois »)', { av: true })
    ]
  }),

  // ═══════════ L3 : grammaire, -isa, -ila, -ana ═══════════
  lv('u15-l3', 'Vendre à, acheter pour', 'grammaire', [
    m('kutekila', 'kutekila', 'vendre à', 'verbe', { autres: ['vendre pour'], note: "Vient de kuteka, vendre, avec -ila : vendre à quelqu'un, ou pour lui.", av: true }),
    m('kusumbila', 'kusumbila', 'acheter pour', 'verbe', { autres: ['acheter à (pour quelqu’un)'], note: "Vient de kusumba, acheter : mono ta sumbila mama mampa, j'achèterai du pain pour maman.", av: true }),
    m('kuyimbila', 'kuyimbila', 'chanter pour', 'verbe', { autres: ['chanter à', 'chanter en l’honneur de'], note: "Kuyimbila Nzambi : chanter pour Dieu, à l'église." })
  ], {
    fiche: 'g-derives',
    phrases: [
      p('Mama ke tekila bantu ya Kinshasa madioko.', 'Maman vend du manioc aux gens de Kinshasa.', { av: true }),
      p('Mono ta sumbila mama manga.', "J'achèterai une mangue pour maman.", { av: true }),
      p('Mama ke disa bana.', 'Maman donne à manger aux enfants.'),
      p('Monisa mono kilanga na nge.', 'Montre-moi ton champ.'),
      p('Beto ke yimbila Nzambi na dibundu.', "Nous chantons pour Dieu à l'église."),
      p('Bantu ya bwala ke zolana mingi.', "Les gens du village s'aiment beaucoup."),
      p('Mama yobisaka mwana, ebuna yandi yobilaka.', "Maman a lavé l'enfant, puis elle s'est lavée."),
      p('Lumusa ntalu ya nguba, pardo.', "Baisse le prix des arachides, s'il te plaît.")
    ],
    exercices: [
      ch('Kudia veut dire « manger ». Que veut dire kudisa ?', ['nourrir, faire manger', 'manger beaucoup', 'manger ensemble'], 0, "-isa : faire faire. Kudisa, c'est faire manger quelqu'un."),
      ch('Kuteka veut dire « vendre ». Que veut dire « kutekila bantu » ?', ['vendre aux gens', 'faire vendre les gens', 'se vendre'], 0, "-ila : à quelqu'un, pour quelqu'un."),
      tr('Mama ke ___ mwana.', "Maman lave l'enfant.", ['yobisa', 'yobila', 'yobana'], 0, "Yobila : se laver soi-même. Pour laver quelqu'un d'autre : yobisa."),
      tr('Bantu ya bwala ke ___ mingi.', "Les gens du village s'aiment beaucoup.", ['zolana', 'zolisa', 'zolila'], 0, "-ana : les uns les autres. Kuzolana, s'aimer."),
      ch('Que veut dire « Monisa mono kilanga » ?', ['Montre-moi le champ.', 'Regarde le champ.', 'Je vois le champ.'], 0, "Kumona, voir ; kumonisa, faire voir, montrer."),
      tr('Mono ta ___ mama manga.', "J'achèterai une mangue pour maman.", ['sumbila', 'sumba', 'sumbana'], 0, "-ila : acheter pour quelqu'un. Mono ta sumba manga tout court dirait seulement « j'achèterai une mangue ».", { av: true }),
      ch('Lequel veut dire « faire baisser » ?', ['kulumusa', 'kulumuka', 'kumona'], 0, "Kulumuka : descendre. Kulumusa : faire descendre, faire baisser (le prix).")
    ],
    scene: sc('parcelle', 'midi', 'savane',
      [NSIALA('parle', 'droite', null, 'Nge ta sumbila mono sapatu?'), LUFUMA('assis', 'gauche', null, 'Kana yandi me futa mbote, ee!')],
      ['arachide', 'mais', 'bassine'],
      "Midi, dans la parcelle. Les sacs d'arachides et de maïs sont alignés contre le mur, prêts pour le commerçant de Kinshasa. Nsiala, lui, pense déjà à la rentrée.",
      [
        r('Mama Lufuma', 'Mbasi, mono ta tekila Tata Kafuti nguba ti masangu.', 'Demain, je vends les arachides et le maïs à Tata Kafuti.', { av: true }),
        r('Nsiala', 'Ebuna nge ta sumbila mono sapatu ya mpa?', "Alors tu m'achèteras des chaussures neuves ?", { av: true }),
        r('Mama Lufuma', 'Kana yandi me futa mbote, ee!', "S'il paie bien, oui !")
      ]),
    situations: [
      si("Tu veux que ton ami te montre son nouveau téléphone.", ['Monisa mono telefone na nge.', 'Tala telefone na nge.', 'Mono me mona telefone na nge.'], 0, "Monisa : faire voir. Tala, c'est lui dire de regarder son propre téléphone."),
      si("Tu pars au marché et tu proposes à ta grand-mère de lui rapporter du pain.", ['Mono ta sumbila nge mampa, nkaka.', 'Mono ta teka mampa, nkaka.', 'Mono ta dia mampa, nkaka.'], 0, "Sumbila nge : acheter pour toi. Teka, ce serait vendre.", { av: true }),
      si("Tes deux petites sœurs se disputent sans arrêt. Ta mère voudrait qu'elles s'aiment. Tu le leur dis.", ['Beno fwete zolana.', 'Beno fwete zola.', 'Beno fwete kwela.'], 0, "-ana : l'une l'autre. Kuzolana, s'aimer mutuellement.")
    ]
  }),

  // ═══════════ L4 : dialogue, vendre la récolte ═══════════
  lv('u15-l4', 'Le commerçant de Kinshasa', 'dialogue', [
    m('kilo', 'kilo', 'kilo', 'nom', { autres: ['kilogramme'], pl: 'bakilo', cl: '1a/2 (Ø/ba-)', note: "Vient du français. Bakilo makumi tanu : cinquante kilos." }),
    m('saku', 'saku', 'sac', 'nom', { autres: ['sac de jute'], pl: 'basaku', cl: '1a/2 (Ø/ba-)', note: "Le grand sac pour la récolte. Vient du français.", av: true }),
    m('lukabu', 'lukabu', 'cadeau', 'nom', { autres: ['don'], note: "Kupesa lukabu : faire un cadeau." })
  ], {
    phrases: [],
    dialogue: {
      contexte: "Le lendemain matin, Tata Kafuti arrive chez Mama Lufuma avec son camion. Les sacs l'attendent dans la parcelle.",
      personnes: { A: 'Tata Kafuti', B: 'Mama Lufuma' },
      repliques: [
        r('A', 'Mbote, mama Lufuma! Nge kele ti nguba?', 'Bonjour, Mama Lufuma ! Vous avez des arachides ?'),
        r('B', 'Ee, tata. Basaku tanu ya nguba, ti basaku iya ya masangu.', "Oui. Cinq sacs d'arachides et quatre sacs de maïs."),
        r('A', 'Saku mosi kele bakilo ikwa?', 'Un sac fait combien de kilos ?'),
        r('B', 'Bakilo makumi tanu.', 'Cinquante kilos.'),
        r('A', 'Mono ta futa mafunda makumi tanu konso saku.', 'Je paie cinquante mille par sac.'),
        r('B', 'Ve, tata, ntalu yina kele fioti. Makumi sambanu.', "Non, monsieur, c'est trop peu. Soixante mille."),
        r('A', 'Makumi tanu na tanu. Yo kele mbote?', 'Cinquante-cinq mille. Ça vous va ?'),
        r('B', 'Ee, mbote. Baka yonso.', 'Oui, d’accord. Prenez tout.'),
        r('B', 'Baka mpi lukabu yai: bamanga sambanu sambu na bana na nge.', 'Prenez aussi ce cadeau : six mangues pour vos enfants.'),
        r('A', 'Matondo mingi, mama! Mono ta vutuka na ngonda ya nana.', 'Merci beaucoup, madame ! Je reviendrai en août.')
      ]
    },
    exercices: [
      ch("Combien de sacs d'arachides Mama Lufuma a-t-elle ?", ['Cinq', 'Quatre', 'Dix'], 0, "« Basaku tanu ya nguba » : cinq sacs. Les quatre sacs, c'est le maïs."),
      ch('Combien pèse un sac ?', ['Cinquante kilos', 'Cinq kilos', 'Cent kilos'], 0, "« Bakilo makumi tanu » : cinq dizaines de kilos."),
      ch('À quel prix par sac se mettent-ils d’accord ?', ['55 000 francs', '50 000 francs', '60 000 francs'], 0, "Il propose cinquante, elle demande soixante, ils tombent d'accord sur makumi tanu na tanu, cinquante-cinq (mille)."),
      ch('Que donne Mama Lufuma en cadeau ?', ['Six mangues', 'Un sac de maïs', 'Des safous'], 0, "« Bamanga sambanu sambu na bana na nge. »")
    ],
    scene: sc('parcelle', 'matin', 'savane',
      [KAFUTI('parle', 'droite', null, 'Saku mosi kele bakilo ikwa?'), LUFUMA('montre', 'gauche', null, 'Bakilo makumi tanu.'), NSIALA('porte', 'gauche', 'mangue')],
      ['arachide', 'mais', 'mangue'],
      "Sept heures du matin. Un camion bâché s'est garé devant le portail de Mama Lufuma. Tata Kafuti en descend, un carnet à la main, et regarde les sacs alignés le long du mur."),
    situations: [
      si("Un commerçant veut savoir combien pèse ton sac de maïs. Il fait cinquante kilos.", ['Bakilo makumi tanu.', 'Bakilo tanu.', 'Basaku makumi tanu.'], 0, "Makumi tanu : cinq dizaines, cinquante. Bakilo tanu, ce ne serait que cinq kilos."),
      si("Le commerçant propose un prix trop bas pour tes arachides.", ['Ntalu yina kele fioti, tata.', 'Ntalu yina kele mbote, tata.', 'Mono ke sumba yonso, tata.'], 0, "Kele fioti : c'est peu. En disant mbote, tu accepterais son prix."),
      si("Ta tante repart à Kinshasa. Tu lui offres un panier de mangues.", ['Baka lukabu yai, mama.', 'Futa lukabu yai, mama.', 'Teka lukabu yai, mama.'], 0, "Baka : prends. Un cadeau ne se paie pas et ne se vend pas !")
    ]
  })
], {
  images: { manga: 'mangue', savoka: 'avocat', nanasi: 'ananas', dikondo: 'banane-plantain', nguba: 'arachide', masangu: 'mais', madioko: 'manioc' },
  noms: ['nsiala', 'lufuma', 'kafuti'],
  fiche: {
    id: 'g-derives',
    titre: 'Un verbe, plusieurs sens : -isa, -ila, -ana',
    resume: "En changeant la fin d'un verbe, on change son sens : -isa fait faire (kudisa, nourrir), -ila fait pour quelqu'un (kusumbila, acheter pour), -ana fait l'un l'autre (kuzolana, s'aimer).",
    blocs: [
      T("Tu as sûrement remarqué des verbes qui se ressemblent : kudia et kudisa, kumona et kumonisa, kuyobila et kuyobisa. Il y a une raison : le kikongo ya leta fabrique de nouveaux verbes en changeant la fin d'un verbe connu. Le verbe ne change pas selon la personne, mais sa fin peut changer son sens. Trois fins reviennent sans cesse."),
      TAB(['Fin', 'Ce qu’elle ajoute', 'Verbe de départ', 'Verbe nouveau'], [
        ['-isa', 'faire faire', 'kudia (manger)', 'kudisa (nourrir)'],
        ['-isa', 'faire faire', 'kumona (voir)', 'kumonisa (montrer)'],
        ['-isa / -usa', 'faire faire', 'kulumuka (descendre)', 'kulumusa (faire baisser)'],
        ['-ila', 'pour, à quelqu’un', 'kuteka (vendre)', 'kutekila (vendre à)'],
        ['-ila', 'pour, à quelqu’un', 'kusumba (acheter)', 'kusumbila (acheter pour)'],
        ['-ila', 'pour, à quelqu’un', 'kuyimba (chanter)', 'kuyimbila (chanter pour)'],
        ['-ana', 'l’un l’autre', 'kuzola (aimer)', 'kuzolana (s’aimer)']
      ]),
      T("Avec -ila, la personne pour qui l'on fait l'action vient juste après le verbe, puis la chose : mono ta sumbila mama manga, j'achèterai une mangue pour maman. Mama ke tekila bantu madioko, maman vend du manioc aux gens."),
      T("Certains verbes ont deux formes qui s'opposent : kuyobila, se laver (soi-même), et kuyobisa, laver quelqu'un ou quelque chose ; kuzimbala, se perdre, et kuzimbisa, perdre une chose. Quand tu apprends un nouveau verbe, demande-toi toujours qui fait l'action et sur qui elle retombe."),
      EX(
        ['Mama ke disa bana.', 'Maman donne à manger aux enfants.'],
        ['Mono ta sumbila mama manga.', "J'achèterai une mangue pour maman.", true],
        ['Beto ke yimbila Nzambi na dibundu.', "Nous chantons pour Dieu à l'église."],
        ['Bantu ya bwala ke zolana mingi.', "Les gens du village s'aiment beaucoup."]
      ),
      A("Ne fabrique pas ces verbes au hasard : tous les mélanges n'existent pas, et certains ont pris un sens à part. Sers-toi de la règle pour COMPRENDRE un verbe nouveau que tu entends ; pour parler, emploie ceux que tu as déjà entendus.")
    ]
  }
});
