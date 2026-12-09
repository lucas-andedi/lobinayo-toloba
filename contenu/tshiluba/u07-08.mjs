import { P, L, C, T, R } from './h.mjs';

export const u07 = {
  id: 'u07',
  titre: 'Le corps et la santé',
  objectif: "Nommer les parties du corps, dire où tu as mal, parler au médecin et dire ce qui ne va pas.",
  grammaire: ['g-negation'],
  culture: {
    titre: 'Quand la tête te fait mal',
    texte:
      "En français, c'est toi qui « as mal à la tête ». En ciluba, c'est la tête qui agit : « Mutu udi unsama », la tête me fait souffrir. La partie du corps devient le sujet de la phrase et s'accorde avec le verbe, comme n'importe quel nom : difu didi dinsama, le ventre me fait mal ; makasa adi ansama, les pieds me font mal. Une fois que tu as compris ce petit renversement, tu sais décrire tous tes bobos.\n\nRegarde aussi le mot buanga. Le dictionnaire de l'université de Mbuji-Mayi lui donne deux sens : le médicament, et le charme, le fétiche. C'est le contexte qui tranche, et quand on parle du dispensaire ou de la pharmacie, tout le monde comprend qu'il s'agit de comprimés. Les anciens, eux, avaient un proverbe amer sur la maladie : « Baakunanga wenda ; diwabela baakulekela pa ciibi », on t'aime tant que tu marches ; quand tu tombes malade, on te laisse devant la porte. Le dictionnaire de Mbuji-Mayi l'explique ainsi : on recherche quelqu'un tant qu'il est en bonne santé et qu'on peut en tirer profit. Rendre visite à un malade, en ciluba, se dit kukumbula."
  },
  lecons: [
    {
      id: 'u07-l1', titre: 'La tête et les mains', type: 'vocabulaire',
      lex: [
        L('mutu', 'mutu', 'tête', 'nom', { pl: 'mitu', cl: '3/4 (mu-/mi-)' }),
        L('disu', 'disu', 'œil', 'nom', { pl: 'mesu', cl: '5/6 (di-/ma-)', note: 'Pluriel irrégulier : mesu, les yeux.' }),
        L('dici', 'dici', 'oreille', 'nom', { pl: 'maci', cl: '5/6 (di-/ma-)' }),
        L('diulu', 'diulu', 'nez', 'nom', { pl: 'mulu', cl: '5/6 (di-/ma-)', note: "Même écriture que diulu, le ciel : seule la mélodie (le ton) les distingue." }),
        L('mukana', 'mukana', 'bouche', 'nom', { pl: 'mikana', cl: '3/4 (mu-/mi-)' }),
        L('dinu', 'dinu', 'dent', 'nom', { pl: 'menu', cl: '5/6 (di-/ma-)', note: 'Pluriel : menu, les dents.' }),
        L('cianza', 'cianza', 'main', 'nom', { pl: 'bianza', cl: '7/8 (ci-/bi-)' }),
        L('diboko', 'diboko', 'bras', 'nom', { pl: 'maboko', cl: '5/6 (di-/ma-)' })
      ],
      phrases: [
        P('Ndi ne mesu abidi.', "J'ai deux yeux."),
        P('Ndi ne bianza bibidi.', "J'ai deux mains."),
        P('Diulu ne mukana.', 'Le nez et la bouche.'),
        P('Mutu wanyi ne maboko anyi.', 'Ma tête et mes bras.'),
        P('Muana udi ne dinu dimue.', "Le bébé a une dent.", { vf: ["L'enfant a une dent."] }),
        P('Ndi ne maci abidi.', "J'ai deux oreilles.")
      ]
    },
    {
      id: 'u07-l2', titre: "J'ai mal", type: 'vocabulaire',
      lex: [
        L('mukolo', 'mukolo', 'jambe', 'nom', { pl: 'mikolo', cl: '3/4 (mu-/mi-)' }),
        L('dikasa', 'dikasa', 'pied', 'nom', { pl: 'makasa', cl: '5/6 (di-/ma-)', note: 'ku makasa : à pied.' }),
        L('difu', 'difu', 'ventre', 'nom', { pl: 'mafu', cl: '5/6 (di-/ma-)' }),
        L('nyima', 'nyima', 'dos', 'nom', { cl: '9 (n-)', note: "Même racine que kunyima, derrière." }),
        L('mubidi', 'mubidi', 'corps', 'nom', { pl: 'mibidi', cl: '3/4 (mu-/mi-)' }),
        L('kusama', 'kusama', 'être malade', 'verbe', { af: ['faire mal', 'souffrir'], ex: ['Mutu udi unsama.', "J'ai mal à la tête."] }),
        L('disama', 'disama', 'maladie', 'nom', { pl: 'masama', cl: '5/6 (di-/ma-)' }),
        L('munganga', 'munganga', 'médecin', 'nom', { af: ['docteur', 'infirmier'], pl: 'banganga', cl: '1/2 (mu-/ba-)' })
      ],
      phrases: [
        P('Mutu udi unsama.', "J'ai mal à la tête.", { vf: ['La tête me fait mal.'] }),
        P('Difu didi dinsama.', "J'ai mal au ventre.", { vf: ['Le ventre me fait mal.'], av: true }),
        P('Ndi nsama.', 'Je suis malade.'),
        P('Munganga udi mu nzubu.', 'Le médecin est dans la maison.'),
        P('Muana udi usama.', "L'enfant est malade."),
        P('Makasa anyi adi ansama.', "J'ai mal aux pieds.", { vf: ['Mes pieds me font mal.'], av: true }),
        P('Mukolo wanyi udi unsama.', "J'ai mal à la jambe.", { vf: ['Ma jambe me fait mal.'] }),
        P('Udi ne disama anyi ?', 'Tu es malade ?', { vf: ['Tu as une maladie ?'] })
      ]
    },
    {
      id: 'u07-l3', titre: 'Dire non : ciena… to', type: 'grammaire', fiche: 'g-negation',
      lex: [
        L('lupitadi', 'lupitadi', 'hôpital', 'nom', { af: ['dispensaire'], note: "Emprunté au français « hôpital »." }),
        L('buanga', 'buanga', 'médicament', 'nom', { af: ['remède'], pl: 'manga', cl: '14/6 (bu-/ma-)', note: 'Veut aussi dire « charme, fétiche » : le contexte tranche.' }),
        L('mubedi', 'mubedi', 'malade', 'nom', { af: ['patient'], pl: 'babedi', cl: '1/2 (mu-/ba-)' }),
        L('kuondopa', 'kuondopa', 'soigner', 'verbe', { af: ['guérir'] }),
        L('kumanya', 'kumanya', 'savoir', 'verbe', { af: ['connaître'], ex: ['Ciena mumanye to.', 'Je ne sais pas.'], note: "Au présent : ndi mumanye, je sais. On entend aussi mumanya." })
      ],
      phrases: [
        P('Ciena mumanye to.', 'Je ne sais pas.'),
        P('Kena mu lupitadi to.', "Il n'est pas à l'hôpital.", { vf: ["Elle n'est pas à l'hôpital."] }),
        P('Katuena ne buanga to.', "Nous n'avons pas de médicament."),
        P('Munganga udi wondopa babedi.', 'Le médecin soigne les malades.'),
        P('Ciena nsama to.', 'Je ne suis pas malade.')
      ],
      exercices: [
        T('___ mumanye to.', 'Je ne sais pas.', ['Ciena', 'Kena', 'Kabena'], 0, "Pour « je » à la forme négative, ndi devient ciena. Kena, c'est pour « il, elle » ; kabena, pour « ils »."),
        T('Yeye ___ mubedi to.', "Il n'est pas malade.", ['kena', 'ciena', 'katuena'], 0, "udi (il est) devient kena (il n'est pas)."),
        C('Comment dit-on « ils ne mangent pas » ?', ['Kabena badia to', 'Badi badia to', 'Kena udia to'], 0, "badi devient kabena ; le verbe garde sa marque ba- : kabena badia to."),
        C('Que devient « Tudi ne makuta » à la forme négative ?', ['Katuena ne makuta to', 'Tudi ne makuta to', 'Kanuena ne makuta to'], 0, "tudi devient katuena. Katuena ne makuta to : nous n'avons pas d'argent."),
        T('Wewe ___ unua mayi to.', "Tu ne bois pas d'eau.", ['kuena', 'kena', 'ciena'], 0, "Pour « tu », udi devient kuena. Attention : à l'affirmatif, « tu » et « il » se ressemblent (udi), mais au négatif ils se séparent : kuena pour toi, kena pour lui."),
        C('Le petit mot to, à la fin d’une phrase négative…', ['renforce la négation, et on peut parfois le laisser tomber', 'est obligatoire, sinon la phrase est fausse', 'veut dire « aussi »'], 0, "Le dictionnaire de Mbuji-Mayi donne les deux : « Ciena mumanya » et « Ciena mumanya to ». Dans la conversation, tu l'entendras presque toujours, garde-le."),
        T('Nuenu ___ bena Kananga to.', "Vous n'êtes pas de Kananga.", ['kanuena', 'katuena', 'kabena'], 0, "nudi devient kanuena. Le ka- du début est la marque du négatif : ka-tu-ena, ka-nu-ena, ka-ba-ena (kabena)."),
        C('« Kakuena munganga to » veut dire…', ["Il n'y a pas de médecin", "Le médecin n'est pas malade", 'Je ne suis pas médecin'], 0, "kakuena est le contraire de kudi, il y a : il n'y a pas.")
      ]
    },
    {
      id: 'u07-l4', titre: 'Chez le médecin', type: 'dialogue',
      lex: [
        L('luya', 'luya', 'chaleur', 'nom', { af: ['fièvre'], cl: '11 (lu-)', note: 'Lelu kudi luya : il fait chaud aujourd’hui.' }),
        L('disama-dia-luya', 'disama dia luya', 'fièvre', 'expression', { note: 'Mot à mot « maladie de chaleur ».' })
      ],
      dialogue: {
        contexte: "Au dispensaire d'un quartier de Mbuji-Mayi. Mbuyi, 16 ans, se sent mal depuis le matin. Le docteur Ilunga le reçoit.",
        personnes: { A: 'Docteur Ilunga', B: 'Mbuyi' },
        repliques: [
          R('A', 'Moyo, muananyi. Malu kayi ?', "Bonjour, mon enfant. Qu'est-ce qui ne va pas ?"),
          R('B', 'Moyo, munganga. Mutu udi unsama be.', "Bonjour, docteur. J'ai très mal à la tête."),
          R('A', 'Udi ne disama dia luya anyi ?', 'Tu as de la fièvre ?'),
          R('B', 'Ciena mumanye to. Mubidi wanyi udi ne luya.', 'Je ne sais pas. Mon corps est chaud.'),
          R('A', 'Eyo, udi ne luya. Difu didi dikusama anyi ?', 'Oui, tu as de la fièvre. Tu as mal au ventre ?', true),
          R('B', 'To, difu kadiena dinsama to.', 'Non, le ventre ne me fait pas mal.', true),
          R('A', 'Bimpe. Angataku buanga.', 'Bien. Prends ces médicaments.'),
          R('B', 'Tuasakidila, munganga. Bungi kayi ?', "Merci, docteur. C'est combien ?"),
          R('A', 'Nkama isatu. Lelu, lala bimpe.', "Trois cents francs. Aujourd'hui, repose-toi bien."),
          R('B', 'Eyo, tuasakidila be !', 'Oui, merci beaucoup !')
        ]
      },
      exercices: [
        C('Où Mbuyi a-t-il mal ?', ['À la tête', 'Au ventre', 'Aux pieds'], 0, "« Mutu udi unsama be » : la tête lui fait très mal. Le ventre, lui, ne lui fait pas mal."),
        C('Que constate le médecin ?', ["Qu'il a de la fièvre", "Qu'il n'est pas malade", "Qu'il s'est cassé le bras"], 0, "« Eyo, udi ne luya » : oui, tu as de la fièvre, de la chaleur dans le corps."),
        C('Combien coûtent les médicaments ?', ['Trois cents francs', 'Mille francs', 'Huit cents francs'], 0, "« Nkama isatu » : trois centaines."),
        C("Que conseille le médecin pour aujourd'hui ?", ['Se reposer', "Aller à l'école", 'Manger du poisson'], 0, "« Lelu, lala bimpe » : aujourd'hui, dors bien, repose-toi.")
      ]
    }
  ]
};

export const u08 = {
  id: 'u08',
  titre: 'En ville',
  objectif: "Dire où tu vas, demander et indiquer le chemin, situer un lieu : à droite, à gauche, près, loin.",
  grammaire: ['g-locatifs', 'g-questions'],
  culture: {
    titre: "La droite des hommes, la gauche des femmes",
    texte:
      "Pour indiquer la droite, le ciluba dit ku dia balume, mot à mot « du côté des hommes », et pour la gauche ku dia bakaji, « du côté des femmes ». Le bras droit, c'est diboko dia balume, la main droite cianza cia balume. Quand un passant de Mbuji-Mayi te dit « too ne ku ekeleziya, pashishe ku dia balume », tu sais maintenant qu'il faut aller jusqu'à l'église, puis tourner à droite.\n\nLe nom de la ville, lui aussi, parle ciluba : mbuji, c'est la chèvre, et mayi, l'eau. La ville porte le nom de la rivière qui la traverse ; avant 1966, elle s'appelait Bakwanga, un nom qu'on retrouve encore dans celui de la société minière des diamants, la MIBA, Minière de Bakwanga. Et si tu te perds dans une grande ville du Kasaï, souviens-toi du proverbe : « Padi bantu mpadi njila », là où il y a des gens, il y a un chemin. Demande : quelqu'un te montrera la route."
  },
  lecons: [
    {
      id: 'u08-l1', titre: 'Où vas-tu ?', type: 'vocabulaire',
      lex: [
        L('kuya', 'kuya', 'aller', 'verbe', { ex: ['Ndi nya ku cisalu.', 'Je vais au marché.'], note: 'Au présent : ndi nya, udi uya, tudi tuya, badi baya.' }),
        L('kulua', 'kulua', 'venir', 'verbe', { af: ['arriver'] }),
        L('njila', 'njila', 'route', 'nom', { af: ['chemin', 'rue'], pl: 'njila', cl: '9/10 (n-/n-)' }),
        L('mashinyi', 'mashinyi', 'voiture', 'nom', { af: ['véhicule', 'machine'], cl: '6 (ma-)', note: "ku mashinyi : en voiture." }),
        L('kuepi', 'kuepi ?', 'où ?', 'mot-outil', { af: ['vers où ?'], note: "Comme penyi ? : Udi uya kuepi ? Où vas-tu ?" }),
        L('ekeleziya', 'ekeleziya', 'église', 'nom', { note: "Emprunté au latin des missionnaires (ecclesia)." }),
        L('kufika', 'kufika', 'arriver', 'verbe'),
        L('kumpala', 'kumpala', 'devant', 'adverbe', { af: ['en avant', 'tout droit', "d'abord"] }),
        L('ndeke', 'ndeke', 'avion', 'nom', { af: ['oiseau'], note: 'ku ndeke : en avion.' })
      ],
      phrases: [
        P('Udi uya kuepi ?', 'Où vas-tu ?'),
        P('Ndi nya ku cisalu.', 'Je vais au marché.'),
        P('Tudi tuya ku ekeleziya.', "Nous allons à l'église."),
        P('Badi balua ku mashinyi.', 'Ils viennent en voiture.', { av: true }),
        P('Ndi mfika ku nzubu.', "J'arrive à la maison."),
        P('Njila wa ku Kananga.', 'La route de Kananga.'),
        P('Ya kumpala !', 'Va tout droit !', { vf: ['Avance !'], av: true }),
        P('Badi balua ku ndeke.', 'Ils viennent en avion.', { av: true })
      ]
    },
    {
      id: 'u08-l2', titre: 'Près, loin, à droite', type: 'vocabulaire',
      lex: [
        L('ku-dia-balume', 'ku dia balume', 'à droite', 'expression', { note: 'Mot à mot « du côté des hommes ».' , av: true }),
        L('ku-dia-bakaji', 'ku dia bakaji', 'à gauche', 'expression', { note: 'Mot à mot « du côté des femmes ».', av: true }),
        L('pabuipi', 'pabuipi', 'près', 'adverbe', { af: ['à côté', 'tout près'] }),
        L('kule', 'kule', 'loin', 'adverbe'),
        L('kupingana', 'kupingana', 'rentrer', 'verbe', { af: ['retourner', 'revenir'] }),
        L('kumuka', 'kumuka', 'partir', 'verbe', { af: ['quitter'] }),
        L('ku-makasa', 'ku makasa', 'à pied', 'expression', { note: 'Mot à mot « sur les pieds ».' }),
        L('muaba', 'muaba', 'endroit', 'nom', { af: ['lieu', 'place'], pl: 'miaba', cl: '3/4 (mu-/mi-)', ex: ['Muaba eu udi kule anyi ?', 'Cet endroit est loin ?'] })
      ],
      phrases: [
        P('Cisalu cidi ku dia bakaji.', 'Le marché est à gauche.'),
        P('Nzubu wetu udi pabuipi.', 'Notre maison est tout près.', { vf: ['Notre maison est près.'] }),
        P('Kananga udi kule.', 'Kananga est loin.'),
        P('Ndi nya ku makasa.', "J'y vais à pied."),
        P('Tudi tupingana ku nzubu.', 'Nous rentrons à la maison.'),
        P('Muaba eu udi kule anyi ?', 'Cet endroit est loin ?', { vf: ["C'est loin, cet endroit ?"] }),
        P('Udi umuka mpindieu anyi ?', 'Tu pars maintenant ?')
      ]
    },
    {
      id: 'u08-l3', titre: 'Mu, ku, pa : dans, à, sur', type: 'grammaire', fiche: 'g-locatifs',
      lex: [
        L('mu', 'mu', 'dans', 'mot-outil', { af: ['à l’intérieur de', 'en'] }),
        L('ku', 'ku', 'à', 'mot-outil', { af: ['vers', 'du côté de'] }),
        L('pa', 'pa', 'sur', 'mot-outil', { af: ['à (un endroit précis)'] }),
        L('panshi', 'panshi', 'par terre', 'adverbe', { af: ['en bas'] }),
        L('mudi', 'mudi', 'il y a (dedans)', 'expression', { ex: ['Mu nzubu mudi bantu.', 'Il y a des gens dans la maison.'] })
      ],
      phrases: [
        P('Bana badi mu nzubu.', 'Les enfants sont dans la maison.'),
        P('Tatu udi ku lupitadi.', "Papa est à l'hôpital."),
        P('Diampa didi pa mesa.', 'Le pain est sur la table.'),
        P('Mu cisalu mudi bantu ba bungi.', 'Au marché, il y a beaucoup de gens.', { vf: ['Il y a beaucoup de monde au marché.'] }),
        P('Muana udi panshi.', "L'enfant est par terre.")
      ],
      exercices: [
        T('Mamu udi ___ cikuku.', 'Maman est dans la cuisine.', ['mu', 'pa', 'ku'], 0, "mu, c'est « dedans » : elle est à l'intérieur de la cuisine."),
        T('Muendu udi ___ mesa.', 'La lampe est sur la table.', ['pa', 'mu', 'ku'], 0, "pa, c'est « sur », à un endroit précis : pa mesa, sur la table."),
        T('Ndi nya ___ Kananga.', 'Je vais à Kananga.', ['ku', 'pa', 'mu'], 0, "ku indique la direction, le côté vers lequel on va : ku Kananga, ku cisalu."),
        C('« Mu nzubu mudi bantu » veut dire…', ['Il y a des gens dans la maison', 'Les gens vont à la maison', 'La maison est aux gens'], 0, "mudi, c'est « il y a, dedans ». Le mot de lieu, mu, donne sa marque au verbe : mu… mudi."),
        C("Comment dit-on « il n'y a pas de riz au marché » ?", ['Mu cisalu kamuena losa to', 'Mu cisalu mudi losa', 'Ku cisalu kudi losa'], 0, "La négation de mudi est kamuena, comme celle de kudi est kakuena : mu cisalu kamuena losa to."),
        C('Quelle différence entre « mu nzubu » et « ku nzubu » ?', ["mu : à l'intérieur ; ku : vers la maison, du côté de la maison", 'Aucune, les deux se valent toujours', 'mu : loin ; ku : près'], 0, "Ndi mu nzubu : je suis dedans. Ndi nya ku nzubu : je vais à la maison, je rentre."),
        T('Pa mesa ___ diampa.', 'Il y a du pain sur la table.', ['padi', 'mudi', 'kudi'], 0, "Le mot de lieu donne sa marque à « il y a » : pa mesa padi…, mu nzubu mudi…, ku cisalu kudi…"),
        T('Ndi nya ___ tatu.', 'Je vais chez papa.', ['kudi', 'padi', 'mudi'], 0, "Devant une personne, « chez » se dit kudi : ndi nya kudi tatu, je vais chez papa.")
      ]
    },
    {
      id: 'u08-l4', titre: 'Demander son chemin', type: 'dialogue',
      lex: [
        L('kukeba', 'kukeba', 'chercher', 'verbe', { ex: ['Ndi nkeba lupitadi.', "Je cherche l'hôpital."] }),
        L('too-ne', 'too ne', "jusqu'à", 'mot-outil', { ex: ['Ya kumpala too ne ku ekeleziya.', "Va tout droit jusqu'à l'église."], av: true }),
        L('ndi-mua', 'ndi mua', 'je peux', 'expression', { ex: ['Ndi mua kuya ku makasa.', "Je peux y aller à pied."], note: "Suivi d'un infinitif. udi mua : tu peux, il peut." })
      ],
      dialogue: {
        contexte: "Kabongo arrive de Tshikapa pour rendre visite à sa grand-mère, hospitalisée à Mbuji-Mayi. Il ne connaît pas la ville et s'adresse à Biaya, un jeune assis devant une boutique.",
        personnes: { A: 'Kabongo', B: 'Biaya' },
        repliques: [
          R('A', 'Moyo ! Ndi nkeba lupitadi.', "Bonjour ! Je cherche l'hôpital."),
          R('B', 'Moyo webe ! Udi mufume kuepi ?', "Bonjour ! Tu viens d'où ?"),
          R('A', 'Ndi mufume ku Tshikapa. Kaku udi mu lupitadi.', "Je viens de Tshikapa. Ma grand-mère est à l'hôpital."),
          R('B', 'Ah ! Ki nkule to, mpabuipi.', "Ah ! Ce n'est pas loin, c'est tout près.", true),
          R('B', 'Ya kumpala too ne ku ekeleziya.', "Va tout droit jusqu'à l'église.", true),
          R('B', 'Pashishe, ku dia balume.', 'Ensuite, à droite.'),
          R('A', 'Ndi mua kuya ku makasa anyi ?', "Je peux y aller à pied ?"),
          R('B', 'Eyo, udi mua kuya ku makasa.', 'Oui, tu peux y aller à pied.'),
          R('A', 'Tuasakidila be ! Shala bimpe.', 'Merci beaucoup ! Au revoir.'),
          R('B', 'Waya bimpe !', 'Bonne route !', true)
        ]
      },
      exercices: [
        C('Que cherche Kabongo ?', ["L'hôpital", "L'église", 'Le marché'], 0, "« Ndi nkeba lupitadi » : je cherche l'hôpital."),
        C("Pourquoi va-t-il à l'hôpital ?", ["Sa grand-mère y est soignée", 'Il est malade', 'Il y travaille'], 0, "« Kaku udi mu lupitadi » : sa grand-mère est à l'hôpital."),
        C('Quel chemin doit-il prendre ?', ["Tout droit jusqu'à l'église, puis à droite", 'À gauche, puis tout droit', 'Il doit prendre une voiture'], 0, "« Ya kumpala too ne ku ekeleziya. Pashishe, ku dia balume »."),
        C('Peut-il y aller à pied ?', ["Oui, c'est tout près", "Non, c'est trop loin", 'Biaya ne sait pas'], 0, "« Udi mua kuya ku makasa » : tu peux y aller à pied. C'est « mpabuipi », tout près.")
      ]
    }
  ]
};
