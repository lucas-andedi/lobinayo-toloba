import { m, p, ch, tr, r, sc, si, pl, lv, unite, P, T, A, TAB, EX } from './n2-aides.mjs';

// ── U17, Bandundu : Lukombo entre la pirogue de son père et les pièges de son oncle ──
const LUKOMBO = P('Lukombo', 'ado', 'm', 'tshirt', 'ebene', 'ras');
const KIAMVU = P('Tata Kiamvu', 'adulte', 'm', 'tshirt', 'cacao', 'casquette');
const MBUMBA = P('Tata Mbumba', 'adulte', 'm', 'chemise', 'brun', 'courts');
const NSIMBA = P('Mama Nsimba', 'adulte', 'f', 'pagne', 'cannelle', 'foulard');
const MALANDA = P('Tata Malanda', 'adulte', 'm', 'chemise', 'noisette', 'ras');
const KIALA = P('Kiala', 'ado', 'm', 'sport', 'miel', 'courts');

export const u17 = unite({
  id: 'u17',
  titre: 'Chasse, pêche et travail des champs',
  objectif: "Parler de la pêche, de la chasse et du travail de la terre, et raconter une journée de travail au passé, étape par étape.",
  grammaire: ['g-recit'],
  culture: {
    titre: "Une pirogue taillée dans un seul arbre",
    texte:
      "Sur le Kwilu, le Kwango et le Kasaï, la pirogue de pêche est souvent creusée dans un seul tronc d'arbre, à la hache et à l'herminette, puis séchée longtemps avant d'aller sur l'eau. Le pêcheur part le soir, pose ses filets, et revient au petit matin les relever. Le poisson qu'on ne mange pas tout de suite est fumé sur des claies au-dessus d'un feu doux : ainsi, il voyage sans se gâter jusqu'aux marchés de Kikwit et de Kinshasa.\n\n" +
      "Dans les villages, beaucoup d'hommes font les trois métiers selon la saison : la pêche quand les eaux baissent, la chasse au piège dans la forêt, et le défrichage des champs avant les pluies, que les femmes cultivent ensuite à la houe. Le soir, on se retrouve autour du vin de palme, le nsamba, qu'un homme du village est monté récolter au sommet des palmiers."
  }
}, [
  // ═══════════ L1 : la pêche ═══════════
  lv('u17-l1', 'La pêche de nuit', 'vocabulaire', [
    m('kuloba', 'kuloba', 'pêcher', 'verbe', { autres: ['pêcher à la ligne'], note: "Kukwenda kuloba : aller à la pêche.", av: true }),
    m('mulobi', 'mulobi', 'pêcheur', 'nom', { pl: 'balobi', cl: '1/2 (mu-/ba-)', note: "Celui qui pêche, comme muyibi est celui qui vole.", av: true }),
    m('bwatu', 'bwatu', 'pirogue', 'nom', { autres: ['bateau', 'barque'], pl: 'babwatu', cl: '1a/2 (Ø/ba-)', note: "La pirogue, et parfois tout bateau.", av: true }),
    m('nkafi', 'nkafi', 'pagaie', 'nom', { autres: ['rame'], pl: 'bankafi', cl: '1a/2 (Ø/ba-)', av: true }),
    m('file', 'file', 'filet', 'nom', { autres: ['filet de pêche'], pl: 'bafile', cl: '1a/2 (Ø/ba-)', note: "Vient du français « filet » ; c'est ainsi que beaucoup de pêcheurs le disent.", av: true }),
    m('dilobo', 'dilobo', 'hameçon', 'nom', { pl: 'malobo', cl: '5/6 (di-/ma-)', note: "Vient de kuloba, pêcher.", av: true }),
    m('nkoko', 'nkoko', 'ruisseau', 'nom', { autres: ['rivière', 'cours d’eau'], pl: 'bankoko', cl: '1a/2 (Ø/ba-)', note: "Un cours d'eau plus petit que la nzadi.", av: true })
  ], {
    phrases: [
      p('Tata ke kwenda kuloba na mpimpa.', 'Papa va pêcher la nuit.'),
      p('Bwatu yai kele nene.', 'Cette pirogue est grande.'),
      p('Pesa mono nkafi.', 'Donne-moi la pagaie.'),
      p('Mulobi me baka mbisi ya masa mingi.', 'Le pêcheur a pris beaucoup de poissons.'),
      p('Beto me tula file na nzadi.', 'Nous avons posé le filet dans la rivière.', { av: true }),
      p('Dilobo kele na nsinga.', "L'hameçon est au bout de la ligne.", { av: true }),
      p('Nkoko kele fioti, nzadi kele nene.', 'Le ruisseau est petit, le fleuve est grand.'),
      p('Balobi ke vutuka na suka.', 'Les pêcheurs rentrent le matin.'),
      p('Vanda malembe na bwatu.', 'Reste tranquille dans la pirogue.'),
      p('Mono ta loba ti tata mbasi.', 'Demain, je pêcherai avec papa.')
    ],
    scene: sc('fleuve', 'nuit', 'fleuve',
      [KIAMVU('assis', 'droite', null, 'Lukombo, pesa mono nkafi.'), LUKOMBO('porte', 'gauche', 'lampe', 'Beto ta tula file wapi?')],
      ['pirogue', 'lune'],
      "Neuf heures du soir sur la rivière, à Bandundu. Tata Kiamvu éloigne sa pirogue de la rive ; son fils Lukombo, quatorze ans, tient la lampe. Ils vont poser le filet pour la nuit.",
      [
        r('Tata Kiamvu', 'Lukombo, pesa mono nkafi.', 'Lukombo, passe-moi la pagaie.'),
        r('Lukombo', 'Tala yo, tata. Beto ta tula file wapi?', 'La voici, papa. Où est-ce qu’on pose le filet ?'),
        r('Tata Kiamvu', 'Pene-pene ya kisanga. Vanda malembe na bwatu.', "Près de l'île. Reste tranquille dans la pirogue.")
      ]),
    situations: [
      si("Ton père te demande la pagaie de rechange. Tu la lui tends.", ['Tala nkafi, tata.', 'Tala file, tata.', 'Pesa mono nkafi, tata.'], 0, "Tala : tiens, voici. Pesa mono, ce serait lui demander de te la donner."),
      si("Ton petit frère se met debout dans la pirogue, qui tangue.", ['Vanda malembe na bwatu!', 'Telama na bwatu!', 'Dumuka na masa!'], 0, "Vanda malembe : reste assis tranquille. Les deux autres ordres finiraient dans l'eau."),
      si("Au retour, ta mère demande si la pêche a été bonne. Vous avez pris beaucoup de poissons.", ['Beto me baka mbisi ya masa mingi.', 'Beto me baka mbisi ya masa ve.', 'Beto ta kwenda kuloba mbasi.'], 0, "Me baka : on a pris. Avec ve, ce serait une pêche vide."),
      si("Un ami te demande ce que fait ton père la nuit. Il va à la pêche.", ['Yandi ke kwenda kuloba na mpimpa.', 'Yandi ke lala na mpimpa.', 'Yandi ke kwenda na zandu na mpimpa.'], 0, "Kukwenda kuloba : aller pêcher. Le deuxième verbe garde son ku-.")
    ],
    plusLoin: [
      pl('kubenda', 'tirer'),
      pl('nkala', 'crabe'),
      pl('mbisi ya kuyoka', 'poisson fumé ou grillé', { av: true }),
      pl('nsinga ya kuloba', 'ligne de pêche', { av: true })
    ]
  }),

  // ═══════════ L2 : la chasse et les champs ═══════════
  lv('u17-l2', 'Le piège et la houe', 'vocabulaire', [
    m('nkongo', 'nkongo', 'chasseur', 'nom', { pl: 'bankongo', cl: '1a/2 (Ø/ba-)', av: true }),
    m('ntambu', 'ntambu', 'piège', 'nom', { pl: 'bantambu', cl: '1a/2 (Ø/ba-)', note: "Kutula ntambu : poser un piège.", av: true }),
    m('dikonga', 'dikonga', 'lance', 'nom', { autres: ['sagaie'], pl: 'makonga', cl: '5/6 (di-/ma-)', av: true }),
    m('nsengo', 'nsengo', 'houe', 'nom', { pl: 'bansengo', cl: '1a/2 (Ø/ba-)', note: "L'outil de tous les champs du pays : une lame de fer au bout d'un manche court.", av: true }),
    m('kulemba', 'kulemba', 'être fatigué', 'verbe', { autres: ['se fatiguer', 'fatigue'], note: "Mono me lemba : je suis fatigué." }),
    m('nsamba', 'nsamba', 'vin de palme', 'nom', { note: "La sève du palmier, qu'on récolte en haut de l'arbre. Douce le matin, elle devient forte en fermentant." }),
    m('dibulu', 'dibulu', 'trou', 'nom', { autres: ['fosse'], pl: 'mabulu', cl: '5/6 (di-/ma-)', av: true }),
    m('kutima', 'kutima', 'creuser', 'verbe', { av: true })
  ], {
    phrases: [
      p('Nkongo ke kwenda na mfinda ti bambwa.', 'Le chasseur va en forêt avec ses chiens.'),
      p('Tata Mbumba ke tula ntambu na mfinda.', 'Tata Mbumba pose des pièges dans la forêt.', { av: true }),
      p('Dikonga yai kele ya ntama.', 'Cette lance est ancienne.'),
      p('Mama ke sala kilanga ti nsengo.', 'Maman travaille le champ à la houe.'),
      p('Tima dibulu sambu na nti.', "Creuse un trou pour l'arbre."),
      p('Mono me lemba mingi bubu.', "Je suis très fatigué aujourd'hui."),
      p('Tata ke nwa nsamba na nkokila.', 'Papa boit du vin de palme le soir.'),
      p('Mbisi me kota na ntambu.', 'Une bête est prise au piège.', { av: true }),
      p('Nsengo kele na nima ya nzo.', 'La houe est derrière la maison.'),
      p('Bantu ya bwala ke sala ngolo.', 'Les gens du village travaillent dur.')
    ],
    scene: sc('champ', 'matin', 'savane',
      [MBUMBA('parle', 'droite', null, 'Lukombo, kwisa!'), NSIMBA('montre', 'gauche', null, 'Ntete, sadisa mono!'), LUKOMBO('ecoute', 'gauche')],
      ['arbre'],
      "Le lendemain, sept heures, au champ de la famille. Mama Nsimba défriche une nouvelle parcelle à la houe. Tata Mbumba, l'oncle chasseur, arrive avec sa lance et voudrait emmener Lukombo voir ses pièges.",
      [
        r('Tata Mbumba', 'Lukombo, kwisa! Beto ta tala bantambu na mfinda.', 'Lukombo, viens ! On va voir les pièges dans la forêt.'),
        r('Mama Nsimba', 'Ve! Ntete, sadisa mono ti nsengo.', "Non ! D'abord, aide-moi avec la houe."),
        r('Lukombo', 'Mono ta sadisa nge, mama. Na nima, mono ta kwenda.', "Je t'aide, maman. Après, j'irai."),
        r('Tata Mbumba', 'Mbote. Beto ta kwenda na midi.', 'Bon. On ira à midi.')
      ]),
    situations: [
      si("Après une journée au champ, ton cousin te propose un match de foot. Tu n'en peux plus.", ['Mono me lemba mingi.', 'Mono ke wa nzala.', 'Mono me nunga.'], 0, "Me lemba : je suis fatigué. Me nunga voudrait dire « j'ai gagné »."),
      si("Ton oncle cherche sa houe. Elle est derrière la maison.", ['Nsengo kele na nima ya nzo.', 'Dikonga kele na nima ya nzo.', 'Nsengo kele na kilanga.'], 0, "Nsengo : la houe. Dikonga, c'est la lance du chasseur."),
      si("Ton grand-père te demande de creuser un trou pour planter un manguier. Tu acceptes.", ['Ee, mono ta tima dibulu.', 'Ee, mono ta tula dibulu.', 'Ve, mono ta tima ve.'], 0, "Tima : creuser. On ne « pose » pas un trou !"),
      si("Au village, un oncle t'offre du vin de palme. Tu as quinze ans et tu refuses poliment.", ['Matondo, tata, kansi mono ke nwa nsamba ve.', 'Pesa mono nsamba mingi, tata!', 'Nsamba kele mbote, tata.'], 0, "Matondo d'abord, puis kansi (mais) et la négation à la fin : c'est un refus poli.")
    ],
    plusLoin: [
      pl('buta', 'fusil', { av: true }),
      pl('mfumu ya bwala', 'le chef du village'),
      pl('mbwa ya nkongo', 'chien de chasse', { av: true }),
      pl('kukanga ntambu', 'tendre un piège', { av: true })
    ]
  }),

  // ═══════════ L3 : grammaire, raconter sa journée ═══════════
  lv('u17-l3', "D'abord, ensuite, à la fin", 'grammaire', [
    m('kumanisa', 'kumanisa', 'terminer', 'verbe', { autres: ['finir', 'achever'], note: "Vient de kumana, finir, avec -isa : faire finir, mener à bout. Manisa kisalu na nge : termine ton travail." }),
    m('na-nima', 'na nima', 'ensuite', 'expression', { autres: ['après', 'puis', 'plus tard'], note: "Mot à mot « derrière » : ce qui vient derrière dans le temps. Na nima ya madia : après le repas." }),
    m('na-nsuka', 'na nsuka', 'à la fin', 'expression', { autres: ['enfin', 'finalement'], note: "Mot à mot « à la fin ». Pour clore un récit." })
  ], {
    fiche: 'g-recit',
    phrases: [
      p('Ntete, beto tulaka file na nzadi.', "D'abord, nous avons posé le filet dans la rivière.", { av: true }),
      p('Na nima, beto vutukaka na nzo.', 'Ensuite, nous sommes rentrés à la maison.'),
      p('Mono vandaka kuloba ntangu mvula yantikaka.', 'Je pêchais quand la pluie a commencé.', { av: true }),
      p('Na nsuka, tata manisaka kisalu.', 'À la fin, papa a terminé le travail.'),
      p('Mazono mono lembaka mingi.', "Hier, j'étais très fatigué."),
      p('Beto bakaka mbisi ya masa ve.', "Nous n'avons pas pris de poisson."),
      p('Ebuna mama lambaka mbisi ya masa.', 'Alors maman a cuisiné le poisson.'),
      p('Yandi vandaka kusala na kilanga.', 'Elle travaillait au champ.')
    ],
    exercices: [
      tr('Mazono mono ___ mingi.', "Hier, j'étais très fatigué.", ['lembaka', 'ke lemba', 'ta lemba'], 0, "Mazono, hier : on raconte avec -aka au bout du verbe."),
      ch("Quel mot ouvre un récit, « d'abord » ?", ['ntete', 'na nsuka', 'ebuna'], 0, "Ntete : d'abord, en premier. Na nsuka ferme le récit."),
      ch('Dans quel ordre viennent ces mots dans un récit ?', ['ntete, na nima, na nsuka', 'na nima, ntete, na nsuka', 'na nsuka, na nima, ntete'], 0, "D'abord (ntete), ensuite (na nima), à la fin (na nsuka)."),
      tr('Mono vandaka ___ ntangu mvula yantikaka.', 'Je pêchais quand la pluie a commencé.', ['kuloba', 'lobaka', 'ke loba'], 0, "Vandaka + verbe en ku- : j'étais en train de… Ici, vandaka kuloba, j'étais en train de pêcher."),
      tr('Beto bakaka mbisi ya masa ___.', "Nous n'avons pas pris de poisson.", ['ve', 'mpi', 'kaka'], 0, "Même au passé, la négation se met à la fin."),
      ch('« Tata manisaka kisalu » veut dire…', ['Papa a terminé le travail.', 'Papa commence le travail.', 'Papa terminera le travail.'], 0, "Manisa : terminer. -aka : c'est fait, on le raconte."),
      ch('Quelle différence entre « mono me lemba » et « mono lembaka » ?', ['Je suis fatigué (maintenant) / j’étais fatigué (dans le récit)', 'Aucune différence', 'Je serai fatigué / je suis fatigué'], 0, "Me : le résultat, là, maintenant. -aka : un fait passé qu'on raconte.")
    ],
    scene: sc('salle-de-classe', 'matin', 'fleuve',
      [LUKOMBO('parle', 'droite', 'cahier', 'Ntete, beto tulaka file.'), MALANDA('ecoute', 'gauche', null, 'Mbote kibeni!')],
      ['tableau-noir'],
      "Lundi, en classe, Tata Malanda a demandé à chacun de raconter son week-end par écrit, en kikongo. Lukombo se lève, son cahier à la main.",
      [
        r('Tata Malanda', 'Lukombo, tanga mukanda na nge.', 'Lukombo, lis ton texte.'),
        r('Lukombo', 'Ntete, beto tulaka file na nzadi. Na nima, beto vutukaka na nzo.', "D'abord, nous avons posé le filet dans la rivière. Ensuite, nous sommes rentrés à la maison."),
        r('Lukombo', 'Na nsuka, tata manisaka kisalu na suka.', 'À la fin, papa a terminé le travail au petit matin.'),
        r('Tata Malanda', 'Mbote kibeni! Nge sonikaka mbote.', 'Très bien ! Tu as bien écrit.')
      ]),
    situations: [
      si("Ton ami te demande ce que tu as fait hier. D'abord, tu es allé au champ.", ['Ntete, mono kwendaka na kilanga.', 'Na nsuka, mono kwendaka na kilanga.', 'Ntete, mono ta kwenda na kilanga.'], 0, "Ntete ouvre le récit, et -aka le met au passé. Ta parlerait de demain."),
      si("Tu racontes que tu dormais quand ton père est rentré.", ['Mono vandaka kulala ntangu tata vutukaka.', 'Mono ta lala ntangu tata ta vutuka.', 'Tata vandaka kulala ntangu mono vutukaka.'], 0, "Vandaka kulala : j'étais en train de dormir. La troisième phrase dit le contraire : c'est papa qui dormait."),
      si("Tu termines ton récit : à la fin, vous avez mangé le poisson.", ['Na nsuka, beto diaka mbisi ya masa.', 'Ntete, beto diaka mbisi ya masa.', 'Na nsuka, beto ta dia mbisi ya masa.'], 0, "Na nsuka ferme le récit ; diaka le garde au passé.")
    ]
  }),

  // ═══════════ L4 : dialogue, le sanglier ═══════════
  lv('u17-l4', 'Le sanglier en colère', 'dialogue', [
    m('ngulubu', 'ngulubu', 'sanglier', 'nom', { autres: ['phacochère', 'potamochère'], pl: 'bangulubu', cl: '1a/2 (Ø/ba-)', note: "Le cochon de la forêt (ngulu, c'est le cochon de la parcelle).", av: true }),
    m('kuzaula', 'kuzaula', 'courir', 'verbe', { autres: ['se sauver en courant'], av: true })
  ], {
    phrases: [],
    dialogue: {
      contexte: "Le soir, au terrain de foot, Kiala veut savoir comment s'est passée la journée de chasse de Lukombo avec son oncle.",
      personnes: { A: 'Kiala', B: 'Lukombo' },
      repliques: [
        r('A', 'Lukombo, nge kwendaka na mfinda ti tata Mbumba?', "Lukombo, tu es allé dans la forêt avec Tata Mbumba ?"),
        r('B', 'Ee! Ntete, beto talaka bantambu.', "Oui ! D'abord, on a vérifié les pièges."),
        r('A', 'Beno bakaka mbisi?', 'Vous avez attrapé une bête ?'),
        r('B', 'Ve. Bantambu yonso vandaka mpamba.', 'Non. Tous les pièges étaient vides.', { av: true }),
        r('B', 'Na nima, beto monaka ngulubu mosi ya nene!', 'Ensuite, on a vu un gros sanglier !'),
        r('A', 'Ngulubu? Beno simbaka yo?', "Un sanglier ? Vous l'avez attrapé ?"),
        r('B', 'Ve! Yo zaulaka nswalu kibeni. Beto mpi zaulaka!', 'Non ! Il a couru vraiment vite. Et nous aussi, on a couru !', { av: true }),
        r('A', 'Sambu na inki beno zaulaka?', 'Pourquoi vous avez couru ?'),
        r('B', 'Sambu yo vandaka ti makasi mingi!', 'Parce qu’il était très en colère !'),
        r('A', 'Ebuna?', 'Et alors ?'),
        r('B', 'Na nsuka, beto vutukaka na nzo ti nkuni kaka. Kansi mono me lemba mingi!', 'À la fin, on est rentrés avec seulement du bois. Mais je suis mort de fatigue !')
      ]
    },
    exercices: [
      ch("Qu'ont-ils fait d'abord ?", ['Ils ont vérifié les pièges.', 'Ils ont vu un sanglier.', 'Ils ont ramassé du bois.'], 0, "« Ntete, beto talaka bantambu. »"),
      ch("Qu'y avait-il dans les pièges ?", ['Rien', 'Un sanglier', 'Un singe'], 0, "« Bantambu yonso vandaka mpamba » : tous les pièges étaient vides."),
      ch('Pourquoi ont-ils couru ?', ['Le sanglier était très en colère.', 'Il pleuvait.', 'Ils étaient en retard.'], 0, "« Yo vandaka ti makasi mingi. »"),
      ch('Avec quoi sont-ils rentrés ?', ['Seulement du bois', 'Un sanglier', 'Du poisson'], 0, "« Beto vutukaka na nzo ti nkuni kaka. »")
    ],
    scene: sc('terrain-foot', 'soir', 'fleuve',
      [LUKOMBO('parle', 'droite', null, 'Beto monaka ngulubu mosi!'), KIALA('rit', 'gauche', 'ballon', 'Beno simbaka yo?')],
      ['ballon'],
      "Six heures du soir, au terrain de terre derrière l'école. Le match est fini ; Lukombo s'est assis sur un des buts en bois, et Kiala, ballon sous le bras, veut tout savoir."),
    situations: [
      si("Ton ami te demande pourquoi tu cours si vite. Un chien te poursuit.", ['Mbwa ke landa mono!', 'Mono ke landa mbwa!', 'Mbwa me lala.'], 0, "Mbwa ke landa mono : le chien me suit. Dans la deuxième phrase, c'est toi qui suis le chien."),
      si("Tu racontes à ta mère qu'à la fin, vous êtes rentrés avec seulement du bois.", ['Na nsuka, beto vutukaka ti nkuni kaka.', 'Ntete, beto vutukaka ti nkuni kaka.', 'Na nsuka, beto ta vutuka ti nkuni.'], 0, "Na nsuka pour la fin du récit, et le passé en -aka."),
      si("Ton ami veut savoir si vous avez attrapé le sanglier. Non, il s'est enfui.", ['Ve, yo tinaka.', 'Ee, beto simbaka yo.', 'Ve, yo vandaka na ntambu.'], 0, "Tinaka : il s'est enfui. Kutina, fuir, tu l'as appris avec le voleur du marché de Boma.")
    ]
  })
], {
  images: { mulobi: 'pecheur', bwatu: 'pirogue' },
  noms: ['lukombo', 'kiamvu'],
  fiche: {
    id: 'g-recit',
    titre: 'Raconter une journée : le passé et les mots qui enchaînent',
    resume: "Le récit se fait au passé en -aka ; vandaka + ku- dit ce qu'on était en train de faire ; ntete, ebuna, na nima et na nsuka mettent les étapes en ordre.",
    blocs: [
      T("Tu connais déjà le passé en -aka : mono kwendaka, je suis allé. Pour raconter toute une journée, il te manque seulement de quoi ranger les étapes. Le kikongo ya leta fait comme le français : un mot pour commencer, des mots pour enchaîner, un mot pour finir."),
      TAB(['Kikongo ya leta', 'Français', 'Exemple'], [
        ['ntete', "d'abord", 'Ntete, beto tulaka file.'],
        ['ebuna', 'alors, puis', 'Ebuna mama lambaka mbisi ya masa.'],
        ['na nima', 'ensuite, après', 'Na nima, beto vutukaka na nzo.'],
        ['ntangu…', 'quand…', 'Ntangu mvula yantikaka…'],
        ['na nsuka', 'à la fin, finalement', 'Na nsuka, tata manisaka kisalu.']
      ]),
      T("Pour dire ce qui était EN TRAIN de se passer quand une autre chose est arrivée, prends vandaka (le passé de kuvanda, être) suivi du verbe avec son ku- : mono vandaka kuloba, j'étais en train de pêcher. Puis l'événement, au passé simple en -aka : ntangu mvula yantikaka, quand la pluie a commencé."),
      T("Comme toujours, la négation va à la fin : beto bakaka mbisi ya masa ve, nous n'avons pas pris de poisson. Et n'oublie pas la différence avec me : mono me lemba dit que tu es fatigué maintenant ; mono lembaka raconte que tu l'étais ce jour-là."),
      EX(
        ['Ntete, beto tulaka file na nzadi.', "D'abord, nous avons posé le filet dans la rivière.", true],
        ['Mono vandaka kuloba ntangu mvula yantikaka.', 'Je pêchais quand la pluie a commencé.', true],
        ['Na nima, beto vutukaka na nzo.', 'Ensuite, nous sommes rentrés à la maison.'],
        ['Na nsuka, tata manisaka kisalu.', 'À la fin, papa a terminé le travail.']
      ),
      A("Pour montrer qu'une action a duré longtemps, les conteurs répètent souvent le verbe : beto tambulaka, tambulaka, tambulaka… nous avons marché, marché, marché. Essaie dans tes récits : c'est vivant, et tout le monde comprend.")
    ]
  }
});
