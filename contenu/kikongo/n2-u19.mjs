import { m, p, ch, tr, r, sc, si, pl, lv, unite, P, T, A, TAB, EX } from './n2-aides.mjs';

// ── U19, Mbanza-Ngungu : Masiala compte à l'école, au marché et pour la tontine ──
const MASIALA = P('Masiala', 'ado', 'f', 'uniforme', 'brun', 'nattes');
const MASIALA_MAISON = P('Masiala', 'ado', 'f', 'robe', 'brun', 'nattes');
const NKANU = P('Nkanu', 'ado', 'm', 'uniforme', 'ebene', 'courts');
const MVEMBA = P('Tata Mvemba', 'adulte', 'm', 'chemise', 'cacao', 'ras');
const NZUZI = P('Mama Nzuzi', 'adulte', 'f', 'pagne', 'cannelle', 'foulard');
const LEMVO = P('Tata Lemvo', 'aine', 'm', 'chemise', 'noisette', 'gris');
const NLEMVO = P('Nlemvo', 'enfant', 'm', 'tshirt', 'brun', 'ras');

export const u19 = unite({
  id: 'u19',
  titre: 'Compter et calculer',
  objectif: "Dire les grands nombres, additionner, soustraire, multiplier et partager à voix haute, rendre la monnaie, emprunter et rembourser.",
  grammaire: ['g-calcul'],
  culture: {
    titre: 'Likelemba : la banque des mamans',
    texte:
      "Dans les marchés et les quartiers, beaucoup de mamans se regroupent en tontine, le likelemba, comme on dit à Kinshasa. Chaque semaine ou chaque mois, chacune verse la même somme, et toute la caisse revient à tour de rôle à l'une d'elles. Celle qui reçoit peut enfin acheter un stock de marchandises, payer l'école des enfants ou réparer le toit. Pas de banque, pas d'intérêts : tout repose sur la confiance et sur la parole donnée, et celle qui ne paie pas sa part le sait bien, tout le groupe le saura.\n\n" +
      "Au marché, tu remarqueras que les petits nombres se disent en kikongo, mais que les prix au-dessus de mille passent souvent au français, et les très grosses sommes, un téléphone, une moto, un loyer, se comptent volontiers en dollars. Savoir calculer vite dans les deux monnaies, c'est la première école des enfants qui aident leur mère à l'étal."
  }
}, [
  // ═══════════ L1 : en classe ═══════════
  lv('u19-l1', 'Additionner et partager', 'vocabulaire', [
    m('zero', 'zero', 'zéro', 'nombre', { note: "Vient du français.", av: true }),
    m('nimero', 'nimero', 'nombre', 'nom', { autres: ['numéro', 'chiffre'], pl: 'banimero', cl: '1a/2 (Ø/ba-)', note: "Vient du français « numéro ». Nimero ya telefone : le numéro de téléphone.", av: true }),
    m('milio', 'milio', 'million', 'nombre', { note: "Vient du français. Milio mosi : un million.", av: true }),
    m('kuyika', 'kuyika', 'ajouter', 'verbe', { autres: ['additionner', 'augmenter'], note: "Yika tanu : ajoute cinq.", av: true }),
    m('kukabula', 'kukabula', 'partager', 'verbe', { autres: ['diviser', 'distribuer'], note: "Kukabula mampa : partager le pain. En calcul, c'est diviser." }),
    m('tablo', 'tablo', 'tableau', 'nom', { autres: ['tableau noir'], pl: 'batablo', cl: '1a/2 (Ø/ba-)', note: "Vient du français. Sonika na tablo : écris au tableau.", av: true }),
    m('kalasi', 'kalasi', 'classe', 'nom', { autres: ['salle de classe'], pl: 'bakalasi', cl: '1a/2 (Ø/ba-)', note: "Vient du français.", av: true })
  ], {
    phrases: [
      p('Zole na tatu kele tanu.', 'Deux et trois font cinq.', { av: true }),
      p('Kabula mampa na bana zole.', 'Partage le pain entre les deux enfants.', { av: true }),
      p('Sonika nimero na tablo.', 'Écris le nombre au tableau.'),
      p('Kumi katula kumi, zero ke bikala.', 'Dix moins dix, il reste zéro.', { av: true }),
      p('Yika tanu na nkama mosi.', 'Ajoute cinq à cent.', { av: true }),
      p('Bana yonso ya kalasi ke tanga.', 'Tous les élèves de la classe comptent.'),
      p('Milio mosi kele mbongo mingi!', "Un million, c'est beaucoup d'argent !"),
      p('Nimero na nge kele ikwa?', 'Quel est ton numéro ?'),
      p('Kalasi na beto kele ti bana makumi iya.', 'Notre classe a quarante élèves.'),
      p('Tala tablo, beto tanga.', 'Regardez le tableau, on compte.')
    ],
    scene: sc('salle-de-classe', 'matin', 'savane',
      [MVEMBA('ecrit', 'droite', 'craie', 'Zole na tatu kele ikwa?'), MASIALA('parle', 'gauche', null, 'Kele tanu, tata!'), NKANU('assis', 'gauche')],
      ['tableau-noir', 'cahier'],
      "Huit heures, dans une école de Mbanza-Ngungu. Pour réveiller sa classe, Tata Mvemba fait du calcul mental en kikongo. Masiala lève la main la première, comme toujours.",
      [
        r('Tata Mvemba', 'Zole na tatu kele ikwa?', 'Deux et trois, ça fait combien ?'),
        r('Masiala', 'Kele tanu, tata!', 'Ça fait cinq, monsieur !'),
        r('Tata Mvemba', 'Mbote. Nkanu, kabula kumi na zole na bana tatu.', 'Bien. Nkanu, partage douze entre trois enfants.', { av: true }),
        r('Nkanu', 'Konso mwana iya!', 'Quatre chacun !')
      ]),
    situations: [
      si("Le maître demande combien font deux et trois.", ['Kele tanu.', 'Kele sambanu.', 'Kele zole.'], 0, "Zole (2) na tatu (3) : tanu (5)."),
      si("Tu as quatre mangues et ton ami n'en a pas. Tu proposes de partager.", ['Beto kabula bamanga.', 'Beto teka bamanga.', 'Beto yika bamanga.'], 0, "Kabula : partager. Teka, ce serait les vendre."),
      si("Du fond de la classe, tu ne vois pas le nombre écrit au tableau. Tu le demandes au maître.", ['Nimero yina kele ikwa, tata?', 'Tablo kele wapi, tata?', 'Mono ke sonika nimero, tata.'], 0, "Nimero yina kele ikwa ? : ce nombre-là, c'est combien ?"),
      si("Ton petit frère croit qu'un million, ce n'est pas grand-chose. Tu le corriges.", ['Milio mosi kele mbongo mingi!', 'Milio mosi kele mbongo fioti.', 'Milio kele zero.'], 0, "Mbongo mingi : beaucoup d'argent.")
    ],
    plusLoin: [
      pl('mbala zole', 'deux fois, le double'),
      pl('kalkile', 'calculer (du français)', { av: true }),
      pl('kumi-kumi', 'dix par dix', { av: true }),
      pl('ntalu ya mbote', 'un bon prix')
    ]
  }),

  // ═══════════ L2 : au marché ═══════════
  lv('u19-l2', 'Rendre la monnaie', 'vocabulaire', [
    m('kuvutula', 'kuvutula', 'rendre', 'verbe', { autres: ['rembourser', 'ramener', 'répondre'], note: "Vient de kuvutuka, revenir : faire revenir. Vutula mbongo : rendre la monnaie, rembourser." }),
    m('mfuka', 'mfuka', 'dette', 'nom', { pl: 'bamfuka', cl: '1a/2 (Ø/ba-)', note: "Kele ti mfuka : avoir une dette. Kufuta mfuka : payer sa dette.", av: true }),
    m('kudefa', 'kudefa', 'emprunter', 'verbe', { note: "Kudefa mbongo na muntu : emprunter de l'argent à quelqu'un." }),
    m('kudefisa', 'kudefisa', 'prêter', 'verbe', { note: "Vient de kudefa avec -isa : faire emprunter, donc prêter. Defisa mono… : prête-moi…", av: true }),
    m('ndonga', 'ndonga', 'file', 'nom', { autres: ['queue', 'rang', 'rangée'], pl: 'bandonga', cl: '1a/2 (Ø/ba-)', note: "Kusala ndonga, kuvanda na ndonga : faire la queue.", av: true }),
    m('litele', 'litele', 'litre', 'nom', { pl: 'balitele', cl: '1a/2 (Ø/ba-)', note: "Vient du français.", av: true }),
    m('kupima', 'kupima', 'mesurer', 'verbe', { av: true })
  ], {
    phrases: [
      p('Vutula mbongo na tata.', 'Rends la monnaie au monsieur.'),
      p('Mono kele ti mfuka ya mafunda zole.', "J'ai une dette de deux mille francs.", { av: true }),
      p('Mono lenda defa mbongo na nge?', "Je peux t'emprunter de l'argent ?"),
      p('Defisa mono funda mosi, pardo.', "Prête-moi mille francs, s'il te plaît.", { av: true }),
      p('Bantu ke sala ndonga na zandu.', 'Les gens font la queue au marché.', { av: true }),
      p('Litele mosi ya mafuta kele ntalu ikwa?', "Combien coûte un litre d'huile ?"),
      p('Pima nsinga yai.', 'Mesure ce fil.'),
      p('Mono ta vutula mbongo na nge mbasi.', "Je te rendrai l'argent demain."),
      p('Vanda na ndonga!', 'Fais la queue !'),
      p('Futa mfuka na nge.', 'Paie ta dette.')
    ],
    scene: sc('marche', 'midi', 'savane',
      [LEMVO('parle', 'droite', null, 'Nge ke tanga mbote!'), NZUZI('parle', 'gauche', 'huile'), MASIALA_MAISON('montre', 'gauche', 'argent', 'Tala funda mosi.')],
      ['huile', 'bidon', 'argent'],
      "Samedi midi, au marché. Mama Nzuzi vend de l'huile de palme au litre, versée d'un grand bidon jaune. Masiala tient la caisse : c'est elle qui rend la monnaie.",
      [
        r('Tata Lemvo', 'Litele mosi ya mafuta kele ntalu ikwa?', "Combien coûte un litre d'huile ?"),
        r('Mama Nzuzi', 'Mafunda iya. Masiala, vutula mbongo na tata.', 'Quatre mille. Masiala, rends la monnaie au monsieur.', { av: true }),
        r('Masiala', 'Nge pesaka mafunda tanu: tala funda mosi.', 'Vous avez donné cinq mille : voici mille.'),
        r('Tata Lemvo', 'Matondo, mwana na mono. Nge ke tanga mbote!', 'Merci, mon enfant. Tu sais bien compter !')
      ]),
    situations: [
      si("Un client te donne cinq mille francs pour un article à quatre mille. Tu lui rends la monnaie.", ['Tala funda mosi, tata.', 'Tala mafunda iya, tata.', 'Pesa mono funda mosi, tata.'], 0, "Cinq mille moins quatre mille : funda mosi, mille. Pesa mono, ce serait lui demander de l'argent."),
      si("Tu as oublié ton porte-monnaie. Tu demandes à ton ami de te prêter mille francs.", ['Defisa mono funda mosi, pardo.', 'Defa mono funda mosi, pardo.', 'Vutula mono funda mosi, pardo.'], 0, "Defisa mono : prête-moi. Vutula mono voudrait dire qu'il te doit déjà cet argent."),
      si("Au guichet, un monsieur passe devant tout le monde. Tu lui demandes de faire la queue.", ['Vanda na ndonga, tata!', 'Kwenda na ntwala, tata!', 'Telama, tata!'], 0, "Vanda na ndonga : mets-toi dans la file. Kwenda na ntwala l'encouragerait à passer devant !"),
      si("Ton voisin t'a prêté de l'argent la semaine dernière. Tu lui promets de le rembourser demain.", ['Mono ta vutula mbongo na nge mbasi.', 'Mono ta defa mbongo na nge mbasi.', 'Mono vutulaka mbongo na nge mazono.'], 0, "Ta vutula : je rendrai. Defa, ce serait lui emprunter encore !")
    ],
    plusLoin: [
      pl('metele', 'mètre (du français)', { av: true }),
      pl('kuteza', 'peser, mesurer', { av: true }),
      pl('bunene', 'la taille, la grandeur'),
      pl('makuta', "l'argent, la monnaie (mot ancien)", { av: true })
    ]
  }),

  // ═══════════ L3 : grammaire, calculer à voix haute ═══════════
  lv('u19-l3', 'Trois fois quatre', 'grammaire', [
    m('kuvukisa', 'kuvukisa', 'rassembler', 'verbe', { autres: ['réunir', 'regrouper'], note: "Vukisa mbongo yonso : rassemble tout l'argent.", av: true }),
    m('mosi-mosi', 'mosi-mosi', 'un par un', 'expression', { autres: ['un à un', 'chacun un'], note: "En répétant le nombre, on dit « par » : zole-zole, deux par deux.", av: true })
  ], {
    fiche: 'g-calcul',
    phrases: [
      p('Tatu mbala iya kele kumi na zole.', 'Trois fois quatre font douze.', { av: true }),
      p('Katula tatu na kumi.', 'Enlève trois de dix.', { av: true }),
      p('Nsambwadi ke bikala.', 'Il en reste sept.'),
      p('Funda mosi na nkama tanu.', 'Mille cinq cents.'),
      p('Vukisa mbongo yonso.', "Rassemble tout l'argent."),
      p('Konso muntu ke baka iya.', 'Chacun reçoit quatre.'),
      p('Bana ke kota mosi-mosi.', 'Les enfants entrent un par un.'),
      p('Nkama tanu mbala zole kele funda mosi.', 'Cinq cents fois deux font mille.', { av: true })
    ],
    exercices: [
      tr('Zole ___ tatu kele tanu.', 'Deux et trois font cinq.', ['na', 'ti', 'mbala'], 0, "Pour additionner, on dit na, « et » : zole na tatu."),
      tr('Tatu ___ iya kele kumi na zole.', 'Trois fois quatre font douze.', ['mbala', 'na', 'katula'], 0, "Mbala : fois. Tatu mbala iya, trois fois quatre.", { av: true }),
      ch('« Katula tatu na kumi, nsambwadi ke bikala » : quelle opération ?', ['10 − 3 = 7', '10 + 3 = 13', '3 × 10 = 30'], 0, "Katula : enlever. Bikala : rester. On enlève trois de dix, il en reste sept."),
      ch('Comment dit-on 1 500 ?', ['funda mosi na nkama tanu', 'nkama tanu na funda mosi', 'mafunda tanu'], 0, "Du plus grand au plus petit, reliés par na : mille, puis cinq cents."),
      tr('Kabula kumi na zole na bantu tatu: konso muntu ___.', 'Partage douze entre trois personnes : quatre chacun.', ['iya', 'tatu', 'zole'], 0, "Douze partagé en trois : iya, quatre.", { av: true }),
      ch('Comment dit-on « deux mille » ?', ['mafunda zole', 'funda zole', 'zole funda'], 0, "Funda prend le pluriel ma- dès qu'il y en a plusieurs, puis vient le nombre : mafunda zole."),
      ch('« Bana ke kota mosi-mosi » veut dire…', ['Les enfants entrent un par un.', 'Un seul enfant entre.', 'Les enfants entrent tous ensemble.'], 0, "En répétant le nombre, on dit « un par un », « deux par deux » (zole-zole).", { av: true })
    ],
    scene: sc('parcelle', 'soir', 'savane',
      [MASIALA_MAISON('parle', 'droite', null, 'Iya, nana, kumi na zole.'), NLEMVO('ecrit', 'gauche', 'cahier', 'Tatu mbala iya kele ikwa?')],
      ['lampe', 'table'],
      "Le soir, sous la lampe de la cour. Nlemvo, le petit frère de Masiala, bute sur sa table de multiplication. Sa grande sœur s'assoit à côté de lui.",
      [
        r('Nlemvo', 'Yaya, tatu mbala iya kele ikwa?', 'Grande sœur, trois fois quatre, ça fait combien ?', { av: true }),
        r('Masiala', 'Tanga: iya, nana, kumi na zole.', 'Compte : quatre, huit, douze.'),
        r('Nlemvo', 'Kumi na zole!', 'Douze !'),
        r('Masiala', 'Mbote. Sonika yo na mukanda na nge.', 'Bien. Écris-le sur ta feuille.')
      ]),
    situations: [
      si("Ta mère demande combien de mangues il reste si on en enlève trois sur dix.", ['Nsambwadi ke bikala.', 'Kumi na tatu ke bikala.', 'Tatu ke bikala.'], 0, "Dix moins trois : nsambwadi, sept. Kumi na tatu (treize), ce serait une addition."),
      si("Ton ami te demande combien font cinq cents fois deux.", ['Funda mosi.', 'Nkama nsambwadi.', 'Nkama tanu.'], 0, "Deux fois cinq cents : mille, funda mosi."),
      si("Le maître veut que les élèves sortent un par un. Tu le répètes à tes camarades.", ['Beto basika mosi-mosi.', 'Beto basika yonso.', 'Beto basika ve.'], 0, "Mosi-mosi : un par un. Yonso : tous à la fois.", { av: true })
    ]
  }),

  // ═══════════ L4 : dialogue, la tontine ═══════════
  lv('u19-l4', 'Les comptes de la tontine', 'dialogue', [
    m('likelemba', 'likelemba', 'tontine', 'nom', { autres: ['caisse commune'], note: "Le mot vient de Kinshasa et du lingala ; tout le monde le comprend.", av: true })
  ], {
    phrases: [],
    dialogue: {
      contexte: "Dimanche soir. Mama Nzuzi tient la caisse du likelemba de son groupe de vendeuses. Elle demande à Masiala de l'aider à compter.",
      personnes: { A: 'Mama Nzuzi', B: 'Masiala' },
      repliques: [
        r('A', 'Masiala, kwisa kusadisa mono kutanga mbongo ya likelemba.', "Masiala, viens m'aider à compter l'argent de la tontine."),
        r('B', 'Ee, mama. Bamama ikwa me futa?', 'Oui, maman. Combien de mamans ont payé ?'),
        r('A', 'Bamama kumi. Konso mama ke futa mafunda tanu.', 'Dix mamans. Chacune paie cinq mille.'),
        r('B', 'Mafunda tanu mbala kumi kele mafunda makumi tanu.', 'Cinq mille fois dix, ça fait cinquante mille.', { av: true }),
        r('A', 'Kansi tala: mbongo yai kele mafunda makumi iya na tanu kaka.', "Mais regarde : il n'y a que quarante-cinq mille."),
        r('B', 'Ebuna mafunda tanu me konda. Nani futaka ve?', "Alors il manque cinq mille. Qui n'a pas payé ?"),
        r('A', 'Mama Lusamba. Yandi kele ti mfuka.', 'Mama Lusamba. Elle a une dette.'),
        r('B', 'Yandi ta futa mbasi?', 'Elle paiera demain ?'),
        r('A', 'Yandi me tuba nde yandi ta vutula yo na mposo yai.', "Elle a dit qu'elle rembourserait cette semaine."),
        r('B', 'Mbote. Mpi nani ta baka likelemba yai?', 'Bien. Et qui reçoit la tontine cette fois ?'),
        r('A', 'Mono! Mono ta sumba sapatu ya mpa sambu na nge ti Nlemvo.', "Moi ! Je vais acheter des chaussures neuves pour toi et Nlemvo.")
      ]
    },
    exercices: [
      ch('Combien de mamans font partie de la tontine ?', ['Dix', 'Cinq', 'Quarante-cinq'], 0, "« Bamama kumi » : dix mamans."),
      ch('Combien chaque maman verse-t-elle ?', ['Cinq mille francs', 'Dix mille francs', 'Mille francs'], 0, "« Konso mama ke futa mafunda tanu. »"),
      ch("Combien d'argent manque-t-il ?", ['Cinq mille francs', 'Quarante-cinq mille francs', 'Rien du tout'], 0, "Il devrait y avoir cinquante mille ; il n'y en a que quarante-cinq mille : « mafunda tanu me konda »."),
      ch("Que va faire Mama Nzuzi avec l'argent ?", ['Acheter des chaussures neuves pour ses enfants', 'Payer une dette', "Acheter de l'huile"], 0, "« Mono ta sumba sapatu ya mpa sambu na nge ti Nlemvo. »")
    ],
    scene: sc('salon', 'soir', 'savane',
      [NZUZI('parle', 'droite', 'argent', 'Bamama kumi.'), MASIALA_MAISON('ecrit', 'gauche', 'cahier', 'Nani futaka ve?')],
      ['table', 'lampe', 'argent'],
      "Dimanche, huit heures du soir. Sur la petite table du salon, Mama Nzuzi a vidé l'enveloppe de la tontine. Masiala aligne les billets en petits tas de dix."),
    situations: [
      si("Dans la tontine, chacune des cinq mamans verse deux mille francs. Tu donnes le total.", ['Mafunda kumi.', 'Mafunda tanu.', 'Mafunda zole.'], 0, "Cinq fois deux mille : dix mille, mafunda kumi."),
      si("En comptant la caisse, tu t'aperçois qu'il manque de l'argent.", ['Mbongo me konda.', 'Mbongo kele mingi.', 'Mbongo me kuma.'], 0, "Me konda : il manque."),
      si("Ta tante demande qui reçoit la tontine ce mois-ci. C'est ta mère.", ['Mama na mono ta baka yo.', 'Mama na mono ta futa yo.', 'Mama na mono kele ti mfuka.'], 0, "Kubaka : recevoir, prendre. Futa, ce serait payer sa part.")
    ]
  })
], {
  images: { tablo: 'tableau-noir' },
  noms: ['masiala', 'nkanu', 'mvemba', 'lemvo', 'nlemvo'],
  fiche: {
    id: 'g-calcul',
    titre: 'Calculer à voix haute : na, katula, mbala, kabula',
    resume: "Pour additionner : na ; pour soustraire : katula… na…, puis ke bikala ; pour multiplier : mbala ; pour partager : kabula. Les grands nombres se disent du plus grand au plus petit, reliés par na.",
    blocs: [
      T("Le calcul à voix haute se fait avec des mots que tu connais déjà. Pour additionner, on dit simplement « et » : zole na tatu kele tanu, deux et trois font cinq. Pour soustraire, on « enlève » avec katula, et on dit ce qui « reste » avec bikala (le verbe de bikala mbote) : katula tatu na kumi, nsambwadi ke bikala, enlève trois de dix, il en reste sept."),
      TAB(['Opération', 'Kikongo ya leta', 'Mot à mot'], [
        ['2 + 3 = 5', 'Zole na tatu kele tanu.', 'deux et trois sont cinq'],
        ['10 − 3 = 7', 'Katula tatu na kumi, nsambwadi ke bikala.', 'enlève trois de dix, sept restent'],
        ['3 × 4 = 12', 'Tatu mbala iya kele kumi na zole.', 'trois fois quatre sont douze'],
        ['12 ÷ 3 = 4', 'Kabula kumi na zole na tatu: iya.', 'partage douze en trois : quatre']
      ]),
      T("Les grands nombres se construisent du plus grand au plus petit, et na relie les morceaux : funda mosi na nkama tanu, mille cinq cents ; mafunda zole na nkama tatu na makumi tanu, deux mille trois cent cinquante. Funda prend le pluriel ma- dès qu'il y en a plusieurs : mafunda tanu, cinq mille. Au-delà, milio, venu du français : milio mosi, un million."),
      TAB(['Nombre', 'Kikongo ya leta'], [
        ['1 500', 'funda mosi na nkama tanu'],
        ['2 000', 'mafunda zole'],
        ['10 000', 'mafunda kumi'],
        ['45 000', 'mafunda makumi iya na tanu'],
        ['100 000', 'mafunda nkama mosi'],
        ['1 000 000', 'milio mosi']
      ]),
      EX(
        ['Tatu mbala iya kele kumi na zole.', 'Trois fois quatre font douze.', true],
        ['Katula tatu na kumi, nsambwadi ke bikala.', 'Enlève trois de dix, il en reste sept.', true],
        ['Konso muntu ke baka iya.', 'Chacun reçoit quatre.'],
        ['Funda mosi na nkama tanu.', 'Mille cinq cents.']
      ),
      A("Au-delà de mille, beaucoup de gens passent au français au milieu de la phrase : « Ntalu kele cinq mille ». Tu dois comprendre les deux. Pour les petits calculs de tous les jours, la monnaie, le partage, le nombre d'enfants, le kikongo reste la règle.")
    ]
  }
});
