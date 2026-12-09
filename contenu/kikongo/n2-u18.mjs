import { m, p, ch, tr, r, sc, si, pl, lv, unite, P, T, A, TAB, EX } from './n2-aides.mjs';

// ── U18, de Matadi à Boma : le voyage de Mpova et de son père pour un mariage ──
const MPOVA = P('Mpova', 'ado', 'f', 'robe', 'cannelle', 'tresses');
const NGIMBI = P('Tata Ngimbi', 'adulte', 'm', 'chemise', 'ebene', 'courts');
const CHAUFFEUR = P('Le chauffeur', 'adulte', 'm', 'tshirt', 'brun', 'casquette');
const NKUKA = P('Tata Nkuka', 'adulte', 'm', 'tshirt', 'cacao', 'casquette');
const PASSANTE = P('La passante', 'adulte', 'f', 'pagne', 'miel', 'foulard');

export const u18 = unite({
  id: 'u18',
  titre: 'Transports et orientation',
  objectif: "Nommer les moyens de transport, acheter un billet, attendre, dire où se trouve une ville, combien de kilomètres et combien de temps il faut pour y aller.",
  grammaire: ['g-trajet'],
  culture: {
    titre: 'Le train, le pont et la route numéro 1',
    texte:
      "Matadi est le grand port de mer du pays : les navires venus de l'océan remontent le fleuve jusqu'ici, et pas plus loin, à cause des rapides. C'est pour contourner ces rapides qu'on a construit, entre 1890 et 1898, le chemin de fer de Matadi à Léopoldville, l'actuelle Kinshasa. Des milliers d'ouvriers, venus du Congo et de bien plus loin, y sont morts. Le train existe toujours, même s'il roule beaucoup moins qu'autrefois.\n\n" +
      "Aujourd'hui, la plupart des voyageurs prennent la route nationale numéro 1, qui relie la côte, Matadi, Kinshasa et continue vers Kikwit. Pour aller de Matadi à Boma, on traverse le fleuve sur le pont Maréchal, un grand pont suspendu ouvert en 1983. Et à la gare routière, retiens la règle de tous les taxi-bus du pays : on part quand le bus est plein, pas avant."
  }
}, [
  // ═══════════ L1 : les transports ═══════════
  lv('u18-l1', 'Moto, bateau, train', 'vocabulaire', [
    m('moto', 'moto', 'moto', 'nom', { autres: ['moto-taxi'], pl: 'bamoto', cl: '1a/2 (Ø/ba-)', note: "Vient du français. Kukwenda na moto : aller à moto." }),
    m('masuwa', 'masuwa', 'bateau', 'nom', { autres: ['navire', 'bateau à moteur'], pl: 'bamasuwa', cl: '1a/2 (Ø/ba-)', note: "Le grand bateau, celui qui accoste au port de Matadi. Pour la pirogue, on dit bwatu.", av: true }),
    m('mpepo', 'mpepo', 'avion', 'nom', { pl: 'bampepo', cl: '1a/2 (Ø/ba-)', note: "On entend aussi avio, du français.", av: true }),
    m('masini', 'masini', 'train', 'nom', { autres: ['machine', 'locomotive'], pl: 'bamasini', cl: '1a/2 (Ø/ba-)', note: "Vient du français « machine » : la locomotive, puis le train tout entier.", av: true }),
    m('velo', 'velo', 'vélo', 'nom', { autres: ['bicyclette'], pl: 'bavelo', cl: '1a/2 (Ø/ba-)', note: "Vient du français.", av: true }),
    m('tike', 'tike', 'billet', 'nom', { autres: ['ticket'], pl: 'batike', cl: '1a/2 (Ø/ba-)', note: "Vient de l'anglais ou du français « ticket ».", av: true }),
    m('kuvingila', 'kuvingila', 'attendre', 'verbe', { note: "Vingila mono ! : attends-moi ! Kuvingila bisi : attendre le bus." })
  ], {
    phrases: [
      p('Mono ke vingila bisi.', "J'attends le bus."),
      p('Beto ta kwenda na moto.', 'Nous irons à moto.'),
      p('Masuwa me kuma na Matadi.', 'Le bateau est arrivé à Matadi.'),
      p('Mpepo ke luta na zulu.', "L'avion passe dans le ciel."),
      p('Masini ke katuka na Matadi.', 'Le train part de Matadi.'),
      p('Tike kele ntalu ikwa?', 'Combien coûte le billet ?'),
      p('Vingila mono, mono ke kwisa!', "Attends-moi, j'arrive !"),
      p('Yandi ke kwenda na nzo-nkanda na velo.', "Il va à l'école à vélo."),
      p('Baka tike na nge.', 'Prends ton billet.'),
      p('Moto ke kwenda nswalu kuluta bisi.', 'La moto va plus vite que le bus.')
    ],
    scene: sc('arret-bus', 'matin', 'fleuve',
      [NGIMBI('parle', 'droite', 'argent', 'Tike ya Boma kele ntalu ikwa?'), CHAUFFEUR('parle', 'gauche', null, 'Beno fwete vingila fioti.'), MPOVA('montre', 'gauche', null, 'Tala masuwa!')],
      ['taxi-bus', 'moto', 'bateau'],
      "Sept heures, à la gare routière de Matadi. Mpova et son père, Tata Ngimbi, vont à Boma pour le mariage d'un cousin. En contrebas, un grand bateau est amarré au port.",
      [
        r('Tata Ngimbi', 'Pardo, tike ya Boma kele ntalu ikwa?', 'Pardon, le billet pour Boma coûte combien ?'),
        r('Le chauffeur', 'Mafunda kumi. Kansi beno fwete vingila fioti.', 'Dix mille. Mais il faut attendre un peu.', { av: true }),
        r('Mpova', 'Tata, tala masuwa na nzadi!', 'Papa, regarde le bateau sur le fleuve !')
      ]),
    situations: [
      si("Ton ami est en retard. Tu lui dis au téléphone que tu l'attends à l'arrêt du bus.", ['Mono ke vingila nge na kisika ya bisi.', 'Mono ke vingila bisi.', 'Vingila mono!'], 0, "Vingila nge : je t'attends, toi. Vingila mono, c'est lui demander de t'attendre."),
      si("À la gare, tu veux connaître le prix du billet de train.", ['Tike ya masini kele ntalu ikwa?', 'Masini ke katuka wapi?', 'Baka tike na nge.'], 0, "Ntalu ikwa : combien ça coûte. La deuxième question demande d'où part le train."),
      si("Tu es pressé et tu expliques à ta mère pourquoi tu prends une moto plutôt que le bus.", ['Moto ke kwenda nswalu kuluta bisi.', 'Bisi ke kwenda nswalu kuluta moto.', 'Moto ke kwenda malembe.'], 0, "Nswalu kuluta : plus vite que."),
      si("Ton petit frère montre du doigt un avion dans le ciel.", ['Tala mpepo na zulu!', 'Tala masuwa na zulu!', 'Tala moto na zulu!'], 0, "Mpepo : l'avion. Un bateau ou une moto dans le ciel, ce serait étonnant !")
    ],
    plusLoin: [
      pl('kamio', 'camion', { av: true }),
      pl('nzila ya masini', 'chemin de fer', { av: true }),
      pl('kisika ya bisi', 'arrêt de bus, gare routière'),
      pl('shofere ya moto', 'conducteur de moto-taxi')
    ]
  }),

  // ═══════════ L2 : s'orienter, la panne ═══════════
  lv('u18-l2', 'Le nord, la panne, les kilomètres', 'vocabulaire', [
    m('nordi', 'nordi', 'nord', 'nom', { note: "Vient du français. Na nordi ya… : au nord de…", av: true }),
    m('sudi', 'sudi', 'sud', 'nom', { note: "Vient du français. Na sudi ya… : au sud de…", av: true }),
    m('kukonda', 'kukonda', 'manquer', 'verbe', { autres: ['faire défaut', 'ne pas avoir'], note: "Mbongo me konda : l'argent manque, il n'y a plus d'argent." }),
    m('kuzunga', 'kuzunga', 'tourner', 'verbe', { autres: ['faire le tour', 'entourer'], note: "Zunga na diboko ya kitata : tourne à droite.", av: true }),
    m('kilometele', 'kilometele', 'kilomètre', 'nom', { pl: 'bakilometele', cl: '1a/2 (Ø/ba-)', note: "Vient du français. Beaucoup disent simplement « kilo » : bakilo kumi, dix kilomètres.", av: true }),
    m('kubeba', 'kubeba', 'tomber en panne', 'verbe', { autres: ['se gâter', "s'abîmer", 'être en panne'], note: "Bisi me beba : le bus est en panne. Pour un fruit : manga me beba, la mangue est gâtée.", av: true }),
    m('esanse', 'esanse', 'essence', 'nom', { autres: ['carburant'], note: "Vient du français. On dit aussi sans le e : sanse.", av: true }),
    m('kupusa', 'kupusa', 'pousser', 'verbe', { note: "Vient du français. Kupusa bisi : pousser le bus.", av: true })
  ], {
    phrases: [
      p('Bandundu kele na nordi ya Kikwit.', 'Bandundu est au nord de Kikwit.'),
      p('Esanse me konda.', "Il n'y a plus d'essence."),
      p('Bisi me beba na nzila.', 'Le bus est tombé en panne en route.'),
      p('Beno sadisa beto kupusa bisi!', 'Aidez-nous à pousser le bus !'),
      p('Zunga na diboko ya kitata.', 'Tourne à droite.'),
      p('Boma kele ntama ya Matadi?', 'Boma est loin de Matadi ?'),
      p('Nzila kele bakilometele ikwa?', 'La route fait combien de kilomètres ?'),
      p('Mbongo me konda sambu na tike.', "Il manque de l'argent pour le billet."),
      p('Kikwit kele na sudi ya Bandundu.', 'Kikwit est au sud de Bandundu.'),
      p('Lupitalu kele pene-pene, kilometele mosi kaka.', "L'hôpital est tout près, à un kilomètre seulement.")
    ],
    scene: sc('arret-bus', 'midi', 'savane',
      [CHAUFFEUR('parle', 'droite', null, 'Bisi me beba!'), NGIMBI('ecoute', 'gauche'), MPOVA('montre', 'gauche', null, 'Beto baka moto?')],
      ['taxi-bus', 'route', 'moto'],
      "Midi, sur la route de Boma, après le pont. Le taxi-bus a toussé deux fois et s'est arrêté au bord de la route. Le chauffeur ouvre le capot, et les passagers descendent sous le soleil.",
      [
        r('Le chauffeur', 'Bisi me beba! Beno sadisa beto kupusa yo.', 'Le bus est en panne ! Aidez-nous à le pousser.'),
        r('Tata Ngimbi', 'Boma kele ntama diaka?', 'Boma, c’est encore loin ?'),
        r('Le chauffeur', 'Ve, bakilometele makumi zole kaka.', 'Non, vingt kilomètres seulement.'),
        r('Mpova', 'Tata, tala moto! Beto baka moto?', 'Papa, regarde, une moto ! On prend une moto ?')
      ]),
    situations: [
      si("Le bus s'arrête : le réservoir est vide. Tu l'expliques à ta voisine de siège.", ['Esanse me konda.', 'Esanse kele mingi.', 'Bisi ke kwenda nswalu.'], 0, "Me konda : ça manque, il n'y en a plus."),
      si("Un passant te demande le chemin de l'hôpital : il faut tourner à gauche.", ['Zunga na diboko ya kimama.', 'Zunga na diboko ya kitata.', 'Kwenda na nima.'], 0, "La gauche, c'est diboko ya kimama, la main du côté de la mère."),
      si("Le bus est en panne et le chauffeur demande de l'aide. Tu entraînes les autres passagers.", ['Beto pusa bisi!', 'Beto mata na bisi!', 'Beto vingila bisi!'], 0, "Beto pusa : poussons ! Beto + verbe pour agir ensemble."),
      si("Ton cousin de Kinshasa croit que Kikwit est au nord de Bandundu. Tu le corriges.", ['Ve, Kikwit kele na sudi ya Bandundu.', 'Ee, Kikwit kele na nordi ya Bandundu.', 'Kikwit kele ntama ve.'], 0, "Kikwit est au sud de Bandundu : na sudi ya.")
    ],
    plusLoin: [
      pl('este', 'est (du français)', { av: true }),
      pl('weste', 'ouest (du français)', { av: true }),
      pl('pana', 'panne (du français)', { av: true }),
      pl('kubaluka', 'faire demi-tour, se retourner', { av: true })
    ]
  }),

  // ═══════════ L3 : grammaire, de… à…, combien de temps ═══════════
  lv('u18-l3', 'De Matadi à Boma', 'grammaire', [
    m('pulasi', 'pulasi', 'place', 'nom', { autres: ['siège', 'place assise'], pl: 'bapulasi', cl: '1a/2 (Ø/ba-)', note: "Vient du français. Pulasi mosi kele diaka ? : il reste une place ?", av: true })
  ], {
    fiche: 'g-trajet',
    phrases: [
      p('Katuka na Matadi tii na Boma.', "De Matadi jusqu'à Boma.", { av: true }),
      p('Na moto, yo ke baka ngunga mosi.', 'À moto, ça prend une heure.', { av: true }),
      p('Boma kele ntama ya Kinshasa.', 'Boma est loin de Kinshasa.'),
      p('Pulasi mosi kele diaka na bisi?', 'Il reste une place dans le bus ?'),
      p('Bisi ke katuka na ngunga ya nana.', 'Le bus part à huit heures.'),
      p('Na makulu, nzila kele mpasi.', 'À pied, le chemin est dur.'),
      p('Beto ta kuma na nkokila.', 'Nous arriverons le soir.'),
      p('Yo ke baka bangunga ikwa?', "Ça prend combien d'heures ?", { av: true })
    ],
    exercices: [
      tr('Katuka na Matadi ___ na Boma.', "De Matadi jusqu'à Boma.", ['tii', 'ti', 'ya'], 0, "Tii : jusqu'à. Ti veut dire « avec »."),
      ch('Comment dit-on « à moto » ?', ['na moto', 'ya moto', 'moto na'], 0, "Na sert aussi pour le moyen de transport : na bisi, na moto, na makulu."),
      ch('« Yo ke baka bangunga ikwa ? » demande…', ['combien de temps ça prend', 'combien ça coûte', 'combien il y a de kilomètres'], 0, "Bangunga ikwa : combien d'heures. Pour le prix, on demande ntalu ikwa.", { av: true }),
      tr('Boma kele ntama ___ Kinshasa.', 'Boma est loin de Kinshasa.', ['ya', 'na', 'tii'], 0, "Ntama ya, pene-pene ya : loin de, près de. Ya relie le lieu."),
      tr('Lupitalu kele ___ ya dibundu.', "L'hôpital est près de l'église.", ['pene-pene', 'ntama', 'tii'], 0, "Pene-pene ya : près de."),
      ch('Comment dire « à pied » ?', ['na makulu', 'na maboko', 'na moto'], 0, "Makulu : les jambes. Aller à pied, c'est aller « avec les jambes »."),
      tr('Bisi ke katuka na ngunga ya ___.', 'Le bus part à huit heures.', ['nana', 'nsambwadi', 'kumi'], 0, "Huit se dit nana : ngunga ya nana, la huitième heure, huit heures.")
    ],
    scene: sc('rue', 'midi', 'savane',
      [NGIMBI('parle', 'droite', null, 'Pulasi kele sambu na beto?'), NKUKA('parle', 'gauche', 'moto', 'Ee, beno mata!'), MPOVA('debout', 'gauche')],
      ['moto', 'route'],
      "Toujours au bord de la route. Un conducteur de moto-taxi s'arrête près du bus en panne : il a vu les passagers qui attendent sous le soleil.",
      [
        r('Tata Ngimbi', 'Tii na Boma, yo ke baka ntangu ikwa?', "Jusqu'à Boma, ça prend combien de temps ?", { av: true }),
        r('Tata Nkuka', 'Na moto, ngunga mosi ve. Beto ta kuma nswalu.', 'À moto, même pas une heure. On arrivera vite.', { av: true }),
        r('Tata Ngimbi', 'Pulasi kele sambu na beto zole?', 'Il y a de la place pour nous deux ?', { av: true }),
        r('Tata Nkuka', 'Ee, beno mata! Mwana na nima.', "Oui, montez ! L'enfant derrière.")
      ]),
    situations: [
      si("Tu demandes au chauffeur combien de temps dure le trajet jusqu'à Kinshasa.", ['Tii na Kinshasa, yo ke baka ntangu ikwa?', 'Tii na Kinshasa, tike kele ntalu ikwa?', 'Kinshasa kele wapi?'], 0, "Ntangu ikwa : combien de temps. Ntalu ikwa demanderait le prix.", { av: true }),
      si("Un voyageur demande s'il reste une place dans le bus. Il en reste une.", ['Ee, pulasi mosi kele diaka.', 'Ve, pulasi kele ve.', 'Bisi me beba.'], 0, "Pulasi mosi kele diaka : il reste encore une place."),
      si("Ton ami te demande comment tu vas à l'école. Tu y vas à pied.", ['Mono ke kwenda na makulu.', 'Mono ke kwenda na moto.', 'Mono ke kwenda na velo.'], 0, "Na makulu : à pied, « avec les jambes ».")
    ]
  }),

  // ═══════════ L4 : dialogue, demander son chemin à Boma ═══════════
  lv('u18-l4', 'Le pneu crevé', 'dialogue', [
    m('pine', 'pine', 'pneu', 'nom', { pl: 'bapine', cl: '1a/2 (Ø/ba-)', note: "Vient du français « pneu ».", av: true }),
    m('kupasuka', 'kupasuka', 'éclater', 'verbe', { autres: ['crever', 'se fendre'], note: "Pine me pasuka : le pneu a crevé.", av: true })
  ], {
    phrases: [],
    dialogue: {
      contexte: "À l'entrée de Boma, le pneu arrière de la moto éclate. Pendant que Tata Nkuka répare, Tata Ngimbi demande le chemin à une passante.",
      personnes: { A: 'Tata Ngimbi', B: 'La passante' },
      repliques: [
        r('A', 'Mbote, mama! Pine ya moto me pasuka.', 'Bonjour, madame ! Le pneu de la moto a crevé.', { av: true }),
        r('B', 'Mpasi mingi! Beno ke kwenda wapi?', 'Quelle galère ! Vous allez où ?'),
        r('A', 'Na dibundu ya nene, pene-pene ya nzadi.', 'À la grande église, près du fleuve.'),
        r('B', 'Yo kele ntama ve. Beno lenda kwenda na makulu.', "Ce n'est pas loin. Vous pouvez y aller à pied."),
        r('A', 'Beto fwete landa nzila yai?', 'Il faut suivre cette route ?'),
        r('B', 'Ee. Kwenda na ntwala, ebuna zunga na diboko ya kitata na zandu.', 'Oui. Allez tout droit, puis tournez à droite au marché.'),
        r('A', 'Yo ke baka ntangu ikwa na makulu?', 'Ça prend combien de temps à pied ?', { av: true }),
        r('B', 'Fioti kaka. Kana beno ke tambula nswalu, beno ta kuma na ngunga ya kumi.', 'Pas longtemps. Si vous marchez vite, vous arriverez à dix heures.'),
        r('A', 'Matondo mingi, mama!', 'Merci beaucoup, madame !'),
        r('B', 'Kwenda mbote! Kana beno me zimbala, yula bantu.', 'Bonne route ! Si vous vous perdez, demandez aux gens.')
      ]
    },
    exercices: [
      ch("Qu'est-il arrivé à la moto ?", ['Le pneu a crevé.', "Il n'y a plus d'essence.", 'Le chauffeur s’est perdu.'], 0, "« Pine ya moto me pasuka. »"),
      ch('Où vont Tata Ngimbi et Mpova ?', ['À la grande église, près du fleuve', 'Au marché', "À l'hôpital"], 0, "« Na dibundu ya nene, pene-pene ya nzadi. »"),
      ch('Où faut-il tourner ?', ['À droite, au marché', "À gauche, à l'église", 'Nulle part : tout droit'], 0, "« Zunga na diboko ya kitata na zandu. »"),
      ch("À quelle heure arriveront-ils s'ils marchent vite ?", ['À dix heures', 'À huit heures', 'À midi'], 0, "« Beno ta kuma na ngunga ya kumi. »")
    ],
    scene: sc('rue', 'matin', 'fleuve',
      [NGIMBI('parle', 'droite', null, 'Pine ya moto me pasuka.'), PASSANTE('montre', 'gauche', null, 'Kwenda na ntwala'), MPOVA('ecoute', 'gauche')],
      ['moto', 'eglise', 'marche'],
      "Neuf heures et demie, à l'entrée de Boma. Tata Nkuka s'est accroupi près de sa moto, la roue arrière à plat. Tata Ngimbi arrête une dame qui passe avec une bassine sur la tête."),
    situations: [
      si("Un passant te demande le chemin du marché : tout droit, puis à droite.", ['Kwenda na ntwala, ebuna zunga na diboko ya kitata.', 'Kwenda na nima, ebuna zunga na diboko ya kimama.', 'Zandu kele ntama mingi.'], 0, "Na ntwala : tout droit, devant. Diboko ya kitata : la droite."),
      si("La moto s'arrête net : le pneu a éclaté. Tu l'expliques à ta mère au téléphone.", ['Pine ya moto me pasuka.', 'Esanse me konda.', 'Moto ke kwenda nswalu.'], 0, "Me pasuka : il a éclaté. Esanse me konda, ce serait une panne d'essence."),
      si("Tu veux savoir si l'église est loin d'ici.", ['Dibundu kele ntama?', 'Dibundu kele nene?', 'Dibundu kele ya ntama?'], 0, "Ntama tout seul : loin. Ya ntama : ancien, d'autrefois. Attention à ce petit ya !")
    ]
  })
], {
  images: { moto: 'moto', masuwa: 'bateau', mpepo: 'avion', velo: 'velo' },
  noms: ['mpova', 'ngimbi', 'nkuka'],
  fiche: {
    id: 'g-trajet',
    titre: 'De Matadi à Boma : loin, près, combien de temps',
    resume: "Katuka na… tii na… : de… jusqu'à… ; ntama ya, pene-pene ya : loin de, près de ; na bisi, na makulu : en bus, à pied ; ntangu ikwa ? : combien de temps ?",
    blocs: [
      T("Pour parler d'un trajet, tu as déjà presque tout. Le point de départ se dit avec kukatuka, venir de : katuka na Matadi, en partant de Matadi. L'arrivée, avec tii, jusqu'à : tii na Boma. Mis ensemble : katuka na Matadi tii na Boma, de Matadi à Boma."),
      TAB(['Pour dire…', 'Kikongo ya leta', 'Exemple'], [
        ['de… à…', 'katuka na… tii na…', 'Katuka na Matadi tii na Boma.'],
        ['loin de', 'ntama ya', 'Boma kele ntama ya Kinshasa.'],
        ['près de', 'pene-pene ya', 'Lupitalu kele pene-pene ya dibundu.'],
        ['en bus, à moto', 'na bisi, na moto', 'Beto ta kwenda na moto.'],
        ['à pied', 'na makulu', 'Mono ke kwenda na makulu.'],
        ['au nord de', 'na nordi ya', 'Bandundu kele na nordi ya Kikwit.']
      ]),
      T("Pour la durée, on demande ntangu ikwa ?, combien de temps ?, ou bangunga ikwa ?, combien d'heures ? Beaucoup de gens disent yo ke baka ngunga mosi, « ça prend une heure », avec kubaka, prendre, comme en français. Pour l'heure du départ, ngunga ya + le nombre : ngunga ya nana, huit heures."),
      T("Pour comparer deux moyens de transport, tu connais déjà kuluta : moto ke kwenda nswalu kuluta bisi, la moto va plus vite que le bus. Et pour la distance, les kilomètres se comptent comme le reste : bakilometele makumi zole, vingt kilomètres."),
      EX(
        ['Katuka na Matadi tii na Boma.', "De Matadi jusqu'à Boma.", true],
        ['Na moto, yo ke baka ngunga mosi.', 'À moto, ça prend une heure.', true],
        ['Bisi ke katuka na ngunga ya nana.', 'Le bus part à huit heures.'],
        ['Lupitalu kele pene-pene, kilometele mosi kaka.', "L'hôpital est tout près, à un kilomètre seulement."]
      ),
      A("Attention à ya devant ntama : yo kele ntama, c'est loin ; yo kele ya ntama, c'est ancien, d'autrefois. Et quand tu demandes ton chemin, les gens indiquent souvent un repère (le marché, l'église, une grande antenne) plutôt qu'une distance : retiens bien le nom du repère.")
    ]
  }
});
