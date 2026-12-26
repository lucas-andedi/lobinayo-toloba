import { m, p, ch, tr, r, sc, si, pl, lv, unite, P, T, A, TAB, EX } from './n2-aides.mjs';

// ── U34, Kikwit : Makaba cherche du travail et devient apprenti chez Tata Mbinda ──
const MAKABA = P('Makaba', 'adulte', 'm', 'chemise', 'brun', 'courts');
const MAKABA_T = P('Makaba', 'adulte', 'm', 'tshirt', 'brun', 'courts');
const MBINDA = P('Tata Mbinda', 'adulte', 'm', 'tshirt', 'ebene', 'gris');
const KIYIMBA = P('Mama Kiyimba', 'adulte', 'f', 'pagne', 'cannelle', 'foulard');

export const u34 = unite({
  id: 'u34',
  titre: 'Projets et avenir',
  objectif: "Parler de son but et de ses projets, chercher du travail, parler au patron, réussir, échouer, recommencer et persévérer ; dire pourquoi on fait quelque chose.",
  grammaire: ['g-but'],
  culture: {
    titre: 'À Kikwit, on apprend un métier sur le tas',
    texte:
      "À Kikwit, beaucoup de jeunes qui ont fini l'école ne trouvent pas tout de suite un emploi de bureau. Alors on apprend un métier auprès d'un patron : la couture, la menuiserie, la mécanique de moto, la réparation de téléphones. L'apprenti commence par balayer l'atelier et porter les outils ; il regarde, il pose des questions, et un jour le patron lui confie sa première vraie réparation. Il n'est pas payé au début, ou très peu, mais il repart avec un savoir.\n\n" +
      "On parle volontiers de ses projets, mais avec prudence : un proverbe rappelle que la route est longue et que celui qui court tombe. Ce qui compte, c'est la patience, kukanga ntima, et le fait de recommencer après un échec. Le jour où l'ancien apprenti ouvre son propre petit atelier, avec une pancarte peinte à la main, son patron est souvent le premier invité."
  }
}, [
  // ═══════════ L1 : le but ═══════════
  lv('u34-l1', 'Mon but', 'vocabulaire', [
    m('lukanu', 'lukanu', 'but', 'nom', { autres: ['objectif', 'projet', 'intention'], pl: 'balukanu', cl: '1a/2 (Ø/ba-)', note: "Lukanu na mono : mon but. Na lukanu ya… : dans le but de…" }),
    m('kivuvu', 'kivuvu', 'espoir', 'nom', { autres: ['espérance'], note: "Kele na kivuvu : avoir de l'espoir. Kutula kivuvu na… : mettre son espoir dans…" }),
    m('kukokisa', 'kukokisa', 'réaliser', 'verbe', { autres: ['atteindre', 'accomplir'], note: "Kukokisa lukanu : atteindre son but." }),
    m('mumbongo', 'mumbongo', 'commerce', 'nom', { autres: ['affaires'], note: "Muntu ya mumbongo : un commerçant. Kusala mumbongo : faire du commerce." }),
    m('bilumbu-ke-kwisa', 'bilumbu ke kwisa', 'avenir', 'expression', { autres: ['les jours à venir', 'le futur'], note: "Mot à mot « les jours (qui) viennent ».", av: true })
  ], {
    phrases: [
      p('Makaba kele ti lukanu mosi.', 'Makaba a un projet.'),
      p('Lukanu na yandi kele ya kubongisa batelefone.', 'Son but est de réparer des téléphones.', { av: true }),
      p('Yandi kele na kivuvu mingi.', 'Il a beaucoup d’espoir.'),
      p('Mono ta kokisa lukanu na mono.', "J'atteindrai mon but."),
      p('Mama ke sala mumbongo na zandu.', 'Maman fait du commerce au marché.'),
      p('Nge ke yindula bilumbu ke kwisa?', "Tu penses à l'avenir ?", { av: true }),
      p('Kivuvu ke pesa ngolo.', "L'espoir donne de la force."),
      p('Balukanu na nge kele inki?', 'Quels sont tes projets ?'),
      p('Muntu ya mumbongo fwete zaba kutanga.', 'Un commerçant doit savoir compter.'),
      p('Lukanu ya fioti, ebuna lukanu ya nene.', "D'abord un petit but, ensuite un grand.", { av: true })
    ],
    scene: sc('parcelle', 'soir', 'savane',
      [KIYIMBA('parle', 'droite', null, 'Lukanu na nge kele inki?'), MAKABA('assis', 'gauche', null, 'Kubongisa batelefone, mama.')],
      ['chaise', 'lampe'],
      "Dimanche soir, à Kikwit. Makaba, vingt-deux ans, a son diplôme d'État depuis deux ans, et toujours pas de travail. Sa mère, Mama Kiyimba, qui vend de l'huile de palme au marché, s'assoit à côté de lui sous le manguier.",
      [
        r('Mama Kiyimba', 'Makaba, lukanu na nge kele inki?', 'Makaba, quel est ton but ?'),
        r('Makaba', 'Mono ke zola kubongisa batelefone, mama. Mpi kusala mumbongo.', 'Je veux réparer des téléphones, maman. Et faire du commerce.', { av: true }),
        r('Mama Kiyimba', 'Mbote. Kana nge kele na kivuvu, nge ta kokisa yo.', "Bien. Si tu as de l'espoir, tu y arriveras.")
      ]),
    situations: [
      si("Ton cousin te demande ce que tu veux faire plus tard. Tu as une idée précise : devenir infirmière.", ['Lukanu na mono kele ya kuvanda infimie.', 'Kivuvu na mono me mana.', 'Mono ke sala mumbongo na zandu bubu.'], 0, "Lukanu : le but. Dire que ton espoir est fini serait l'inverse de ce que tu veux dire.", { av: true }),
      si("Ton ami a échoué deux fois mais veut retenter l'examen. Tu l'encourages.", ['Kele na kivuvu, nge ta kokisa yo!', 'Kivuvu kele ve!', 'Bika lukanu na nge!'], 0, "Kivuvu : l'espoir. Kukokisa : y arriver, réaliser."),
      si("Ta voisine vend des pagnes et des chaussures au grand marché. Ton frère demande ce qu'elle fait.", ['Yandi ke sala mumbongo.', 'Yandi ke sala sport.', 'Yandi ke kokisa kivuvu.'], 0, "Kusala mumbongo : faire du commerce."),
      si("Ton grand-père demande si tu penses à l'avenir ou seulement au match de ce soir.", ['Mono ke yindula bilumbu ke kwisa.', 'Mono ke yindula mazono.', 'Mono ke yindula ata kima ve.'], 0, "Bilumbu ke kwisa : l'avenir, les jours qui viennent.", { av: true })
    ],
    plusLoin: [
      pl('muntu ya mumbongo', 'un commerçant'),
      pl('na lukanu ya…', 'dans le but de…'),
      pl('ndoti', 'le rêve', { av: true }),
      pl('kukwikila', 'croire, avoir foi en (déjà vu)'),
      pl('lukanu ya nene', 'un grand projet')
    ]
  }),

  // ═══════════ L2 : chercher du travail ═══════════
  lv('u34-l2', 'Chercher du travail', 'vocabulaire', [
    m('kusosa-kisalu', 'kusosa kisalu', 'chercher du travail', 'expression', { note: "Mono ke sosa kisalu : je cherche du travail." }),
    m('mfumu-ya-kisalu', 'mfumu ya kisalu', 'patron', 'expression', { autres: ['employeur', 'chef'], note: "Mot à mot « le chef du travail ». Beaucoup disent aussi « patron ».", av: true }),
    m('nzimbala', 'nzimbala', 'erreur', 'nom', { autres: ['faute'], pl: 'banzimbala', cl: '1a/2 (Ø/ba-)', note: "Kusala nzimbala : faire une erreur, se tromper." }),
    m('kukanga-ntima', 'kukanga ntima', 'persévérer', 'expression', { autres: ['être patient', 'tenir bon', 'endurer'], note: "Mot à mot « attacher le cœur ». Kanga ntima ! : tiens bon !" }),
    m('kutatamana', 'kutatamana', 'continuer', 'verbe', { autres: ['poursuivre'], note: "Tatamana kusala ! : continue de travailler ! Suivi d'un verbe en ku-." })
  ], {
    phrases: [
      p('Makaba ke sosa kisalu.', 'Makaba cherche du travail.'),
      p('Yandi kwendaka na bilo mingi.', 'Il est allé dans beaucoup de bureaux.'),
      p('Mfumu ya kisalu tubaka: kisalu kele ve.', "Le patron a dit : il n'y a pas de travail.", { av: true }),
      p('Kanga ntima, mwana na mono.', 'Tiens bon, mon fils.'),
      p('Tatamana kusosa!', 'Continue de chercher !'),
      p('Konso muntu ke sala nzimbala.', 'Tout le monde fait des erreurs.'),
      p('Mono salaka nzimbala, kansi mono ke longuka.', "J'ai fait une erreur, mais j'apprends."),
      p('Kana nge me bwa, telama diaka.', 'Si tu es tombé, relève-toi.'),
      p('Yantika diaka, nge ta nunga.', 'Recommence, tu réussiras.'),
      p('Tata Mbinda kele mfumu ya kisalu ya mbote.', 'Tata Mbinda est un bon patron.', { av: true })
    ],
    scene: sc('rue', 'midi', 'savane',
      [MAKABA('parle', 'droite', null, 'Mono ke sosa kisalu.'), MBINDA('ecoute', 'gauche', 'radio', 'Kanga ntima.')],
      ['radio', 'telephone', 'boutique'],
      "Lundi midi, sous la tôle brûlante de l'atelier de Tata Mbinda, près du grand marché de Kikwit. Radios éventrées, téléphones sans écran, fils de toutes les couleurs. Makaba, sa chemise repassée, entre pour la troisième fois du mois.",
      [
        r('Makaba', 'Mbote, tata. Mono ke sosa kisalu.', 'Bonjour, monsieur. Je cherche du travail.'),
        r('Tata Mbinda', 'Nge kwisaka diaka? Nge kele ti kikesa!', 'Tu es encore revenu ? Tu as du courage !'),
        r('Makaba', 'Ee, tata. Mono ke kanga ntima.', 'Oui, monsieur. Je persévère.'),
        r('Tata Mbinda', 'Mbote. Tatamana kwisa. Kanga ntima.', 'Bien. Continue de venir. Tiens bon.', { av: true })
      ]),
    situations: [
      si("Ton cousin a été refusé à trois entretiens. Il veut abandonner. Tu l'encourages.", ['Kanga ntima, tatamana kusosa!', 'Bika kusosa kisalu!', 'Nge salaka nzimbala, bika!'], 0, "Kukanga ntima : persévérer. Kutatamana : continuer."),
      si("Tu as fait une faute dans ton calcul. Ton professeur la montre. Tu le reconnais.", ['Ee, mono salaka nzimbala.', 'Ve, mono ke sala nzimbala ve.', 'Mono kele mfumu ya kisalu.'], 0, "Kusala nzimbala : faire une erreur. Reconnaître sa faute, c'est déjà apprendre."),
      si("Au portail d'une entreprise, le gardien te demande ce que tu veux.", ['Mono ke sosa kisalu.', 'Mono ke sosa nzimbala.', 'Mono ke sosa mumbongo ya nge.'], 0, "Kusosa kisalu : chercher du travail."),
      si("Ton petit frère a raté son dessin et le déchire. Tu lui dis de recommencer.", ['Yantika diaka!', 'Bika yo!', 'Sala nzimbala diaka!'], 0, "Kuyantika diaka : recommencer, mot à mot « commencer encore ».")
    ],
    plusLoin: [
      pl('kuyantika diaka', 'recommencer'),
      pl('kununga ve', 'échouer, ne pas réussir'),
      pl('nsadisi', "l'apprenti, l'aide (déjà vu)"),
      pl('patron', 'le patron (mot français très employé)'),
      pl('kikesa', 'le courage, l’effort (déjà vu)')
    ]
  }),

  // ═══════════ L3 : grammaire, pour réussir ═══════════
  lv('u34-l3', 'Pour réussir', 'grammaire', [
    m('sambu-na', 'sambu na', 'pour', 'expression', { autres: ['afin de', 'à cause de'], note: "Sambu na + verbe en ku- : pour, afin de. Sambu na kununga : pour réussir." })
  ], {
    fiche: 'g-but',
    phrases: [
      p('Makaba ke sala sambu na kuzwa mbongo.', "Makaba travaille pour gagner de l'argent."),
      p('Mono ke longuka sambu na kununga.', "J'étudie pour réussir."),
      p('Lunda mbongo sambu na kusumba masini.', "Économise pour acheter une machine.", { av: true }),
      p('Yandi kwisaka sambu na kusadisa beto.', 'Il est venu pour nous aider.'),
      p('Tala malembe sambu nge zaba.', 'Regarde bien pour que tu saches.', { av: true }),
      p('Sambu na inki nge ke sala ngolo?', 'Pourquoi travailles-tu si dur ?'),
      p('Sambu mama zinga mbote.', 'Pour que maman vive bien.', { av: true }),
      p('Mono ke kanga ntima sambu na kukokisa lukanu.', 'Je persévère pour atteindre mon but.')
    ],
    exercices: [
      tr('Mono ke longuka sambu na ___.', "J'étudie pour réussir.", ['kununga', 'nunga', 'nungaka'], 0, "Sambu na + verbe en ku- : pour. Le verbe garde ku-."),
      ch('« Yandi kwisaka sambu na kusadisa beto » veut dire…', ['Il est venu pour nous aider.', 'Il est venu parce que nous avons aidé.', 'Il nous a aidés à venir.'], 0, "Sambu na kusadisa : pour aider. Le but de sa venue."),
      ch('Quelle phrase pose la question « pourquoi » ?', ['Sambu na inki nge ke sala ngolo?', 'Sambu na kusala ngolo.', 'Nge ke sala ngolo sambu na kuzwa mbongo.'], 0, "Sambu na inki ? : pourquoi ? La réponse peut être un but : sambu na kuzwa mbongo."),
      tr('Tala malembe sambu nge ___.', 'Regarde bien pour que tu saches.', ['zaba', 'kuzaba', 'ke zaba'], 0, "Sambu + personne + verbe nu : pour que. Comme après zola ti, le verbe est nu.", { av: true }),
      ch('Quelle est la différence entre « sambu na kununga » et « sambu nge nunga » ?', ['Pour réussir / pour que tu réussisses', 'Parce que je réussis / parce que tu réussis', 'Aucune'], 0, "Sambu na + ku- : le but de celui qui agit. Sambu + autre personne + verbe nu : pour que l'autre…"),
      tr('Lunda mbongo sambu na ___ masini.', 'Économise pour acheter une machine.', ['kusumba', 'sumba', 'sumbaka'], 0, "Sambu na kusumba : pour acheter.", { av: true }),
      ch('Pour dire « il est parti pour chercher du travail », tu dis…', ['Yandi kwendaka sambu na kusosa kisalu.', 'Yandi kwendaka sambu kisalu me sosa.', 'Yandi kwendaka sosa sambu kisalu.'], 0, "Sambu na kusosa kisalu : pour chercher du travail.")
    ],
    scene: sc('bureau', 'matin', 'savane',
      [MBINDA('montre', 'droite', 'telephone', 'Tala malembe.'), MAKABA_T('ecoute', 'gauche', null, 'Sambu na kulonguka!')],
      ['telephone', 'table'],
      "Trois semaines plus tard. Makaba est enfin apprenti. Sur l'établi, Tata Mbinda a ouvert un téléphone comme on ouvre un poisson, et montre chaque pièce avec la pointe d'un tournevis.",
      [
        r('Tata Mbinda', 'Tala malembe sambu nge zaba kubongisa yo.', 'Regarde bien pour que tu saches le réparer.', { av: true }),
        r('Makaba', 'Ee, tata. Mono kwisaka sambu na kulonguka!', "Oui, patron. Je suis venu pour apprendre !"),
        r('Tata Mbinda', 'Mbote. Sambu na kununga, kanga ntima.', 'Bien. Pour réussir, sois patient.')
      ]),
    situations: [
      si("Ton voisin demande pourquoi tu vas à la bibliothèque chaque samedi.", ['Sambu na kulonguka.', 'Sambu na kulala.', 'Sambu na kukina.'], 0, "Sambu na + ku- : pour. Tu y vas pour étudier."),
      si("Ta mère travaille tard au marché. Ton petit frère demande pourquoi.", ['Sambu na kuzwa mbongo ya nzo-nkanda.', 'Sambu na inki?', 'Sambu yandi ke sala ve.'], 0, "Sambu na kuzwa : pour gagner, obtenir. Le but de son travail."),
      si("Ton grand frère te prête son vélo et te demande de faire attention, pour qu'il ne s'abîme pas.", ['Keba sambu velo bebaka ve.', 'Keba sambu na kubebisa velo.', 'Bebisa velo sambu na kukeba.'], 0, "Sambu + chose + verbe… ve : pour que… ne… pas. La deuxième phrase voudrait dire « fais attention pour abîmer le vélo » !", { av: true })
    ]
  }),

  // ═══════════ L4 : dialogue, la première réparation ═══════════
  lv('u34-l4', 'La première réparation', 'dialogue', [
    m('nsadisi-ya-kisalu', 'nsadisi ya kisalu', 'apprenti', 'expression', { autres: ['aide', 'assistant'], note: "Mot à mot « l'aide du travail ». Celui qui apprend un métier auprès d'un patron.", av: true })
  ], {
    phrases: [],
    dialogue: {
      contexte: "Six mois plus tard, un samedi. Une cliente, Mama Nsimba, vient chercher son téléphone. C'est la première réparation que Makaba a faite tout seul.",
      personnes: { A: 'Tata Mbinda', B: 'Makaba' },
      repliques: [
        r('A', 'Makaba, nge me bongisa telefone ya mama Nsimba?', 'Makaba, tu as réparé le téléphone de Mama Nsimba ?'),
        r('B', 'Ee, tata. Mono mosi bongisaka yo.', "Oui, patron. Je l'ai réparé tout seul."),
        r('A', 'Nge mosi? Tala, yo ke tuba mbote!', 'Tout seul ? Regarde, il marche bien !', { av: true }),
        r('B', 'Ntete, mono salaka nzimbala. Kansi mono yantikaka diaka.', "Au début, j'ai fait une erreur. Mais j'ai recommencé."),
        r('A', 'Yo kele mbote. Nsadisi ya kisalu fwete kanga ntima.', "C'est bien. Un apprenti doit être patient.", { av: true }),
        r('B', 'Tata, lukanu na mono kele ya kukangula magazini na mono mosi.', 'Patron, mon but est d’ouvrir ma propre boutique.', { av: true }),
        r('A', 'Kieleka? Ebuna tatamana kulonguka mvula mosi diaka.', "C'est vrai ? Alors continue d'apprendre encore un an."),
        r('B', 'Mono ke ndima. Mpi mono ta lunda mbongo.', "D'accord. Et je vais mettre de l'argent de côté.", { av: true }),
        r('A', 'Mbote kibeni. Kilumbu nge ta kokisa yo, mono ta kwisa na feti!', 'Bravo. Le jour où tu y arriveras, je viendrai à la fête !', { av: true }),
        r('B', 'Matondo, tata! Nge ta vanda muntu ya ntete.', 'Merci, patron ! Tu seras le premier invité.', { av: true })
      ]
    },
    exercices: [
      ch('Qui a réparé le téléphone de Mama Nsimba ?', ['Makaba, tout seul', 'Tata Mbinda', 'Makaba et Tata Mbinda ensemble'], 0, "« Mono mosi bongisaka yo. »"),
      ch("Que s'est-il passé au début de la réparation ?", ['Makaba a fait une erreur, puis il a recommencé.', 'Le téléphone a explosé.', 'La cliente est partie.'], 0, "« Mono salaka nzimbala. Kansi mono yantikaka diaka. »"),
      ch('Quel est le but de Makaba ?', ['Ouvrir sa propre boutique', 'Devenir professeur', 'Partir à Kinshasa'], 0, "« Lukanu na mono kele ya kukangula magazini na mono mosi. »"),
      ch('Que lui conseille Tata Mbinda ?', ["Continuer d'apprendre encore un an", 'Ouvrir son atelier demain', 'Changer de métier'], 0, "« Tatamana kulonguka mvula mosi diaka. »")
    ],
    scene: sc('bureau', 'midi', 'savane',
      [MBINDA('rit', 'droite', 'telephone', 'Yo ke tuba mbote!'), MAKABA_T('parle', 'gauche', null, 'Mono mosi bongisaka yo.')],
      ['telephone', 'radio'],
      "Samedi midi, à l'atelier. Le téléphone de Mama Nsimba est posé sur l'établi, l'écran allumé. Tata Mbinda le prend, compose un numéro, et attend. Makaba retient son souffle."),
    situations: [
      si("Ton ami te demande qui a peint votre portail. C'est toi, sans aide.", ['Mono mosi salaka yo.', 'Mfumu ya kisalu salaka yo.', 'Mono sadisaka yandi.'], 0, "Mono mosi : moi seul."),
      si("Le tailleur du quartier présente le garçon qui apprend le métier avec lui.", ['Yandi kele nsadisi ya kisalu na mono.', 'Yandi kele mfumu ya kisalu na mono.', 'Yandi kele nzitu na mono.'], 0, "Nsadisi ya kisalu : l'apprenti. Mfumu ya kisalu, ce serait le patron.", { av: true }),
      si("Ton cousin veut abandonner son apprentissage au bout d'un mois. Tu lui conseilles de continuer.", ['Tatamana kulonguka, kanga ntima!', 'Bika kulonguka!', 'Yantika kisalu ya nkaka!'], 0, "Kutatamana : continuer. Kukanga ntima : tenir bon.")
    ]
  })
], {
  images: {},
  noms: ['makaba', 'mbinda', 'kiyimba'],
  fiche: {
    id: 'g-but',
    titre: 'Pour réussir, pour que tu saches : sambu na et sambu',
    resume: "Sambu na + verbe en ku- : pour, afin de (sambu na kununga) ; sambu + personne + verbe nu : pour que (sambu nge zaba) ; sambu na inki ? : pourquoi ?",
    blocs: [
      T("Quand on parle de ses projets, on dit sans arrêt POURQUOI on fait les choses : je travaille pour gagner de l'argent, j'économise pour acheter une machine. Tu connais déjà sambu, « parce que », et sambu na inki ?, « pourquoi ? ». Le même mot sert aussi à dire le but."),
      TAB(['Construction', 'Sens', 'Exemple'], [
        ['sambu na + ku-', 'pour, afin de', 'Mono ke longuka sambu na kununga.'],
        ['sambu + personne + verbe nu', 'pour que', 'Tala malembe sambu nge zaba.'],
        ['sambu na inki ?', 'pourquoi ?', 'Sambu na inki nge ke sala ngolo?'],
        ['sambu + phrase', 'parce que', 'Mono ke sala ngolo sambu dibuta kele na nsatu.']
      ]),
      T("Quand c'est la même personne qui agit et qui vise le but, on met sambu na et le verbe avec ku- : Makaba ke sala sambu na kuzwa mbongo, Makaba travaille pour gagner de l'argent. Quand le but concerne quelqu'un d'autre, on met la personne et le verbe nu, comme après zola ti : tala malembe sambu nge zaba, regarde bien pour que tu saches."),
      T("Pour un but négatif (pour que… ne… pas), ve se met à la fin : keba sambu velo bebaka ve, fais attention pour que le vélo ne s'abîme pas."),
      EX(
        ['Makaba ke sala sambu na kuzwa mbongo.', "Makaba travaille pour gagner de l'argent."],
        ['Mono ke kanga ntima sambu na kukokisa lukanu.', 'Je persévère pour atteindre mon but.'],
        ['Tala malembe sambu nge zaba.', 'Regarde bien pour que tu saches.', true]
      ),
      A("Sambu peut annoncer une cause (parce que) ou un but (pour). Le truc : si le verbe qui suit a son ku- (sambu na kununga), c'est un but ; si une phrase complète suit, avec ke ou me, c'est une cause.")
    ]
  }
});
