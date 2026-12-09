import { m, p, ch, tr, r, sc, si, pl, lv, unite, P, T, A, TAB, EX } from './n2-aides.mjs';

// ── U16, Boma : Nkaka Lusala apprend la moambe à Ndofunsu et Nzeza ──
const NDOFUNSU = P('Ndofunsu', 'ado', 'm', 'tshirt', 'cacao', 'afro');
const NZEZA = P('Nzeza', 'ado', 'f', 'robe', 'noisette', 'tresses');
const LUSALA = P('Nkaka Lusala', 'aine', 'f', 'pagne', 'brun', 'foulard');

export const u16 = unite({
  id: 'u16',
  titre: 'La cuisine',
  objectif: "Nommer les ustensiles de la cuisine, dire ce qu'on fait pour préparer un plat, et donner des consignes à l'impératif.",
  grammaire: ['g-imperatif'],
  culture: {
    titre: 'Moambe, chikwangue et mbabula',
    texte:
      "La moambe, mwamba, est la sauce des grands jours : on fait bouillir les noix de palme, on les pile au mortier, on en tire un jus épais et rouge, et on y laisse mijoter le poulet. Servie avec du riz ou de la chikwangue, c'est un des plats que les Congolais citent en premier quand on leur demande ce qu'ils mangent chez eux.\n\n" +
      "La chikwangue, kwanga, demande encore plus de patience. Les racines de manioc trempent plusieurs jours dans l'eau pour perdre leur amertume, puis on les épluche, on les pile, on pétrit la pâte, on l'enveloppe dans des feuilles et on la fait cuire longuement. Les mamans du Kongo-Central en vendent jusque dans les marchés de Kinshasa. Et tout cela se cuit souvent sur le mbabula, le petit brasero de métal que fabriquent les forgerons du quartier, et qu'on remplit de charbon de bois."
  }
}, [
  // ═══════════ L1 : les ustensiles ═══════════
  lv('u16-l1', 'Marmite, mortier et mbabula', 'vocabulaire', [
    m('nzungu', 'nzungu', 'marmite', 'nom', { autres: ['casserole'], pl: 'banzungu', cl: '1a/2 (Ø/ba-)', note: "Nzungu ya nene : la grande marmite des jours de fête." }),
    m('mbabula', 'mbabula', 'brasero', 'nom', { autres: ['réchaud à charbon'], pl: 'bambabula', cl: '1a/2 (Ø/ba-)', note: "Le petit fourneau de métal qu'on remplit de makala, le charbon de bois. Le mot est connu dans tout l'ouest du pays." }),
    m('kinu', 'kinu', 'mortier', 'nom', { pl: 'binu', cl: '7/8 (ki-/bi-)', note: "Le grand mortier de bois où l'on pile le saka-saka, les noix de palme ou le piment.", av: true }),
    m('lutu', 'lutu', 'cuillère', 'nom', { autres: ['louche'], pl: 'balutu', cl: '1a/2 (Ø/ba-)', note: "Lutu ya nene : la louche." }),
    m('kopo', 'kopo', 'gobelet', 'nom', { autres: ['verre', 'tasse'], pl: 'bakopo', cl: '1a/2 (Ø/ba-)' }),
    m('mbele', 'mbele', 'couteau', 'nom', { pl: 'bambele', cl: '1a/2 (Ø/ba-)' }),
    m('nkuni', 'nkuni', 'bois de chauffage', 'nom', { autres: ['bois', 'bûches'], note: "Le bois qu'on ramasse pour faire le feu." })
  ], {
    phrases: [
      p('Nzungu kele na zulu ya mbabula.', 'La marmite est sur le brasero.'),
      p('Pesa mono lutu, pardo.', "Passe-moi la cuillère, s'il te plaît."),
      p('Nwa masa na kopo.', "Bois de l'eau dans le gobelet."),
      p('Keba na mbele!', 'Attention au couteau !'),
      p('Nata nkuni sambu na tiya.', 'Apporte du bois pour le feu.'),
      p('Kinu kele na nima ya kikuku.', 'Le mortier est derrière la cuisine.'),
      p('Makala kele na mbabula.', 'Il y a du charbon dans le brasero.'),
      p('Nkaka ke lamba na nzungu ya nene.', 'Grand-mère cuisine dans la grande marmite.'),
      p('Bakopo yonso kele na mesa.', 'Tous les gobelets sont sur la table.'),
      p('Mbabula yai kele ti tiya?', 'Ce brasero est allumé ?')
    ],
    scene: sc('cuisine-cour', 'matin', 'fleuve',
      [LUSALA('parle', 'droite', null, 'Pesa mono lutu, pardo.'), NDOFUNSU('porte', 'gauche', 'marmite'), NZEZA('ecoute', 'gauche')],
      ['mbabula', 'mortier', 'cuillere', 'verre'],
      "Samedi, neuf heures, dans une parcelle de Boma. Nkaka Lusala a promis d'apprendre la moambe de poulet à ses petits-enfants, Ndofunsu et Nzeza. Dans la cuisine de la cour, le mbabula chauffe déjà.",
      [
        r('Nkaka Lusala', 'Ndofunsu, nata nzungu ya nene.', 'Ndofunsu, apporte la grande marmite.'),
        r('Ndofunsu', 'Tala yo, nkaka. Mbabula kele ti tiya?', 'La voilà, grand-mère. Le brasero est allumé ?'),
        r('Nkaka Lusala', 'Ee. Nzeza, pesa mono lutu, pardo.', "Oui. Nzeza, passe-moi la cuillère, s'il te plaît."),
        r('Nzeza', 'Ee, nkaka. Mbele mpi?', 'Oui, grand-mère. Le couteau aussi ?')
      ]),
    situations: [
      si("Ton frère tient la cuillère dont tu as besoin. Tu la lui demandes poliment.", ['Pesa mono lutu, pardo.', 'Pesa mono mbele, pardo.', 'Pesa mono kopo, pardo.'], 0, "Lutu : la cuillère. Mbele, c'est le couteau, et kopo, le gobelet."),
      si("Ton petit cousin s'amuse avec le couteau de cuisine.", ['Keba na mbele!', 'Keba na lutu!', 'Nata mbele!'], 0, "Keba na mbele : attention au couteau. Une cuillère n'a jamais blessé personne."),
      si("Le feu faiblit sous la marmite. Tu demandes à ton frère d'aller chercher du bois.", ['Nata nkuni!', 'Nata masa!', 'Nata kopo!'], 0, "Nkuni : le bois de chauffage. L'eau éteindrait le feu !"),
      si("Ton ami a soif. Tu lui proposes de l'eau dans un gobelet.", ['Nwa masa na kopo yai.', 'Dia masa na kopo yai.', 'Nwa masa na nzungu yai.'], 0, "Kunwa : boire. Et on boit dans un kopo, pas dans la marmite.")
    ],
    plusLoin: [
      pl('sani', 'assiette (on dit aussi malonga)', { av: true }),
      pl('kusesa', 'tamiser', { av: true }),
      pl('nzungu ya ntoto', 'marmite en terre cuite', { av: true }),
      pl('kupedisa', 'allumer (le feu)', { av: true })
    ]
  }),

  // ═══════════ L2 : les gestes de la cuisine ═══════════
  lv('u16-l2', 'Couper, frire, griller', 'vocabulaire', [
    m('kuzenga', 'kuzenga', 'couper', 'verbe', { autres: ['trancher', 'découper'], note: "Zenga tomati : coupe les tomates. Kuzenga nsuki : couper les cheveux." }),
    m('kutula', 'kutula', 'mettre', 'verbe', { autres: ['poser', 'placer'], note: "Tula mungwa : mets du sel. Tula yo na mesa : pose-le sur la table." }),
    m('kukalinga', 'kukalinga', 'frire', 'verbe', { autres: ['faire frire'], note: "Kukalinga makondo : faire frire des bananes plantains.", av: true }),
    m('kuyoka', 'kuyoka', 'griller', 'verbe', { autres: ['rôtir', 'brûler', 'fumer (le poisson)'], note: "Nguba ya kuyoka : des arachides grillées ; mbisi ya kuyoka : de la viande grillée." }),
    m('kutokuta', 'kutokuta', 'bouillir', 'verbe', { autres: ['bouillonner'], note: "Masa me tokuta : l'eau bout.", av: true }),
    m('pilipili', 'pilipili', 'piment', 'nom', { pl: 'bapilipili', cl: '1a/2 (Ø/ba-)', note: "Pilipili kele ngolo : le piment est fort." }),
    m('tomati', 'tomati', 'tomate', 'nom', { pl: 'batomati', cl: '1a/2 (Ø/ba-)', note: "Vient du français." }),
    m('loso', 'loso', 'riz', 'nom', { note: "Loso ti madesu : du riz aux haricots, le plat de midi des petits restaurants de rue." })
  ], {
    phrases: [
      p('Zenga tomati ti pilipili.', 'Coupe les tomates et le piment.'),
      p('Tula mungwa fioti.', 'Mets un peu de sel.'),
      p('Kalinga mbisi ya masa na mafuta.', "Fais frire le poisson dans l'huile.", { av: true }),
      p('Nkaka ke yoka nsusu na tiya.', 'Grand-mère grille le poulet sur le feu.'),
      p('Masa me tokuta.', "L'eau bout.", { av: true }),
      p('Tula loso na nzungu.', 'Mets le riz dans la marmite.'),
      p('Pilipili yai kele ngolo mingi!', 'Ce piment est très fort !'),
      p('Mono ke zola loso ti madesu.', 'Je voudrais du riz aux haricots.'),
      p('Zenga mbisi na bitini ya fioti.', 'Coupe la viande en petits morceaux.'),
      p('Kana masa me tokuta, tula loso.', "Quand l'eau bout, mets le riz.", { av: true })
    ],
    scene: sc('cuisine-cour', 'midi', 'fleuve',
      [LUSALA('montre', 'droite', null, 'Zenga tomati ti pilipili.'), NZEZA('assis', 'gauche', 'tomate', 'Pilipili yai kele ngolo mingi!'), NDOFUNSU('debout', 'gauche')],
      ['tomate', 'piment', 'marmite', 'riz'],
      "Onze heures. Le poulet est découpé, et il reste tout le reste à préparer. Nzeza s'est assise sur un tabouret avec une planche sur les genoux ; Ndofunsu surveille la marmite d'eau.",
      [
        r('Nkaka Lusala', 'Nzeza, zenga tomati ti pilipili.', 'Nzeza, coupe les tomates et le piment.'),
        r('Nzeza', 'Ee, nkaka. Pilipili yai kele ngolo mingi!', 'Oui, grand-mère. Ce piment est très fort !'),
        r('Nkaka Lusala', 'Ndofunsu, kana masa me tokuta, tula loso.', "Ndofunsu, quand l'eau bout, mets le riz.", { av: true })
      ]),
    situations: [
      si("Tu surveilles le feu et tu demandes à ta sœur de couper les tomates.", ['Zenga tomati, pardo.', 'Tula tomati, pardo.', 'Yoka tomati, pardo.'], 0, "Zenga : couper. Tula, c'est mettre, et yoka, griller."),
      si("Ton père goûte la sauce et la trouve fade. Tu dis à ton frère d'ajouter un peu de sel.", ['Tula mungwa fioti.', 'Tula pilipili mingi.', 'Katula mungwa.'], 0, "Tula : mettre ; fioti : un peu. Katula mungwa voudrait dire « enlève le sel »."),
      si("Ton ami de passage veut croquer un piment entier. Tu le préviens.", ['Pilipili yai kele ngolo mingi!', 'Pilipili yai kele kitoko!', 'Dia pilipili yonso!'], 0, "Ngolo mingi : très fort. La troisième phrase l'encouragerait à tout manger !"),
      si("Tu veux savoir si l'eau bout déjà pour y verser le riz.", ['Masa me tokuta?', 'Masa me yuma?', 'Loso me tokuta?'], 0, "Me tokuta : ça bout. Me yuma voudrait dire « c'est sec ».", { av: true })
    ],
    plusLoin: [
      pl('kumina', 'avaler'),
      pl('matembele', 'feuilles de patate douce', { av: true }),
      pl('ngai-ngai', 'oseille de Guinée', { av: true }),
      pl('mbika', 'graines de courge', { av: true })
    ]
  }),

  // ═══════════ L3 : grammaire, l'impératif ═══════════
  lv('u16-l3', 'Pile, mélange, goûte !', 'grammaire', [
    m('kusangisa', 'kusangisa', 'mélanger', 'verbe', { autres: ['mêler', 'remuer'], av: true }),
    m('kututa', 'kututa', 'piler', 'verbe', { autres: ['écraser au mortier'], note: "Kututa saka-saka : piler les feuilles de manioc au mortier.", av: true }),
    m('sukadi', 'sukadi', 'sucre', 'nom', { note: "On entend aussi sukali.", av: true })
  ], {
    fiche: 'g-imperatif',
    phrases: [
      p('Tuta ngazi na kinu.', 'Pile les noix de palme dans le mortier.', { av: true }),
      p('Beno sangisa yo malembe.', 'Mélangez doucement.', { av: true }),
      p('Tula sukadi mingi ve!', 'Ne mets pas trop de sucre !'),
      p('Beto lamba madia ya nkokila.', 'Préparons le repas du soir.'),
      p('Kwenda kusumba tomati na zandu.', 'Va acheter des tomates au marché.'),
      p('Zenga, ebuna tula na nzungu.', 'Coupe, puis mets dans la marmite.'),
      p('Pardo, pesa mono sukadi.', "S'il te plaît, donne-moi le sucre."),
      p('Simba nzungu ve, yo ke pia!', 'Ne touche pas la marmite, elle brûle !', { av: true })
    ],
    exercices: [
      ch('Comment dis-tu à UNE personne « coupe ! » ?', ['Zenga!', 'Beno zenga!', 'Kuzenga!'], 0, "Pour une personne : le verbe nu, sans ku-. Kuzenga, c'est l'infinitif."),
      ch('Et à plusieurs personnes ?', ['Beno zenga!', 'Zenga!', 'Beto zenga!'], 0, "Beno devant le verbe : vous. Beto zenga voudrait dire « coupons ! »."),
      tr('Tula sukadi mingi ___!', 'Ne mets pas trop de sucre !', ['ve', 'mpi', 'kaka'], 0, "Pour défendre, on garde l'ordre et on ajoute ve à la fin."),
      tr('___ lamba madia ya nkokila.', 'Préparons le repas du soir.', ['Beto', 'Beno', 'Mono'], 0, "Beto + verbe : faisons-le ensemble."),
      tr('Kwenda ___ tomati na zandu.', 'Va acheter des tomates au marché.', ['kusumba', 'sumba', 'ke sumba'], 0, "Quand deux verbes se suivent, le deuxième garde son ku- : kwenda kusumba, aller acheter."),
      ch('Quelle phrase est la plus polie ?', ['Pardo, pesa mono sukadi.', 'Pesa mono sukadi!', 'Sukadi!'], 0, "Pardo adoucit l'ordre, comme « s'il te plaît »."),
      ch('« Zenga, ebuna tula na nzungu » veut dire…', ['Coupe, puis mets dans la marmite.', 'Coupe, mais ne mets pas dans la marmite.', 'Mets dans la marmite avant de couper.'], 0, "Ebuna enchaîne les étapes : ensuite, puis.")
    ],
    scene: sc('cuisine-cour', 'midi', 'fleuve',
      [LUSALA('parle', 'droite', null, 'Ndofunsu, tuta ngazi na kinu.'), NDOFUNSU('debout', 'gauche'), NZEZA('ecoute', 'gauche')],
      ['mortier', 'marmite', 'mbabula'],
      "Midi. Les noix de palme ont bouilli, elles sont molles et toutes rouges. Nkaka Lusala les verse dans le grand mortier et donne le pilon à Ndofunsu.",
      [
        r('Nkaka Lusala', 'Ndofunsu, tuta ngazi na kinu.', 'Ndofunsu, pile les noix de palme dans le mortier.', { av: true }),
        r('Ndofunsu', 'Ee, nkaka. Ebuna?', 'Oui, grand-mère. Et après ?'),
        r('Nkaka Lusala', 'Tula yo na nzungu, ebuna sangisa malembe.', 'Mets-les dans la marmite, puis mélange doucement.', { av: true }),
        r('Nkaka Lusala', 'Nzeza, tula sukadi ve! Mungwa fioti kaka.', 'Nzeza, ne mets pas de sucre ! Juste un peu de sel.')
      ]),
    situations: [
      si("Ton petit frère et ta petite sœur traînent après le repas. Tu leur dis à tous les deux de laver les assiettes.", ['Beno yobisa malonga!', 'Yobisa malonga!', 'Beto yobisa malonga!'], 0, "Ils sont deux : beno devant le verbe. Beto, ce serait « lavons », toi compris."),
      si("Ta sœur s'apprête à verser beaucoup de piment dans l'assiette du petit dernier. Tu l'arrêtes.", ['Tula pilipili mingi ve!', 'Tula pilipili mingi!', 'Zenga pilipili!'], 0, "Ve à la fin de l'ordre en fait une défense : ne mets pas."),
      si("Il manque des tomates. Tu envoies ton cousin en acheter au marché.", ['Kwenda kusumba tomati na zandu.', 'Kwenda kuteka tomati na zandu.', 'Kwisa kusumba tomati na zandu.'], 0, "Kwenda : va (là-bas). Kusumba : acheter ; kuteka, ce serait vendre."),
      si("Tu proposes à tes amis de préparer le repas tous ensemble.", ['Beto lamba madia!', 'Beno lamba madia!', 'Mono ta lamba madia.'], 0, "Beto + verbe : faisons-le ensemble. Avec beno, tu les laisserais travailler sans toi.")
    ]
  }),

  // ═══════════ L4 : dialogue, à table ═══════════
  lv('u16-l4', 'Le secret de la moambe', 'dialogue', [
    m('mwamba', 'mwamba', 'moambe', 'nom', { autres: ['sauce de noix de palme'], note: "La sauce rouge faite avec le jus des noix de palme pilées. Nsusu ya mwamba : le poulet à la moambe." }),
    m('ndambu', 'ndambu', 'part', 'nom', { autres: ['partie', 'morceau', 'moitié'], pl: 'bandambu', cl: '1a/2 (Ø/ba-)', note: "Ndambu ya madia : une part du repas. Ndambu ya bantu : une partie des gens." })
  ], {
    phrases: [],
    dialogue: {
      contexte: "Six heures du soir. La moambe a mijoté tout l'après-midi. Toute la famille s'installe dans la cour, et Ndofunsu goûte le premier.",
      personnes: { A: 'Ndofunsu', B: 'Nkaka Lusala' },
      repliques: [
        r('A', 'Nkaka, beto me mana kulamba?', 'Grand-mère, on a fini de cuisiner ?'),
        r('B', 'Ee. Meka mwamba, mwana na mono.', 'Oui. Goûte la moambe, mon enfant.'),
        r('A', 'Mbote kibeni! Inki mutindu nge me lamba yo?', "C'est vraiment bon ! Comment tu l'as préparée ?"),
        r('B', 'Ntete, mono tutaka ngazi na kinu.', "D'abord, j'ai pilé les noix de palme au mortier.", { av: true }),
        r('B', 'Ebuna mono tulaka nsusu na nzungu ti mafuta ya ngazi.', "Ensuite, j'ai mis le poulet dans la marmite avec le jus de palme.", { av: true }),
        r('A', 'Mpi pilipili?', 'Et le piment ?'),
        r('B', 'Pilipili fioti kaka. Bana ke zola pilipili mingi ve.', "Juste un peu. Les enfants n'aiment pas trop le piment."),
        r('A', 'Beto ta dia yo ti kwanga to ti loso?', 'On la mange avec de la chikwangue ou du riz ?'),
        r('B', 'Ti loso. Kansi nata ndambu ya mwamba na mama Mbuku.', 'Avec du riz. Mais apporte une part de moambe à Mama Mbuku.'),
        r('A', 'Sambu na inki?', 'Pourquoi ?'),
        r('B', 'Yandi kele na maladi. Madia ya mbote ta sadisa yandi.', 'Elle est malade. Un bon repas lui fera du bien.')
      ]
    },
    exercices: [
      ch('Par quoi commence la préparation de la moambe ?', ['Piler les noix de palme', 'Couper le poulet', 'Cuire le riz'], 0, "« Ntete, mono tutaka ngazi na kinu. » Ntete : d'abord."),
      ch('Pourquoi met-on peu de piment ?', ["Les enfants n'aiment pas trop le piment.", "Il n'y a plus de piment.", 'Grand-mère est malade.'], 0, "« Bana ke zola pilipili mingi ve. »"),
      ch('Avec quoi mangent-ils la moambe ?', ['Avec du riz', 'Avec de la chikwangue', 'Avec du pain'], 0, "Ndofunsu propose kwanga ou loso ; grand-mère répond « ti loso »."),
      ch('Pour qui est la part de moambe ?', ['Pour Mama Mbuku, la voisine malade', 'Pour le maître', 'Pour Nzeza'], 0, "« Nata ndambu ya mwamba na mama Mbuku… Yandi kele na maladi. »")
    ],
    scene: sc('cuisine-cour', 'soir', 'fleuve',
      [NDOFUNSU('mange', 'droite', 'cuillere', 'Mbote kibeni!'), LUSALA('rit', 'gauche'), NZEZA('assis', 'gauche')],
      ['marmite', 'riz', 'assiette'],
      "Six heures du soir. La grande marmite fume au milieu de la cour, à côté d'une bassine de riz blanc. Ndofunsu plonge sa cuillère le premier."),
    situations: [
      si("Tu goûtes le plat de ta tante : il est délicieux. Tu le lui dis.", ['Mbote kibeni!', 'Yo kele mpasi.', 'Tula mungwa fioti.'], 0, "Mbote kibeni : vraiment bon. Lui dire d'ajouter du sel, ce serait critiquer son plat."),
      si("Ta grand-mère t'envoie porter une part du repas à la voisine. Tu la lui tends.", ['Tala ndambu ya mwamba, mama.', 'Pesa mono ndambu ya mwamba, mama.', 'Mwamba kele wapi, mama?'], 0, "Tala : tiens, voici. Pesa mono, ce serait lui demander de te la donner."),
      si("Ta mère a préparé un plat que tu ne connais pas. Tu lui demandes comment elle l'a fait.", ['Inki mutindu nge me lamba yo?', 'Sambu na inki nge me lamba yo?', 'Nani me lamba yo?'], 0, "Inki mutindu : comment. Sambu na inki demande pourquoi, et nani, qui.")
    ]
  })
], {
  images: { nzungu: 'marmite', mbabula: 'mbabula', kinu: 'mortier', lutu: 'cuillere', kopo: 'verre', pilipili: 'piment', tomati: 'tomate', loso: 'riz', sukadi: 'sucre' },
  noms: ['ndofunsu', 'nzeza', 'lusala'],
  fiche: {
    id: 'g-imperatif',
    titre: "Coupe ! Mélangez ! L'impératif",
    resume: "Pour donner un ordre : le verbe sans ku- (zenga !) ; à plusieurs, beno devant (beno zenga !) ; ensemble, beto (beto zenga !) ; pour défendre, ve à la fin.",
    blocs: [
      T("Dans une cuisine, on donne des ordres toute la journée : coupe, mets, mélange, goûte. En kikongo ya leta, c'est la forme la plus simple qui soit : tu prends l'infinitif et tu enlèves ku-. Kuzenga, couper, donne zenga !, coupe ! Kutula, mettre, donne tula !"),
      TAB(['À qui ?', 'Forme', 'Exemple', 'Traduction'], [
        ['une personne', 'verbe nu', 'Zenga tomati.', 'Coupe les tomates.'],
        ['plusieurs personnes', 'beno + verbe', 'Beno sangisa malembe.', 'Mélangez doucement.'],
        ['nous, ensemble', 'beto + verbe', 'Beto lamba madia.', 'Préparons le repas.'],
        ['défendre', 'verbe … ve', 'Tula sukadi ve.', 'Ne mets pas de sucre.'],
        ['poliment', 'pardo + verbe', 'Pardo, pesa mono lutu.', "S'il te plaît, passe-moi la cuillère."]
      ]),
      T("Le complément se met après le verbe, comme d'habitude : tula loso na nzungu, mets le riz dans la marmite ; pesa mono lutu, donne-moi la cuillère. Et pour la défense, ve va tout au bout de la phrase : tula pilipili mingi ve, ne mets pas trop de piment."),
      T("Pour envoyer quelqu'un faire quelque chose, on enchaîne deux verbes, et le second garde son ku- : kwenda kusumba tomati, va acheter des tomates ; kwisa kudia, viens manger. Pour enchaîner les étapes d'une recette, ebuna (puis, ensuite) fait le lien : zenga, ebuna tula na nzungu."),
      EX(
        ['Zenga, ebuna tula na nzungu.', 'Coupe, puis mets dans la marmite.'],
        ['Beno yobisa malonga!', 'Lavez les assiettes !'],
        ['Kwenda kusumba tomati na zandu.', 'Va acheter des tomates au marché.'],
        ['Simba nzungu ve, yo ke pia!', 'Ne touche pas la marmite, elle brûle !', true]
      ),
      A("Un ordre sec peut sembler brutal, surtout à un aîné. Avec un adulte, commence par pardo, ou pose une question avec lenda : nge lenda pesa mono lutu ?, tu peux me passer la cuillère ? Entre enfants ou de la grand-mère aux petits-enfants, l'ordre direct passe très bien.")
    ]
  }
});
