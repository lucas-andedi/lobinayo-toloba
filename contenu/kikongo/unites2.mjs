import { m, p, ch, tr, r, lecon } from './aides.mjs';

// ───────────────────────── U06 LA MAISON ET LA JOURNÉE ─────────────────────────
const u06 = {
  id: 'u06',
  titre: 'La maison et la journée',
  objectif: 'Décrire ta maison, raconter ta journée du lever au coucher, et dire ce que tu ne fais pas.',
  grammaire: ['g-negation'],
  culture: {
    titre: 'Le soleil, la pluie et les années',
    texte:
      "Écoute deux voisins parler du temps à Bandundu-ville. Pour dire qu'il fait chaud, ils ne parlent pas de chaleur : ils disent ntangu kele makasi, « le soleil est fort ». Ntangu, c'est le soleil, et c'est aussi l'heure et le temps qui passe : ntangu yonso, tout le temps ; ntangu yina, à ce moment-là. Quand l'averse arrive, on dit mvula ke noka, « la pluie tombe », avec un verbe qui ne sert que pour la pluie.\n\n" +
      "Et mvula a lui-même deux sens : la pluie et l'année. Pour donner ton âge, tu comptes tes bamvula : mono kele ti bamvula kumi na sambanu, j'ai seize ans."
  },
  lecons: [
    lecon('u06-l1', 'Ma maison', 'vocabulaire', [
      m('nzo', 'nzo', 'maison', 'nom', { autres: ['bâtiment'], pl: 'banzo', cl: '1a/2 (Ø/ba-)', note: "Nzo-nkanda, mot à mot « la maison du papier », c'est l'école." }),
      m('kisika', 'kisika', 'endroit', 'nom', { autres: ['lieu', 'place'], pl: 'bisika', cl: '7/8 (ki-/bi-)', note: "Kisika ya kulala : l'endroit où l'on dort." }),
      m('kiti', 'kiti', 'chaise', 'nom', { autres: ['siège'], pl: 'bakiti', cl: '1a/2 (Ø/ba-)' }),
      m('mesa', 'mesa', 'table', 'nom', { pl: 'bamesa', cl: '1a/2 (Ø/ba-)' }),
      m('mbeto', 'mbeto', 'lit', 'nom', { pl: 'bambeto', cl: '1a/2 (Ø/ba-)' }),
      m('kikuku', 'kikuku', 'cuisine', 'nom', { note: "La pièce, ou la petite construction, où l'on fait la cuisine." }),
      m('lupangu', 'lupangu', 'parcelle', 'nom', { autres: ['cour', 'enclos', 'terrain'], note: "L'espace autour de la maison, souvent clôturé, où vivent parfois plusieurs familles." }),
      m('tiya', 'tiya', 'feu', 'nom')
    ], {
      phrases: [
        p('Nzo na beto kele nene.', 'Notre maison est grande.'),
        p('Mama kele na kikuku.', 'Maman est à la cuisine.'),
        p('Kiti yina kele ya tata.', "Cette chaise-là est celle de papa.", { av: true }),
        p('Mbeto na mono kele fioti.', 'Mon lit est petit.'),
        p('Bana ke dia na mesa.', 'Les enfants mangent à table.'),
        p('Tiya kele na kikuku.', 'Le feu est dans la cuisine.'),
        p('Lupangu na beto kele kitoko.', 'Notre parcelle est belle.')
      ],
      exercices: []
    }),
    lecon('u06-l2', 'Du matin au soir', 'vocabulaire', [
      m('suka', 'suka', 'matin', 'nom', { note: "Na suka : le matin. Mbasi na suka : demain matin." }),
      m('midi', 'midi', 'midi', 'nom', { note: 'Du français.' }),
      m('nkokila', 'nkokila', 'soir', 'nom', { autres: ['soirée', "fin d'après-midi"], note: "Madia ya nkokila : le repas du soir." }),
      m('mpimpa', 'mpimpa', 'nuit', 'nom', { note: "Na mpimpa : la nuit. Mpimpa ya mvimba : toute la nuit." }),
      m('kulala', 'kulala', 'dormir', 'verbe', { autres: ['se coucher'], note: "Kulala mpongi : dormir d'un vrai sommeil." }),
      m('kutelama', 'kutelama', 'se lever', 'verbe', { autres: ['se tenir debout', 'se réveiller'], note: "Telama ! : lève-toi !" }),
      m('kuyobila', 'kuyobila', 'se laver', 'verbe', { autres: ['prendre son bain', 'se baigner'] }),
      m('kukomba', 'kukomba', 'balayer', 'verbe', { note: "Kukomba nzo : balayer la maison." })
    ], {
      phrases: [
        p('Mono ke telama na suka.', 'Je me lève le matin.'),
        p('Yandi ke yobila na suka.', 'Il se lave le matin.', { vf: ['Elle prend son bain le matin.'] }),
        p('Leke na mono ke komba nzo.', 'Ma petite sœur balaie la maison.', { vf: ['Mon petit frère balaie la maison.'] }),
        p('Beto ke dia na midi.', 'Nous mangeons à midi.'),
        p('Bana ke lala na mpimpa.', 'Les enfants dorment la nuit.'),
        p('Tata ke dia madia ya nkokila.', 'Papa prend le repas du soir.')
      ],
      exercices: []
    }),
    lecon('u06-l3', 'Je ne dors pas', 'grammaire', [
      m('kima', 'kima', 'chose', 'nom', { autres: ['objet', 'affaire'], pl: 'bima', cl: '7/8 (ki-/bi-)', note: "Kima mosi ve : rien (« pas une seule chose »). Bima na mono : mes affaires." }),
      m('kusala', 'kusala', 'faire', 'verbe', { autres: ['travailler'], note: "Kusala kisalu : travailler. Kusala bilanga : cultiver les champs." }),
      m('ntangu', 'ntangu', 'temps', 'nom', { autres: ['heure', 'soleil', 'moment'], pl: 'bantangu', cl: '1a/2 (Ø/ba-)', note: "Ntangu yonso : tout le temps. Ntangu kele makasi : le soleil tape." }),
      m('yonso', 'yonso', 'tout', 'adjectif', { autres: ['tous', 'toute', 'toutes'], note: "Après le nom : bantu yonso, tout le monde ; bima yonso, toutes les affaires." }),
      m('makasi', 'makasi', 'force', 'nom', { autres: ['fort', 'colère'], note: "Ntangu kele makasi : le soleil tape fort. Yandi me wa makasi : il s'est mis en colère." }),
      m('kunata', 'kunata', 'porter', 'verbe', { autres: ['apporter', 'emporter'], note: "Kunata mwana na maboko : porter un enfant dans les bras." })
    ], {
      fiche: 'g-negation',
      phrases: [
        p('Mono ke lala ve.', 'Je ne dors pas.'),
        p('Yandi ke sala kima mosi ve.', 'Il ne fait rien.', { vf: ['Elle ne fait rien.'] }),
        p('Beto ke dia mbisi ve.', 'Nous ne mangeons pas de viande.'),
        p('Lala ve na kiti!', 'Ne dors pas sur la chaise !'),
        p('Mama kele na nzo ve.', "Maman n'est pas à la maison."),
        p('Bantu yonso ke lala.', 'Tout le monde dort.')
      ],
      exercices: [
        tr('Mono ke tuba Lingala ___.', 'Je ne parle pas lingala.', ['ve', 'ke', 'mingi'], 0, "Ve à la fin rend la phrase négative."),
        ch('Où se place ve ?', ['À la fin de la phrase', 'Devant le verbe', 'Devant le sujet'], 0, "Toujours à la fin : mono ke dia ve."),
        ch('« Yandi kele na nzo ve » veut dire :', "Il n'est pas à la maison.|Il est à la maison.|Il va à la maison.".split('|'), 0, "Ve à la fin : la phrase devient négative."),
        ch('Comment dit-on « Ne mange pas ! » ?', ['Dia ve!', 'Ve dia!', 'Nge ve dia!'], 0, "Pour défendre : le verbe tout seul, puis ve."),
        tr('Beto ke sala kima mosi ___.', 'Nous ne faisons rien.', ['ve', 'mingi', 'yonso'], 0, "Kima mosi ve : pas une seule chose, rien."),
        ch('« Bana ke lala ve » :', ['Les enfants ne dorment pas.', 'Les enfants dorment.', 'Les enfants ne mangent pas.'], 0, "Ke lala : dormir ; ve : ne… pas."),
        ch('Quelle phrase est correcte pour « Je n’ai pas faim » ?', ['Mono ke wa nzala ve.', 'Mono ve ke wa nzala.', 'Ve mono ke wa nzala.'], 0, "La phrase reste dans l'ordre normal, et ve s'ajoute à la fin."),
        ch('Comment réponds-tu « non » tout court ?', ['Ve.', 'Ee.', 'Mbote.'], 0, "Ve, seul, veut dire non. Ee veut dire oui.")
      ]
    }),
    lecon('u06-l4', 'Lève-toi !', 'dialogue', [
      m('nswalu', 'nswalu', 'vite', 'adverbe', { autres: ['rapidement'], note: "Nswalu-nswalu : très vite, en vitesse." }),
      m('shambre', 'shambre', 'chambre', 'nom', { note: 'Du français « chambre ».' }),
      m('nzo-nkanda', 'nzo-nkanda', 'école', 'nom', { pl: 'banzo-nkanda', cl: '1a/2 (Ø/ba-)', note: "Mot à mot « la maison du papier »." }),
      m('mwinda', 'mwinda', 'lampe', 'nom', { autres: ['lumière'], pl: 'minda', cl: '3/4 (mw-/mi-)' }),
      m('malonga', 'malonga', 'assiettes', 'nom', { autres: ['vaisselle', 'plats'] }),
      m('kuyobisa', 'kuyobisa', 'laver', 'verbe', { autres: ['nettoyer'], note: "Kuyobisa malonga : faire la vaisselle. Kuyobila, c'est se laver soi-même." })
    ], {
      phrases: [],
      dialogue: {
        contexte: "À Bandundu-ville, un matin d'école. Papa Ngoma entre dans la chambre de son fils Lukau.",
        personnes: { A: 'Papa Ngoma', B: 'Lukau' },
        repliques: [
          r('A', 'Lukau, telama! Nge ke lala kaka!', 'Lukau, lève-toi ! Tu dors encore !'),
          r('B', 'Tata, mono me lala mbote ve…', 'Papa, je n’ai pas bien dormi…'),
          r('A', 'Telama, kwenda kuyobila. Mama me lamba madia ya suka.', 'Lève-toi, va te laver. Maman a préparé le petit-déjeuner.'),
          r('B', 'Mono ke wa nzala ve, tata.', 'Je n’ai pas faim, papa.'),
          r('A', 'Dia fioti. Nge ke kwenda na nzo-nkanda.', 'Mange un peu. Tu vas à l’école.'),
          r('B', 'Ee, tata. Mayala me telama?', 'Oui, papa. Mayala est levée ?'),
          r('A', 'Ee, yandi me telama. Yandi ke komba lupangu.', 'Oui, elle est levée. Elle balaie la parcelle.'),
          r('B', 'Mbote. Mono ke kwenda kuyobila.', 'D’accord. Je vais me laver.'),
          r('A', 'Sala nswalu!', 'Fais vite !')
        ]
      },
      exercices: [
        ch('Pourquoi Lukau a-t-il du mal à se lever ?', ["Il n'a pas bien dormi.", 'Il est malade.', 'Il a trop mangé.'], 0, "« Mono me lala mbote ve » : je n'ai pas bien dormi."),
        ch('Que fait Mayala ?', ['Elle balaie la parcelle.', 'Elle cuisine.', 'Elle dort encore.'], 0, "« Yandi ke komba lupangu. »"),
        ch('Que dit Lukau à propos du petit-déjeuner ?', ["Il n'a pas faim.", 'Il veut du pain.', 'Il a déjà mangé.'], 0, "« Mono ke wa nzala ve » : je n'ai pas faim.")
      ]
    })
  ]
};

// ───────────────────────── U07 LE CORPS ET LA SANTÉ ─────────────────────────
const u07 = {
  id: 'u07',
  titre: 'Le corps et la santé',
  objectif: 'Nommer les parties du corps, dire où tu as mal et te débrouiller au centre de santé.',
  grammaire: ['g-accompli'],
  culture: {
    titre: 'Nkisi, du remède à la statuette',
    texte:
      "Quand l'infirmier de Mbanza-Ngungu te donne des comprimés, il te donne du nkisi, un médicament. Le mot est ancien et chargé d'histoire. Chez les Bakongo, minkisi (au pluriel) désignait aussi les objets rituels préparés par le nganga, le guérisseur : statuettes, sachets, cornes remplies de substances, qui devaient protéger, soigner ou punir. Les plus célèbres, les nkisi nkondi hérissés de clous, sont aujourd'hui exposés dans de grands musées, à Tervuren, à Paris ou à New York.\n\n" +
      "Ce vieux sens se lit encore dans la langue de tous les jours. Celui qui soigne s'appelle munganga, de la même famille que nganga ; aujourd'hui, munganga, c'est le médecin ou l'infirmier en blouse blanche. Et l'endroit où il travaille porte un nom venu du français « hôpital » : lupitalu."
  },
  lecons: [
    lecon('u07-l1', 'La tête', 'vocabulaire', [
      m('nitu', 'nitu', 'corps', 'nom', { note: "Mavimpi ya nitu : la santé du corps." }),
      m('ntu', 'ntu', 'tête', 'nom', { pl: 'ba-ntu', note: "Au pluriel, on écrit ba-ntu avec un trait d'union, pour ne pas confondre avec bantu, les gens." }),
      m('disu', 'disu', 'œil', 'nom', { autres: ['yeux'], pl: 'meso', cl: '5/6 (di-/ma-)' }),
      m('dikutu', 'dikutu', 'oreille', 'nom', { pl: 'makutu', cl: '5/6 (di-/ma-)' }),
      m('mbombo', 'mbombo', 'nez', 'nom'),
      m('munoko', 'munoko', 'bouche', 'nom', { autres: ['ouverture'] }),
      m('dinu', 'dinu', 'dent', 'nom', { pl: 'meno', cl: '5/6 (di-/ma-)' }),
      m('ntima', 'ntima', 'cœur', 'nom', { pl: 'bantima', cl: '1a/2 (Ø/ba-)', note: "Le cœur des sentiments aussi : kanga ntima, « attacher le cœur », c'est être patient." })
    ], {
      phrases: [
        p('Meso na yandi kele nene.', 'Il a de grands yeux.', { vf: ['Elle a de grands yeux.'] }),
        p('Mwana yai kele ti dinu mosi.', 'Cet enfant a une seule dent.'),
        p('Disu na mono kele mbote ve.', "Mon œil ne va pas bien."),
        p('Nitu na nge kele mbote?', 'Tu es en forme ?', { vf: ['Ton corps va bien ?'], av: true }),
        p('Mbombo ti munoko.', 'Le nez et la bouche.'),
        p('Makutu na yandi kele nene.', 'Il a de grandes oreilles.', { vf: ['Elle a de grandes oreilles.'] })
      ],
      exercices: []
    }),
    lecon('u07-l2', "J'ai mal", 'vocabulaire', [
      m('diboko', 'diboko', 'bras', 'nom', { autres: ['main'], pl: 'maboko', cl: '5/6 (di-/ma-)', note: "Diboko ya kitata : la droite ; diboko ya kimama : la gauche." }),
      m('dikulu', 'dikulu', 'jambe', 'nom', { autres: ['pied'], pl: 'makulu', cl: '5/6 (di-/ma-)', note: "Na makulu : à pied." }),
      m('divumu', 'divumu', 'ventre', 'nom', { autres: ['grossesse'], note: "Kele ti divumu : être enceinte.", av: true }),
      m('mpasi', 'mpasi', 'douleur', 'nom', { autres: ['mal', 'souffrance', 'difficulté'], note: "Mono ke wa mpasi : j'ai mal. Yo kele mpasi : c'est difficile." }),
      m('maladi', 'maladi', 'maladie', 'nom', { note: "Mono kele na maladi : je suis malade (« je suis avec une maladie »)." }),
      m('kubela', 'kubela', 'être malade', 'verbe', { autres: ['tomber malade'], note: "Yandi ke bela : il est malade. Yandi me bela : il est tombé malade." }),
      m('munganga', 'munganga', 'médecin', 'nom', { autres: ['docteur', 'infirmier', 'soignant'], pl: 'minganga', cl: '1/4 (mu-/mi-)' }),
      m('lupitalu', 'lupitalu', 'hôpital', 'nom', { autres: ['dispensaire', 'centre de santé'], pl: 'balupitalu', note: 'Du français « hôpital ».' }),
      m('nkisi', 'nkisi', 'médicament', 'nom', { autres: ['remède'], pl: 'bankisi', note: "Kunwa nkisi : prendre un médicament (le « boire »)." })
    ], {
      phrases: [
        p('Mono ke wa mpasi na ntu.', "J'ai mal à la tête.", { av: true }),
        p('Yandi kele na maladi.', 'Il est malade.', { vf: ['Elle est malade.'] }),
        p('Mwana ke bela.', "L'enfant est malade."),
        p('Munganga kele na lupitalu.', "Le médecin est à l'hôpital."),
        p('Nwa nkisi yai.', 'Prends ce médicament.', { vf: ['Bois ce médicament.'] }),
        p('Mono ke wa mpasi na divumu.', "J'ai mal au ventre.", { av: true })
      ],
      exercices: []
    }),
    lecon('u07-l3', "C'est fait : me", 'grammaire', [
      m('kumona', 'kumona', 'voir', 'verbe', { autres: ['regarder', 'trouver'], note: "Mona ! : regarde !" }),
      m('kubeluka', 'kubeluka', 'guérir', 'verbe', { autres: ['aller mieux', 'se rétablir'], note: "Mono me beluka : je suis guéri." }),
      m('madidi', 'madidi', 'froid', 'nom', { autres: ['fraîcheur'], note: "Mono ke wa madidi : j'ai froid." }),
      m('mbala', 'mbala', 'fois', 'nom', { pl: 'bambala', note: "Mbala mosi : une fois ; mbala zole : deux fois ; mbala mingi : souvent." }),
      m('mavimpi', 'mavimpi', 'santé', 'nom', { note: "Mavimpi ya nitu : la santé du corps." }),
      m('kudila', 'kudila', 'pleurer', 'verbe'),
      m('kubula', 'kubula', 'frapper', 'verbe', { autres: ['battre', 'taper'] })
    ], {
      fiche: 'g-accompli',
      phrases: [
        p('Mono me dia.', "J'ai mangé.", { vf: ["J'ai déjà mangé."] }),
        p('Yandi me bela.', 'Il est tombé malade.', { vf: ['Elle est tombée malade.'] }),
        p('Mwana me beluka.', "L'enfant est guéri."),
        p('Munganga me mona yandi.', "Le médecin l'a examiné.", { vf: ["Le médecin l'a vu."] }),
        p('Nwa nkisi mbala tatu.', 'Prends le médicament trois fois.')
      ],
      exercices: [
        tr('Mono ___ dia.', "J'ai mangé.", ['me', 'ke', 've'], 0, "Me devant le verbe : c'est fait, c'est fini."),
        ch('Laquelle insiste sur le moment où il est tombé malade ?', ['Yandi me bela', 'Yandi ke bela'], 0, "Les deux décrivent quelqu'un de malade ; me insiste sur le fait que c'est arrivé."),
        ch('« Mwana me beluka » veut dire :', "L'enfant est guéri.|L'enfant est malade.|L'enfant va guérir.".split('|'), 0, "Me + beluka : la guérison est faite."),
        tr('Nge ___ nwa nkisi?', 'Tu as pris le médicament ?', ['me', 'ke', 'mbala'], 0, "On demande si c'est fait : me."),
        ch('Comment dit-on « Je n’ai pas mangé » ?', ['Mono me dia ve.', 'Mono ve me dia.', 'Mono me ve dia.'], 0, "Toujours ve à la fin."),
        ch('Que veut dire « mbala zole » ?', ['deux fois', 'deux jours', 'deux médicaments'], 0, "Mbala = fois."),
        tr('Bana ___ lala.', 'Les enfants se sont endormis.', ['me', 'ke', 'ta'], 0, "Me + lala : ils se sont endormis, ils dorment maintenant."),
        ch('Après me, le verbe garde-t-il ku- ?', ['Non : me dia', 'Oui : me kudia'], 0, "Comme après ke, le verbe perd son ku-.")
      ]
    }),
    lecon('u07-l4', 'Au centre de santé', 'dialogue', [
      m('menga', 'menga', 'sang', 'nom')
    ], {
      phrases: [],
      dialogue: {
        contexte: "Au centre de santé de Mbanza-Ngungu. Malanda, quinze ans, est venu seul parce qu'il a mal au ventre depuis la veille.",
        personnes: { A: 'Le docteur', B: 'Malanda' },
        repliques: [
          r('A', 'Mbote, mwana. Nge ke wa mpasi wapi?', 'Bonjour, mon garçon. Où as-tu mal ?'),
          r('B', 'Mbote, munganga. Mono ke wa mpasi na divumu.', 'Bonjour, docteur. J’ai mal au ventre.', { av: true }),
          r('A', 'Nge me dia inki?', 'Qu’est-ce que tu as mangé ?'),
          r('B', 'Mono me dia makayabu, mpi mono me nwa masa ya zandu.', 'J’ai mangé du poisson salé, et j’ai bu de l’eau achetée au marché.'),
          r('A', 'Nge ke wa madidi?', 'Tu as froid ?'),
          r('B', 'Ee, fioti. Mpi mono ke wa mpasi na ntu.', 'Oui, un peu. Et j’ai mal à la tête.', { av: true }),
          r('A', 'Nwa nkisi yai mbala tatu: na suka, na midi mpi na nkokila.', 'Prends ce médicament trois fois : le matin, à midi et le soir.'),
          r('B', 'Mbala tatu… Mono ta beluka?', 'Trois fois… Je vais guérir ?'),
          r('A', 'Ee, malembe-malembe. Kansi nwa masa ya zandu ve!', 'Oui, petit à petit. Mais ne bois plus l’eau du marché !')
        ]
      },
      exercices: [
        ch('Où Malanda a-t-il mal ?', ['Au ventre et à la tête', 'Aux dents', 'Aux jambes'], 0, "Il dit avoir mal au ventre (divumu), puis à la tête (ntu)."),
        ch('Combien de fois doit-il prendre le médicament ?', ['Trois fois par jour', 'Deux fois par jour', 'Une seule fois'], 0, "« Mbala tatu : na suka, na midi mpi na nkokila. »"),
        ch('Que lui défend le docteur ?', ["De boire l'eau du marché", 'De manger du fufu', 'De dormir'], 0, "« Nwa masa ya zandu ve ! » : ne bois pas l'eau du marché.")
      ]
    })
  ]
};

// ───────────────────────── U08 EN VILLE ─────────────────────────
const u08 = {
  id: 'u08',
  titre: 'En ville',
  objectif: 'Demander ton chemin, comprendre gauche, droite, devant, derrière, et te déplacer en bus ou en voiture.',
  grammaire: ['g-lieux'],
  culture: {
    titre: 'Matadi, la ville des pierres',
    texte:
      "Matadi, en kikongo, veut dire « les pierres ». La ville est bâtie sur des collines de roche qui plongent dans le fleuve, et quand tu y arrives, tu passes ton temps à monter et à descendre. Les grands bateaux remontent l'estuaire jusque-là, puis s'arrêtent : en amont, les rapides rendent le fleuve impossible à naviguer jusqu'au Pool. C'est pour contourner ces rapides qu'on a construit, de 1890 à 1898, le chemin de fer Matadi–Léopoldville, au prix de très nombreuses vies d'ouvriers.\n\n" +
      "Les pierres ont aussi donné un surnom : Bula Matadi, « celui qui casse les pierres ». On l'a donné à l'explorateur Stanley, puis à l'État colonial tout entier, et la langue en garde la trace, puisqu'on a longtemps appelé le kikongo ya leta kikongo ya bula-matadi. Ce surnom a perdu son poids : à Matadi, le kikongo ya leta est tout simplement la langue du port, du marché et des bus qui montent vers Kinshasa."
  },
  lecons: [
    lecon('u08-l1', 'Aller et venir', 'vocabulaire', [
      m('kukwenda', 'kukwenda', 'aller', 'verbe', { autres: ['partir', "s'en aller"], note: "Kwenda ! : va ! Beto kwenda ! : allons-y !" }),
      m('kukwisa', 'kukwisa', 'venir', 'verbe', { autres: ['arriver'], note: "Kwisa ! : viens ! Bilumbu ke kwisa : les jours qui viennent." }),
      m('kuvutuka', 'kuvutuka', 'revenir', 'verbe', { autres: ['rentrer', 'retourner'], note: "Kuvutuka na nzo : rentrer à la maison." }),
      m('nzila', 'nzila', 'chemin', 'nom', { autres: ['route', 'rue', 'moyen'], pl: 'banzila', cl: '1a/2 (Ø/ba-)', note: "Na nzila : en route. Na nzila ya… : au moyen de…" }),
      m('bisi', 'bisi', 'bus', 'nom', { pl: 'babisi', cl: '1a/2 (Ø/ba-)' }),
      m('vwatire', 'vwatire', 'voiture', 'nom', { pl: 'bavwatire', cl: '1a/2 (Ø/ba-)', note: "Du français « voiture » ; on entend aussi vwatili.", f: ['vwatili'] }),
      m('shofere', 'shofere', 'chauffeur', 'nom', { pl: 'bashofere', cl: '1a/2 (Ø/ba-)' }),
      m('kumata', 'kumata', 'monter', 'verbe', { autres: ['grimper', 'monter dans'], note: "Kumata na bisi : monter dans le bus." })
    ], {
      phrases: [
        p('Mono ke kwenda na zandu.', 'Je vais au marché.'),
        p('Kwisa na nzo!', 'Viens à la maison !'),
        p('Beto ke vutuka na Matadi.', 'Nous rentrons à Matadi.'),
        p('Bisi yai ke kwenda na Boma?', 'Ce bus va à Boma ?'),
        p('Shofere, kwenda malembe!', 'Chauffeur, roule doucement !'),
        p('Mono ke mata na vwatire.', 'Je monte dans la voiture.')
      ],
      exercices: []
    }),
    lecon('u08-l2', 'À droite, à gauche', 'vocabulaire', [
      m('kulumuka', 'kulumuka', 'descendre', 'verbe', { note: "Kulumuka na bisi : descendre du bus." }),
      m('diboko-ya-kitata', 'diboko ya kitata', 'droite', 'expression', { autres: ['à droite', 'la main droite'], note: "Mot à mot « la main du côté du père »." }),
      m('diboko-ya-kimama', 'diboko ya kimama', 'gauche', 'expression', { autres: ['à gauche', 'la main gauche'], note: "Mot à mot « la main du côté de la mère »." }),
      m('ntwala', 'ntwala', 'devant', 'adverbe', { autres: ['avant', 'en avant', 'tout droit'], note: "Na ntwala ya nzo : devant la maison. Na ntwala veut aussi dire « avant », dans le temps." }),
      m('nima', 'nima', 'derrière', 'adverbe', { autres: ['dos', 'après', 'ensuite'], note: "Na nima ya nzo : derrière la maison ; na nima : après, plus tard." }),
      m('pene-pene', 'pene-pene', 'près', 'adverbe', { autres: ['à côté', 'proche', 'tout près'], note: "Pene-pene ya zandu : près du marché." }),
      m('ntama', 'ntama', 'loin', 'adverbe', { autres: ['longtemps', 'il y a longtemps'], note: "Yo kele ntama : c'est loin. Ya ntama : d'autrefois." }),
      m('kati', 'kati', 'milieu', 'nom', { autres: ['intérieur', 'dedans'], note: "Na kati ya nzo : dans la maison ; kati-kati : au beau milieu." })
    ], {
      phrases: [
        p('Kwenda na diboko ya kitata.', 'Va à droite.', { vf: ['Prends à droite.'] }),
        p('Zandu kele na diboko ya kimama.', 'Le marché est à gauche.'),
        p('Lupitalu kele pene-pene.', "L'hôpital est tout près."),
        p('Matadi kele ntama ve.', "Matadi n'est pas loin."),
        p('Shofere, mono ke lumuka na ntwala.', 'Chauffeur, je descends là devant.', { av: true }),
        p('Mwana kele na kati ya nzo.', "L'enfant est dans la maison."),
        p('Bisi kele na nima ya zandu.', 'Le bus est derrière le marché.')
      ],
      exercices: []
    }),
    lecon('u08-l3', 'Où est… ?', 'grammaire', [
      m('kuluta', 'kuluta', 'passer', 'verbe', { autres: ['dépasser', 'plus que'], note: "Sert aussi à comparer : yandi kele nene kuluta mono, il est plus grand que moi." }),
      m('kukota', 'kukota', 'entrer', 'verbe', { note: "Kota ! : entre !" }),
      m('kubasika', 'kubasika', 'sortir', 'verbe'),
      m('zulu', 'zulu', 'haut', 'nom', { autres: ['ciel', 'dessus'], note: "Na zulu ya mesa : sur la table ; na zulu : en haut, au ciel." }),
      m('kusosa', 'kusosa', 'chercher', 'verbe', { autres: ['vouloir', 'rechercher'] }),
      m('kuzwa', 'kuzwa', 'obtenir', 'verbe', { autres: ['trouver', 'recevoir', 'gagner'] }),
      m('nsi', 'nsi', 'bas', 'nom', { autres: ['dessous', 'sol', 'pays'], note: "Na nsi ya mesa : sous la table. Nsi veut aussi dire « pays » (comme insi)." })
    ], {
      fiche: 'g-lieux',
      phrases: [
        p('Kota na nzo!', 'Entre dans la maison !'),
        p('Luta na nima ya lupitalu.', "Passe derrière l'hôpital."),
        p('Mbongo kele na zulu ya mesa.', "L'argent est sur la table."),
        p('Nsusu kele na nsi ya mesa.', 'La poule est sous la table.'),
        p('Lupitalu kele wapi?', "Où est l'hôpital ?"),
        p('Beno basika na nzo!', 'Sortez de la maison !')
      ],
      exercices: [
        tr('Mama kele ___ zandu.', 'Maman est au marché.', ['na', 'ya', 'ti'], 0, "Na = à, dans, chez."),
        ch('Comment dit-on « sur la table » ?', ['na zulu ya mesa', 'na nsi ya mesa', 'na kati ya mesa'], 0, "Zulu = le haut, le dessus."),
        ch('« Na nima ya nzo » veut dire :', ['derrière la maison', 'devant la maison', 'dans la maison'], 0, "Nima = le dos, l'arrière."),
        ch('« Kwenda na diboko ya kimama » :', ['Va à gauche.', 'Va à droite.', 'Va tout droit.'], 0, "Diboko ya kimama, la main du côté de la mère : la gauche."),
        tr('Lupitalu kele ___?', "Où est l'hôpital ?", ['wapi', 'nani', 'ikwa'], 0, "Wapi = où ; il se met à la fin, là où viendra la réponse."),
        ch('Comment dis-tu « Viens ! » à un ami ?', ['Kwisa!', 'Kukwisa!', 'Nge kwisa ve!'], 0, "L'ordre se donne avec le verbe sans ku-."),
        ch('Et à plusieurs amis ?', ['Beno kwisa!', 'Kwisa beno ve!', 'Bo kwisa!'], 0, "À plusieurs, on met beno devant le verbe."),
        tr('Zandu kele ntama ___, yo kele pene-pene.', "Le marché n'est pas loin, il est tout près.", ['ve', 'mingi', 'kaka'], 0, "Ntama ve : pas loin.")
      ]
    }),
    lecon('u08-l4', 'Perdu à Matadi', 'dialogue', [
      m('dibundu', 'dibundu', 'église', 'nom', { autres: ['communauté de croyants'], pl: 'mabundu', cl: '5/6 (di-/ma-)', note: "Désigne l'Église comme communauté et, dans la conversation, le bâtiment." }),
      m('tii', 'tii', "jusqu'à", 'mot-outil', { note: "Tii na zandu : jusqu'au marché." }),
      m('kuna', 'kuna', 'là-bas', 'adverbe', { autres: ['là'] }),
      m('mfinda', 'mfinda', 'forêt', 'nom', { autres: ['brousse'] }),
      m('nzadi', 'nzadi', 'fleuve', 'nom', { autres: ['rivière'], note: "Le grand fleuve Congo, c'est Nzadi ; de ce mot vient le nom « Zaïre »." })
    ], {
      phrases: [],
      dialogue: {
        contexte: "Ndombasi descend du bus à Matadi pour la première fois. Il doit rejoindre l'hôpital où travaille sa tante, et il interroge une vendeuse.",
        personnes: { A: 'Ndombasi', B: 'Mama Bazola' },
        repliques: [
          r('A', 'Mbote, mama. Pardo, lupitalu kele wapi?', 'Bonjour, madame. S’il vous plaît, où est l’hôpital ?'),
          r('B', 'Mbote, mwana. Lupitalu? Yo kele ntama ve.', 'Bonjour, mon garçon. L’hôpital ? Ce n’est pas loin.'),
          r('A', 'Mono ke kwenda kuna na makulu?', 'J’y vais à pied ?', { av: true }),
          r('B', 'Ee. Kwenda na ntwala tii na zandu.', 'Oui. Va tout droit jusqu’au marché.'),
          r('B', 'Na nima ya zandu, kwenda na diboko ya kitata.', 'Après le marché, prends à droite.'),
          r('A', 'Na diboko ya kitata… Na nima?', 'À droite… Et ensuite ?'),
          r('B', 'Mata nzila. Lupitalu kele na zulu, pene-pene ya dibundu.', 'Monte la rue. L’hôpital est en haut, près de l’église.'),
          r('A', 'Matondo mingi, mama!', 'Merci beaucoup, madame !'),
          r('B', 'Kwenda mbote, mwana!', 'Au revoir, mon garçon !')
        ]
      },
      exercices: [
        ch('Que cherche Ndombasi ?', ["L'hôpital", 'Le marché', "L'église"], 0, "« Lupitalu kele wapi ? »"),
        ch('Après le marché, de quel côté doit-il tourner ?', ['À droite', 'À gauche', 'Il doit faire demi-tour'], 0, "« Kwenda na diboko ya kitata » : prends à droite."),
        ch("Près de quoi se trouve l'hôpital ?", ["Près de l'église", 'Près du fleuve', 'Près de la gare'], 0, "« Pene-pene ya dibundu » : près de l'église.")
      ]
    })
  ]
};

// ───────────────────────── U09 HIER ET DEMAIN ─────────────────────────
const u09 = {
  id: 'u09',
  titre: 'Hier et demain',
  objectif: 'Raconter ce que tu as fait hier, dire ce que tu feras demain et te repérer dans les jours, les semaines et les années.',
  grammaire: ['g-passe', 'g-futur'],
  culture: {
    titre: 'La semaine de quatre jours',
    texte:
      "Avant la semaine de sept jours arrivée avec l'école et l'Église, les Bakongo comptaient le temps par semaines de quatre jours : nsona, nkandu, konzo et nkenge. Chaque jour avait ses marchés : un village tenait le sien le jour de nsona, le village voisin le jour de nkandu, et ainsi de suite, de sorte que le marché passait d'un village à l'autre au fil de la semaine. Des localités du Kongo-Central, comme Nsona-Mpangu, portent encore le nom de l'un de ces jours.\n\n" +
      "Le kikongo ya leta, lui, vit au rythme de la semaine moderne. Lumingu, c'est le dimanche, le jour de l'église et du repos. Pour les autres jours, tu entendras très souvent les noms français : lundi, mardi, samedi… Les mots du temps qui passe, en revanche, sont bien kikongo : mazono (hier), bubu (aujourd'hui), mbasi (demain)."
  },
  lecons: [
    lecon('u09-l1', "Hier, aujourd'hui, demain", 'vocabulaire', [
      m('bubu', 'bubu', "aujourd'hui", 'adverbe', { autres: ['maintenant'], note: "Bubu yai : aujourd'hui même, en ce moment." }),
      m('mazono', 'mazono', 'hier', 'adverbe'),
      m('mbasi', 'mbasi', 'demain', 'adverbe', { note: "Mbasi na suka : demain matin." }),
      m('kilumbu', 'kilumbu', 'jour', 'nom', { autres: ['journée'], pl: 'bilumbu', cl: '7/8 (ki-/bi-)', note: "Kilumbu mosi : un jour ; bilumbu yonso : tous les jours." }),
      m('mposo', 'mposo', 'semaine', 'nom', { pl: 'bamposo', cl: '1a/2 (Ø/ba-)' }),
      m('ngonda', 'ngonda', 'mois', 'nom', { pl: 'bangonda', cl: '1a/2 (Ø/ba-)' }),
      m('mvula', 'mvula', 'année', 'nom', { autres: ['pluie', 'an'], pl: 'bamvula', cl: '1a/2 (Ø/ba-)', note: "Veut dire « pluie » et « année ». Mono kele ti bamvula kumi na sambanu : j'ai seize ans." }),
      m('lumingu', 'lumingu', 'dimanche', 'nom', { note: 'Le jour du repos et de l’église.' })
    ], {
      phrases: [
        p('Bubu kele lumingu.', "Aujourd'hui, c'est dimanche."),
        p('Mbasi mono ke kwenda na Boma.', 'Demain, je vais à Boma.'),
        p('Mono kele ti bamvula kumi na sambanu.', "J'ai seize ans."),
        p('Nge kele ti bamvula ikwa?', 'Quel âge as-tu ?'),
        p('Mposo yai beto ke sala mingi.', 'Cette semaine, nous travaillons beaucoup.'),
        p('Kilumbu yai kele mbote.', "C'est une bonne journée.", { vf: ['Cette journée est belle.'] })
      ],
      exercices: []
    }),
    lecon('u09-l2', 'Commencer, finir', 'vocabulaire', [
      m('kuyantika', 'kuyantika', 'commencer', 'verbe', { autres: ['débuter'], note: 'On dit aussi kubanda.' }),
      m('kumana', 'kumana', 'finir', 'verbe', { autres: ['se terminer', 'être épuisé'], note: "Madia me mana : il n'y a plus à manger." }),
      m('ntete', 'ntete', "d'abord", 'adverbe', { autres: ['premier', 'avant tout'], note: "Ya ntete : premier. Mono ntete ! : moi d'abord !" }),
      m('nsuka', 'nsuka', 'fin', 'nom', { autres: ['dernier', 'bout'], note: "Ya nsuka : dernier. Na nsuka : à la fin." }),
      m('konso', 'konso', 'chaque', 'mot-outil', { note: "Se place devant le nom, à l'inverse des autres : konso kilumbu, chaque jour." }),
      m('kusolula', 'kusolula', 'bavarder', 'verbe', { autres: ['causer', 'discuter'] }),
      m('kusepela', 'kusepela', 'être content', 'verbe', { autres: ['se réjouir', 'aimer', "s'amuser"], note: "Mono me sepela mingi : je suis très content." }),
      m('ebuna', 'ebuna', 'alors', 'mot-outil', { autres: ['ensuite', 'donc'], note: "Pour enchaîner un récit : ebuna beto kwendaka na zandu, alors nous sommes allés au marché." }),
      m('kunoka', 'kunoka', 'pleuvoir', 'verbe', { autres: ['tomber (la pluie)'], note: "Ne s'emploie que pour la pluie : mvula ke noka, il pleut." })
    ], {
      phrases: [
        p('Madia me mana.', "Il n'y a plus à manger.", { vf: ['La nourriture est finie.'] }),
        p('Mono me sepela mingi.', 'Je suis très content.', { vf: ['Je suis très contente.'] }),
        p('Konso kilumbu mono ke telama na suka.', 'Chaque jour, je me lève le matin.'),
        p('Bana ke solula ti nkaka.', 'Les enfants bavardent avec leur grand-mère.'),
        p('Mono ntete, nge na nima.', "Moi d'abord, toi après.", { av: true }),
        p('Mvula ke noka.', 'Il pleut.'),
        p('Ngonda yai mvula ke noka mingi.', 'Ce mois-ci, il pleut beaucoup.', { av: true }),
        p('Bana ke yantika kudia.', 'Les enfants commencent à manger.')
      ],
      exercices: []
    }),
    lecon('u09-l3', 'Hier, je suis allé… demain, j’irai…', 'grammaire', [
      m('kuvanda', 'kuvanda', 'être', 'verbe', { autres: ["s'asseoir", 'rester', 'habiter'], note: "L'infinitif de kele. Au passé : vandaka ; au futur : ta vanda. Vanda ! : assieds-toi !", f: ['vanda', 'vandaka'] }),
      m('diaka', 'diaka', 'encore', 'adverbe', { autres: ['de nouveau', 'aussi'] }),
      m('luzingu', 'luzingu', 'vie', 'nom', { note: "De kuzinga, vivre. Ke na luzingu : être en vie." }),
      m('kuyibuka', 'kuyibuka', 'se souvenir', 'verbe', { autres: ['se rappeler'] }),
      m('kuvila', 'kuvila', 'oublier', 'verbe', { note: "Vila ve ! : n'oublie pas !" })
    ], {
      fiche: 'g-passe',
      phrases: [
        p('Mazono mono kwendaka na zandu.', 'Hier, je suis allé au marché.', { vf: ['Hier, je suis allée au marché.'] }),
        p('Mbasi mono ta kwenda na Kikwit.', "Demain, j'irai à Kikwit.", { v: ['Mbasi mono ata kwenda na Kikwit.'] }),
        p('Yandi vandaka na lupitalu.', "Il était à l'hôpital.", { vf: ["Elle était à l'hôpital."] }),
        p('Beto ta vutuka diaka.', 'Nous reviendrons.'),
        p('Mono kwisaka ve mazono.', "Je ne suis pas venu hier.", { vf: ["Je ne suis pas venue hier."] })
      ],
      exercices: [
        ch('Comment dit-on « j’ai mangé (hier) » ?', ['Mono diaka', 'Mono ta dia', 'Mono ke dia'], 0, "-aka au bout du verbe, sans rien devant : c'est le passé raconté."),
        tr('Mazono yandi ___ na Matadi.', 'Hier, il était à Matadi.', ['vandaka', 'kele', 'ta vanda'], 0, "Kele au passé devient vandaka."),
        tr('Mbasi beto ___ kwenda na zandu.', 'Demain, nous irons au marché.', ['ta', 'me', 've'], 0, "Ta devant le verbe : le futur."),
        ch('« Bo ta vutuka » veut dire :', ['Ils reviendront.', 'Ils sont revenus.', 'Ils reviennent.'], 0, "Ta = futur."),
        ch('Mets « Mono ke sala » au passé :', ['Mono salaka', 'Mono ta sala', 'Mono me sala ve'], 0, "On enlève ke et on ajoute -aka : salaka."),
        ch('Comment dit-on « Je n’irai pas » ?', ['Mono ta kwenda ve.', 'Mono ve ta kwenda.', 'Mono kwendaka ve.'], 0, "Futur avec ta, et ve à la fin. Mono kwendaka ve, c'est « je ne suis pas allé »."),
        ch('Dans le Kwilu, on entend « yandi ata kwisa ». Que veut dire ata ?', ['La même chose que ta : le futur', 'Le passé', 'La négation'], 0, "Ata et ta sont deux formes du futur : il viendra."),
        tr('Mazono beto ___.', 'Hier, nous avons bavardé.', ['solulaka', 'ta solula', 'ke solula'], 0, "Hier : le passé en -aka."),
        ch('« Mono vandaka kudia » :', "J'étais en train de manger.|Je vais manger.|Je ne mange pas.".split('|'), 0, "Vandaka + verbe en ku- : une action en cours dans le passé."),
        ch('« Yandi ta vanda munganga » :', ['Il sera médecin.', 'Il était médecin.', 'Il est médecin.'], 0, "Au futur, kele devient ta vanda.")
      ]
    }),
    lecon('u09-l4', 'Chez la grand-mère', 'dialogue', [
      m('kupesa', 'kupesa', 'donner', 'verbe', { autres: ['offrir'], note: "Pesa mono masa : donne-moi de l'eau. Kupesa matondo : remercier." }),
      m('kutala', 'kutala', 'regarder', 'verbe', { autres: ['rendre visite', 'examiner', 'surveiller'], note: "Kwisa kutala nge : venir te voir, te rendre visite." }),
      m('ngunga', 'ngunga', 'heure', 'nom', { autres: ['cloche'], pl: 'bangunga', note: "Ngunga ya kumi : dix heures. Le même mot veut dire « cloche »." }),
      m('mpongi', 'mpongi', 'sommeil', 'nom', { note: "Kulala mpongi : dormir profondément." }),
      m('kupema', 'kupema', 'se reposer', 'verbe', { autres: ['respirer'], note: "Lumingu, kilumbu ya kupema : le dimanche, jour de repos." })
    ], {
      phrases: [],
      dialogue: {
        contexte: "À Boma, un dimanche soir. Mbemba passe voir sa grand-mère, Nkaka Mabiala, et lui raconte sa journée de la veille à Matadi.",
        personnes: { A: 'Mbemba', B: 'Nkaka Mabiala' },
        repliques: [
          r('B', 'Mbemba, mazono nge vandaka wapi?', 'Mbemba, où étais-tu hier ?'),
          r('A', 'Mono kwendaka na Matadi ti yaya na mono.', 'Je suis allé à Matadi avec mon grand frère.'),
          r('B', 'Na Matadi! Beno salaka inki?', 'À Matadi ! Qu’est-ce que vous avez fait ?'),
          r('A', 'Beto kwendaka na zandu mpi na lupitalu. Mama Lusamba kele na maladi.', 'Nous sommes allés au marché et à l’hôpital. Mama Lusamba est malade.'),
          r('B', 'Yandi kele mbote bubu?', 'Elle va bien, aujourd’hui ?'),
          r('A', 'Ee, munganga pesaka yandi nkisi. Yandi me beluka fioti.', 'Oui, le médecin lui a donné des médicaments. Elle va un peu mieux.'),
          r('B', 'Mbote. Mbasi nge ta sala inki?', 'Tant mieux. Et demain, que feras-tu ?'),
          r('A', 'Mbasi mono ta vutuka na nzo-nkanda. Na nkokila, mono ta kwisa kutala nge.', 'Demain, je retournerai à l’école. Le soir, je viendrai te voir.'),
          r('B', 'Kwisa, mwana na mono. Mono ta lamba fufu ti nsusu.', 'Viens, mon enfant. Je préparerai du fufu avec du poulet.'),
          r('A', 'Matondo, nkaka!', 'Merci, grand-mère !')
        ]
      },
      exercices: [
        ch('Où Mbemba était-il hier ?', ['À Matadi', 'À Boma', 'À Kikwit'], 0, "« Mono kwendaka na Matadi. »"),
        ch("Pourquoi sont-ils allés à l'hôpital ?", ['Mama Lusamba est malade.', 'Mbemba avait mal au ventre.', 'Le grand frère y travaille.'], 0, "« Mama Lusamba kele na maladi. »"),
        ch('Que fera Mbemba demain soir ?', ['Il rendra visite à sa grand-mère.', 'Il retournera à Matadi.', 'Il ira au marché.'], 0, "« Na nkokila, mono ta kwisa kutala nge. »"),
        ch('Que va préparer la grand-mère ?', ['Du fufu avec du poulet', 'Du saka-saka', 'Des haricots'], 0, "« Mono ta lamba fufu ti nsusu. »")
      ]
    })
  ]
};

// ───────────────────────── U10 L'ÉCOLE ET LE TRAVAIL ─────────────────────────
const u10 = {
  id: 'u10',
  titre: "L'école et le travail",
  objectif: "Parler de l'école, de tes cours et du métier que tu veux faire, et poser toutes sortes de questions.",
  grammaire: ['g-questions'],
  culture: {
    titre: "À l'école, le kikongo d'abord",
    texte:
      "Dans les écoles primaires du Kongo-Central, du Kwango et du Kwilu, les premières années se font en principe en kikongo ya leta, la langue nationale de la région : les petits y apprennent à lire et à compter avant de passer peu à peu au français. Le linguiste Salikoko Mufwene rappelle qu'à l'époque coloniale, les missions enseignaient plutôt dans un kikongo d'église, celui de Kisantu, que beaucoup d'enfants du Kwilu ne parlaient pas ; selon lui, ce décalage a fait abandonner l'école à bien des élèves.\n\n" +
      "Les mots de l'école racontent aussi leur histoire. L'école, c'est nzo-nkanda, « la maison du papier », et mukanda désigne aussi bien la lettre que le livre ou le document officiel. En classe, le français se glisse partout : pour classer les élèves, on dit volontiers « le premier » et « le dernier », à côté des formes kikongo ya ntete et ya nsuka."
  },
  lecons: [
    lecon('u10-l1', "À l'école", 'vocabulaire', [
      m('longi', 'longi', 'enseignant', 'nom', { autres: ['maître', 'maîtresse', 'professeur', 'enseignante'], pl: 'balongi', cl: '1a/2 (Ø/ba-)' }),
      m('mwana-ya-nzo-nkanda', 'mwana ya nzo-nkanda', 'élève', 'nom', { autres: ['écolier', 'écolière'], pl: 'bana ya nzo-nkanda' }),
      m('kulonga', 'kulonga', 'enseigner', 'verbe', { autres: ['instruire', 'faire cours'] }),
      m('kulonguka', 'kulonguka', 'apprendre', 'verbe', { autres: ['étudier'], note: "Kulonga, c'est enseigner ; kulonguka, c'est apprendre, recevoir l'enseignement." }),
      m('kutanga', 'kutanga', 'lire', 'verbe', { autres: ['étudier'] }),
      m('kusonika', 'kusonika', 'écrire', 'verbe'),
      m('mukanda', 'mukanda', 'livre', 'nom', { autres: ['lettre', 'papier', 'document'], pl: 'mikanda', cl: '3/4 (mu-/mi-)' })
    ], {
      phrases: [
        p('Mono ke kwenda na nzo-nkanda.', "Je vais à l'école."),
        p('Longi ke longa bana.', 'Le maître enseigne aux enfants.', { vf: ['La maîtresse fait cours aux enfants.'] }),
        p('Beto ke longuka Kifalansa.', 'Nous apprenons le français.'),
        p('Mwana ya nzo-nkanda ke tanga mukanda.', "L'élève lit un livre."),
        p('Sonika zina na nge.', 'Écris ton nom.'),
        p('Mono ke zola kutanga mikanda.', "J'aime lire des livres.")
      ],
      exercices: []
    }),
    lecon('u10-l2', 'Les métiers', 'vocabulaire', [
      m('kisalu', 'kisalu', 'travail', 'nom', { autres: ['emploi', 'métier', 'tâche'], pl: 'bisalu', cl: '7/8 (ki-/bi-)' }),
      m('kilanga', 'kilanga', 'champ', 'nom', { autres: ['champs', 'cultures'], pl: 'bilanga', cl: '7/8 (ki-/bi-)', note: "Kusala bilanga : cultiver les champs." }),
      m('mfumu', 'mfumu', 'chef', 'nom', { autres: ['patron', 'seigneur', 'responsable'], pl: 'bamfumu', cl: '1a/2 (Ø/ba-)' }),
      m('kusadisa', 'kusadisa', 'aider', 'verbe'),
      m('mayele', 'mayele', 'intelligence', 'nom', { autres: ['sagesse', 'astuce', 'savoir-faire'], note: "Muntu ya mayele : une personne intelligente." }),
      m('ngolo', 'ngolo', 'force', 'nom', { autres: ['fort', 'dur', 'avec force'], note: "Kusala ngolo : travailler dur. Yandi kele ngolo : il est fort." }),
      m('bilo', 'bilo', 'bureau', 'nom', { note: 'Du français « bureau » ; on dit aussi biro.', f: ['biro'] }),
      m('kubaka', 'kubaka', 'prendre', 'verbe', { autres: ['recevoir', 'obtenir', 'attraper'] })
    ], {
      phrases: [
        p('Tata ke sala kisalu na bilo.', 'Papa travaille dans un bureau.'),
        p('Mama ke sala bilanga.', 'Maman cultive les champs.', { vf: ['Maman travaille aux champs.'] }),
        p('Mfumu na mono kele muntu ya mayele.', "Mon chef est quelqu'un d'intelligent."),
        p('Bo ke sala ngolo.', 'Ils travaillent dur.'),
        p('Baka mukanda yai.', 'Prends ce livre.'),
        p('Mono ke zola kisalu ya munganga.', "J'aime le métier de médecin."),
        p('Yaya ke sadisa mono na kisalu.', 'Mon grand frère m’aide dans mon travail.', { vf: ['Ma grande sœur m’aide dans mon travail.'] })
      ],
      exercices: []
    }),
    lecon('u10-l3', 'Qui ? Quoi ? Pourquoi ?', 'grammaire', [
      m('fwete', 'fwete', 'devoir', 'verbe', { autres: ['il faut'], note: "Se met devant le verbe : nge fwete tanga mukanda yai, tu dois lire ce livre." }),
      m('lenda', 'lenda', 'pouvoir', 'verbe', { autres: ['être capable de', 'avoir le droit de'], note: "Nge lenda baka yo : tu peux le prendre." }),
      m('sambu', 'sambu', 'parce que', 'mot-outil', { autres: ['pour', 'à cause de'], note: "Sambu na inki ? : pourquoi ? Sambu na nge : pour toi." }),
      m('mutindu', 'mutindu', 'manière', 'nom', { autres: ['façon', 'sorte'], pl: 'mitindu', cl: '3/4 (mu-/mi-)', note: "Inki mutindu ? : comment ?" }),
      m('keti', 'keti', 'est-ce que', 'mot-outil', { note: "Annonce une question en oui ou non : Keti nge ke tuba Kikongo ? On entend aussi nki au même endroit." }),
      m('ngiufula', 'ngiufula', 'question', 'nom', { pl: 'bangiufula', cl: '1a/2 (Ø/ba-)' }),
      m('mvutu', 'mvutu', 'réponse', 'nom', { pl: 'bamvutu', cl: '1a/2 (Ø/ba-)' }),
      m('kuyula', 'kuyula', 'interroger', 'verbe', { autres: ['questionner', 'demander'], note: "Kuyula ngiufula : poser une question." }),
      m('mbandu', 'mbandu', 'exemple', 'nom', { autres: ['modèle'], note: "Mu mbandu : par exemple." })
    ], {
      fiche: 'g-questions',
      phrases: [
        p('Keti nge ke longuka mbote?', 'Est-ce que tu apprends bien ?', { vf: ['Tu travailles bien à l’école ?'] }),
        p('Sambu na inki nge kele ve na nzo-nkanda?', "Pourquoi tu n'es pas à l'école ?"),
        p('Inki mutindu nge ke sonika zina na nge?', 'Comment écris-tu ton nom ?'),
        p('Beto fwete longuka mingi.', 'Nous devons beaucoup étudier.'),
        p('Nge lenda sadisa mono?', 'Tu peux m’aider ?'),
        p('Longi ke yula bangiufula.', 'Le maître pose des questions.')
      ],
      exercices: [
        tr('Nge kele ___?', 'Qui es-tu ?', ['nani', 'wapi', 'ikwa'], 0, "Nani = qui."),
        tr('Nge ke zinga ___?', 'Où habites-tu ?', ['wapi', 'nani', 'inki'], 0, "Wapi = où."),
        ch('Comment dit-on « pourquoi ? » ?', ['Sambu na inki?', 'Inki mutindu?', 'Ntalu ikwa?'], 0, "Sambu na inki : « pour quoi ? »."),
        ch('Comment dit-on « comment ? » ?', ['Inki mutindu?', 'Sambu na inki?', 'Nani?'], 0, "Inki mutindu : « quelle manière ? »."),
        ch('« Keti nge ke tuba Kikongo ? » attend comme réponse :', ['oui ou non', 'un nom de personne', 'un nombre'], 0, "Keti annonce une question fermée : ee ou ve."),
        ch('Où se place le mot interrogatif (nani, wapi, inki) ?', ['À la place de la réponse, souvent en fin de phrase', 'Toujours au début', 'Juste avant le verbe'], 0, "Nge ke zinga wapi ? → Mono ke zinga na Boma : la réponse prend la place de wapi."),
        tr('Mono ___ kwenda na nzo-nkanda.', "Je dois aller à l'école.", ['fwete', 'lenda', 'kaka'], 0, "Fwete = devoir, se met devant le verbe."),
        tr('Nge ___ sadisa mono?', 'Tu peux m’aider ?', ['lenda', 'fwete', 'me'], 0, "Lenda = pouvoir."),
        ch('« Bana ikwa ke longuka na nzo-nkanda yai ? »', ["Combien d'élèves étudient dans cette école ?", 'Quels élèves étudient dans cette école ?', 'Pourquoi les élèves étudient-ils dans cette école ?'], 0, "Ikwa, après le nom : combien.")
      ]
    }),
    lecon('u10-l4', 'Plus tard, je serai…', 'dialogue', [
      m('nsadi', 'nsadi', 'travailleur', 'nom', { autres: ['ouvrier', 'serviteur'], pl: 'bansadi', cl: '1a/2 (Ø/ba-)' }),
      m('kikesa', 'kikesa', 'courage', 'nom', { autres: ['effort', 'zèle'], note: "Na kikesa yonso : de toutes ses forces." }),
      m('kununga', 'kununga', 'réussir', 'verbe', { autres: ['gagner', 'vaincre'], note: "Kununga na nzo-nkanda : réussir à l'école." }),
      m('mpenza', 'mpenza', 'vraiment', 'adverbe', { autres: ['très', 'tout à fait'] }),
      m('kibeni', 'kibeni', 'vraiment', 'adverbe', { autres: ['très', 'réellement'], note: "Mbote kibeni : vraiment bien." })
    ], {
      phrases: [],
      dialogue: {
        contexte: "À Kikwit, à la sortie des cours. Tata Mukoko, l'enseignant de français, discute avec son élève Zola.",
        personnes: { A: 'Tata Mukoko', B: 'Zola' },
        repliques: [
          r('A', 'Zola, nge ke longuka mbote. Na nima, nge ke zola kusala inki?', 'Zola, tu travailles bien. Plus tard, qu’est-ce que tu veux faire ?'),
          r('B', 'Mono ke zola kuvanda munganga, tata Mukoko.', 'Je veux devenir médecin, monsieur Mukoko.'),
          r('A', 'Sambu na inki munganga?', 'Pourquoi médecin ?'),
          r('B', 'Sambu nkaka na mono vandaka na maladi, mpi munganga sadisaka yandi.', 'Parce que ma grand-mère était malade, et un médecin l’a soignée.'),
          r('A', 'Kisalu yai kele mbote mingi. Kansi nge fwete longuka ngolo.', 'C’est un très beau métier. Mais tu dois étudier dur.'),
          r('B', 'Mono ke tanga mikanda konso kilumbu.', 'Je lis mes livres tous les jours.'),
          r('A', 'Mbote! Keti nge lenda sadisa bana ya nkaka na nzo-nkanda?', 'Très bien ! Tu pourrais aider d’autres élèves à l’école ?'),
          r('B', 'Ee, tata. Mono ta sadisa bo na nkokila.', 'Oui, monsieur. Je les aiderai le soir.'),
          r('A', 'Matondo, Zola. Nge ta vanda munganga ya mbote.', 'Merci, Zola. Tu seras une bonne médecin.')
        ]
      },
      exercices: [
        ch('Quel métier Zola veut-elle faire ?', ['Médecin', 'Enseignante', 'Commerçante'], 0, "« Mono ke zola kuvanda munganga. »"),
        ch('Pourquoi ?', ['Un médecin a soigné sa grand-mère.', 'Son père est médecin.', "Elle habite près de l'hôpital."], 0, "« Nkaka na mono vandaka na maladi, mpi munganga sadisaka yandi. »"),
        ch('Quand Zola lit-elle ses livres ?', ['Tous les jours', 'Le dimanche', 'Seulement le soir'], 0, "« Konso kilumbu » : chaque jour."),
        ch("Que lui propose l'enseignant ?", ["D'aider d'autres élèves", "De changer d'école", "D'aller à Kinshasa"], 0, "« Keti nge lenda sadisa bana ya nkaka ? »")
      ]
    })
  ]
};

export const unites2 = [u06, u07, u08, u09, u10];
