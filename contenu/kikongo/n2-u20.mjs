import { m, p, ch, tr, r, sc, si, pl, lv, unite, P, T, A, TAB, EX } from './n2-aides.mjs';

// ── U20, Kikwit : un mensonge, une dispute, et la parole de Nkaka Mbemba ──
const MAYIMONA = P('Mayimona', 'ado', 'f', 'uniforme', 'noisette', 'tresses');
const MAYIMONA_SOIR = P('Mayimona', 'ado', 'f', 'robe', 'noisette', 'tresses');
const LUVUMBU = P('Luvumbu', 'ado', 'm', 'uniforme', 'cacao', 'courts');
const LUVUMBU_SOIR = P('Luvumbu', 'ado', 'm', 'tshirt', 'cacao', 'courts');
const MBEMBA = P('Nkaka Mbemba', 'aine', 'm', 'boubou', 'ebene', 'gris');

export const u20 = unite({
  id: 'u20',
  titre: 'Les idées',
  objectif: "Parler de la paix, de la vérité, de l'amitié et du respect, dire ce qu'on ressent (la peur, la tristesse, la honte), donner son avis et se réconcilier.",
  grammaire: ['g-avis'],
  culture: {
    titre: "Au mbongi, chacun parle à son tour",
    texte:
      "Dans les villages kongo, le mbongi est le lieu où les hommes se retrouvent le soir : un abri ouvert, quelques bancs, un feu. On y apprend les nouvelles, on y règle les disputes entre familles, on y écoute les anciens. Celui qui parle le fait debout ou assis, mais toujours à son tour, et personne ne lui coupe la parole. Le bon orateur, le nzonzi, est celui qui sait placer le proverbe juste au bon moment : une phrase bien choisie pèse plus qu'un long discours.\n\n" +
      "Les grands mots de cette unité ont aussi leur histoire. Kimpwanza, la liberté, est le mot qu'on emploie pour l'indépendance du pays, proclamée le 30 juin 1960. Et ngemba, la paix, revient à la fin des prières et des discours : on se quitte souvent en se la souhaitant."
  }
}, [
  // ═══════════ L1 : les grands mots ═══════════
  lv('u20-l1', 'La paix et la vérité', 'vocabulaire', [
    m('ngemba', 'ngemba', 'paix', 'nom', { autres: ['calme', 'tranquillité'], note: "Ngemba na beno ! : la paix soit avec vous !", av: true }),
    m('kieleka', 'kieleka', 'vérité', 'nom', { autres: ['vrai', "c'est vrai", 'vraiment'], ex: ['Tuba kieleka!', 'Dis la vérité !'], note: "Ya kieleka : vrai, véritable. Kieleka ? tout seul : c'est vrai ? vraiment ?" }),
    m('luvunu', 'luvunu', 'mensonge', 'nom', { note: "Kutuba luvunu : mentir. Yo kele luvunu : c'est faux." }),
    m('kinduku', 'kinduku', 'amitié', 'nom', { note: "Vient de nduku, l'ami : le ki- devant en fait une idée.", av: true }),
    m('luzolo', 'luzolo', 'amour', 'nom', { autres: ['volonté', 'désir'], note: "Vient de kuzola, aimer et vouloir : c'est l'amour, mais aussi la volonté. C'est aussi un prénom." }),
    m('luzitu', 'luzitu', 'respect', 'nom', { autres: ['considération', 'honneur'], note: "Kupesa muntu luzitu : respecter quelqu'un." }),
    m('kimpwanza', 'kimpwanza', 'liberté', 'nom', { autres: ['indépendance'], note: "Le mot de l'indépendance du pays, le 30 juin 1960." }),
    m('nsoni', 'nsoni', 'honte', 'nom', { autres: ['gêne', 'pudeur'], note: "Kuwa nsoni : avoir honte, être gêné." })
  ], {
    phrases: [
      p('Beto ke zola ngemba na insi na beto.', 'Nous voulons la paix dans notre pays.'),
      p('Tuba kieleka!', 'Dis la vérité !'),
      p('Luvunu kele mbote ve.', "Mentir, ce n'est pas bien."),
      p('Kinduku na beto kele ngolo.', 'Notre amitié est solide.', { av: true }),
      p('Luzolo ya mama kele nene.', "L'amour d'une mère est immense."),
      p('Pesa bambuta luzitu.', 'Respecte les aînés.', { av: true }),
      p('Beto ke sepela kimpwanza na ngonda ya sambanu.', "Nous fêtons l'indépendance en juin.", { av: true }),
      p('Mono ke wa nsoni.', "J'ai honte."),
      p('Yandi tubaka luvunu mbala mingi.', 'Il a menti plusieurs fois.'),
      p('Ngemba ti luzolo!', 'Paix et amour !')
    ],
    scene: sc('cour-ecole', 'matin', 'savane',
      [MAYIMONA('parle', 'droite', null, 'Kinduku ya kieleka'), LUVUMBU('parle', 'gauche', null, 'Kansi kana luvunu ke sadisa?')],
      ['arbre'],
      "Samedi matin, dans la cour d'une école de Kikwit. Le club de discussion se réunit à l'ombre du grand manguier. Le sujet du jour est écrit sur un carton : la vérité et le mensonge.",
      [
        r('Mayimona', 'Bubu, beto ke solula sambu na kieleka ti luvunu.', "Aujourd'hui, on discute de la vérité et du mensonge."),
        r('Luvumbu', 'Kansi kana luvunu ke sadisa nduku?', 'Mais si un mensonge aide un ami ?'),
        r('Mayimona', 'Ve! Kinduku ya kieleka ke zola kieleka.', "Non ! Une vraie amitié a besoin de la vérité.", { av: true })
      ]),
    situations: [
      si("Ton petit frère a cassé un verre et accuse le chat. Tu lui demandes de dire la vérité.", ['Tuba kieleka!', 'Tuba luvunu!', 'Tuba fioti!'], 0, "Kieleka : la vérité. Tuba luvunu, ce serait lui demander de mentir !"),
      si("On te félicite pour un travail que ton camarade a fait à ta place. Tu es gêné.", ['Mono ke wa nsoni.', 'Mono ke wa nzala.', 'Mono ke wa kiese.'], 0, "Kuwa nsoni : avoir honte, être gêné. Kiese, ce serait de la joie."),
      si("À la fin de la fête du quartier, tu souhaites la paix à tout le monde.", ['Ngemba na beno yonso!', 'Nsoni na beno yonso!', 'Luvunu na beno yonso!'], 0, "Ngemba na beno : la paix soit avec vous. Les deux autres souhaiteraient la honte ou le mensonge !", { av: true }),
      si("Tu expliques à ton cousin qu'on doit respecter les grands-parents.", ['Beto fwete pesa bankaka luzitu.', 'Beto fwete tuba luvunu na bankaka.', 'Bankaka fwete pesa beto mbongo.'], 0, "Kupesa luzitu : donner du respect, respecter.", { av: true })
    ],
    plusLoin: [
      pl('bumosi', "l'unité", { av: true }),
      pl('lukwikilu', 'la foi, la confiance', { av: true }),
      pl('nzayilu', 'la connaissance, le savoir', { av: true }),
      pl('lukumu', "la gloire, l'honneur", { av: true })
    ]
  }),

  // ═══════════ L2 : ce qu'on ressent ═══════════
  lv('u20-l2', 'La peur, la tristesse, le rire', 'vocabulaire', [
    m('boma', 'boma', 'peur', 'nom', { autres: ['crainte', 'frayeur'], note: "Kuwa boma : avoir peur. Le même mot que le nom de la ville de Boma.", av: true }),
    m('kiadi', 'kiadi', 'tristesse', 'nom', { autres: ['chagrin', 'deuil'], note: "Kele ti kiadi : être triste.", av: true }),
    m('kubanga', 'kubanga', 'craindre', 'verbe', { autres: ['avoir peur de'], note: "Banga ve ! : n'aie pas peur !", av: true }),
    m('mbi', 'mbi', 'mauvais', 'adjectif', { autres: ['mal', 'méchant'], note: "Le contraire de mbote. Kima ya mbi : une mauvaise chose.", av: true }),
    m('kuseka', 'kuseka', 'rire', 'verbe', { autres: ['se moquer'], note: "Kuseka muntu : se moquer de quelqu'un." }),
    m('ntembe', 'ntembe', 'doute', 'nom', { note: "Ntembe kele ve : il n'y a pas de doute.", av: true })
  ], {
    phrases: [
      p('Mono ke wa boma ya nioka.', "J'ai peur des serpents."),
      p('Yandi kele ti kiadi mingi.', 'Elle est très triste.'),
      p('Banga ve!', "N'aie pas peur !"),
      p('Kima yai kele mbi.', "C'est une mauvaise chose."),
      p('Bana ke seka mingi.', 'Les enfants rient beaucoup.'),
      p('Mono kele ti ntembe.', "J'ai un doute."),
      p('Kiese ti kiadi kele na luzingu.', 'La joie et la tristesse font partie de la vie.'),
      p('Sambu na inki nge ke seka?', 'Pourquoi tu ris ?'),
      p('Ntembe kele ve: yandi tubaka kieleka.', 'Aucun doute : il a dit la vérité.', { av: true }),
      p('Mono ke banga ngandu.', 'Je crains les crocodiles.')
    ],
    scene: sc('parcelle', 'soir', 'savane',
      [MAYIMONA_SOIR('assis', 'droite', null, 'Mono kele ti kiadi.'), MBEMBA('parle', 'gauche', null, 'Banga ve.')],
      ['chaise', 'lampe'],
      "Le soir, chez Nkaka Mbemba, le grand-père de Mayimona. Elle est rentrée de l'école sans un mot et s'est assise dans la cour. Le vieil homme pose son poste de radio et l'écoute.",
      [
        r('Mayimona', 'Luvumbu tubaka luvunu na kalasi. Mono kele ti kiadi.', 'Luvumbu a menti devant la classe. Je suis triste.'),
        r('Nkaka Mbemba', 'Sambu na inki? Yandi tubaka inki?', "Pourquoi ? Qu'est-ce qu'il a dit ?"),
        r('Mayimona', 'Yandi tubaka nde mono ke wa boma ya mbwa. Bana yonso sekaka!', "Il a dit que j'avais peur des chiens. Tout le monde a ri !"),
        r('Nkaka Mbemba', 'Banga ve. Kieleka ta basika.', "N'aie pas peur. La vérité finira par sortir.", { av: true })
      ]),
    situations: [
      si("Ton petit frère tremble pendant l'orage. Tu le rassures.", ['Banga ve!', 'Seka ve!', 'Tuba kieleka!'], 0, "Banga ve : n'aie pas peur. Seka ve voudrait dire « ne ris pas »."),
      si("Ta copine a perdu sa grand-mère. Tu lui dis que toi aussi, tu as du chagrin.", ['Mono mpi kele ti kiadi.', 'Mono mpi kele ti kiese.', 'Mono mpi ke seka.'], 0, "Kiadi : la tristesse, le chagrin. Kiese, c'est la joie : à ne pas confondre ici !"),
      si("Ton ami te raconte une histoire incroyable. Tu n'es pas sûr qu'elle soit vraie.", ['Mono kele ti ntembe.', 'Mono kele ti boma.', 'Mono kele ti nsoni.'], 0, "Ntembe : le doute. Boma, c'est la peur, et nsoni, la honte."),
      si("Tu es chef de classe. Pendant que le maître écrit, toute la classe éclate de rire. Tu demandes pourquoi.", ['Sambu na inki beno ke seka?', 'Sambu na inki beno ke dila?', 'Nani ke dila?'], 0, "Kuseka : rire. Kudila, c'est pleurer.")
    ],
    plusLoin: [
      pl('mawa', 'la pitié, la compassion', { av: true }),
      pl('kuwa boma', 'avoir peur'),
      pl('ntima ya ngolo', 'un cœur courageux'),
      pl('lufwa', 'la mort', { av: true })
    ]
  }),

  // ═══════════ L3 : grammaire, donner son avis ═══════════
  lv('u20-l3', 'Je pense que…', 'grammaire', [
    m('kubanza', 'kubanza', 'penser', 'verbe', { autres: ['réfléchir', 'croire', 'estimer'], note: "Mono ke banza nde… : je pense que… Nge ke banza inki ? : qu'en penses-tu ?" }),
    m('mabanza', 'mabanza', 'pensées', 'nom', { autres: ['idées', 'avis', 'opinion'], note: "Vient de kubanza. Toujours au pluriel : mabanza na mono, mes idées, mon avis." }),
    m('kukwikila', 'kukwikila', 'croire', 'verbe', { autres: ['avoir confiance', 'faire confiance'], note: "Kukwikila nde… : croire que… Kukwikila muntu : faire confiance à quelqu'un, le croire." }),
    m('kuwakana', 'kuwakana', "être d'accord", 'verbe', { autres: ["s'entendre", 'se comprendre', 'se mettre d’accord'], note: "Vient de kuwa, entendre, avec -ana : « s'entendre l'un l'autre ». Mono ke wakana ti nge : je suis d'accord avec toi." })
  ], {
    fiche: 'g-avis',
    phrases: [
      p('Mono ke banza nde yandi tubaka luvunu.', "Je pense qu'il a menti."),
      p('Nge ke banza inki?', "Qu'est-ce que tu en penses ?"),
      p('Mono ke wakana ti nge.', "Je suis d'accord avec toi."),
      p('Mono ke wakana ti nge ve.', "Je ne suis pas d'accord avec toi."),
      p('Mono ke kwikila nde kieleka ta basika.', 'Je crois que la vérité finira par sortir.', { av: true }),
      p('Mabanza na nge kele mbote.', 'Tes idées sont bonnes.'),
      p('Sambu na mono, kinduku kele kima ya nene.', "Pour moi, l'amitié, c'est quelque chose d'important.", { av: true }),
      p('Yo kele kieleka.', "C'est vrai.")
    ],
    exercices: [
      tr('Mono ke banza ___ yandi tubaka luvunu.', "Je pense qu'il a menti.", ['nde', 've', 'ti'], 0, "Nde introduit ce qu'on pense ou ce qu'on dit : c'est notre « que »."),
      ch("Comment dis-tu « je suis d'accord avec toi » ?", ['Mono ke wakana ti nge.', 'Mono ke banza nge.', 'Mono ke kwikila ve.'], 0, "Kuwakana ti : être d'accord avec, s'entendre avec."),
      tr('Mono ke wakana ti nge ___.', "Je ne suis pas d'accord avec toi.", ['ve', 'mpi', 'kaka'], 0, "Comme toujours, ve à la fin de la phrase."),
      ch("Pour demander l'avis de quelqu'un, tu dis…", ['Nge ke banza inki?', 'Nge ke sala inki?', 'Nge kele wapi?'], 0, "Kubanza : penser. Nge ke sala inki ? demanderait ce qu'il fait."),
      tr('___ na mono, kinduku kele kima ya nene.', "Pour moi, l'amitié, c'est important.", ['Sambu', 'Kana', 'Ebuna'], 0, "Sambu na mono : pour moi, à mon avis.", { av: true }),
      ch('« Yo kele luvunu » veut dire…', ["C'est faux, c'est un mensonge.", "C'est vrai.", "C'est difficile."], 0, "Luvunu : le mensonge. Le contraire : yo kele kieleka, c'est vrai."),
      ch('Que veut dire mabanza ?', ['les pensées, les idées', 'les mensonges', 'les amis'], 0, "Mabanza vient de kubanza, penser.")
    ],
    scene: sc('salon', 'soir', 'savane',
      [MBEMBA('parle', 'droite', null, 'Nge ke banza inki?'), LUVUMBU_SOIR('ecoute', 'gauche'), MAYIMONA_SOIR('parle', 'gauche', null, 'Mono ke wakana ti yandi.')],
      ['chaise', 'table'],
      "Un peu plus tard, Luvumbu frappe au portail, la tête basse. Nkaka Mbemba fait asseoir les deux enfants au salon. Chez lui, une dispute se règle en parlant, chacun à son tour.",
      [
        r('Nkaka Mbemba', 'Luvumbu, nge ke banza inki? Luvunu kele mbote?', "Luvumbu, qu'en penses-tu ? Mentir, c'est bien ?"),
        r('Luvumbu', 'Ve, nkaka. Mono ke banza nde mono salaka mbi.', "Non, grand-père. Je pense que j'ai mal agi.", { av: true }),
        r('Mayimona', 'Mono ke wakana ti yandi.', "Je suis d'accord avec lui."),
        r('Nkaka Mbemba', 'Mbote. Kieleka ke tunga kinduku.', "Bien. C'est la vérité qui construit l'amitié.", { av: true })
      ]),
    situations: [
      si("Ton ami propose d'aller voir la rivière samedi. Tu trouves que c'est une bonne idée.", ['Mono ke wakana ti nge.', 'Mono ke wakana ti nge ve.', 'Mono ke banza ve.'], 0, "Ke wakana ti nge : je suis d'accord avec toi. Avec ve, ce serait un refus."),
      si("Le maître demande ton avis sur un poème. Tu le trouves beau.", ['Mono ke banza nde yo kele kitoko.', 'Mono ke banza nde yo kele mbi.', 'Nge ke banza inki?'], 0, "Mono ke banza nde… : je pense que… La troisième phrase renverrait la question au maître."),
      si("Ton cousin affirme une chose fausse. Tu le lui dis gentiment.", ['Yo kele kieleka ve.', 'Yo kele kieleka.', 'Mono ke wakana ti nge.'], 0, "Kieleka ve : ce n'est pas vrai. Les deux autres phrases lui donneraient raison.")
    ]
  }),

  // ═══════════ L4 : dialogue, le pardon ═══════════
  lv('u20-l4', 'Le pardon', 'dialogue', [
    m('kulolula', 'kulolula', 'pardonner', 'verbe', { note: "Mono me lolula nge : je te pardonne.", av: true }),
    m('kuzitisa', 'kuzitisa', 'respecter', 'verbe', { autres: ['honorer', 'estimer'], note: "Vient de luzitu, le respect.", av: true })
  ], {
    phrases: [],
    dialogue: {
      contexte: "Le lundi matin, avant la cloche, Luvumbu attend Mayimona près du mât du drapeau.",
      personnes: { A: 'Luvumbu', B: 'Mayimona' },
      repliques: [
        r('A', 'Mayimona, mono ke lomba nge pardo.', 'Mayimona, je te demande pardon.'),
        r('B', 'Sambu na inki nge tubaka luvunu yina?', 'Pourquoi tu as dit ce mensonge ?'),
        r('A', 'Mono zolaka kuseka ti bana ya nkaka. Yo vandaka mbi.', "Je voulais faire rire les autres. C'était mal.", { av: true }),
        r('B', 'Mono waka nsoni mingi na ntwala ya kalasi.', "J'ai eu très honte devant la classe."),
        r('A', 'Mono zaba. Bubu, mono ta tuba kieleka na ntwala ya bana yonso.', "Je sais. Aujourd'hui, je dirai la vérité devant tous les élèves."),
        r('B', 'Kieleka? Nge ta sala yo?', 'Vraiment ? Tu vas le faire ?'),
        r('A', 'Ee. Mono ke zitisa nge, mpi mono ke zola kinduku na beto.', 'Oui. Je te respecte, et je tiens à notre amitié.'),
        r('B', 'Mbote. Mono me lolula nge.', 'Bon. Je te pardonne.', { av: true }),
        r('A', 'Matondo! Beto kele banduku diaka?', 'Merci ! On est de nouveau amis ?'),
        r('B', 'Ee! Kansi tuba luvunu diaka ve!', 'Oui ! Mais ne mens plus jamais !')
      ]
    },
    exercices: [
      ch('Que demande Luvumbu à Mayimona ?', ['Pardon', "De l'argent", 'Un livre'], 0, "« Mono ke lomba nge pardo » : je te demande pardon."),
      ch('Pourquoi avait-il menti ?', ['Pour faire rire les autres', "Parce qu'il avait peur", 'Pour avoir une bonne note'], 0, "« Mono zolaka kuseka ti bana ya nkaka. »"),
      ch('Que promet-il ?', ['De dire la vérité devant tous les élèves', "De changer d'école", 'De lui offrir un cadeau'], 0, "« Mono ta tuba kieleka na ntwala ya bana yonso. »"),
      ch("Comment finit l'histoire ?", ['Mayimona lui pardonne, ils redeviennent amis.', 'Ils ne se parlent plus.', 'Le grand-père punit Luvumbu.'], 0, "« Mono me lolula nge » : je te pardonne. Puis « beto kele banduku diaka »."),
    ],
    scene: sc('cour-ecole', 'matin', 'savane',
      [LUVUMBU('parle', 'droite', null, 'Mono ke lomba nge pardo.'), MAYIMONA('rit', 'gauche', 'cartable', 'Mono me lolula nge.')],
      ['ecole'],
      "Lundi, sept heures et quart. La cour de l'école se remplit d'uniformes bleu et blanc. Luvumbu attend près du mât du drapeau, les mains dans les poches."),
    situations: [
      si("En jouant, tu as déchiré le cahier de ta camarade. Tu lui demandes pardon.", ['Mono ke lomba nge pardo.', 'Mono me lolula nge.', 'Mono ke wakana ti nge.'], 0, "Kulomba pardo : demander pardon. Mono me lolula nge, c'est ce qu'elle te répondra si elle pardonne."),
      si("Ton ami s'excuse sincèrement. Tu acceptes ses excuses.", ['Mono me lolula nge.', 'Mono ke lomba nge pardo.', 'Mono ke banza ve.'], 0, "Lolula : pardonner. Lomba pardo, c'est demander pardon, son rôle à lui.", { av: true }),
      si("Tu veux dire à ton ami que tu tiens à votre amitié.", ['Mono ke zola kinduku na beto.', 'Mono ke zola luvunu na beto.', 'Mono ke wa boma ya kinduku.'], 0, "Kinduku : l'amitié. Kuzola : aimer, tenir à.")
    ]
  })
], {
  images: {},
  noms: ['mayimona', 'luvumbu'],
  fiche: {
    id: 'g-avis',
    titre: 'Je pense que… : donner son avis',
    resume: "Mono ke banza nde… (je pense que), mono ke kwikila nde… (je crois que), mono ke wakana ti nge (je suis d'accord avec toi) ; nde introduit la pensée, ve dit le désaccord.",
    blocs: [
      T("Pour donner ton avis, il te faut un verbe de pensée et le petit mot nde, notre « que ». Mono ke banza nde yandi tubaka luvunu : je pense qu'il a menti. Mono ke kwikila nde kieleka ta basika : je crois que la vérité finira par sortir. Tu connais déjà nde après kutuba : yandi tubaka nde…, il a dit que…"),
      TAB(['Pour…', 'Kikongo ya leta', 'Français'], [
        ['donner son avis', 'Mono ke banza nde…', 'Je pense que…'],
        ['dire sa conviction', 'Mono ke kwikila nde…', 'Je crois que…'],
        ['demander un avis', 'Nge ke banza inki ?', "Qu'en penses-tu ?"],
        ['être d’accord', 'Mono ke wakana ti nge.', "Je suis d'accord avec toi."],
        ['ne pas être d’accord', 'Mono ke wakana ti nge ve.', "Je ne suis pas d'accord avec toi."],
        ['confirmer', 'Yo kele kieleka.', "C'est vrai."],
        ['contester', 'Yo kele kieleka ve.', "Ce n'est pas vrai."]
      ]),
      T("Pour annoncer que c'est TON avis, commence par sambu na mono, « pour moi » : sambu na mono, kinduku kele kima ya nene, pour moi, l'amitié, c'est important. Pour nuancer, kansi (mais) fait merveille : yo kele kieleka, kansi…, c'est vrai, mais…"),
      T("Les mots des idées ont souvent un air de famille. Lu- et ki- devant une racine en font une idée : kuzola (aimer) donne luzolo (l'amour), nduku (l'ami) donne kinduku (l'amitié), kubanza (penser) donne mabanza (les pensées). Quand tu rencontres un mot nouveau en lu- ou en ki-, cherche le verbe ou le nom caché dedans."),
      EX(
        ['Mono ke banza nde yandi tubaka luvunu.', "Je pense qu'il a menti."],
        ['Mono ke wakana ti nge ve.', "Je ne suis pas d'accord avec toi."],
        ['Sambu na mono, kinduku kele kima ya nene.', "Pour moi, l'amitié, c'est important.", true],
        ['Nge ke banza inki?', "Qu'en penses-tu ?"]
      ),
      A("Chez nous, on ne contredit pas un aîné de front. Pour être en désaccord avec un adulte, commence par reconnaître ce qu'il dit, puis apporte ton idée : ee, tata, yo kele kieleka, kansi mono ke banza nde… Ton avis passera beaucoup mieux.")
    ]
  }
});
