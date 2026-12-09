import { m, p, ch, tr, r, sc, si, pl, lv, unite, P, T, A, TAB, EX } from './n2-aides.mjs';

// ── U13, Bandundu : les vacances de Malu et Kimbuta chez Nkaka Mayala ──
const MALU = P('Malu', 'ado', 'f', 'tshirt', 'cannelle', 'tresses');
const KIMBUTA = P('Kimbuta', 'enfant', 'm', 'tshirt', 'cacao', 'ras');
const MAYALA = P('Nkaka Mayala', 'aine', 'm', 'chemise', 'brun', 'gris');

export const u13 = unite({
  id: 'u13',
  titre: 'Les animaux',
  objectif: "Nommer les animaux de la parcelle et de la brousse, les oiseaux et les insectes, et mettre leurs noms au pluriel pour les compter.",
  grammaire: ['g-animaux'],
  culture: {
    titre: 'Une chèvre pour la dot, un perroquet dans la forêt',
    texte:
      "Dans beaucoup de familles du Kongo-Central, du Kwango et du Kwilu, la liste de la dot que reçoit la famille de la fiancée comprend, à côté des pagnes, des boissons et de l'argent, une ou plusieurs chèvres. Il arrive qu'elles soient remplacées par leur prix en argent, mais beaucoup de familles tiennent à la bête vivante, qu'on amène le jour de la cérémonie au bout d'une corde. Chèvres, cochons et poules ne sont pas seulement de la viande : c'est l'épargne de la parcelle, qu'on vend le jour où il faut payer l'école ou l'hôpital.\n\n" +
      "Le nkusu, le perroquet gris à queue rouge, vit dans les forêts du pays, et on en voit encore en cage dans certaines parcelles, parce qu'il imite la voix des gens. Il est pourtant devenu rare à force d'être capturé : depuis 2016, son commerce entre pays est interdit par la convention internationale qui protège les espèces menacées."
  }
}, [
  // ═══════════ L1 : les bêtes de la parcelle ═══════════
  lv('u13-l1', 'Les bêtes de la parcelle', 'vocabulaire', [
    m('mbwa', 'mbwa', 'chien', 'nom', { autres: ['chienne'], pl: 'bambwa', cl: '1a/2 (Ø/ba-)', note: "Le proverbe dit : kana nge ke zola mono, zola mpi bambwa na mono, si tu m'aimes, aime aussi mes chiens." }),
    m('pusi', 'pusi', 'chat', 'nom', { autres: ['chatte'], pl: 'bapusi', cl: '1a/2 (Ø/ba-)', note: "On entend aussi mpusi.", av: true }),
    m('nkombo', 'nkombo', 'chèvre', 'nom', { autres: ['bouc', 'cabri'], pl: 'bankombo', cl: '1a/2 (Ø/ba-)', note: "Mwana ya nkombo : un chevreau." }),
    m('ngulu', 'ngulu', 'cochon', 'nom', { autres: ['porc', 'truie'], pl: 'bangulu', cl: '1a/2 (Ø/ba-)', note: "Mbisi ya ngulu : la viande de porc." }),
    m('ngombe', 'ngombe', 'vache', 'nom', { autres: ['bœuf', 'taureau'], pl: 'bangombe', cl: '1a/2 (Ø/ba-)', note: "Le même mot pour la vache et le bœuf. Mbisi ya ngombe : la viande de bœuf." }),
    m('dimeme', 'dimeme', 'mouton', 'nom', { autres: ['brebis', 'agneau'], pl: 'mameme', cl: '5/6 (di-/ma-)', note: "Pluriel en ma-, comme disu, meso.", av: true }),
    m('diaki', 'diaki', 'œuf', 'nom', { pl: 'maki', cl: '5/6 (di-/ma-)', note: "On l'écrit aussi dyaki. Pluriel : maki, des œufs.", av: true }),
    m('kudisa', 'kudisa', 'nourrir', 'verbe', { autres: ['donner à manger', 'faire manger'], note: "Vient de kudia, manger, avec -isa : « faire manger ». Disa bansusu : donne à manger aux poules." })
  ], {
    phrases: [
      p('Nkaka kele ti bankombo tanu.', 'Grand-père a cinq chèvres.'),
      p('Mbwa ke lala na nima ya nzo.', 'Le chien dort derrière la maison.'),
      p('Disa bansusu konso suka.', 'Donne à manger aux poules chaque matin.', { vf: ['Nourris les poules tous les matins.'] }),
      p('Pusi ke dia mbisi ya masa.', 'Le chat mange du poisson.'),
      p('Ngulu ke dia mingi.', 'Le cochon mange beaucoup.'),
      p('Mono me baka maki tatu.', "J'ai ramassé trois œufs."),
      p('Ngombe yai kele nene mingi!', 'Cette vache est vraiment grosse !'),
      p('Mameme kele na kilanga.', 'Les moutons sont au champ.'),
      p('Malu ke disa bankombo.', 'Malu donne à manger aux chèvres.'),
      p('Nsusu me buta diaki.', 'La poule a pondu un œuf.', { av: true })
    ],
    scene: sc('parcelle', 'matin', 'fleuve',
      [MALU('porte', 'droite', 'bassine'), MAYALA('parle', 'gauche', null, 'Malu, disa bankombo'), KIMBUTA('montre', 'gauche', 'oeuf', 'Nsusu me buta diaki!')],
      ['chevre', 'poule', 'chien'],
      "Six heures et demie à Bandundu, dans la grande parcelle de Nkaka Mayala, où Malu et son petit frère Kimbuta passent les vacances. Avant même le thé, il faut s'occuper des bêtes.",
      [
        r('Nkaka Mayala', 'Malu, disa bankombo ti bansusu.', 'Malu, donne à manger aux chèvres et aux poules.'),
        r('Malu', 'Ee, nkaka. Pusi mpi ke wa nzala.', 'Oui, grand-père. Le chat aussi a faim.'),
        r('Kimbuta', 'Nkaka, nsusu me buta diaki!', 'Grand-père, la poule a pondu un œuf !', { av: true }),
        r('Nkaka Mayala', 'Mbote! Baka yo malembe.', 'Bien ! Ramasse-le doucement.')
      ]),
    situations: [
      si("Ton grand-père te demande de donner à manger aux poules, mais tu es occupé. Tu le demandes à ton petit frère.", ['Disa bansusu!', 'Dia bansusu!', 'Tala bansusu!'], 0, "Disa : faire manger, nourrir. Dia bansusu voudrait dire « mange les poules » !"),
      si("Tu vois le chat manger le poisson posé sur la table. Tu cries pour prévenir ta mère.", ['Pusi ke dia mbisi ya masa!', 'Mbwa ke dia mbisi ya masa!', 'Pusi ke wa nzala ve.'], 0, "Pusi : le chat. Mbwa, c'est le chien."),
      si("Tu reviens du poulailler avec deux œufs. Tu le dis à ta grand-mère.", ['Mono me baka maki zole.', 'Mono me baka bansusu zole.', 'Mono me dia maki zole.'], 0, "Maki : des œufs, pluriel de diaki. Me dia, ce serait « j'ai mangé »."),
      si("Un ami te demande combien de chèvres a ton grand-père. Il en a cinq.", ['Yandi kele ti bankombo tanu.', 'Yandi kele ti bangulu tanu.', 'Yandi kele ti bankombo kumi.'], 0, "Bankombo : des chèvres. Bangulu, ce sont des cochons, et kumi veut dire dix.")
    ],
    plusLoin: [
      pl('kukama', 'traire', { av: true }),
      pl('mbuluku', 'âne'),
      pl('kinzenze', 'sauterelle, criquet', { av: true }),
      pl('nsusu ya bakala', 'coq', { av: true }),
      pl('mwana ya nkombo', 'chevreau')
    ]
  }),

  // ═══════════ L2 : les bêtes de la brousse ═══════════
  lv('u13-l2', 'Les bêtes de la brousse', 'vocabulaire', [
    m('nkima', 'nkima', 'singe', 'nom', { pl: 'bankima', cl: '1a/2 (Ø/ba-)' }),
    m('nioka', 'nioka', 'serpent', 'nom', { pl: 'banioka', cl: '1a/2 (Ø/ba-)', note: "On l'écrit aussi nyoka." }),
    m('ngandu', 'ngandu', 'crocodile', 'nom', { pl: 'bangandu', cl: '1a/2 (Ø/ba-)' }),
    m('nzau', 'nzau', 'éléphant', 'nom', { pl: 'banzau', cl: '1a/2 (Ø/ba-)' }),
    m('nkosi', 'nkosi', 'lion', 'nom', { autres: ['lionne'], pl: 'bankosi', cl: '1a/2 (Ø/ba-)' }),
    m('ngo', 'ngo', 'léopard', 'nom', { autres: ['panthère'], pl: 'bango', cl: '1a/2 (Ø/ba-)', av: true }),
    m('kutambula', 'kutambula', 'marcher', 'verbe', { autres: ['se promener', 'faire un pas'], note: "Kutambula na makulu : aller à pied." }),
    m('kudumuka', 'kudumuka', 'sauter', 'verbe', { autres: ['bondir'], av: true })
  ], {
    phrases: [
      p('Bankima ke zinga na mfinda.', 'Les singes vivent dans la forêt.'),
      p('Keba! Nioka kele na nzila.', 'Attention ! Il y a un serpent sur le chemin.'),
      p('Ngandu kele na nzadi.', 'Il y a un crocodile dans la rivière.', { vf: ['Le crocodile est dans le fleuve.'] }),
      p('Nzau kele nene kuluta ngombe.', "L'éléphant est plus grand que la vache."),
      p('Nkosi ke tambula na mpimpa.', 'Le lion marche la nuit.'),
      p('Nkima ke dumuka nswalu.', 'Le singe saute vite.'),
      p('Mono me mona ngo ve.', "Je n'ai pas vu de léopard."),
      p('Nkaka monaka nzau na mfinda.', 'Grand-père a vu un éléphant dans la forêt.'),
      p('Bana, beno tambula malembe!', 'Les enfants, marchez doucement !'),
      p('Ngandu ke dia mbisi ya masa.', 'Le crocodile mange des poissons.')
    ],
    scene: sc('fleuve', 'soir', 'fleuve',
      [KIMBUTA('montre', 'droite', null, 'Nkaka, tala nkima!'), MAYALA('assis', 'gauche', null, 'Ngandu kele na nzadi.'), MALU('ecoute', 'gauche')],
      ['pirogue', 'singe', 'arbre'],
      "Fin d'après-midi au bord de la rivière, à la sortie de Bandundu. Nkaka Mayala s'est assis près des pirogues ; de l'autre côté de l'eau, un singe se balance dans un arbre.",
      [
        r('Kimbuta', 'Nkaka, tala nkima!', 'Grand-père, regarde le singe !'),
        r('Nkaka Mayala', 'Ee. Kansi keba: ngandu kele na nzadi.', 'Oui. Mais attention : il y a des crocodiles dans la rivière.'),
        r('Malu', 'Nkaka, nge monaka nzau na mfinda?', 'Grand-père, tu as déjà vu un éléphant dans la forêt ?'),
        r('Nkaka Mayala', 'Ee, ntama, ntangu mono vandaka toko.', "Oui, il y a longtemps, quand j'étais jeune homme.")
      ]),
    situations: [
      si("Tu marches avec ton cousin sur un sentier et tu vois un serpent juste devant lui.", ['Keba! Nioka kele na nzila!', 'Tala! Nkima kele na nzila!', 'Tambula nswalu!'], 0, "Keba ! : attention ! Nioka : le serpent. Lui dire de marcher vite le ferait avancer droit dessus."),
      si("Ton petit frère veut se baigner dans la rivière où vivent des crocodiles.", ['Ve! Ngandu kele na nzadi!', 'Kwenda kuyobila na nzadi.', 'Nzau kele na nzadi.'], 0, "Ngandu, le crocodile : la bonne raison de rester au bord. La deuxième phrase l'encouragerait à y aller."),
      si("Ton ami te demande quel est le plus grand des animaux.", ['Nzau kele nene kuluta yonso.', 'Nkima kele nene kuluta yonso.', 'Nzau kele fioti.'], 0, "Nzau, l'éléphant. Kuluta yonso : plus que tous."),
      si("Tu racontes qu'hier tu as vu des singes dans la forêt.", ['Mazono mono monaka bankima na mfinda.', 'Mbasi mono ta mona bankima na mfinda.', 'Mono me mona nkima ve.'], 0, "Mazono et le passé en -aka : monaka. Mbasi et ta, c'est pour demain.")
    ],
    plusLoin: [
      pl('mpakasa', 'buffle'),
      pl('nguvu', 'hippopotame'),
      pl('kimpenzi', 'chimpanzé', { av: true }),
      pl('ngulubu', 'sanglier, phacochère', { av: true })
    ]
  }),

  // ═══════════ L3 : grammaire, le pluriel des animaux ═══════════
  lv('u13-l3', 'Une chèvre, des chèvres', 'grammaire', [
    m('ndeke', 'ndeke', 'oiseau', 'nom', { pl: 'bandeke', cl: '1a/2 (Ø/ba-)' }),
    m('nzi', 'nzi', 'mouche', 'nom', { pl: 'banzi', cl: '1a/2 (Ø/ba-)' }),
    m('nyosi', 'nyosi', 'abeille', 'nom', { pl: 'banyosi', cl: '1a/2 (Ø/ba-)', note: "Le même mot désigne souvent le miel, la chose des abeilles. On l'écrit aussi niosi.", av: true }),
    m('mpuku', 'mpuku', 'souris', 'nom', { autres: ['rat'], pl: 'bampuku', cl: '1a/2 (Ø/ba-)' }),
    m('kuyimba', 'kuyimba', 'chanter', 'verbe', { note: "Pour les gens comme pour les oiseaux. Kuyimba na dibundu : chanter à l'église." })
  ], {
    fiche: 'g-animaux',
    phrases: [
      p('Bandeke ke yimba na suka.', 'Les oiseaux chantent le matin.'),
      p('Banzi kele mingi na zandu.', 'Il y a beaucoup de mouches au marché.'),
      p('Nkaka kele ti mameme kumi.', 'Grand-père a dix moutons.'),
      p('Mpuku mosi, bampuku zole.', 'Une souris, deux souris.'),
      p('Bambwa tatu ke lala na nzila.', 'Trois chiens dorment sur le chemin.'),
      p('Keba, banyosi kele mingi!', "Attention, il y a beaucoup d'abeilles !"),
      p('Mwana ya nkombo ke landa mama na yandi.', 'Le chevreau suit sa mère.'),
      p('Pusi me simba mpuku.', 'Le chat a attrapé une souris.')
    ],
    exercices: [
      ch('Quel est le pluriel de nkombo, la chèvre ?', ['bankombo', 'minkombo', 'mankombo'], 0, "Comme la plupart des noms d'animaux, nkombo prend simplement ba- : bankombo."),
      ch('Quel est le pluriel de dimeme, le mouton ?', ['mameme', 'badimeme', 'bimeme'], 0, "Les noms en di- changent di- en ma- : dimeme, mameme ; diaki, maki."),
      tr('Nkaka kele ti ___ tanu.', 'Grand-père a cinq chèvres.', ['bankombo', 'nkombo', 'mankombo'], 0, "Avec un nombre à partir de deux, le nom se met au pluriel : bankombo tanu."),
      tr('Bandeke ke ___ na suka.', 'Les oiseaux chantent le matin.', ['yimba', 'kuyimba', 've'], 0, "Après ke, le verbe perd son ku- : ke yimba."),
      ch('Où se met le nombre ?', ['Après le nom : bambwa tatu', 'Avant le nom : tatu bambwa', 'Au début de la phrase'], 0, "Comme toutes les précisions, le nombre suit le nom : bambwa tatu, trois chiens."),
      ch('« Pusi me simba mpuku » veut dire…', ['Le chat a attrapé une souris.', 'La souris a attrapé le chat.', 'Le chat cherche une souris.'], 0, "Celui qui agit vient en premier : pusi, le chat. Mpuku, la souris, vient après le verbe."),
      tr('Mwana ya nkombo ke landa mama ___ yandi.', 'Le chevreau suit sa mère.', ['na', 'ya', 'ti'], 0, "Devant un pronom (yandi), le possessif prend na : mama na yandi."),
      ch('Quel est le pluriel de diaki, l’œuf ?', ['maki', 'badiaki', 'bidiaki'], 0, "Diaki fait partie du groupe di-/ma- : maki, des œufs.", { av: true })
    ],
    scene: sc('parcelle', 'midi', 'fleuve',
      [KIMBUTA('court', 'droite', null, 'Bankombo tanu, bansusu kumi!'), MALU('ecrit', 'gauche', 'cahier'), MAYALA('assis', 'gauche')],
      ['chevre', 'poule', 'oiseau'],
      "Midi. Nkaka Mayala veut savoir combien de bêtes il lui reste après le marché de la semaine. Kimbuta compte en courant d'un coin de la cour à l'autre, et Malu note tout dans un cahier.",
      [
        r('Kimbuta', 'Bankombo tanu, bansusu kumi!', 'Cinq chèvres, dix poules !'),
        r('Malu', 'Mpi mameme? Nkaka kele ti mameme ikwa?', 'Et les moutons ? Grand-père a combien de moutons ?'),
        r('Kimbuta', 'Mameme zole, ti bangulu tatu.', 'Deux moutons, et trois cochons.')
      ]),
    situations: [
      si("Tu as vu trois chiens dans la rue en revenant de l'école. Tu le racontes.", ['Mono monaka bambwa tatu.', 'Mono monaka mbwa mosi.', 'Mono monaka tatu bambwa.'], 0, "Le nombre se met après le nom : bambwa tatu. Mbwa mosi, ce n'est qu'un seul chien."),
      si("Ta mère te demande combien d'œufs tu as ramassés. Tu en as quatre.", ['Maki iya.', 'Diaki iya.', 'Bansusu iya.'], 0, "À partir de deux, le pluriel : maki iya. Bansusu, ce sont les poules.", { av: true }),
      si("Au marché, les mouches tournent autour du poisson. Tu le fais remarquer à ta mère.", ['Banzi kele mingi na zulu ya mbisi ya masa.', 'Bandeke kele mingi na zulu ya mbisi ya masa.', 'Mbisi ya masa kele mbote mingi.'], 0, "Banzi : des mouches. Bandeke, ce sont des oiseaux.")
    ]
  }),

  // ═══════════ L4 : dialogue, le perroquet donne l'alerte ═══════════
  lv('u13-l4', "Le perroquet donne l'alerte", 'dialogue', [
    m('nkusu', 'nkusu', 'perroquet', 'nom', { pl: 'bankusu', cl: '1a/2 (Ø/ba-)', note: "Le perroquet gris à queue rouge des forêts du Congo.", av: true }),
    m('mukila', 'mukila', 'queue', 'nom', { autres: ["queue (d'un animal)"], pl: 'mikila', cl: '3/4 (mu-/mi-)', av: true }),
    m('nkanda', 'nkanda', 'peau', 'nom', { autres: ['cuir'], pl: 'bankanda', cl: '1a/2 (Ø/ba-)', note: "La peau des gens et des bêtes. En kikongo, le même mot veut aussi dire « papier, écrit » : c'est lui qu'on retrouve dans nzo-nkanda, l'école.", av: true })
  ], {
    phrases: [],
    dialogue: {
      contexte: "Un soir, dans la parcelle de Nkaka Mayala, le vieux perroquet de la maison se met à crier sans s'arrêter.",
      personnes: { A: 'Malu', B: 'Nkaka Mayala' },
      repliques: [
        r('A', 'Nkaka! Nkusu ke sala makelele mingi!', 'Grand-père ! Le perroquet crie très fort !'),
        r('B', 'Sambu na inki? Yandi me mona inki?', "Pourquoi ? Qu'est-ce qu'il a vu ?"),
        r('A', 'Tala kuna! Nioka mosi kele na nsi ya mesa!', 'Regarde là-bas ! Il y a un serpent sous la table !'),
        r('B', 'Kwisa pene-pene ve. Mono ta tala.', "Ne t'approche pas. Je vais regarder."),
        r('B', 'Ve, yo kele nioka ve. Yo kele nkanda ya nioka kaka.', "Non, ce n'est pas un serpent. C'est seulement une peau de serpent."),
        r('A', 'Nkanda ya nioka? Nioka kele wapi?', 'Une peau de serpent ? Et le serpent, il est où ?'),
        r('B', 'Nioka ke katula nkanda na yandi. Yo me kwenda na mfinda.', 'Le serpent change de peau. Il est reparti dans la brousse.', { av: true }),
        r('A', 'Mono ke zola banioka ve!', "Moi, je n'aime pas les serpents !"),
        r('B', 'Nkusu na beto kele ti mayele: yandi ke keba lupangu!', 'Notre perroquet est malin : il surveille la parcelle !'),
        r('A', 'Ee! Mpi mukila na yandi ya mbwaki kele kitoko.', 'Oui ! Et sa queue rouge est belle.')
      ]
    },
    exercices: [
      ch('Pourquoi le perroquet crie-t-il ?', ['Il a vu quelque chose sous la table.', 'Il a faim.', 'Un voleur est entré.'], 0, "Malu voit tout de suite pourquoi : « Nioka mosi kele na nsi ya mesa ! »"),
      ch("Qu'y a-t-il vraiment sous la table ?", ['Une peau de serpent', 'Un serpent vivant', 'Un chat'], 0, "« Yo kele nkanda ya nioka kaka » : seulement une peau de serpent."),
      ch('Où est parti le serpent ?', ['Dans la brousse', 'Dans la rivière', 'Chez le voisin'], 0, "« Yo me kwenda na mfinda. »"),
      ch('De quelle couleur est la queue du perroquet ?', ['Rouge', 'Noire', 'Blanche'], 0, "« Mukila na yandi ya mbwaki » : sa queue rouge.")
    ],
    scene: sc('parcelle', 'soir', 'fleuve',
      [MALU('montre', 'droite', null, 'Tala kuna!'), MAYALA('parle', 'gauche', null, 'Yo kele nioka ve.'), KIMBUTA('ecoute', 'gauche')],
      ['table', 'oiseau', 'serpent'],
      "Sept heures du soir. Le perroquet de la maison crie dans sa cage depuis cinq minutes. Malu s'approche de la vieille table de la cour et recule d'un bond."),
    situations: [
      si("Ton petit frère veut ramasser la peau de serpent pour jouer avec. Tu l'en empêches.", ['Simba yo ve!', 'Simba yo nswalu!', 'Disa yo!'], 0, "Simba yo ve : ne la touche pas. Ve à la fin transforme l'ordre en défense."),
      si("Tu montres à ton ami la belle queue rouge du perroquet.", ['Tala mukila na yandi ya mbwaki!', 'Tala nkanda na yandi ya mbwaki!', 'Tala mukila na yandi ya ndombe!'], 0, "Mukila : la queue ; mbwaki : rouge. Ndombe, ce serait noir."),
      si("Le chien aboie depuis ce matin. Ta grand-mère demande ce qui se passe : tu as vu un serpent près de lui.", ['Yandi me mona nioka.', 'Yandi me dia nioka.', 'Yandi me simba nkusu.'], 0, "Me mona : il a vu. Les deux autres phrases racontent une tout autre histoire.")
    ]
  })
], {
  images: { mbwa: 'chien', pusi: 'chat', nkombo: 'chevre', ngulu: 'cochon', ngombe: 'vache', diaki: 'oeuf', nkima: 'singe', nioka: 'serpent', ngandu: 'crocodile', ndeke: 'oiseau' },
  noms: ['malu', 'kimbuta'],
  fiche: {
    id: 'g-animaux',
    titre: 'Une chèvre, des chèvres : le pluriel des animaux',
    resume: "Presque tous les noms d'animaux prennent ba- au pluriel (bankombo, bambwa) ; ceux en di- passent à ma- (dimeme, mameme). Le nombre se met après.",
    blocs: [
      T("Les noms d'animaux du kikongo ya leta commencent très souvent par une consonne doublée d'un m ou d'un n : nkombo, ngulu, mbwa, nkima, ndeke. Pour le pluriel, ils suivent tous la règle la plus simple de la langue : on ajoute ba- devant, sans rien toucher d'autre. Une chèvre, nkombo ; des chèvres, bankombo."),
      TAB(['Un animal', 'Plusieurs', 'Français'], [
        ['mbwa', 'bambwa', 'chien(s)'],
        ['nkombo', 'bankombo', 'chèvre(s)'],
        ['ngulu', 'bangulu', 'cochon(s)'],
        ['nsusu', 'bansusu', 'poule(s)'],
        ['ndeke', 'bandeke', 'oiseau(x)'],
        ['nioka', 'banioka', 'serpent(s)'],
        ['nzi', 'banzi', 'mouche(s)']
      ]),
      T("Quelques noms commencent par di-. Ceux-là changent leur début au pluriel, comme disu (œil) devient meso : di- devient ma-. Dimeme, un mouton ; mameme, des moutons. Diaki, un œuf ; maki, des œufs. C'est un petit groupe : retiens-le par cœur."),
      TAB(['Un', 'Plusieurs', 'Français'], [
        ['dimeme', 'mameme', 'mouton(s)'],
        ['diaki', 'maki', 'œuf(s)']
      ]),
      T("Pour compter, le nombre vient après le nom, comme toutes les précisions : bankombo tanu, cinq chèvres ; mameme kumi, dix moutons. Pour dire qu'on possède des bêtes, prends kele ti, « être avec » : nkaka kele ti bangulu tatu, grand-père a trois cochons. Et pour préciser mâle ou femelle, ou petit, tu connais déjà les mots de la famille : mwana ya nkombo, un chevreau, « enfant de chèvre »."),
      EX(
        ['Nkaka kele ti bankombo tanu.', 'Grand-père a cinq chèvres.'],
        ['Bandeke ke yimba na suka.', 'Les oiseaux chantent le matin.'],
        ['Mameme kele na kilanga.', 'Les moutons sont au champ.'],
        ['Mpuku mosi, bampuku zole.', 'Une souris, deux souris.']
      ),
      A("Pour parler d'un animal, on emploie surtout yo, le pronom des choses : yo ke dia, il mange. Mais pour le chien de la maison ou le perroquet qu'on aime bien, beaucoup de gens disent yandi, comme pour une personne. Les deux se comprennent.")
    ]
  }
});
