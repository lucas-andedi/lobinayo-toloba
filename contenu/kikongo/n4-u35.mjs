import { m, p, ch, tr, r, sc, si, pl, lv, unite, P, T, A, TAB, EX } from './n2-aides.mjs';

// ── U35, Kinshasa (Matete) : Mama Kiyedi, Tata Mukuna, la musique et la vitre cassée ──
const KIYEDI = P('Mama Kiyedi', 'adulte', 'f', 'pagne', 'brun', 'foulard');
const MUKUNA = P('Tata Mukuna', 'adulte', 'm', 'chemise', 'ebene', 'ras');
const MUKUNA_M = P('Tata Mukuna', 'adulte', 'm', 'boubou', 'ebene', 'ras');
const NSASI = P('Nsasi', 'enfant', 'm', 'tshirt', 'cacao', 'ras');

export const u35 = unite({
  id: 'u35',
  titre: 'Bien vivre entre voisins',
  objectif: "Parler de ses voisins, aider et partager, se plaindre poliment du bruit, régler un conflit, s'excuser, être honnête et tenir sa parole ; dire « personne » et « rien ».",
  grammaire: ['g-personne-rien'],
  culture: {
    titre: 'À Matete, le voisin est le premier parent',
    texte:
      "À Kinshasa, on dit volontiers que le voisin est le premier parent : c'est lui qu'on appelle la nuit quand un enfant a de la fièvre, lui qui garde la clé quand on voyage, lui qui prête une chaise pour une veillée. Dans les parcelles de Matete, plusieurs familles partagent souvent la même cour, le même robinet, parfois la même cuisine dehors. On se rend des services sans compter, et une assiette de fumbwa passe d'une maison à l'autre les jours de fête.\n\n" +
      "Vivre si près a aussi ses tensions : la musique trop forte du samedi soir, l'eau qui coule chez l'autre, les enfants qui jouent au ballon contre les murs. La règle, c'est d'aller parler d'abord, calmement, avant que l'affaire ne remonte au chef de quartier. Et celui qui a causé un dégât le reconnaît et répare : chez nous, la parole donnée vaut un papier signé."
  }
}, [
  // ═══════════ L1 : le voisin d'à côté ═══════════
  lv('u35-l1', "La voisine d'à côté", 'vocabulaire', [
    m('finangani', 'finangani', 'voisin', 'nom', { autres: ['voisine', 'prochain'], pl: 'bafinangani', cl: '1a/2 (Ø/ba-)', note: "Celui qui vit à côté, et plus largement le prochain, l'autre. On dit aussi muntu ya pene-pene.", av: true }),
    m('pembeni', 'pembeni', 'à côté', 'adverbe', { autres: ['tout près'], note: "Pembeni ya nzo : à côté de la maison. Même idée que pene-pene." }),
    m('kukabila', 'kukabila', 'partager avec', 'verbe', { autres: ['donner une part à'], note: "Kukabula (partager) avec -ila : partager POUR quelqu'un. Kabila finangani madia : donne une part de nourriture au voisin." }),
    m('kusadisana', 'kusadisana', "s'entraider", 'verbe', { autres: ["s'aider les uns les autres"], note: "Kusadisa avec -ana.", av: true }),
    m('ntima-ya-mbote', 'ntima ya mbote', 'générosité', 'expression', { autres: ['bon cœur'], note: "Muntu ya ntima ya mbote : quelqu'un de généreux, qui a bon cœur.", av: true }),
    m('kutanina', 'kutanina', 'garder', 'verbe', { autres: ['protéger', 'surveiller'], note: "Tanina nzo na mono : garde ma maison, veille sur elle." })
  ], {
    phrases: [
      p('Mama Kiyedi kele finangani na beto.', 'Mama Kiyedi est notre voisine.', { av: true }),
      p('Yandi ke zinga pembeni ya nzo na beto.', 'Elle habite à côté de chez nous.'),
      p('Bafinangani fwete sadisana.', "Les voisins doivent s'entraider.", { av: true }),
      p('Mama ke kabila finangani madia.', 'Maman partage la nourriture avec la voisine.'),
      p('Tata Mukuna kele ti ntima ya mbote.', 'Tata Mukuna a bon cœur.', { av: true }),
      p('Tanina nzo na mono, mono ke kwenda.', 'Garde ma maison, je pars en voyage.'),
      p('Beto ke sadisana na lupangu.', "Dans la parcelle, on s'entraide.", { av: true }),
      p('Kabila yandi ndambu ya mwamba.', 'Donne-lui une part de moambe.'),
      p('Finangani ya mbote kele mpangi.', 'Un bon voisin est un frère.', { av: true }),
      p('Bafinangani yonso kwisaka sambu na kusadisa.', 'Tous les voisins sont venus aider.', { av: true })
    ],
    scene: sc('parcelle', 'midi', 'immeubles',
      [KIYEDI('porte', 'droite', 'assiette', 'Kabila Tata Mukuna madia.'), NSASI('ecoute', 'gauche')],
      ['assiette', 'marmite'],
      "Dimanche midi, dans une parcelle de Matete où vivent trois familles. Mama Kiyedi a cuisiné du fumbwa pour tout le monde. Elle remplit une assiette et la tend à son fils Nsasi, neuf ans, en désignant la porte du voisin.",
      [
        r('Mama Kiyedi', 'Nsasi, kabila Tata Mukuna madia.', 'Nsasi, porte à manger à Tata Mukuna.'),
        r('Nsasi', 'Sambu na inki, mama?', 'Pourquoi, maman ?'),
        r('Mama Kiyedi', 'Yandi kele finangani na beto. Bafinangani fwete sadisana.', "C'est notre voisin. Les voisins doivent s'entraider.", { av: true })
      ]),
    situations: [
      si("Tu pars une semaine au village. Tu demandes à ta voisine de surveiller ta maison.", ['Mama, tanina nzo na mono.', 'Mama, kabila nzo na mono.', 'Mama, bebisa nzo na mono.'], 0, "Kutanina : garder, protéger."),
      si("Ta mère a trop de mangues. Elle veut en donner une partie aux voisins.", ['Beto kabila bafinangani bamanga.', 'Beto teka bafinangani bamanga.', 'Beto sweka bamanga.'], 0, "Kukabila : partager avec, donner une part. Vendre ou cacher, ce n'est pas partager !", { av: true }),
      si("Ton ami demande où habite ton oncle. Il habite juste à côté de l'école.", ['Yandi ke zinga pembeni ya nzo-nkanda.', 'Yandi ke zinga ntama ya nzo-nkanda.', 'Yandi ke zinga na nzo-nkanda.'], 0, "Pembeni ya : à côté de. Ntama ya : loin de."),
      si("Ta grand-mère parle d'un voisin qui aide tout le monde sans rien demander.", ['Yandi kele ti ntima ya mbote.', 'Yandi kele ti nganzi.', 'Yandi kele mfumu ya kisalu.'], 0, "Ntima ya mbote : le bon cœur, la générosité.", { av: true })
    ],
    plusLoin: [
      pl('muntu ya pene-pene', 'le voisin, celui qui vit tout près'),
      pl('kukabula', 'partager, diviser (déjà vu)'),
      pl('mfumu ya kartie', 'le chef de quartier (déjà vu)'),
      pl('kintwadi', 'ensemble, la solidarité (déjà vu)'),
      pl('robine', 'le robinet', { av: true })
    ]
  }),

  // ═══════════ L2 : le bruit et la parole donnée ═══════════
  lv('u35-l2', 'La parole donnée', 'vocabulaire', [
    m('kusala-makelele', 'kusala makelele', 'faire du bruit', 'expression', { note: "Kusala makelele ya ngolo : faire beaucoup de bruit." }),
    m('fenetre', 'fenetre', 'fenêtre', 'nom', { pl: 'bafenetre', cl: '1a/2 (Ø/ba-)', note: "Du français. On entend aussi lininisa, venu du lingala.", av: true }),
    m('nsilulu', 'nsilulu', 'promesse', 'nom', { pl: 'bansilulu', cl: '1a/2 (Ø/ba-)', note: "Kupesa nsilulu : promettre. Kukokisa nsilulu : tenir sa promesse." }),
    m('kulaka', 'kulaka', 'promettre', 'verbe', { note: "Mono lakaka nge : je te l'ai promis." }),
    m('lunungu', 'lunungu', 'honnêteté', 'nom', { autres: ['droiture', 'justice'], note: "Muntu ya lunungu : quelqu'un de droit, d'honnête. Pour « casser », on reprend kubuka (déjà vu pour cueillir, c'est-à-dire casser la tige) : bale me buka fenetre." })
  ], {
    phrases: [
      p('Tata Mukuna ke sala makelele na mpimpa.', 'Tata Mukuna fait du bruit la nuit.'),
      p('Miziki na yandi kele ya ngolo mingi.', 'Sa musique est très forte.', { av: true }),
      p('Bale ya Nsasi me buka fenetre.', 'Le ballon de Nsasi a cassé la fenêtre.', { av: true }),
      p('Nsasi me tuba kieleka.', 'Nsasi a dit la vérité.'),
      p('Yandi kele mwana ya lunungu.', "C'est un enfant honnête."),
      p('Mama lakaka nde yandi ta futa fenetre.', 'Maman a promis de payer la fenêtre.', { av: true }),
      p('Kokisa nsilulu na nge.', 'Tiens ta promesse.'),
      p('Mono ke pesa nge nsilulu.', 'Je te le promets.'),
      p('Sala makelele ve, bana ke lala.', 'Ne fais pas de bruit, les enfants dorment.'),
      p('Lunungu ke tunga kiyenge.', "L'honnêteté construit la paix.", { av: true })
    ],
    scene: sc('parcelle', 'soir', 'immeubles',
      [MUKUNA('montre', 'droite', 'ballon', 'Nani bukaka fenetre?'), NSASI('parle', 'gauche', null, 'Mono, tata.'), KIYEDI('ecoute', 'gauche')],
      ['fenetre', 'ballon'],
      "Samedi, six heures du soir. Un bruit de verre brisé, puis le silence dans toute la cour. Tata Mukuna sort de chez lui, le ballon de Nsasi à la main ; sa fenêtre a un grand trou en étoile.",
      [
        r('Tata Mukuna', 'Nani bukaka fenetre na mono?', 'Qui a cassé ma fenêtre ?', { av: true }),
        r('Nsasi', 'Mono, tata. Mono ke lomba nge nlemvo.', 'C’est moi, monsieur. Je te demande pardon.'),
        r('Mama Kiyedi', 'Mono ke pesa nge nsilulu: beto ta futa yo.', 'Je te le promets : nous allons la payer.', { av: true })
      ]),
    situations: [
      si("Il est onze heures du soir. La radio de ton voisin te tient éveillé. Tu vas le voir poliment.", ['Tata, pardo, sala makelele ve, bana ke lala.', 'Tata, sala makelele mingi!', 'Tata, mono ke kabila nge madia.'], 0, "Kusala makelele : faire du bruit. Pardo rend la demande polie."),
      si("Ton petit frère promet de ranger sa chambre, comme la semaine dernière, sans le faire. Tu le lui rappelles.", ['Kokisa nsilulu na nge!', 'Pesa mono nsilulu diaka!', 'Buka nsilulu!'], 0, "Kukokisa nsilulu : tenir sa promesse."),
      si("Ton ami a trouvé un billet de dix mille par terre et le rend au vendeur. Tu le félicites.", ['Nge kele muntu ya lunungu!', 'Nge kele muntu ya makelele!', 'Nge me buka yo!'], 0, "Lunungu : l'honnêteté, la droiture."),
      si("Ton ballon a cassé la vitre du voisin. Il demande qui l'a fait. Tu es honnête.", ['Mono, tata. Mono ke lomba nge nlemvo.', 'Mono ke zaba ve, tata.', 'Nsasi bukaka yo, tata.'], 0, "Reconnaître et demander pardon. Les deux autres réponses mentent.", { av: true })
    ],
    plusLoin: [
      pl('kupesa nsilulu', 'promettre'),
      pl('kukokisa nsilulu', 'tenir sa promesse'),
      pl('muntu ya lunungu', 'une personne honnête, droite'),
      pl('lininisa', 'la fenêtre (mot du lingala)', { av: true }),
      pl('kuvutula', 'rendre, rembourser (déjà vu)')
    ]
  }),

  // ═══════════ L3 : grammaire, personne, rien ═══════════
  lv('u35-l3', 'Personne, rien', 'grammaire', [
    m('ata-muntu-mosi-ve', 'ata muntu mosi … ve', 'personne', 'expression', { autres: ['aucune personne', 'pas un seul'], note: "Ata muntu mosi ve kwisaka : personne n'est venu. Le ve se met à la fin." }),
    m('ata-kima-mosi-ve', 'ata kima mosi … ve', 'rien', 'expression', { autres: ['aucune chose', 'rien du tout'], note: "Mono me yiba ata kima mosi ve : je n'ai rien volé." })
  ], {
    fiche: 'g-personne-rien',
    phrases: [
      p('Ata muntu mosi ve waka makelele.', "Personne n'a entendu le bruit.", { av: true }),
      p('Mono me yiba ata kima mosi ve.', "Je n'ai rien volé."),
      p('Ata muntu mosi ve kele na nzo.', "Il n'y a personne à la maison."),
      p('Yandi tubaka ata kima mosi ve.', "Il n'a rien dit."),
      p('Konso muntu fwete zitisa finangani.', 'Chacun doit respecter son voisin.', { av: true }),
      p('Konso kima kele na kisika na yo.', 'Chaque chose a sa place.', { av: true }),
      p('Beto ke kabila ata fioti ve?', "On ne partage même pas un peu ?", { av: true }),
      p('Mono me mona ata muntu mosi ve.', "Je n'ai vu personne.")
    ],
    exercices: [
      tr('Ata muntu mosi ___ kele na nzo.', "Il n'y a personne à la maison.", ['ve', 'mingi', 'kaka'], 0, "Ata muntu mosi… ve : personne. Le ve ferme toujours la phrase."),
      ch('Comment dis-tu « je n’ai rien volé » ?', ['Mono me yiba ata kima mosi ve.', 'Mono me yiba konso kima.', 'Mono me yiba kima mosi.'], 0, "Ata kima mosi… ve : rien. Konso kima, c'est chaque chose !"),
      ch('« Ata muntu mosi ve waka makelele » veut dire…', ["Personne n'a entendu le bruit.", 'Une personne a entendu le bruit.', 'Tout le monde a entendu le bruit.'], 0, "Ata… ve : pas même un. Ata muntu mosi ve : personne.", { av: true }),
      tr('___ muntu fwete zitisa finangani.', 'Chacun doit respecter son voisin.', ['Konso', 'Ata', 'Yonso'], 0, "Konso devant le nom : chaque. Konso muntu : chacun.", { av: true }),
      ch('Où se met ata muntu mosi quand c’est le complément ?', ['Après le verbe : mono me mona ata muntu mosi ve.', 'Avant mono : ata muntu mosi mono me mona ve.', 'Tout au début, sans ve.'], 0, "Comme tout complément, après le verbe. Et ve à la fin."),
      tr('Yandi tubaka ata ___ mosi ve.', "Il n'a rien dit.", ['kima', 'muntu', 'fioti'], 0, "Rien : ata kima mosi ve. Personne : ata muntu mosi ve."),
      ch('Quelle phrase veut dire « je n’ai vu personne » ?', ['Mono me mona ata muntu mosi ve.', 'Ata kima mosi ve me mona mono.', 'Mono me mona muntu mosi.'], 0, "Ata muntu mosi… ve, avec le verbe kumona.")
    ],
    scene: sc('rue', 'nuit', 'immeubles',
      [MUKUNA('parle', 'droite', null, 'Nge me mona muntu?'), KIYEDI('parle', 'gauche', null, 'Ata muntu mosi ve.')],
      ['lampe'],
      "Mardi, minuit. Un bruit a réveillé Tata Mukuna : quelqu'un a secoué le portail de la parcelle. Il sort avec une lampe ; Mama Kiyedi, réveillée elle aussi, est déjà dans la rue.",
      [
        r('Tata Mukuna', 'Mama Kiyedi, nge me mona muntu?', 'Mama Kiyedi, tu as vu quelqu’un ?'),
        r('Mama Kiyedi', 'Ve. Ata muntu mosi ve.', 'Non. Personne.'),
        r('Tata Mukuna', 'Mpi bo me yiba kima?', 'Et ils ont volé quelque chose ?'),
        r('Mama Kiyedi', 'Ata kima mosi ve. Beto ta tanina lupangu kintwadi.', 'Rien du tout. On gardera la parcelle ensemble.', { av: true })
      ]),
    situations: [
      si("Le chef de quartier demande si quelqu'un a vu le voleur. Tu n'as vu personne.", ['Mono me mona ata muntu mosi ve.', 'Mono me mona bantu yonso.', 'Mono me mona muyibi.'], 0, "Ata muntu mosi… ve : personne."),
      si("Ta mère accuse ton frère d'avoir mangé le gâteau. Il jure qu'il n'a rien touché.", ['Mama, mono me dia ata kima mosi ve!', 'Mama, mono me dia gato yonso!', 'Mama, konso muntu me dia.'], 0, "Ata kima mosi… ve : rien.", { av: true }),
      si("Tu frappes chez ton ami. Sa petite sœur ouvre : il n'y a personne d'autre.", ['Ata muntu mosi ve kele na nzo.', 'Bantu yonso kele na nzo.', 'Konso muntu kele na nzo.'], 0, "Ata muntu mosi… ve : il n'y a personne.")
    ]
  }),

  // ═══════════ L4 : dialogue, la vitre réparée ═══════════
  lv('u35-l4', 'La vitre réparée', 'dialogue', [
    m('kufunda', 'kufunda', 'accuser', 'verbe', { autres: ['porter plainte contre'], note: "Kufunda muntu na mfumu ya kartie : porter l'affaire devant le chef de quartier.", av: true })
  ], {
    phrases: [],
    dialogue: {
      contexte: "Une semaine plus tard. Le vitrier est passé, la fenêtre est neuve. Mama Kiyedi frappe chez Tata Mukuna avec Nsasi et une enveloppe.",
      personnes: { A: 'Mama Kiyedi', B: 'Tata Mukuna' },
      repliques: [
        r('A', 'Mbote, tata. Tala, fenetre kele mpa.', 'Bonjour, monsieur. Regarde, la fenêtre est neuve.', { av: true }),
        r('B', 'Ee, mono me mona. Matondo mingi.', "Oui, j'ai vu. Merci beaucoup."),
        r('A', 'Mono lakaka nge. Mbongo yai kele ya fenetre.', "Je te l'avais promis. Cet argent, c'est pour la fenêtre."),
        r('B', 'Mama, nge kele muntu ya lunungu. Mono funda nge ve.', "Madame, tu es quelqu'un d'honnête. Je ne t'ai pas accusée.", { av: true }),
        r('A', 'Kansi nsilulu kele nsilulu. Nsasi, tuba!', 'Mais une promesse est une promesse. Nsasi, parle !'),
        r('B', 'Nsasi, nge ke zola kutuba inki?', 'Nsasi, que veux-tu dire ?'),
        r('A', 'Yandi ke zola kulomba nge nlemvo diaka.', 'Il veut te demander pardon encore une fois.', { av: true }),
        r('B', 'Mono me lemvukila yandi. Mpi mono, mono ke lomba beno nlemvo sambu na makelele ya mpimpa.', "Je lui ai pardonné. Et moi, je vous demande pardon pour le bruit de la nuit.", { av: true }),
        r('A', 'Mbote! Bafinangani fwete wakana.', 'Très bien ! Les voisins doivent s’entendre.'),
        r('B', 'Kieleka. Ebuna, na lumingu, beto dia kintwadi?', "C'est vrai. Alors, dimanche, on mange ensemble ?", { av: true })
      ]
    },
    exercices: [
      ch("Qu'est-ce que Mama Kiyedi apporte ?", ["L'argent de la fenêtre", 'Un ballon neuf', 'Une assiette de fumbwa'], 0, "« Mbongo yai kele ya fenetre. »"),
      ch('Pourquoi paie-t-elle, alors que le voisin ne l’a pas accusée ?', ["Parce qu'elle l'avait promis", 'Parce que le chef de quartier l’exige', 'Parce que Nsasi a menti'], 0, "« Mono lakaka nge… nsilulu kele nsilulu. »"),
      ch('De quoi Tata Mukuna demande-t-il pardon ?', ['Du bruit la nuit', 'De la fenêtre', 'Du ballon confisqué'], 0, "« Mono ke lomba beno nlemvo sambu na makelele ya mpimpa. »"),
      ch('Que propose-t-il à la fin ?', ['De manger ensemble dimanche', 'De jouer au ballon', 'De changer de parcelle'], 0, "« Na lumingu, beto dia kintwadi? »")
    ],
    scene: sc('parcelle', 'matin', 'immeubles',
      [KIYEDI('parle', 'droite', null, 'Mono lakaka nge.'), MUKUNA_M('serre-main', 'gauche', null, 'Matondo mingi.'), NSASI('ecoute', 'gauche')],
      ['fenetre', 'argent'],
      "Samedi matin, devant la porte de Tata Mukuna. La vitre neuve brille au soleil. Nsasi se cache à moitié derrière le pagne de sa mère, qui tient une enveloppe pliée en deux."),
    situations: [
      si("Ton voisin menace d'aller voir le chef de quartier à cause de votre chien. Ta mère veut régler ça avant.", ['Funda beto ve, tata. Beto solula ntete.', 'Funda beto nswalu, tata!', 'Beto ta sala makelele mingi.'], 0, "Kufunda : accuser, porter plainte. On propose de parler d'abord.", { av: true }),
      si("Ton ami a promis de te rendre ton livre et il le fait. Tu le remercies.", ['Matondo, nge me kokisa nsilulu na nge.', 'Nge me buka nsilulu na nge.', 'Ata kima mosi ve.'], 0, "Kukokisa nsilulu : tenir sa promesse."),
      si("Après une dispute réglée, ton voisin propose qu'on reste en bons termes.", ['Ee, bafinangani fwete wakana.', 'Ve, mono ta funda nge.', 'Sala makelele diaka!'], 0, "Kuwakana : s'entendre. C'est la conclusion de toute dispute entre voisins.")
    ]
  })
], {
  images: { fenetre: 'fenetre' },
  noms: ['kiyedi', 'mukuna', 'nsasi', 'matete'],
  fiche: {
    id: 'g-personne-rien',
    titre: 'Personne, rien, chacun : ata … ve et konso',
    resume: "Ata muntu mosi … ve : personne ; ata kima mosi … ve : rien ; ata fioti … ve : pas même un peu ; konso muntu : chacun. Le ve ferme toujours la phrase.",
    blocs: [
      T("Entre voisins, on a souvent besoin de dire « personne » et « rien » : personne n'a vu le voleur, je n'ai rien volé, il n'y a personne à la maison. Le kikongo ya leta les construit avec ata (même) et mosi (un) : « pas même une personne », « pas même une chose ». Et comme toute négation, la phrase se termine par ve."),
      TAB(['Kikongo', 'Français', 'Exemple'], [
        ['ata muntu mosi … ve', 'personne', 'Ata muntu mosi ve kele na nzo.'],
        ['ata kima mosi … ve', 'rien', 'Mono me yiba ata kima mosi ve.'],
        ['ata fioti … ve', 'pas même un peu', 'Yandi sadisaka ata fioti ve.'],
        ['ata mbala mosi … ve', 'jamais (pas une fois)', 'Mono kwendaka kuna ata mbala mosi ve.'],
        ['konso muntu', 'chacun', 'Konso muntu fwete zitisa finangani.']
      ]),
      T("Ata muntu mosi peut être le sujet, au début : ata muntu mosi ve kwisaka, personne n'est venu. Il peut aussi être le complément, après le verbe : mono me mona ata muntu mosi ve, je n'ai vu personne. Dans les deux cas, ve vient à la toute fin."),
      T("Le contraire, c'est konso (chaque), devant le nom : konso muntu, chacun ; konso kima, chaque chose. Tu l'as déjà vu avec le temps : konso kilumbu, chaque jour. Konso ne prend pas de ve."),
      EX(
        ['Ata muntu mosi ve kele na nzo.', "Il n'y a personne à la maison."],
        ['Mono me yiba ata kima mosi ve.', "Je n'ai rien volé."],
        ['Mono me mona ata muntu mosi ve.', "Je n'ai vu personne."],
        ['Konso muntu fwete zitisa finangani.', 'Chacun doit respecter son voisin.', true]
      ),
      A("Ne garde pas le ve pour toi : « ata muntu mosi kwisaka » sans ve ne veut rien dire. Ata annonce la négation, ve la termine. Pense à une porte qu'on ouvre et qu'on referme.")
    ]
  }
});
