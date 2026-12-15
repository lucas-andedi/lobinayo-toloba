// Unité 26 (niveau 3, programme national) : Jeux et sports. Le feuilleton : à
// Mwene-Ditu, Kabedi joue au kanke avec l'équipe des filles de son école, et
// son frère Kazadi au football avec Tatu Ngandu, le professeur de sport. Le
// kanke à la récréation, l'entraînement de football, le fair-play, puis la
// finale du kanke racontée à Kazadi.
// Vocabulaire du programme (« Manaya a bankambua », « Dinaya dia kanke »,
// « Bana badi banaya ndundu », « Wa kumpala ku lubilu ») : dinaya, kunaya,
// kanke, kutumpika, kututa bikashi, kansokomansokoma, manaya a bankambua,
// ndundu, munayi, cisumbu, kucimuna, mukenji, kutua mpanda, citupa, kujika.
import { P, L, C, T, R, X, Pe, E, S, M } from './h.mjs';

const texte = (t) => ({ type: 'texte', texte: t });
const astuce = (t) => ({ type: 'astuce', texte: t });
const tableau = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exemples = (...ex) => ({ type: 'exemples', exemples: ex });

export const images = { ndundu: 'ballon' };

export const fiches = [
  {
    id: 'g-reciproque',
    titre: "L'un l'autre : -angan-",
    resume: "Pour dire que deux personnes ou plus font l'action l'une pour l'autre, on glisse -angan- avant la dernière voyelle du verbe : kuambuluisha, aider ; kuambuluishangana, s'entraider.",
    blocs: [
      texte("Dans une équipe, on se passe le ballon, on s'entraide, on se respecte. Pour dire « l'un l'autre », le ciluba ne prend pas de petit mot à part : il glisse -angan- dans le verbe, juste avant la dernière voyelle. Kumona, voir ; kumonangana, se voir l'un l'autre. Tu connais déjà ce morceau sans le savoir : netumonangane, à bientôt, c'est « nous nous reverrons » ; kuluangana, se disputer, c'est « se combattre l'un l'autre »."),
      tableau(['Verbe', "L'un l'autre", 'Sens'], [
        ['kumona (voir)', 'kumonangana', 'se voir, se retrouver'],
        ['kunanga (aimer)', 'kunangangana', "s'aimer"],
        ['kusela (épouser)', 'kuselangana', 'se marier'],
        ['kuambuluisha (aider)', 'kuambuluishangana', "s'entraider"],
        ['kunemeka (respecter)', 'kunemekangana', 'se respecter'],
        ['kupesha (donner)', 'kupeshangana', 'se passer, se donner']
      ]),
      texte("Le verbe en -angan- se conjugue comme les autres : badi bamonangana, ils se retrouvent ; tuakambuluishangana, nous nous sommes entraidés. Et il marche avec le souhait que tu as appris pour les fêtes : tuambuluishangane !, entraidons-nous !"),
      exemples(
        X('Banayi badi bapeshangana ndundu.', 'Les joueurs se passent le ballon.', true),
        X('Tuambuluishangane !', 'Entraidons-nous !', true),
        X('Balunda badi bamonangana ku cipalu.', 'Les amis se retrouvent au terrain.'),
        X('Nunemekangane !', 'Respectez-vous les uns les autres !', true),
        X('Kalala ne Tshibola badi banangangana.', "Kalala et Tshibola s'aiment."),
        X('Netumonangane malaba !', 'À demain !')
      ),
      astuce("Repère -angan- et tu comprendras des dizaines de verbes que tu n'as jamais appris. Le programme de l'école en est plein : bavua banangangane, ils s'aimaient ; netuakidilangane, nous nous accueillerons l'un l'autre. Une seule condition : il faut être au moins deux !")
    ]
  }
];

const kabedi = (pose, regard, bulle = null, tenue = 'uniforme', tient = null) => Pe('Kabedi', 'ado', 'f', tenue, 'cacao', 'tresses', pose, regard, tient, bulle);
const kazadi = (pose, regard, bulle = null, tenue = 'sport', tient = null) => Pe('Kazadi', 'ado', 'm', tenue, 'ebene', 'ras', pose, regard, tient, bulle);

export const unite = {
  id: 'u26',
  titre: 'Jeux et sports',
  objectif: 'Parler des jeux traditionnels et du football, de l’équipe et des règles, gagner, perdre, encourager, et dire ce qu’on fait ensemble.',
  grammaire: ['g-reciproque'],
  culture: {
    titre: 'Kanke et ndundu : jouer au Kasaï',
    texte:
      "Dans les cours d'école du Kasaï, les filles jouent au kanke : deux équipes face à face, on saute, on frappe dans ses mains, on lance les jambes et les bras en rythme, et l'équipe qui suit le mieux gagne la manche. C'est un jeu de la même famille que le nzango de Kinshasa. Le manuel le cite parmi les « jeux des ancêtres », manaya a bankambua, avec le cache-cache, kansokomansokoma, et rappelle que ces jeux servaient à aiguiser l'esprit autant qu'à passer le temps.\n\nPour les garçons, et de plus en plus pour les filles, c'est le ndundu, le football, sur un terrain de terre avec des buts en bois, souvent avec un ballon fait de chiffons et de sachets. Un manuel du programme prend même un exemple que tout Mbuji-Mayi comprend : un match entre Sanga Balende, le club de la ville, et V.Club de Kinshasa. Et il insiste sur une chose : nemeka mikenji ya dinaya, respecte les règles du jeu."
  },
  lecons: [
    {
      id: 'u26-l1', titre: 'Les jeux des ancêtres', type: 'vocabulaire',
      lex: [
        L('dinaya', 'dinaya', 'jeu', 'nom', { af: ['match', 'partie'], pl: 'manaya', cl: '5/6 (di-/ma-)', ex: ['Dinaya edi didi dimpe.', 'Ce jeu est bien.'] }),
        L('kunaya', 'kunaya', 'jouer', 'verbe', { ex: ['Bana badi banaya mu lubanza.', 'Les enfants jouent dans la cour.'] }),
        L('kanke', 'kanke', 'kanke', 'nom', { af: ['jeu de kanke'], cl: '12 (ka-)', ex: ['Kanke ndinaya dia bana ba bakaji.', 'Le kanke est un jeu de filles.'], note: 'Jeu de filles en deux équipes : on saute, on frappe des mains, on lance les jambes en rythme.' }),
        L('kutumpika', 'kutumpika', 'sauter', 'verbe', { af: ['bondir'], ex: ['Bana badi batumpika mulu.', 'Les enfants sautent en l’air.'], av: true }),
        L('kututa-bikashi', 'kututa bikashi', 'frapper des mains', 'expression', { af: ['applaudir'], ex: ['Badi batuta bikashi.', 'Elles frappent dans leurs mains.'], av: true }),
        L('kansokomansokoma', 'kansokomansokoma', 'cache-cache', 'nom', { cl: '12 (ka-)', ex: ['Tudi tunaya kansokomansokoma.', 'Nous jouons à cache-cache.'], note: 'De kusokoma, se cacher.', av: true }),
        L('manaya-a-bankambua', 'manaya a bankambua', 'jeux traditionnels', 'expression', { af: ['jeux des ancêtres'], ex: ['Manaya a bankambua adi malengele.', 'Les jeux traditionnels sont beaux.'] })
      ],
      phrases: [
        P('Kanke ndinaya dia bana ba bakaji.', 'Le kanke est un jeu de filles.'),
        P('Bana badi banaya mu lubanza.', 'Les enfants jouent dans la cour.'),
        P('Bana ba bakaji badi banaya kanke.', 'Les filles jouent au kanke.'),
        P('Bana badi batumpika mulu.', "Les enfants sautent en l'air.", { av: true }),
        P('Badi batuta bikashi.', 'Elles frappent dans leurs mains.', { av: true, vf: ['Ils frappent dans leurs mains.'] }),
        P('Tudi tunaya kansokomansokoma.', 'Nous jouons à cache-cache.', { av: true }),
        P('Manaya a bankambua adi malengele.', 'Les jeux traditionnels sont beaux.'),
        P('Kabedi ne balunda bende badi banaya.', 'Kabedi et ses amies jouent.'),
        P('Dinaya edi didi dimpe.', 'Ce jeu est bien.')
      ],
      scene: {
        decor: 'cour-ecole', moment: 'midi', paysage: 'terre-rouge',
        personnages: [
          kabedi('court', 'droite', 'Tuye kunaya kanke !'),
          Pe('Milolo', 'ado', 'f', 'uniforme', 'brun', 'nattes', 'rit', 'gauche', null, 'Eyo !'),
          Pe('Lusamba', 'ado', 'f', 'uniforme', 'ebene', 'afro', 'debout', 'gauche')
        ],
        objets: ['ecole'],
        recit: "Mwene-Ditu, dix heures, la récréation. Dès que la cloche sonne, Kabedi et ses amies forment deux lignes au milieu de la cour. Les garçons s'arrêtent pour regarder : au kanke, les filles de 6e sont imbattables.",
        echange: [
          E('Kabedi', 'Tuye kunaya kanke !', 'Allons jouer au kanke !'),
          E('Milolo', 'Eyo ! Kanke ndinaya dimpe.', "Oui ! Le kanke, c'est un bon jeu."),
          E('Kabedi', 'Tumpikayi mulu, tutayi bikashi !', "Sautez en l'air, frappez dans vos mains !", true)
        ]
      },
      situations: [
        S("La cloche de la récréation sonne. Tu entraînes tes amies vers le milieu de la cour.", ['Tuye kunaya kanke !', 'Tuye ku cibilu !', 'Tuye ku lupitadi !'], 0, 'tuye kunaya : allons jouer.'),
        S("Ton petit frère a disparu derrière la maison avec ses cousins. Ta mère s'inquiète.", ['Badi banaya kansokomansokoma.', 'Badi batuta bikashi.', 'Badi bimba misambu.'], 0, 'kansokomansokoma : le cache-cache.', true),
        S("Ta correspondante de Kinshasa demande à quoi jouent les filles de ton école.", ['Kabedi udi unaya kanke.', 'Kabedi udi ulamba bidia.', 'Kabedi udi ulala.'], 0, 'kanke : le jeu des filles du Kasaï.'),
        S("Ton grand-père raconte les jeux de son enfance. Tu dis qu'ils sont beaux.", ['Manaya a bankambua adi malengele.', 'Manaya a bankambua adi mabi.', 'Dinaya diakajika.'], 0, 'manaya a bankambua : les jeux des ancêtres.')
      ],
      plusLoin: [
        M('manaya', 'les jeux'),
        M('banayi', 'les joueurs'),
        M('kuzeba kanke', 'jouer au kanke', true),
        M('kusokoma', 'se cacher'),
        M('lungenyi', "l'intelligence, l'esprit", true),
        M('nzango', 'le jeu des filles à Kinshasa')
      ]
    },
    {
      id: 'u26-l2', titre: 'Le football', type: 'vocabulaire',
      lex: [
        L('ndundu', 'ndundu', 'ballon', 'nom', { af: ['football'], cl: '9/10 (n-)', ex: ['Kazadi udi unaya ndundu.', 'Kazadi joue au football.'], note: 'Kunaya ndundu : jouer au football. Ndundu wa makasa : le football.' }),
        L('munayi', 'munayi', 'joueur', 'nom', { af: ['joueuse'], pl: 'banayi', cl: '1/2 (mu-/ba-)', ex: ['Banayi badi banyema lubilu.', 'Les joueurs courent vite.'], note: 'De kunaya, jouer, comme mudimi de kudima.' }),
        L('cisumbu', 'cisumbu', 'équipe', 'nom', { af: ['groupe'], pl: 'bisumbu', cl: '7/8 (ci-/bi-)', ex: ['Cisumbu cietu cidi cimpe.', 'Notre équipe est bonne.'] }),
        L('kucimuna', 'kucimuna', 'gagner', 'verbe', { af: ['vaincre', 'battre'], ex: ['Tudi basue kucimuna.', 'Nous voulons gagner.'] }),
        L('kucimunyibua', 'kucimunyibua', 'perdre', 'verbe', { af: ['être battu'], ex: ['Ciena musue kucimunyibua to.', 'Je ne veux pas perdre.'], note: 'La forme passive de kucimuna : « être vaincu ».', av: true }),
        L('mukenji', 'mukenji', 'règle', 'nom', { af: ['loi', 'consigne'], pl: 'mikenji', cl: '3/4 (mu-/mi-)', ex: ['Nemeka mikenji ya dinaya.', 'Respecte les règles du jeu.'] }),
        L('kutua-mpanda', 'kutua mpanda', 'encourager', 'expression', { af: ['soutenir'], ex: ['Bantu badi batua cisumbu cietu mpanda.', 'Les gens encouragent notre équipe.'], av: true })
      ],
      phrases: [
        P('Kazadi udi unaya ndundu.', 'Kazadi joue au football.'),
        P('Banayi badi banyema lubilu.', 'Les joueurs courent vite.'),
        P('Cisumbu cietu cidi cimpe.', 'Notre équipe est bonne.'),
        P('Tudi basue kucimuna.', 'Nous voulons gagner.'),
        P('Ciena musue kucimunyibua to.', 'Je ne veux pas perdre.', { av: true }),
        P('Nemeka mikenji ya dinaya.', 'Respecte les règles du jeu.'),
        P('Bantu badi batua cisumbu cietu mpanda.', 'Les gens encouragent notre équipe.', { av: true }),
        P('Banayi badi ku cipalu cia ndundu.', 'Les joueurs sont au terrain de football.'),
        P('Kabedi udi utua Kazadi mpanda.', 'Kabedi encourage Kazadi.', { av: true })
      ],
      scene: {
        decor: 'terrain-foot', moment: 'soir', paysage: 'terre-rouge',
        personnages: [
          Pe('Tatu Ngandu', 'adulte', 'm', 'sport', 'brun', 'casquette', 'parle', 'droite', null, 'Nemeka mikenji ya dinaya !'),
          kazadi('ecoute', 'gauche', 'Tudi basue kucimuna !', 'sport', 'ballon'),
          kabedi('rit', 'gauche', null, 'robe')
        ],
        objets: ['ballon'],
        recit: "Jeudi, cinq heures, sur le terrain de terre derrière l'école. Tatu Ngandu, le professeur de sport, entraîne l'équipe des garçons avant le match de samedi. Kazadi a encore poussé un adversaire ; le sifflet retentit.",
        echange: [
          E('Tatu Ngandu', 'Kazadi, nemeka mikenji ya dinaya !', 'Kazadi, respecte les règles du jeu !'),
          E('Kazadi', 'Eyo, tatu. Tudi basue kucimuna !', 'Oui, monsieur. Nous voulons gagner !'),
          E('Kabedi', 'Tudi tutua cisumbu cienu mpanda !', 'Nous encourageons votre équipe !', true)
        ]
      },
      situations: [
        S("Ton ami triche pendant le match et touche le ballon avec la main. Tu le reprends.", ['Nemeka mikenji ya dinaya.', 'Tudi basue kucimuna.', 'Cisumbu cietu cidi cimpe.'], 0, 'mikenji : les règles.'),
        S("Avant le match, l'entraîneur demande ce que veut l'équipe.", ['Tudi basue kucimuna.', 'Tudi basue kulala.', 'Tudi basue kudia.'], 0, 'kucimuna : gagner.'),
        S("Ta mère demande pourquoi tu cries au bord du terrain. Tu soutiens l'équipe de ton frère.", ['Ndi ntua cisumbu cia Kazadi mpanda.', 'Ndi ne ciji.', 'Ndi ndila.'], 0, 'kutua mpanda : encourager, soutenir.', true),
        S("Ton petit frère pleure avant le match : il a peur de perdre.", ['Udi ne buowa bua kucimunyibua.', 'Udi musue kucimuna.', 'Udi unaya kanke.'], 0, 'kucimunyibua : être battu, perdre.', true)
      ],
      plusLoin: [
        M('banayi ba ndundu', 'les footballeurs'),
        M('cipalu cia ndundu', 'le terrain de football'),
        M('kunyema lubilu', 'courir'),
        M('mulongu wa mfikilu', "la ligne d'arrivée"),
        M('wa kumpala ku lubilu', 'le premier à la course'),
        M('ndundu wa makasa', 'le football')
      ]
    },
    {
      id: 'u26-l3', titre: "L'un l'autre", type: 'grammaire', fiche: 'g-reciproque',
      lex: [
        L('kuambuluishangana', 'kuambuluishangana', "s'entraider", 'verbe', { af: ["s'aider l'un l'autre"], ex: ['Tuambuluishangane !', 'Entraidons-nous !'], av: true }),
        L('kupeshangana', 'kupeshangana', 'se passer', 'verbe', { af: ['se donner l’un à l’autre'], ex: ['Banayi badi bapeshangana ndundu.', 'Les joueurs se passent le ballon.'], av: true })
      ],
      phrases: [
        P('Banayi badi bapeshangana ndundu.', 'Les joueurs se passent le ballon.', { av: true }),
        P('Bana, tuambuluishangane !', 'Les enfants, entraidons-nous !', { av: true }),
        P('Balunda badi bamonangana ku cipalu.', 'Les amis se retrouvent au terrain.'),
        P('Banayi, nunemekangane !', 'Joueurs, respectez-vous les uns les autres !', { av: true }),
        P('Kalala ne Tshibola badi banangangana.', "Kalala et Tshibola s'aiment."),
        P('Netumonangane malaba !', 'À demain !'),
        P('Bana kabena baluangana to.', 'Les enfants ne se disputent pas.')
      ],
      exercices: [
        C("Comment dit-on « s'entraider » ?", ['kuambuluishangana', 'kuambuluisha', 'kuambula'], 0, 'kuambuluisha + -angan- : kuambuluishangana.'),
        T('Banayi badi ___ ndundu.', 'Les joueurs se passent le ballon.', ['bapeshangana', 'bapesha', 'bamona'], 0, 'Ils se le donnent l’un à l’autre : -angan-.', true),
        C('Que veut dire « kumonangana » ?', ['se voir, se retrouver', 'regarder', 'montrer'], 0, 'kumona, voir ; kumonangana, se voir l’un l’autre.'),
        C('Où se glisse -angan- dans le verbe ?', ['Avant la dernière voyelle', 'Au début du verbe', 'Après le verbe'], 0, 'kunem-ek-a → kunemek-angan-a.'),
        T('Kalala ne Tshibola badi ___.', "Kalala et Tshibola s'aiment.", ['banangangana', 'banaya', 'baluangana'], 0, 'kunanga, aimer ; kunangangana, s’aimer. Baluangana, ce serait « ils se disputent » !'),
        C("Dans « netumonangane », que reconnais-tu ?", ['Le futur ne- et -angan- : nous nous reverrons', 'Un passé', 'Un ordre'], 0, 'ne-tu-mon-angan-e : nous nous verrons, à bientôt.'),
        T('___ !', 'Respectez-vous les uns les autres !', ['Nunemekangane', 'Nemeka', 'Tunemekayi'], 0, 'nu- : vous ; -angan- : les uns les autres ; -e : le souhait.', true),
        C("Lequel de ces verbes veut dire « se disputer » ?", ['kuluangana', 'kunangangana', 'kuselangana'], 0, 'kuluangana, se disputer. Kuselangana, c’est se marier !')
      ],
      scene: {
        decor: 'terrain-foot', moment: 'matin', paysage: 'terre-rouge',
        personnages: [
          Pe('Tatu Ngandu', 'adulte', 'm', 'sport', 'brun', 'casquette', 'parle', 'droite', null, 'Tuambuluishangane !'),
          kazadi('court', 'gauche', null, 'sport', 'ballon'),
          Pe('Kalala', 'ado', 'm', 'sport', 'cacao', 'courts', 'court', 'gauche')
        ],
        objets: ['ballon'],
        recit: "Samedi matin, avant le match. Tatu Ngandu fait faire un exercice de passes : Kazadi et Kalala doivent remonter le terrain en se passant le ballon, sans jamais le garder.",
        echange: [
          E('Tatu Ngandu', 'Peshanganayi ndundu ! Tuambuluishangane !', 'Passez-vous le ballon ! Entraidons-nous !', true),
          E('Kazadi', 'Kalala, angata ndundu !', 'Kalala, prends le ballon !'),
          E('Tatu Ngandu', 'Bimpe be ! Banayi badi bapeshangana ndundu.', 'Très bien ! Les joueurs se passent le ballon.', true)
        ]
      },
      situations: [
        S("Ton équipe perd parce que chacun garde le ballon pour lui. Tu lances un appel.", ['Tuambuluishangane !', 'Tuye ku cibilu !', 'Netumonangane malaba !'], 0, 'tuambuluishangane : entraidons-nous.', true),
        S("Après l'entraînement, tu quittes tes coéquipiers jusqu'au lendemain.", ['Netumonangane malaba !', 'Tuambuluishangane !', 'Nunemekangane !'], 0, 'netumonangane malaba : à demain.'),
        S("Deux joueurs de ton équipe s'insultent. Tu leur demandes de se respecter.", ['Nunemekangane !', 'Nunangangane !', 'Netumonangane !'], 0, 'kunemekangana : se respecter l’un l’autre.', true),
        S("Ta mère demande si tes petits frères se battent encore dans la cour.", ['Bana kabena baluangana to.', 'Bana badi banangangana.', 'Bana badi bapeshangana ndundu.'], 0, 'kabena baluangana : ils ne se disputent pas.')
      ]
    },
    {
      id: 'u26-l4', titre: 'La finale du kanke', type: 'dialogue',
      lex: [
        L('citupa', 'citupa', 'partie', 'nom', { af: ['manche', 'mi-temps', 'morceau'], pl: 'bitupa', cl: '7/8 (ci-/bi-)', note: 'Mu citupa cia kumpala : dans la première partie.' }),
        L('kujika', 'kujika', 'se terminer', 'verbe', { af: ['finir (tout seul)'], note: 'Dinaya diakajika : le match est terminé. Kujikija, que tu connais, c’est « finir quelque chose ».' })
      ],
      dialogue: {
        contexte: "Samedi midi, à Mwene-Ditu. Kazadi rentre de son entraînement et croise sa sœur Kabedi, encore en tenue, qui revient de la finale de kanke contre l'équipe de Milolo.",
        personnes: { A: 'Kazadi', B: 'Kabedi' },
        repliques: [
          R('A', 'Kabedi ! Dinaya diakajika anyi ?', 'Kabedi ! Le match est fini ?'),
          R('B', 'Eyo. Mu citupa cia kumpala, tuakacimuna.', 'Oui. Dans la première partie, nous avons gagné.'),
          R('A', 'Kalumbandi ! Ne mu citupa cibidi ?', 'Bravo ! Et dans la deuxième partie ?'),
          R('B', 'Cisumbu cia Milolo ciakacimuna.', "L'équipe de Milolo a gagné.", true),
          R('A', 'Nunku, bisumbu bionso bibidi biakacimuna !', 'Alors, les deux équipes ont gagné !', true),
          R('B', 'Eyo ! Pashishe tuakaja ne disanka.', 'Oui ! Ensuite, nous avons dansé de joie.'),
          R('A', 'Bimpe be ! Ndi nkutua mpanda misangu yonso.', 'Très bien ! Je te soutiens toujours.', true),
          R('B', 'Tuasakidila ! Kadi wewe, malaba udi unaya ndundu ?', 'Merci ! Et toi, tu joues au football demain ?'),
          R('A', 'Eyo. Tudi basue kucimuna cisumbu cia Kalala.', "Oui. Nous voulons battre l'équipe de Kalala."),
          R('B', 'Nendue kukutua mpanda !', "Je viendrai t'encourager !", true)
        ]
      },
      exercices: [
        C('Qui a gagné la première partie ?', ["L'équipe de Kabedi", "L'équipe de Milolo", 'Personne'], 0, '« Mu citupa cia kumpala, tuakacimuna. »'),
        C('Et la deuxième partie ?', ["L'équipe de Milolo", "L'équipe de Kabedi", "L'équipe de Kazadi"], 0, '« Cisumbu cia Milolo ciakacimuna. »'),
        C("Qu'ont fait les filles après le match ?", ['Elles ont dansé de joie', 'Elles se sont disputées', 'Elles ont pleuré'], 0, '« Pashishe tuakaja ne disanka. »'),
        C('Que promet Kabedi à la fin ?', ["De venir encourager Kazadi demain", 'De jouer au football', 'De rester à la maison'], 0, '« Nendue kukutua mpanda ! »')
      ],
      scene: {
        decor: 'rue', moment: 'midi', paysage: 'terre-rouge',
        personnages: [
          kazadi('salue', 'droite', 'Dinaya diakajika anyi ?', 'sport', 'ballon'),
          kabedi('rit', 'gauche', 'Tuakacimuna !')
        ],
        objets: ['boutique'],
        recit: "Midi, dans la rue de la maison. Kazadi rentre, son ballon sous le bras. Au bout de la rue, Kabedi arrive en courant avec ses amies, en chantant à tue-tête."
      },
      situations: [
        S("Tu veux savoir si le match de ta sœur est terminé.", ['Dinaya diakajika anyi ?', 'Dinaya didi dibanga anyi ?', 'Udi musue kunaya anyi ?'], 0, 'diakajika : il s’est terminé.'),
        S("Ton équipe a gagné la première manche. Tu l'annonces à ta mère.", ['Mu citupa cia kumpala, tuakacimuna.', 'Mu citupa cia kumpala, tuakacimunyibua.', 'Cisumbu cietu cidi cikese.'], 0, 'tuakacimuna : nous avons gagné.', true),
        S("Ton frère joue un match important demain. Tu lui promets d'être là.", ['Nendue kukutua mpanda !', 'Netumonangane malaba !', 'Shala bimpe !'], 0, 'kutua mpanda : encourager.', true)
      ]
    }
  ]
};
