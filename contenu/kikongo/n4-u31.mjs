import { m, p, ch, tr, r, sc, si, pl, lv, unite, P, T, A, TAB, EX } from './n2-aides.mjs';

// ── U31, Bandundu : Tusevo prépare le tournoi, Nkaka Kinsala et sa toux ──
const TUSEVO = P('Tusevo', 'ado', 'm', 'sport', 'brun', 'ras');
const TUSEVO_T = P('Tusevo', 'ado', 'm', 'tshirt', 'brun', 'ras');
const LUKENGO = P('Yaya Lukengo', 'adulte', 'f', 'blouse', 'cannelle', 'chignon');
const KINSALA = P('Nkaka Kinsala', 'aine', 'm', 'boubou', 'ebene', 'gris');

export const u31 = unite({
  id: 'u31',
  titre: 'Prendre soin de soi',
  objectif: "Parler du sommeil et de la fatigue, du sport, de ce qu'on mange et boit, de l'alcool et du tabac, de l'hygiène ; dire ce qu'on fait avant et après.",
  grammaire: ['g-avant-apres'],
  culture: {
    titre: 'À Bandundu, la santé commence au puits et dans l’assiette',
    texte:
      "À Bandundu, au confluent du Kwango et du Kasaï, la chaleur est lourde une bonne partie de l'année. Les aînés répètent qu'il faut boire de l'eau bouillie ou filtrée, et beaucoup de familles gardent une jarre au frais dans un coin de la maison. Au réveil, on se lave le visage et les mains à l'eau du seau ; avant de manger, on fait passer la bassine et le savon, et l'on attend que les plus âgés se soient lavé les mains avant de se servir.\n\n" +
      "Le sport, c'est d'abord le football, sur des terrains de terre où l'on joue pieds nus jusqu'à la tombée de la nuit, et le nzango pour les filles. Mais les agents de santé voient aussi monter d'autres soucis : le vin de palme et la bière dès le matin, la cigarette chez les jeunes, les nuits trop courtes devant un téléphone. Dans les centres de santé, des affiches en kikongo rappellent l'essentiel : dormir, bouger, bien manger, se laver les mains."
  }
}, [
  // ═══════════ L1 : le sommeil ═══════════
  lv('u31-l1', 'Dormir assez', 'vocabulaire', [
    m('kulamuka', 'kulamuka', 'se réveiller', 'verbe', { note: "Mono lamukaka na ngunga ya sambanu : je me suis réveillé à six heures." }),
    m('kulamusa', 'kulamusa', 'réveiller', 'verbe', { autres: ['relever'], note: "Kulamuka avec -isa : faire se réveiller. Lamusa mono mbasi : réveille-moi demain.", av: true }),
    m('nzutu', 'nzutu', 'corps', 'nom', { note: "Même sens que nitu ; nzutu est très fréquent dans le kikongo ya leta écrit. Nzutu ya mbote : un corps en bonne santé." }),
    m('kupemisa', 'kupemisa', 'faire reposer', 'verbe', { autres: ['soulager', 'réconforter'], note: "Kupema (se reposer) avec -isa. Mpongi ke pemisa nzutu : le sommeil repose le corps.", av: true }),
    m('mpongi-ya-mbote', 'mpongi ya mbote', 'bon sommeil', 'expression', { autres: ['bien dormir'], note: "Lala mpongi ya mbote ! : dors bien !", av: true })
  ], {
    phrases: [
      p('Tusevo lamukaka na ngunga ya tanu.', 'Tusevo s’est réveillé à cinq heures.'),
      p('Lamusa mono na suka.', 'Réveille-moi le matin.', { av: true }),
      p('Nzutu na mono me lemba.', 'Mon corps est fatigué.'),
      p('Mpongi ke pemisa nzutu.', 'Le sommeil repose le corps.', { av: true }),
      p('Mono kele ti mpongi mingi.', "J'ai très sommeil."),
      p('Lala mpongi ya mbote!', 'Dors bien !', { av: true }),
      p('Yandi lalaka ngunga tatu kaka.', "Il n'a dormi que trois heures."),
      p('Pema fioti, nge me lemba.', 'Repose-toi un peu, tu es fatigué.'),
      p('Nzutu fwete pema konso mpimpa.', 'Le corps doit se reposer chaque nuit.'),
      p('Mbasi, beto ta lamuka nswalu.', 'Demain, nous nous réveillerons tôt.', { vf: ['Demain, on se lèvera tôt.'] })
    ],
    scene: sc('chambre', 'nuit', 'fleuve',
      [LUKENGO('parle', 'droite', null, 'Zima telefone, Tusevo!'), TUSEVO_T('allonge', 'gauche', 'telephone', 'Mono kele ti mpongi ve.')],
      ['lit', 'lampe'],
      "Minuit passé, à Bandundu. Le tournoi des écoles commence samedi et Tusevo, seize ans, devrait dormir. Sa grande sœur Lukengo, infirmière, voit encore la lumière du téléphone sous la moustiquaire.",
      [
        r('Yaya Lukengo', 'Zima telefone, Tusevo! Nzutu na nge fwete pema.', 'Éteins le téléphone, Tusevo ! Ton corps doit se reposer.'),
        r('Tusevo', 'Mono kele ti mpongi ve, yaya.', "Je n'ai pas sommeil, grande sœur."),
        r('Yaya Lukengo', 'Mbasi nge ta lamuka na ngunga ya tanu. Lala!', 'Demain tu te réveilles à cinq heures. Dors !')
      ]),
    situations: [
      si("Demain tu prends le bus de six heures. Tu demandes à ta mère de te tirer du lit à temps.", ['Mama, lamusa mono na suka.', 'Mama, lala mpongi ya mbote.', 'Mama, nzutu na mono me lemba.'], 0, "Kulamusa : réveiller quelqu'un. Lala mpongi ya mbote, c'est souhaiter bonne nuit.", { av: true }),
      si("Ton petit frère va se coucher. Tu lui souhaites une bonne nuit.", ['Lala mpongi ya mbote!', 'Lamuka nswalu!', 'Pemisa mono!'], 0, "Lala mpongi ya mbote : dors bien.", { av: true }),
      si("Ton professeur demande pourquoi tu bâilles. Tu as très sommeil.", ['Mono kele ti mpongi mingi.', 'Mono kele ti nzala mingi.', 'Mono kele ti kiese mingi.'], 0, "Mpongi : le sommeil. Nzala, c'est la faim."),
      si("Ta grand-mère demande à quelle heure tu t'es réveillé. À six heures.", ['Mono lamukaka na ngunga ya sambanu.', 'Mono lalaka na ngunga ya sambanu.', 'Mono ta lamuka na ngunga ya sambanu.'], 0, "Kulamuka : se réveiller, au passé en -aka. Lalaka, c'est l'heure du coucher, et ta lamuka parle de demain.")
    ],
    plusLoin: [
      pl('kuleka', 'dormir, s’endormir (autre mot)'),
      pl('pongi', 'le sommeil (autre forme de mpongi)'),
      pl('kuyawula', 'bâiller', { av: true }),
      pl('ndoti', 'le rêve', { av: true }),
      pl('kulota', 'rêver', { av: true })
    ]
  }),

  // ═══════════ L2 : bouger, manger, boire ═══════════
  lv('u31-l2', 'Le corps du joueur', 'vocabulaire', [
    m('kusala-sport', 'kusala sport', 'faire du sport', 'expression', { note: "Le mot sport vient du français, comme match. Beto ke sala sport na suka : on fait du sport le matin.", av: true, f: ['match'] }),
    m('kudia-mbote', 'kudia mbote', 'bien manger', 'expression', { note: "Manger assez, et des choses variées : ndunda, mbisi, mbuma." }),
    m('tumbako', 'tumbako', 'tabac', 'nom', { autres: ['cigarette'], note: "Kunwa tumbako : fumer, mot à mot « boire le tabac ».", av: true }),
    m('kizitu', 'kizitu', 'poids', 'nom', { autres: ['lourdeur'], note: "Kizitu ya nzutu : le poids du corps. Yo kele kizitu : c'est lourd.", av: true }),
    m('kukikeba', 'kukikeba', 'prendre soin de soi', 'verbe', { autres: ['faire attention à soi'], note: "Kukeba avec ki- : sur soi-même. Il garde ku- : ke kukikeba.", av: true })
  ], {
    phrases: [
      p('Tusevo ke sala sport konso suka.', 'Tusevo fait du sport chaque matin.', { av: true }),
      p('Kudia mbote ke pesa ngolo.', 'Bien manger donne de la force.'),
      p('Nwa masa mingi na ntangu ya tiya.', "Bois beaucoup d'eau quand il fait chaud.", { av: true }),
      p('Tumbako ke bebisa ntulu.', 'Le tabac abîme la poitrine.', { av: true }),
      p('Nkaka ke nwa tumbako mingi.', 'Grand-père fume beaucoup.', { av: true }),
      p('Malafu ke sadisa nzutu ve.', "L'alcool n'aide pas le corps."),
      p('Kizitu na yandi me kulumuka.', 'Son poids a baissé.', { av: true }),
      p('Sukula maboko ti sabuni.', 'Lave-toi les mains avec du savon.'),
      p('Nge fwete kukikeba.', 'Tu dois prendre soin de toi.', { av: true }),
      p('Ndunda ti mbuma kele madia ya mbote.', 'Les légumes et les fruits sont de bons aliments.')
    ],
    scene: sc('terrain-foot', 'matin', 'fleuve',
      [TUSEVO('court', 'droite', 'ballon'), LUKENGO('parle', 'gauche', 'eau', 'Nwa masa mingi!')],
      ['ballon', 'eau'],
      "Six heures du matin, sur le terrain de terre derrière l'école. Tusevo enchaîne les tours en courant. Yaya Lukengo, en route pour le centre de santé, s'arrête au bord du terrain avec une bouteille d'eau.",
      [
        r('Yaya Lukengo', 'Tusevo! Nwa masa mingi!', 'Tusevo ! Bois beaucoup d’eau !'),
        r('Tusevo', 'Matondo, yaya. Sport ke pesa ngolo!', 'Merci, grande sœur. Le sport donne de la force !', { av: true }),
        r('Yaya Lukengo', 'Ee, kansi nge fwete kudia mbote mpi.', 'Oui, mais tu dois aussi bien manger.')
      ]),
    situations: [
      si("Ton oncle allume une cigarette à côté du bébé. Tu lui dis que le tabac abîme la poitrine.", ['Tata, tumbako ke bebisa ntulu.', 'Tata, tumbako ke pesa ngolo.', 'Tata, nwa tumbako mingi.'], 0, "Tumbako : le tabac. Les deux autres phrases l'encourageraient !", { av: true }),
      si("Après le match, ton coéquipier a la tête qui tourne : il n'a rien bu de la journée.", ['Nwa masa mingi!', 'Nwa malafu!', 'Kudia mbote ve!'], 0, "Masa : l'eau. L'alcool ne désaltère pas."),
      si("Ta tante se plaint d'avoir pris des kilos. Le médecin lui conseille de bouger.", ['Nge fwete sala sport.', 'Nge fwete lala mingi.', 'Nge fwete nwa tumbako.'], 0, "Kusala sport : faire du sport.", { av: true }),
      si("Ta copine part en voyage seule pour la première fois. Tu lui dis de prendre soin d'elle.", ['Kukikeba mbote!', 'Kukitungisa mingi!', 'Bebisa nzutu na nge!'], 0, "Kukikeba : prendre soin de soi. Comme kukitungisa, il garde ku- à l'impératif.", { av: true })
    ],
    plusLoin: [
      pl('kuzaula', 'courir (déjà vu)'),
      pl('kunwa tumbako', 'fumer', { av: true }),
      pl('kunwa malafu mingi', 'boire trop d’alcool'),
      pl('masa ya kutokuta', "l'eau bouillie", { av: true }),
      pl('nsamba', 'le vin de palme (déjà vu)')
    ]
  }),

  // ═══════════ L3 : grammaire, avant et après ═══════════
  lv('u31-l3', 'Avant de manger', 'grammaire', [
    m('tekila', 'tekila', 'avant', 'mot-outil', { autres: ['avant de', 'avant que'], note: "Tekila kudia : avant de manger. À ne pas confondre avec kutekila, vendre à quelqu'un." }),
    m('na-nima-ya', 'na nima ya', 'après', 'expression', { autres: ['après avoir'], note: "Na nima ya kudia : après avoir mangé. Na nima ya mposo mosi : après une semaine." })
  ], {
    fiche: 'g-avant-apres',
    phrases: [
      p('Sukula maboko tekila kudia.', 'Lave-toi les mains avant de manger.'),
      p('Tekila kulala, zima telefone.', 'Avant de dormir, éteins le téléphone.'),
      p('Na nima ya sport, nwa masa.', 'Après le sport, bois de l’eau.', { av: true }),
      p('Na nima ya kudia, mono ke pema.', 'Après avoir mangé, je me repose.'),
      p('Yobila na nima ya kusala sport.', 'Lave-toi après avoir fait du sport.', { av: true }),
      p('Tekila match, Tusevo ke lala mbote.', 'Avant le match, Tusevo dort bien.', { av: true }),
      p('Na nima ya kulamuka, mono ke yobila.', 'Après m’être réveillé, je me lave.'),
      p('Tekila kubasika, tala mvula.', 'Avant de sortir, regarde s’il pleut.', { av: true })
    ],
    exercices: [
      tr('Sukula maboko ___ kudia.', 'Lave-toi les mains avant de manger.', ['tekila', 'na nima ya', 'sambu'], 0, "Tekila + verbe en ku- : avant de."),
      tr('Na nima ___ kudia, mono ke pema.', 'Après avoir mangé, je me repose.', ['ya', 'na', 'ti'], 0, "Na nima ya : après. Le ya est obligatoire."),
      ch('Après tekila, le verbe…', ['garde ku- (tekila kudia)', 'perd ku- (tekila dia)', 'prend -aka (tekila diaka)'], 0, "Tekila kudia, tekila kulala : comme un nom, le verbe garde ku-."),
      ch('« Tekila kulala, zima telefone » veut dire…', ['Avant de dormir, éteins le téléphone.', 'Après avoir dormi, éteins le téléphone.', 'Pendant que tu dors, le téléphone est éteint.'], 0, "Tekila : avant."),
      ch('Comment dis-tu « après le sport, bois de l’eau » ?', ['Na nima ya sport, nwa masa.', 'Tekila sport, nwa masa.', 'Sport na nima, nwa masa.'], 0, "Na nima ya + nom : après le…", { av: true }),
      tr('Na nima ya ___, mono ke yobila.', 'Après m’être réveillé, je me lave.', ['kulamuka', 'lamuka', 'lamukaka'], 0, "Après na nima ya, le verbe garde ku- : na nima ya kulamuka."),
      ch('Quel ordre est le bon pour un repas ?', ['Sukula maboko tekila kudia.', 'Sukula maboko na nima ya kudia kaka.', 'Kudia tekila kusukula maboko.'], 0, "On se lave les mains AVANT de manger : tekila kudia.")
    ],
    scene: sc('cuisine-cour', 'midi', 'fleuve',
      [LUKENGO('montre', 'droite', 'savon', 'Tekila kudia!'), TUSEVO_T('ecoute', 'gauche'), KINSALA('assis', 'gauche')],
      ['bassine', 'savon', 'marmite'],
      "Midi, dans la cour. La marmite de poisson aux feuilles de manioc fume sur le brasero. Tusevo tend déjà la main vers le plat ; Yaya Lukengo lui barre le chemin avec la bassine et le savon.",
      [
        r('Yaya Lukengo', 'Tusevo! Sukula maboko tekila kudia!', 'Tusevo ! Lave-toi les mains avant de manger !'),
        r('Tusevo', 'Mono sukulaka yo na nima ya sport.', 'Je les ai lavées après le sport.', { av: true }),
        r('Yaya Lukengo', 'Yo kele mbote ve. Tekila kudia, ntangu yonso.', "Ça ne suffit pas. Avant de manger, toujours.", { av: true })
      ]),
    situations: [
      si("Tu rentres du champ, les mains pleines de terre. Ta mère te rappelle la règle.", ['Sukula maboko na nima ya kisalu.', 'Sukula maboko tekila kusala kisalu kaka.', 'Sukula maboko ve.'], 0, "Na nima ya : après. On se lave les mains en rentrant du travail.", { av: true }),
      si("Ta petite sœur joue sur le téléphone jusqu'à minuit. Tu lui dis de l'éteindre avant de dormir.", ['Zima telefone tekila kulala.', 'Zima telefone na nima ya kulamuka.', 'Lala tekila kudia.'], 0, "Tekila kulala : avant de dormir.", { av: true }),
      si("Ton entraîneur explique quand il faut s'étirer : après la course.", ['Na nima ya kuzaula, beno pema.', 'Tekila kuzaula, beno lala.', 'Na nima ya kulala, beno zaula.'], 0, "Na nima ya kuzaula : après avoir couru.", { av: true })
    ]
  }),

  // ═══════════ L4 : dialogue, la toux de Nkaka ═══════════
  lv('u31-l4', 'La toux de Nkaka', 'dialogue', [
    m('mavimpi-ya-mbote', 'mavimpi ya mbote', 'bonne santé', 'expression', { autres: ['être en bonne santé'], note: "Kele na mavimpi ya mbote : être en bonne santé." }),
    m('televizio', 'televizio', 'télévision', 'nom', { autres: ['télé'], pl: 'batelevizio', cl: '1a/2 (Ø/ba-)', note: "Du français. Kutala televizio : regarder la télé.", av: true })
  ], {
    phrases: [],
    dialogue: {
      contexte: "Le soir, devant la télévision, Nkaka Kinsala tousse sans arrêt. Yaya Lukengo vient s'asseoir à côté de son grand-père.",
      personnes: { A: 'Yaya Lukengo', B: 'Nkaka Kinsala' },
      repliques: [
        r('A', 'Nkaka, nge ke kosola mingi.', 'Grand-père, tu tousses beaucoup.'),
        r('B', 'Diambu ve, mwana na mono. Yo kele madidi kaka.', "Ce n'est rien, mon enfant. C'est juste le froid."),
        r('A', 'Ve, nkaka. Yo kele tumbako. Nge ke nwa yo konso kilumbu.', "Non, grand-père. C'est le tabac. Tu fumes tous les jours.", { av: true }),
        r('B', 'Mono me nwa yo mvula makumi iya!', "Ça fait quarante ans que je fume !", { av: true }),
        r('A', 'Yo yina ntulu na nge me lemba. Bika kunwa tumbako.', "C'est pour ça que ta poitrine est fatiguée. Arrête de fumer.", { av: true }),
        r('B', 'Yo kele mpasi, mwana na mono.', "C'est difficile, mon enfant."),
        r('A', 'Mono ta sadisa nge. Mpi kudia mbote, nwa masa mingi.', "Je t'aiderai. Et mange bien, bois beaucoup d'eau."),
        r('B', 'Mbote. Mono ke zola kuvanda na mavimpi ya mbote.', 'Bon. Je veux être en bonne santé.'),
        r('A', 'Ee! Sambu nge tala Tusevo na match ya lumingu.', 'Oui ! Pour que tu voies Tusevo au match de dimanche.', { av: true }),
        r('B', 'Mono ta kwisa! Tumbako, mbasi ve.', 'Je viendrai ! Le tabac, plus demain.', { av: true })
      ]
    },
    exercices: [
      ch('Pourquoi Nkaka tousse-t-il, selon Lukengo ?', ['À cause du tabac', 'À cause du froid', 'À cause de la poussière'], 0, "« Yo kele tumbako. »"),
      ch('Depuis combien de temps fume-t-il ?', ['Quarante ans', 'Quatre ans', 'Dix ans'], 0, "« Mvula makumi iya » : quarante ans."),
      ch('Que lui conseille-t-elle aussi ?', ["Bien manger et boire beaucoup d'eau", 'Regarder moins la télé', 'Dormir dehors'], 0, "« Kudia mbote, nwa masa mingi. »"),
      ch('Quelle raison le décide ?', ['Voir Tusevo jouer dimanche', 'Faire plaisir au médecin', 'Économiser de l’argent'], 0, "« Sambu nge tala Tusevo na match ya lumingu. »")
    ],
    scene: sc('salon', 'soir', 'fleuve',
      [LUKENGO('parle', 'droite', null, 'Bika kunwa tumbako.'), KINSALA('assis', 'gauche', null, 'Yo kele mpasi.')],
      ['television', 'chaise'],
      "Huit heures du soir. La télévision diffuse les nouvelles de Kinshasa, mais personne n'écoute vraiment : Nkaka Kinsala tousse à n'en plus finir dans son fauteuil, un paquet de cigarettes posé sur l'accoudoir."),
    situations: [
      si("Ton voisin âgé demande comment tu vas après ta maladie. Tu es guéri et en pleine forme.", ['Mono kele na mavimpi ya mbote.', 'Mono kele ti mpongi mingi.', 'Mono ke kosola mingi.'], 0, "Mavimpi ya mbote : la bonne santé."),
      si("Ton grand frère boit de la bière tous les soirs. Tu lui demandes d'arrêter.", ['Bika kunwa malafu, yaya.', 'Nwa malafu mingi, yaya.', 'Bika kudia mbote, yaya.'], 0, "Bika + verbe en ku- : arrête de. Kunwa malafu : boire de l'alcool."),
      si("Ton père veut savoir ce que tu fais après l'école. Tu regardes la télé.", ['Mono ke tala televizio.', 'Mono ke nwa televizio.', 'Mono ke lala televizio.'], 0, "Kutala televizio : regarder la télé.", { av: true })
    ]
  })
], {
  images: { televizio: 'television' },
  noms: ['tusevo', 'lukengo', 'kinsala'],
  fiche: {
    id: 'g-avant-apres',
    titre: 'Avant de manger, après le sport : tekila et na nima ya',
    resume: "Tekila + verbe en ku- : avant de (tekila kudia) ; na nima ya + verbe en ku- ou nom : après (na nima ya kudia, na nima ya sport). L'ordre des gestes devient clair.",
    blocs: [
      T("Prendre soin de soi, c'est souvent une question d'ordre : se laver les mains avant de manger, boire après le sport, éteindre le téléphone avant de dormir. Le kikongo ya leta a deux outils pour cela. Tekila veut dire « avant » ; na nima ya veut dire « après »."),
      TAB(['Kikongo', 'Français', 'Exemple'], [
        ['tekila + ku-', 'avant de', 'Sukula maboko tekila kudia.'],
        ['tekila + nom', 'avant le, la', 'Tekila match, Tusevo ke lala mbote.'],
        ['na nima ya + ku-', 'après avoir', 'Na nima ya kudia, mono ke pema.'],
        ['na nima ya + nom', 'après le, la', 'Na nima ya sport, nwa masa.']
      ]),
      T("Dans les deux cas, le verbe garde son ku-, comme un nom : tekila kulala, na nima ya kulamuka. On peut mettre ce morceau au début de la phrase ou à la fin : tekila kulala, zima telefone, ou zima telefone tekila kulala. Les deux sont justes."),
      T("Tu connais déjà ntete (d'abord), na nima (ensuite) et na nsuka (à la fin), qui mettent les étapes d'un récit en ordre. Na nima ya, avec ya, relie à un moment précis : na nima ya kudia, après le repas."),
      EX(
        ['Sukula maboko tekila kudia.', 'Lave-toi les mains avant de manger.'],
        ['Tekila kulala, zima telefone.', 'Avant de dormir, éteins le téléphone.'],
        ['Na nima ya kulamuka, mono ke yobila.', 'Après m’être réveillé, je me lave.']
      ),
      A("Tekila (avant) ressemble à kutekila (vendre à quelqu'un). Pas de panique : tekila « avant » est suivi d'un verbe en ku- ou d'un nom de moment, alors que tekila « vends-lui » est un ordre suivi d'une personne : tekila yandi madia, vends-lui de la nourriture.")
    ]
  }
});
