import { m, p, ch, tr, r, sc, si, pl, lv, unite, P, T, A, TAB, EX } from './n2-aides.mjs';

// ── U22, Kikwit : Kilola, le village de Nkaka Kiyombo, et Mbenza qui découvre la ville ──
const KILOLA = P('Kilola', 'ado', 'f', 'tshirt', 'cannelle', 'tresses');
const MBENZA = P('Mbenza', 'ado', 'm', 'tshirt', 'ebene', 'ras');
const KIYOMBO = P('Nkaka Kiyombo', 'aine', 'm', 'boubou', 'brun', 'gris');

export const u22 = unite({
  id: 'u22',
  titre: 'Le village et le quartier',
  objectif: "Décrire le village et le quartier où l'on vit, dire où sont les choses (ici, là, là-bas), ce qu'il y a et ce qui manque, et comparer la vie au village et en ville.",
  grammaire: ['g-ici'],
  culture: {
    titre: 'Kikwit, une ville où se croisent les langues',
    texte:
      "Kikwit s'étire sur les collines au bord du Kwilu. Autour d'elle, les villages parlent kimbala, kipende, kiyansi et bien d'autres langues ; mais au marché, dans les bus et à l'école, tout le monde se comprend en kikongo ya leta. C'est la langue qu'apprend l'enfant qui arrive du village pour aller au lycée, et celle que garde le commerçant venu de loin.\n\n" +
      "Au village, le chef appartient en général à la famille qui a fondé le lieu. Il règle les disputes avec les anciens, souvent le soir, au mbongi, et il accueille les visiteurs. En ville, la commune est découpée en quartiers, et chaque quartier a son chef, qui connaît chaque parcelle et chaque famille. Beaucoup de familles de Kikwit vivent entre les deux : les enfants étudient en ville, et l'on retourne au village pour les champs, les deuils et les vacances."
  }
}, [
  // ═══════════ L1 : au village ═══════════
  lv('u22-l1', 'Au village de Nkaka', 'vocabulaire', [
    m('mfumu-ya-bwala', 'mfumu ya bwala', 'chef du village', 'expression', { note: "Il règle les disputes avec les anciens et accueille les visiteurs." }),
    m('mbongi', 'mbongi', 'lieu de réunion des hommes', 'nom', { autres: ['abri de palabre', 'mbongi'], pl: 'bambongi', cl: '1a/2 (Ø/ba-)', note: "Un abri ouvert, avec des bancs et un feu, où l'on discute le soir et où l'on règle les affaires du village.", av: true }),
    m('nyanga', 'nyanga', 'paille', 'nom', { autres: ['chaume'], note: "Nzo ya nyanga : une case au toit de paille.", av: true }),
    m('nkulu', 'nkulu', 'ancêtre', 'nom', { pl: 'bankulu', cl: '1a/2 (Ø/ba-)', note: "Surtout au pluriel : bankulu na beto, nos ancêtres.", av: true }),
    m('kinkulu', 'kinkulu', "histoire d'autrefois", 'nom', { autres: ['tradition', 'histoire'], note: "Vient de nkulu, l'ancêtre : ce que les anciens racontent.", av: true }),
    m('kuvukana', 'kuvukana', 'se rassembler', 'verbe', { autres: ['se réunir'], note: "Kuvukisa, c'est rassembler les autres ; kuvukana, se rassembler soi-même, ensemble.", av: true })
  ], {
    phrases: [
      p('Nkaka Kiyombo kele mfumu ya bwala.', 'Nkaka Kiyombo est le chef du village.'),
      p('Babakala ke vukana na mbongi.', 'Les hommes se réunissent au mbongi.', { av: true }),
      p('Nzo ya nkaka kele ya nyanga.', 'La maison de grand-père a un toit de paille.', { av: true }),
      p('Bwala yai kele ya bankulu na beto.', 'Ce village est celui de nos ancêtres.', { av: true }),
      p('Nkaka ke tuba kinkulu ya bwala.', "Grand-père raconte l'histoire du village.", { av: true }),
      p('Mfumu ya bwala ke yamba beto.', 'Le chef du village nous accueille.'),
      p('Bwala kele pene-pene ya nzadi.', 'Le village est près de la rivière.'),
      p('Na mpimpa, bantu ke vukana na tiya.', 'La nuit, les gens se rassemblent autour du feu.', { av: true }),
      p('Bantu ya bwala ke zaba mfumu na bo.', 'Les gens du village connaissent leur chef.'),
      p('Bwala kele fioti, kansi yo kele kitoko.', 'Le village est petit, mais il est beau.')
    ],
    scene: sc('parcelle', 'soir', 'savane',
      [KILOLA('salue', 'droite', null, 'Mbote, nkaka!'), KIYOMBO('assis', 'gauche', null, 'Kwisa, mwana na mono!'), MBENZA('porte', 'gauche', 'seau')],
      ['feu', 'arbre'],
      "Fin d'après-midi, dans un village au bord du Kwilu, à deux heures de route de Kikwit. Kilola descend du camion avec son sac. Son grand-père, Nkaka Kiyombo, chef du village, l'attend sous le manguier ; son cousin Mbenza remonte de la rivière avec un seau.",
      [
        r('Kilola', 'Mbote, nkaka! Mono me kuma na bwala.', 'Bonjour, grand-père ! Je suis arrivée au village.'),
        r('Nkaka Kiyombo', 'Kwisa, mwana na mono! Bwala yai kele ya bankulu na nge.', 'Viens, mon enfant ! Ce village est celui de tes ancêtres.', { av: true }),
        r('Mbenza', 'Na mpimpa, bantu ta vukana na mbongi.', 'Ce soir, les gens se réuniront au mbongi.', { av: true })
      ]),
    situations: [
      si("Un enfant te demande qui est le vieil homme assis devant la grande case. C'est le chef.", ['Yandi kele mfumu ya bwala.', 'Yandi kele longi ya bwala.', 'Yandi kele munganga ya bwala.'], 0, "Mfumu ya bwala : le chef du village. Longi, c'est l'enseignant, et munganga, le médecin."),
      si("Ton cousin dit que les hommes se rassemblent le soir. Tu demandes où.", ['Bo ke vukana wapi?', 'Bo ke lala wapi?', 'Bo ke kwenda kuloba wapi?'], 0, "Kuvukana : se rassembler. Les autres questions parlent de dormir et de pêcher.", { av: true }),
      si("Tu arrives au village de ton grand-père et tu le salues.", ['Mbote, nkaka! Mono me kuma.', 'Bikala mbote, nkaka!', 'Kwenda mbote, nkaka!'], 0, "En arrivant, on dit mbote. Les deux autres phrases servent à prendre congé."),
      si("Ta copine de Kikwit demande comment est le village : petit, mais beau.", ['Bwala kele fioti, kansi yo kele kitoko.', 'Bwala kele nene, kansi yo kele mbi.', 'Mbanza kele fioti.'], 0, "Fioti : petit ; kitoko : beau. Kansi, mais, relie les deux idées.")
    ],
    plusLoin: [
      pl('ngongo', 'la savane', { av: true }),
      pl('mfumu ya ntoto', 'le chef de terre, gardien des terres du clan', { av: true }),
      pl('nganga', 'le guérisseur traditionnel', { av: true }),
      pl('luumbu', "l'enclos, la cour du chef", { av: true })
    ]
  }),

  // ═══════════ L2 : le quartier ═══════════
  lv('u22-l2', 'Mon quartier à Kikwit', 'vocabulaire', [
    m('kartie', 'kartie', 'quartier', 'nom', { pl: 'bakartie', cl: '1a/2 (Ø/ba-)', note: "Du français. Kartie na mono : mon quartier.", av: true }),
    m('mfumu-ya-kartie', 'mfumu ya kartie', 'chef de quartier', 'expression', { note: "Il connaît chaque parcelle et chaque famille.", av: true }),
    m('komine', 'komine', 'commune', 'nom', { pl: 'bakomine', cl: '1a/2 (Ø/ba-)', note: "Du français. Une ville est découpée en communes, et chaque commune en quartiers.", av: true }),
    m('magazini', 'magazini', 'magasin', 'nom', { autres: ['boutique'], pl: 'bamagazini', cl: '1a/2 (Ø/ba-)', note: "Du français, comme en lingala.", av: true }),
    m('luyalu', 'luyalu', 'administration', 'nom', { autres: ['gouvernement', 'autorités'], note: "Nzo ya luyalu : le bâtiment de l'administration.", av: true }),
    m('nzila-ya-nene', 'nzila ya nene', 'grande avenue', 'expression', { autres: ['grande route', 'boulevard'], note: "Mot à mot « le grand chemin »." })
  ], {
    phrases: [
      p('Mono ke zinga na kartie yai.', "J'habite dans ce quartier."),
      p('Makelele kele mingi na kartie na beto.', 'Il y a beaucoup de bruit dans notre quartier.'),
      p('Mfumu ya kartie ke zaba bantu yonso.', 'Le chef de quartier connaît tout le monde.'),
      p('Bilo ya komine kele pene-pene.', 'Le bureau de la commune est tout près.', { av: true }),
      p('Magazini kele na nzila ya nene.', 'Le magasin est sur la grande avenue.'),
      p('Bisi ke luta na nzila ya nene.', 'Les bus passent sur la grande avenue.'),
      p('Nzo ya luyalu kele na ntwala ya zandu.', "Le bâtiment de l'administration est devant le marché.", { av: true }),
      p('Mbanza kele nene kuluta bwala.', 'La ville est plus grande que le village.'),
      p('Mono ke sumba mampa na magazini.', "J'achète du pain au magasin."),
      p('Kartie yai kele kitoko.', 'Ce quartier est joli.')
    ],
    scene: sc('rue', 'matin', 'savane',
      [KILOLA('montre', 'droite', null, 'Yai kele kartie na mono.'), MBENZA('ecoute', 'gauche', null, 'Makelele kele mingi!')],
      ['boutique', 'moto'],
      "Fin des vacances. Mbenza vient habiter chez Kilola, à Kikwit, pour entrer au lycée. Le premier matin, elle lui fait visiter le quartier : les motos klaxonnent, les boutiques ouvrent leurs volets.",
      [
        r('Kilola', 'Tala, Mbenza! Yai kele kartie na mono.', 'Regarde, Mbenza ! Voici mon quartier.'),
        r('Mbenza', 'Makelele kele mingi! Bisi ke luta konso ntangu.', 'Il y a beaucoup de bruit ! Les bus passent tout le temps.'),
        r('Kilola', 'Ee. Magazini kele na nzila ya nene.', 'Oui. Le magasin est sur la grande avenue.')
      ]),
    situations: [
      si("Ton nouveau voisin demande qui aller voir pour un problème dans la rue. C'est le chef de quartier.", ['Kwenda kumona mfumu ya kartie.', 'Kwenda kumona munganga.', 'Kwenda kumona longi.'], 0, "Mfumu ya kartie : le chef de quartier. Le médecin et l'enseignant ne s'occupent pas des affaires de la rue.", { av: true }),
      si("Ton cousin du village trouve Kikwit immense. Tu es d'accord : la ville est plus grande que le village.", ['Ee, mbanza kele nene kuluta bwala.', 'Ee, bwala kele nene kuluta mbanza.', 'Ve, mbanza kele fioti.'], 0, "Kuluta compare : X kele nene kuluta Y, X est plus grand que Y."),
      si("Ta mère t'envoie acheter du pain. Ta sœur demande où tu vas.", ['Mono ke kwenda na magazini.', 'Mono ke kwenda na dibundu.', 'Mono ke kwenda na lupitalu.'], 0, "Le pain s'achète au magasin, magazini."),
      si("Une dame cherche le bâtiment de l'administration. Il est devant le marché.", ['Nzo ya luyalu kele na ntwala ya zandu.', 'Nzo ya luyalu kele ntama mingi.', 'Zandu kele na komine ya nkaka.'], 0, "Na ntwala ya : devant. Les deux autres réponses l'enverraient loin.", { av: true })
    ],
    plusLoin: [
      pl('mbanza-kimfumu', 'la capitale', { av: true }),
      pl('balabala', "la rue, l'avenue (on l'entend aussi en lingala)", { av: true }),
      pl('nimero ya nzo', 'le numéro de la maison'),
      pl('nzo ya nda', 'un immeuble (mot à mot « une maison haute »)', { av: true })
    ]
  }),

  // ═══════════ L3 : grammaire, ici et là-bas ═══════════
  lv('u22-l3', 'Ici, là, là-bas', 'grammaire', [
    m('awa', 'awa', 'ici', 'adverbe', { note: "Kwisa awa ! : viens ici ! Le lieu où se trouve celui qui parle." }),
    m('vana', 'vana', 'là', 'adverbe', { autres: ['là, tout près'], note: "Un endroit tout proche, qu'on montre du doigt ou qui est près de celui qui écoute.", av: true })
  ], {
    fiche: 'g-ici',
    phrases: [
      p('Kwisa awa, Mbenza!', 'Viens ici, Mbenza !'),
      p('Zandu kele kuna, na nsuka ya nzila.', 'Le marché est là-bas, au bout de la rue.'),
      p('Tula saku vana.', 'Pose le sac là.', { av: true }),
      p('Lupitalu kele na bwala ve.', "Il n'y a pas d'hôpital au village."),
      p('Awa, bantu ke tuba Kikongo.', 'Ici, les gens parlent kikongo.'),
      p('Nzo-nkanda kele awa, pene-pene ya dibundu.', "L'école est ici, près de l'église."),
      p('Kuna, mwinda kele ve.', "Là-bas, il n'y a pas d'électricité.", { av: true }),
      p('Nge ke zinga awa?', 'Tu habites ici ?')
    ],
    exercices: [
      tr('Kwisa ___!', 'Viens ici !', ['awa', 'kuna', 'wapi'], 0, "Awa : ici, là où se trouve celui qui parle. Kuna, c'est là-bas, au loin."),
      ch("Le marché est au bout de la ville, loin de toi. Tu dis…", ['Zandu kele kuna.', 'Zandu kele awa.', 'Zandu kele vana.'], 0, "Pour un endroit éloigné : kuna, là-bas."),
      tr('Lupitalu kele na bwala ___.', "Il n'y a pas d'hôpital au village.", ['ve', 'awa', 'kuna'], 0, "Il n'y a pas : la phrase de lieu habituelle, avec ve à la fin."),
      ch('Que veut dire « Tula saku vana » ?', ['Pose le sac là.', 'Pose le sac là-bas, au loin.', 'Où est le sac ?'], 0, "Vana : là, tout près, à l'endroit qu'on montre.", { av: true }),
      ch('Comment dis-tu « Tu habites ici ? »', ['Nge ke zinga awa?', 'Nge ke zinga kuna?', 'Nge ke zinga wapi?'], 0, "Awa : ici. Nge ke zinga wapi ? demanderait où il habite."),
      tr('Awa, bantu ke ___ Kikongo.', 'Ici, les gens parlent kikongo.', ['tuba', 'zinga', 'kwenda'], 0, "Kutuba : parler. Le mot de lieu se met souvent en tête : awa, ici."),
      ch("Comment dis-tu « Il y a beaucoup de bruit ici » ?", ['Makelele kele mingi awa.', 'Makelele kele awa ve.', 'Makelele kele mingi kuna.'], 0, "Il y a : la chose + kele + le lieu. Avec ve, ce serait le calme ; avec kuna, le bruit serait là-bas.")
    ],
    scene: sc('rue', 'midi', 'savane',
      [MBENZA('parle', 'droite', null, 'Nzo-nkanda kele wapi?'), KILOLA('montre', 'gauche', null, 'Kwisa awa!')],
      ['ecole', 'arbre'],
      "Midi, sur l'avenue. Mbenza veut voir son futur lycée avant la rentrée. Kilola montre le grand bâtiment au bout de la rue, derrière les manguiers.",
      [
        r('Mbenza', 'Nzo-nkanda kele wapi?', "Où est l'école ?"),
        r('Kilola', 'Kuna, na nsuka ya nzila. Kwisa awa!', 'Là-bas, au bout de la rue. Viens ici !'),
        r('Mbenza', 'Na bwala, nzo-nkanda kele pene-pene ya nzo.', "Au village, l'école est près de la maison."),
        r('Kilola', 'Awa, beto ke tambula fioti.', 'Ici, on marche un peu.')
      ]),
    situations: [
      si("Ton petit frère joue au bord de la route, loin de toi. Tu l'appelles près de toi.", ['Kwisa awa!', 'Kwenda kuna!', 'Vanda kuna!'], 0, "Kwisa awa : viens ici. Les deux autres ordres l'envoient ou le laissent là-bas."),
      si("Ta mère demande où est le seau. Il est juste à côté d'elle.", ['Yo kele vana, mama.', 'Yo kele kuna, ntama.', 'Yo kele na bwala.'], 0, "Vana : là, tout près. Kuna, ntama : là-bas, loin.", { av: true }),
      si("Un visiteur demande s'il y a un hôpital dans ton village. Il n'y en a pas.", ['Lupitalu kele na bwala ve.', 'Lupitalu kele awa.', 'Lupitalu kele pene-pene.'], 0, "Il n'y a pas : kele… ve.")
    ]
  }),

  // ═══════════ L4 : dialogue, la ville ou le village ? ═══════════
  lv('u22-l4', 'La ville ou le village ?', 'dialogue', [
    m('kintwadi', 'kintwadi', 'solidarité', 'nom', { autres: ['unité', 'union', 'entente'], note: "Kintwadi kele ngolo : l'union fait la force.", av: true }),
    m('mfunu', 'mfunu', 'importance', 'nom', { autres: ['utilité', 'besoin'], note: "Yo kele ti mfunu : c'est important, c'est utile.", av: true })
  ], {
    phrases: [],
    dialogue: {
      contexte: "Le soir, dans la parcelle à Kikwit. Mbenza n'arrive pas à dormir à cause des motos. Il discute avec Kilola sous la lampe.",
      personnes: { A: 'Mbenza', B: 'Kilola' },
      repliques: [
        r('A', 'Kilola, mbanza kele kitoko, kansi makelele kele mingi.', 'Kilola, la ville est belle, mais il y a beaucoup de bruit.'),
        r('B', 'Nge ke zola bwala kuluta mbanza?', 'Tu préfères le village à la ville ?'),
        r('A', 'Ee. Na bwala, bantu yonso ke zaba nge. Kintwadi kele ngolo.', "Oui. Au village, tout le monde te connaît. On est solidaires.", { av: true }),
        r('B', 'Kansi lupitalu kele na bwala ve, mpi mwinda kele ve.', "Mais il n'y a pas d'hôpital au village, ni d'électricité.", { av: true }),
        r('A', 'Yo kele kieleka. Na mbanza, nzo-nkanda kele nene.', "C'est vrai. En ville, l'école est grande."),
        r('B', 'Mpi nge ta longuka awa. Yo kele ti mfunu mingi!', "Et toi, tu vas étudier ici. C'est très important !", { av: true }),
        r('A', 'Ee. Kansi konso mvula, mono ta vutuka na bwala.', 'Oui. Mais chaque année, je retournerai au village.'),
        r('B', 'Mono mpi! Nkaka Kiyombo ta yamba beto.', 'Moi aussi ! Nkaka Kiyombo nous accueillera.')
      ]
    },
    exercices: [
      ch("Qu'est-ce qui gêne Mbenza en ville ?", ['Le bruit', 'La chaleur', 'Les moustiques'], 0, "« Makelele kele mingi » : il y a beaucoup de bruit."),
      ch("Qu'est-ce qu'il aime au village ?", ['Tout le monde se connaît et on est solidaires.', 'Les grands magasins', 'Les bus'], 0, "« Bantu yonso ke zaba nge. Kintwadi kele ngolo. »"),
      ch('Que manque-t-il au village, selon Kilola ?', ["Un hôpital et l'électricité", 'Une rivière', 'Des arbres'], 0, "« Lupitalu kele na bwala ve, mpi mwinda kele ve. »"),
      ch('Que promet Mbenza ?', ['De retourner au village chaque année', 'De ne jamais retourner au village', 'De devenir chef du village'], 0, "« Konso mvula, mono ta vutuka na bwala. »")
    ],
    scene: sc('parcelle', 'nuit', 'savane',
      [MBENZA('assis', 'droite', null, 'Makelele kele mingi.'), KILOLA('assis', 'gauche', null, 'Mono mpi!')],
      ['lampe', 'lune'],
      "Dix heures du soir, à Kikwit. Les motos passent encore dans la rue. Assis sur un banc dans la cour, Mbenza et Kilola parlent du village qu'ils viennent de quitter."),
    situations: [
      si("Une amie te demande si tu préfères la ville ou le village. Tu préfères le village.", ['Mono ke zola bwala kuluta mbanza.', 'Mono ke zola mbanza kuluta bwala.', 'Mono ke zola bwala ve.'], 0, "Kuzola X kuluta Y : préférer X à Y. La deuxième phrase dit le contraire."),
      si("Ton cousin dit qu'au village il n'y a pas d'électricité. C'est vrai.", ['Yo kele kieleka.', 'Yo kele luvunu.', 'Mono ke wakana ti nge ve.'], 0, "Yo kele kieleka : c'est vrai. Les deux autres phrases le contrediraient."),
      si("Tu expliques à ton petit frère que l'école, c'est très important.", ['Nzo-nkanda kele ti mfunu mingi.', 'Nzo-nkanda kele ntama mingi.', 'Nzo-nkanda kele na bwala ve.'], 0, "Kele ti mfunu : être important. Les deux autres phrases parlent de distance et d'absence.", { av: true })
    ]
  })
], {
  images: { magazini: 'boutique' },
  noms: ['kilola', 'mbenza', 'kiyombo', 'kwilu'],
  fiche: {
    id: 'g-ici',
    titre: 'Ici, là, là-bas : awa, vana, kuna',
    resume: "Awa (ici, près de moi), vana (là, tout près), kuna (là-bas, loin) ; pour dire qu'il y a une chose quelque part : la chose + kele + le lieu ; qu'il n'y en a pas : ve à la fin.",
    blocs: [
      T("Pour décrire ton village ou ton quartier, tu dois montrer où sont les choses. Le kikongo ya leta a trois petits mots, selon la distance. Awa, c'est ici, là où tu te trouves. Vana, c'est là, tout près, l'endroit que tu montres du doigt ou celui où se tient ton interlocuteur. Kuna, c'est là-bas, plus loin."),
      TAB(['Mot', 'Sens', 'Exemple', 'Français'], [
        ['awa', 'ici (près de moi)', 'Kwisa awa !', 'Viens ici !'],
        ['vana', 'là (tout près)', 'Tula saku vana.', 'Pose le sac là.'],
        ['kuna', 'là-bas (loin)', 'Zandu kele kuna.', 'Le marché est là-bas.'],
        ['wapi ?', 'où ?', 'Nzo-nkanda kele wapi ?', "Où est l'école ?"]
      ]),
      T("Pour dire qu'il y a quelque chose quelque part, pas besoin d'un mot spécial : tu dis la chose, puis kele, puis le lieu. Nzo-nkanda kele awa : il y a une école ici. Makelele kele mingi na kartie : il y a beaucoup de bruit dans le quartier. Pour dire qu'il n'y en a pas, ve se met à la fin, comme toujours : lupitalu kele na bwala ve, il n'y a pas d'hôpital au village."),
      T("Le mot de lieu peut aussi ouvrir la phrase, pour l'opposer à un autre lieu : awa, bantu ke tuba Kikongo, ici, les gens parlent kikongo ; kuna, mwinda kele ve, là-bas, il n'y a pas d'électricité. C'est très pratique pour comparer le village et la ville."),
      EX(
        ['Kwisa awa, Mbenza!', 'Viens ici, Mbenza !'],
        ['Zandu kele kuna, na nsuka ya nzila.', 'Le marché est là-bas, au bout de la rue.'],
        ['Lupitalu kele na bwala ve.', "Il n'y a pas d'hôpital au village."],
        ['Tula saku vana.', 'Pose le sac là.', true]
      ),
      A("Pense à trois cercles autour de toi : awa, dans ton cercle ; vana, juste à côté ; kuna, au loin. Et attention : kuna n'est pas wapi. Kuna répond à la question, wapi la pose.")
    ]
  }
});
