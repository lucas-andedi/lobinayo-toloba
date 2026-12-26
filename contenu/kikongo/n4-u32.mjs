import { m, p, ch, tr, r, sc, si, pl, lv, unite, P, T, A, TAB, EX } from './n2-aides.mjs';

// ── U32, Kinshasa (Masina) : Dinanga veut aller à l'anniversaire de Nsanga ──
const DINANGA = P('Dinanga', 'ado', 'f', 'robe', 'cacao', 'tresses');
const DINANGA_E = P('Dinanga', 'ado', 'f', 'uniforme', 'cacao', 'tresses');
const KIMBEMBE = P('Tata Kimbembe', 'adulte', 'm', 'chemise', 'ebene', 'ras');
const NDUNGA = P('Mama Ndunga', 'adulte', 'f', 'pagne', 'brun', 'foulard');

export const u32 = unite({
  id: 'u32',
  titre: 'Parents et ados',
  objectif: "Demander la permission, comprendre une règle de la maison, écouter un conseil, dire ce qu'on veut que l'autre fasse, parler ensemble et dire qu'on est fier de quelqu'un.",
  grammaire: ['g-vouloir-que'],
  culture: {
    titre: 'À Masina, la permission se demande deux fois',
    texte:
      "Dans les familles de Kinshasa, un adolescent ne sort pas le soir sans permission, et souvent il la demande deux fois : à sa mère d'abord, qui « prépare le terrain », puis à son père, qui tranche. On ne discute pas debout, les mains dans les poches : on s'assoit, on parle doucement, on explique où l'on va, avec qui, et à quelle heure on rentre. Couper la parole à un parent est très mal vu.\n\n" +
      "Les règles changent pourtant. Beaucoup de parents ont grandi au village, où l'enfant obéissait sans poser de questions ; leurs enfants grandissent avec un téléphone, des amis de tous les quartiers et des envies de liberté. Entre les deux, il faut des mots : expliquer une règle plutôt que l'imposer, écouter avant de gronder, et ne pas oublier de dire à l'enfant qu'on est fier de lui quand il le mérite."
  }
}, [
  // ═══════════ L1 : la règle de la maison ═══════════
  lv('u32-l1', 'La règle de la maison', 'vocabulaire', [
    m('malongi', 'malongi', 'conseils', 'nom', { autres: ['conseil', 'enseignement'], note: "Toujours au pluriel. Kupesa malongi : conseiller. Kuwa malongi : écouter les conseils." }),
    m('kupesa-nzila', 'kupesa nzila', 'permettre', 'expression', { autres: ['donner la permission', 'autoriser'], note: "Mot à mot « donner le chemin ». Tata me pesa mono nzila : papa m'a donné la permission." }),
    m('kulomba-nzila', 'kulomba nzila', 'demander la permission', 'expression', { note: "Mot à mot « demander le chemin ». Lomba tata nzila : demande la permission à papa.", av: true }),
    m('kutemina', 'kutemina', 'gronder', 'verbe', { autres: ['réprimander'], note: "Tata teminaka mono : papa m'a grondé." }),
    m('dikebi', 'dikebi', 'attention', 'nom', { autres: ['soin'], note: "Kutudila muntu dikebi : prendre soin de quelqu'un, faire attention à lui (kutula avec -ila).", f: ['tudila', 'kutudila'] })
  ], {
    phrases: [
      p('Nzo yai kele ti nsiku.', 'Cette maison a ses règles.'),
      p('Tata ke pesa beto malongi.', 'Papa nous donne des conseils.'),
      p('Wa malongi ya bibuti na nge.', 'Écoute les conseils de tes parents.'),
      p('Dinanga ke lomba tata nzila.', 'Dinanga demande la permission à papa.', { av: true }),
      p('Tata me pesa yandi nzila.', 'Papa lui a donné la permission.'),
      p('Mama teminaka Dinanga mazono.', 'Maman a grondé Dinanga hier.'),
      p('Bibuti ke tudila bana dikebi.', 'Les parents prennent soin des enfants.', { av: true }),
      p('Bana fwete zitisa bibuti na bo.', 'Les enfants doivent obéir à leurs parents.'),
      p('Vutuka na nzo tekila mpimpa.', 'Rentre à la maison avant la nuit.'),
      p('Nsiku yai kele ya mbote sambu na nge.', 'Cette règle est bonne pour toi.')
    ],
    scene: sc('salon', 'soir', 'immeubles',
      [DINANGA('parle', 'droite', null, 'Mono lenda kwenda?'), NDUNGA('assis', 'gauche', null, 'Lomba tata nzila.')],
      ['television', 'chaise'],
      "Jeudi soir, à Masina. Nsanga, la meilleure amie de Dinanga, fête ses seize ans dimanche soir dans une salle du quartier. Dinanga s'assoit près de sa mère, qui écosse des haricots devant la télévision.",
      [
        r('Dinanga', 'Mama, Nsanga ke sala feti na lumingu ya mpimpa. Mono lenda kwenda?', "Maman, Nsanga fait une fête dimanche soir. Je peux y aller ?", { av: true }),
        r('Mama Ndunga', 'Lomba tata nzila. Nge ke zaba nsiku ya nzo yai.', 'Demande la permission à papa. Tu connais la règle de cette maison.', { av: true }),
        r('Dinanga', 'Ee, mama. Mono ta wa malongi na yandi.', "Oui, maman. J'écouterai ses conseils.")
      ]),
    situations: [
      si("Tu veux dormir chez ta cousine ce week-end. Ta mère te dit de voir ça avec ton père.", ['Mono ta lomba tata nzila.', 'Mono ta temina tata.', 'Mono ta pesa tata nzila.'], 0, "Kulomba nzila : demander la permission. C'est ton père qui te donne la permission, pas l'inverse.", { av: true }),
      si("Ton frère est rentré à minuit. Le lendemain, ta sœur demande ce qui s'est passé avec papa.", ['Tata teminaka yandi.', 'Tata pesaka yandi lukabu.', 'Tata kinaka ti yandi.'], 0, "Kutemina : gronder."),
      si("Ton grand-père a beaucoup d'expérience. Ta mère te dit de l'écouter.", ['Wa malongi ya nkaka.', 'Temina nkaka.', 'Pesa nkaka malongi.'], 0, "Kuwa malongi : écouter les conseils. Gronder ton grand-père serait très mal vu !"),
      si("Ton amie te demande si ton père a dit oui pour le match de dimanche. Il a accepté.", ['Ee, yandi me pesa mono nzila.', 'Ve, yandi me temina mono.', 'Ee, yandi me lomba mono nzila.'], 0, "Kupesa nzila : donner la permission.")
    ],
    plusLoin: [
      pl('kuwa malongi', 'écouter les conseils'),
      pl('kumanga kuwa malongi', 'refuser d’écouter les conseils'),
      pl('nsiku ya nzo', 'la règle de la maison'),
      pl('kutudila dikebi', 'prendre soin de, faire attention à'),
      pl('kulonga', 'enseigner, et aussi conseiller (déjà vu)')
    ]
  }),

  // ═══════════ L2 : parler ensemble ═══════════
  lv('u32-l2', 'Parler ensemble', 'vocabulaire', [
    m('ntwenia', 'ntwenia', 'jeune', 'nom', { autres: ['adolescent', 'jeune personne'], pl: 'bantwenia', cl: '1a/2 (Ø/ba-)', note: "Kintwenia : la jeunesse. Ntwenia ya nkento : une jeune fille." }),
    m('kutubila', 'kutubila', 'dire à', 'verbe', { autres: ['parler à', 'parler de'], note: "Kutuba avec -ila : parler à quelqu'un, ou parler de quelque chose. Tubila mono : dis-moi." }),
    m('kuyuvusa', 'kuyuvusa', 'demander', 'verbe', { autres: ['poser une question', 'interroger'], note: "Pour une question ; kulomba, c'est demander une chose. Yuvusa tata : demande à papa." }),
    m('kulutisa-ntangu', 'kulutisa ntangu', 'passer du temps', 'expression', { note: "Kulutisa ntangu kintwadi : passer du temps ensemble.", f: ['lutisa', 'lutisaka'] }),
    m('kintwenia', 'kintwenia', 'jeunesse', 'nom', { note: "Na kintwenia na mono : quand j'étais jeune." })
  ], {
    phrases: [
      p('Bantwenia ke zola kimpwanza.', 'Les jeunes veulent de la liberté.'),
      p('Tubila mono mambu na nge.', 'Dis-moi ce qui se passe.', { vf: ['Raconte-moi tes histoires.'] }),
      p('Tata ke yuvusa Dinanga mambu mingi.', 'Papa pose beaucoup de questions à Dinanga.'),
      p('Yuvusa mama kana nge ke zaba ve.', 'Demande à maman si tu ne sais pas.'),
      p('Beto lutisa ntangu kintwadi.', 'Passons du temps ensemble.'),
      p('Tata ke lutisa ntangu mingi na kisalu.', 'Papa passe beaucoup de temps au travail.'),
      p('Na kintwenia na mono, mono vandaka na bwala.', "Dans ma jeunesse, j'étais au village."),
      p('Bibuti ti bana fwete solula.', 'Parents et enfants doivent parler.'),
      p('Tubila mono kieleka.', 'Dis-moi la vérité.'),
      p('Ntwenia ya mayele ke wa malongi.', 'Un jeune sage écoute les conseils.')
    ],
    scene: sc('parcelle', 'soir', 'immeubles',
      [KIMBEMBE('assis', 'droite', null, 'Tubila mono.'), DINANGA('parle', 'gauche')],
      ['chaise', 'lampe'],
      "Vendredi, huit heures du soir. Tata Kimbembe rentre du bureau, la cravate desserrée. Il s'installe sous l'ampoule de la cour avec une chaise en plastique. Dinanga en apporte une deuxième et s'assoit en face de lui.",
      [
        r('Tata Kimbembe', 'Dinanga, mama tubilaka mono nde nge kele ti diambu.', "Dinanga, maman m'a dit que tu avais quelque chose à me dire.", { av: true }),
        r('Dinanga', 'Ee, tata. Kansi ntete, beto lutisa ntangu fioti kintwadi.', "Oui, papa. Mais d'abord, passons un peu de temps ensemble."),
        r('Tata Kimbembe', 'Mbote. Tubila mono.', 'Bien. Raconte-moi.')
      ]),
    situations: [
      si("Ta mère a l'air soucieuse depuis ce matin. Tu veux qu'elle te dise ce qui ne va pas.", ['Mama, tubila mono diambu.', 'Mama, yuvusa mono.', 'Mama, lutisa ntangu na kisalu.'], 0, "Kutubila : dire à quelqu'un. Tubila mono : dis-moi."),
      si("Tu ne sais pas à quelle heure part le bus. Ton ami te conseille de te renseigner auprès du chauffeur.", ['Yuvusa shofere.', 'Temina shofere.', 'Lomba shofere nzila.'], 0, "Kuyuvusa : poser une question.", { av: true }),
      si("Ton père travaille tout le temps. Le dimanche, tu lui proposes de rester un peu avec toi.", ['Tata, beto lutisa ntangu kintwadi.', 'Tata, kwenda na kisalu.', 'Tata, mono ke temina nge.'], 0, "Kulutisa ntangu kintwadi : passer du temps ensemble."),
      si("Ton grand-père commence une histoire de quand il avait ton âge.", ['Na kintwenia na mono…', 'Na nsuka na mono…', 'Mbasi na mono…'], 0, "Kintwenia : la jeunesse. Na kintwenia na mono : quand j'étais jeune.")
    ],
    plusLoin: [
      pl('ntwenia ya nkento', 'une jeune fille'),
      pl('ntwenia ya bakala', 'un jeune homme'),
      pl('kusolula kintwadi', 'discuter ensemble'),
      pl('kuyuvusa ngiufula', 'poser une question'),
      pl('mbuta', "l'aîné, l'adulte (déjà vu)")
    ]
  }),

  // ═══════════ L3 : grammaire, je veux que tu… ═══════════
  lv('u32-l3', 'Je veux que tu rentres', 'grammaire', [
    m('kuzola-ti', 'kuzola ti', 'vouloir que', 'expression', { note: "Kuzola ti + personne + verbe sans ke : tata ke zola ti nge vutuka, papa veut que tu rentres. Ici ti veut dire « que »." }),
    m('kulomba-ti', 'kulomba ti', 'demander que', 'expression', { note: "Mono ke lomba ti nge sadisa mono : je demande que tu m'aides." })
  ], {
    fiche: 'g-vouloir-que',
    phrases: [
      p('Tata ke zola ti nge vutuka nswalu.', 'Papa veut que tu rentres tôt.'),
      p('Mama ke zola ti mono yobila.', 'Maman veut que je me lave.'),
      p('Nge ke zola ti mono sala inki?', 'Que veux-tu que je fasse ?'),
      p('Mono ke zola kwenda na feti.', 'Je veux aller à la fête.'),
      p('Mono ke lomba ti nge pesa mono nzila.', 'Je demande que tu me donnes la permission.', { av: true }),
      p('Bibuti ke zola ti bana nunga.', 'Les parents veulent que les enfants réussissent.'),
      p('Tata ke zola ti mono kwenda ve.', 'Papa ne veut pas que j’y aille.', { av: true }),
      p('Mono ke zola ti nge tula ntima.', 'Je veux que tu aies confiance.')
    ],
    exercices: [
      tr('Tata ke zola ___ nge vutuka nswalu.', 'Papa veut que tu rentres tôt.', ['ti', 'na', 'ya'], 0, "Kuzola ti : vouloir que. Ti introduit ce qu'on veut que l'autre fasse."),
      tr('Mama ke zola ti mono ___.', 'Maman veut que je me lave.', ['yobila', 'ke yobila', 'kuyobila'], 0, "Après zola ti + personne, le verbe est nu, sans ke ni ku- : mono yobila."),
      ch('« Mono ke zola kwenda » et « Mono ke zola ti nge kwenda » : la différence ?', ["Je veux y aller / Je veux que tu y ailles", "Je veux y aller / Je veux y aller avec toi", 'Aucune différence'], 0, "Sans ti, c'est toi qui fais l'action. Avec ti + nge, c'est l'autre."),
      ch('Comment dis-tu « que veux-tu que je fasse ? »', ['Nge ke zola ti mono sala inki?', 'Mono ke zola ti nge sala inki?', 'Nge ke zola sala inki?'], 0, "Nge veut, mono fait : nge ke zola ti mono sala inki ?"),
      tr('Bibuti ke zola ti bana ___.', 'Les parents veulent que les enfants réussissent.', ['nunga', 'ke nunga', 'nungaka'], 0, "Verbe nu après ti : bana nunga."),
      ch('Pour dire « papa ne veut pas que j’y aille », où va ve ?', ['À la fin : Tata ke zola ti mono kwenda ve.', 'Après tata : Tata ve ke zola…', 'Avant ti : Tata ke zola ve ti…'], 0, "Comme toujours, ve se met à la fin de la phrase.", { av: true }),
      ch('Quelle phrase demande poliment la permission ?', ['Mono ke lomba ti nge pesa mono nzila.', 'Mono ke zola ti nge temina mono.', 'Pesa mono nzila nswalu!'], 0, "Kulomba ti : demander que. La troisième est un ordre, mal venu avec un parent.", { av: true })
    ],
    scene: sc('parcelle', 'soir', 'immeubles',
      [KIMBEMBE('parle', 'droite', null, 'Mono ke zola ti nge vutuka.'), DINANGA('ecoute', 'gauche', null, 'Na ngunga ikwa?')],
      ['lampe'],
      "Dinanga a tout expliqué : la fête, la salle, les parents de Nsanga qui seront là. Tata Kimbembe réfléchit longtemps, puis lève un doigt.",
      [
        r('Tata Kimbembe', 'Mono ke pesa nge nzila. Kansi mono ke zola ti nge vutuka nswalu.', "Je te donne la permission. Mais je veux que tu rentres tôt."),
        r('Dinanga', 'Na ngunga ikwa, tata?', 'À quelle heure, papa ?'),
        r('Tata Kimbembe', 'Na ngunga ya kumi. Mpi mono ke zola ti yaya Kusu kwenda ti nge.', "À dix heures. Et je veux que ton grand frère Nlongi t'accompagne.", { av: true })
      ]),
    situations: [
      si("Ta mère n'a pas le temps d'aller au marché. Elle veut que tu y ailles à sa place.", ['Mama ke zola ti mono kwenda na zandu.', 'Mama ke zola kwenda na zandu.', 'Mono ke zola ti mama kwenda na zandu.'], 0, "Mama veut, mono va : mama ke zola ti mono kwenda. Sans ti, c'est elle qui irait."),
      si("Tu demandes à ton professeur ce qu'il attend de toi pour l'exposé.", ['Nge ke zola ti mono sala inki?', 'Mono ke zola ti nge sala inki?', 'Nge ke sala inki?'], 0, "Nge ke zola ti mono… : tu veux que je…"),
      si("Ton père veut que tu fasses tes devoirs avant la télé. Tu le répètes à ton petit frère.", ['Tata ke zola ti beto sonika ntete.', 'Tata ke zola sonika ntete.', 'Tata ke sonika ntete.'], 0, "Kuzola ti + beto + verbe nu : papa veut que nous écrivions d'abord.", { av: true })
    ]
  }),

  // ═══════════ L4 : dialogue, fier de toi ═══════════
  lv('u32-l4', 'Fier de toi', 'dialogue', [
    m('kuwa-lukumu', 'kuwa lukumu', 'être fier', 'expression', { autres: ['être fier de quelqu’un'], note: "Mot à mot « sentir l'honneur ». Mono ke wa lukumu sambu na nge : je suis fier de toi.", av: true }),
    m('ngunga-ya-kumi', 'ngunga ya kumi', 'dix heures', 'expression', { note: "Ngunga ya + nombre : l'heure. Ngunga ya kumi ya mpimpa : dix heures du soir." })
  ], {
    phrases: [],
    dialogue: {
      contexte: "Dimanche, dix heures moins cinq du soir. La moto-taxi dépose Dinanga et son frère devant le portail. Son père attend sur le pas de la porte.",
      personnes: { A: 'Tata Kimbembe', B: 'Dinanga' },
      repliques: [
        r('A', 'Dinanga! Nge me vutuka?', 'Dinanga ! Tu es rentrée ?'),
        r('B', 'Ee, tata. Tala, ngunga ya kumi me kuma ve.', "Oui, papa. Regarde, il n'est même pas encore dix heures.", { av: true }),
        r('A', 'Kieleka. Nge me landa nsiku.', "C'est vrai. Tu as respecté la règle."),
        r('B', 'Feti vandaka kitoko. Beto kinaka mingi!', 'La fête était belle. On a beaucoup dansé !'),
        r('A', 'Mono ke wa lukumu sambu na nge, mwana na mono.', 'Je suis fier de toi, ma fille.', { av: true }),
        r('B', 'Sambu na inki, tata?', 'Pourquoi, papa ?'),
        r('A', 'Sambu nge me zitisa ndinga na mono. Mono lenda tula ntima na nge.', "Parce que tu as tenu parole. Je peux te faire confiance.", { av: true }),
        r('B', 'Ebuna, mposo ke landa, nge ta pesa mono nzila diaka?', "Alors, la semaine prochaine, tu me donneras encore la permission ?", { av: true }),
        r('A', 'Beto ta tala! Kwenda kulala, ntwenia na mono.', 'On verra ! Va dormir, ma grande.'),
        r('B', 'Matondo, tata. Bikala mbote.', 'Merci, papa. Bonne nuit.')
      ]
    },
    exercices: [
      ch('À quelle heure Dinanga rentre-t-elle ?', ['Un peu avant dix heures', 'À minuit', 'À huit heures'], 0, "« Ngunga ya kumi me kuma ve » : dix heures n'a pas encore sonné."),
      ch('Comment était la fête ?', ['Belle, ils ont beaucoup dansé.', 'Ennuyeuse.', 'Il y a eu une dispute.'], 0, "« Feti vandaka kitoko. Beto kinaka mingi! »"),
      ch('Pourquoi le père est-il fier ?', ['Elle a respecté la règle.', 'Elle a gagné un concours.', 'Elle a rapporté un gâteau.'], 0, "« Nge me landa nsiku… nge me zitisa ndinga na mono. »"),
      ch('Que demande Dinanga à la fin ?', ['La permission pour la semaine prochaine', "De l'argent", 'Un téléphone'], 0, "« Mposo ke landa, nge ta pesa mono nzila diaka? »")
    ],
    scene: sc('parcelle', 'nuit', 'immeubles',
      [KIMBEMBE('debout', 'droite', null, 'Nge me vutuka?'), DINANGA('rit', 'gauche', null, 'Ee, tata.')],
      ['moto', 'lampe'],
      "Dix heures moins cinq, à Masina. Le moteur de la moto-taxi s'éloigne dans la rue noire. Sous l'ampoule du portail, Tata Kimbembe regarde sa montre, puis sa fille, et se retient de sourire."),
    situations: [
      si("Ta petite sœur a eu la meilleure note de sa classe. Tu le lui dis.", ['Mono ke wa lukumu sambu na nge!', 'Mono ke wa nsoni sambu na nge!', 'Mono ke temina nge!'], 0, "Kuwa lukumu : être fier. Nsoni, c'est la honte !", { av: true }),
      si("Ton oncle demande à quelle heure commence la veillée. C'est à dix heures.", ['Na ngunga ya kumi.', 'Na ngunga ya iya.', 'Na mvula kumi.'], 0, "Ngunga ya kumi : dix heures."),
      si("Ton père te reproche d'être rentré en retard. Tu promets de respecter la règle la prochaine fois.", ['Mono ta landa nsiku, tata.', 'Mono ta temina nge, tata.', 'Nsiku kele ve, tata.'], 0, "Kulanda nsiku : suivre la règle.")
    ]
  })
], {
  images: {},
  noms: ['dinanga', 'kimbembe', 'ndunga', 'nsanga', 'kusu', 'masina'],
  fiche: {
    id: 'g-vouloir-que',
    titre: 'Je veux que tu rentres : kuzola ti et kulomba ti',
    resume: "Kuzola + verbe : vouloir faire soi-même (mono ke zola kwenda) ; kuzola ti + personne + verbe nu : vouloir que l'autre fasse (tata ke zola ti nge vutuka). Même chose avec kulomba ti, demander que.",
    blocs: [
      T("Entre parents et enfants, on passe son temps à vouloir que l'autre fasse quelque chose : rentrer tôt, ranger la chambre, donner la permission. En kikongo ya leta, tout se joue sur un petit mot : ti. Ici, il ne veut pas dire « avec », il veut dire « que »."),
      TAB(['Phrase', 'Qui fait l’action ?', 'Français'], [
        ['Mono ke zola kwenda.', 'moi', 'Je veux y aller.'],
        ['Mono ke zola ti nge kwenda.', 'toi', 'Je veux que tu y ailles.'],
        ['Tata ke zola ti mono vutuka.', 'moi', 'Papa veut que je rentre.'],
        ['Mono ke lomba ti nge sadisa mono.', 'toi', 'Je demande que tu m’aides.']
      ]),
      T("Après ti, on met la personne qui doit agir, puis le verbe tout nu : ni ke, ni ku-, ni -aka. Mama ke zola ti mono yobila (maman veut que je me lave), bibuti ke zola ti bana nunga (les parents veulent que les enfants réussissent). C'est la même forme que pour une proposition : beto kwenda, allons-y."),
      T("La négation ve se met, comme toujours, à la fin : tata ke zola ti mono kwenda ve, papa ne veut pas que j'y aille. Et pour demander ce que l'autre attend de toi : nge ke zola ti mono sala inki ?, que veux-tu que je fasse ?"),
      EX(
        ['Tata ke zola ti nge vutuka nswalu.', 'Papa veut que tu rentres tôt.'],
        ['Nge ke zola ti mono sala inki?', 'Que veux-tu que je fasse ?'],
        ['Mono ke zola ti nge tula ntima na mono.', 'Je veux que tu me fasses confiance.']
      ),
      A("Le piège : « mono ke zola ti nge ke kwenda » est faux. Une fois que ti a annoncé l'autre personne, le verbe reste nu : ti nge kwenda.")
    ]
  }
});
