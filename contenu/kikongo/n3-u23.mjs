import { m, p, ch, tr, r, sc, si, pl, lv, unite, P, T, A, TAB, EX } from './n2-aides.mjs';

// ── U23, Boma : le club nature de Mama Nkanza, de la forêt de Luki à la cour de l'école ──
const MAKANZU = P('Makanzu', 'ado', 'f', 'tshirt', 'noisette', 'nattes');
const MAKANZU_ECOLE = P('Makanzu', 'ado', 'f', 'uniforme', 'noisette', 'nattes');
const NSUMBU = P('Nsumbu', 'ado', 'm', 'tshirt', 'cacao', 'afro');
const NSUMBU_ECOLE = P('Nsumbu', 'ado', 'm', 'uniforme', 'cacao', 'afro');
const NKANZA = P('Mama Nkanza', 'adulte', 'f', 'robe', 'brun', 'chignon');
const WUMBA = P('Tata Wumba', 'adulte', 'm', 'chemise', 'ebene', 'casquette');

export const u23 = unite({
  id: 'u23',
  titre: 'Protéger la nature',
  objectif: "Nommer les plantes et ce qu'on cueille en forêt, parler de l'eau propre et des ordures, dire ce qu'il faut faire et ne pas faire pour protéger la nature, planter un arbre.",
  grammaire: ['g-fwete'],
  culture: {
    titre: 'Le Mayombe, la forêt du Kongo-Central',
    texte:
      "À l'ouest de Boma commence le Mayombe, une forêt de collines où poussent de très grands arbres, comme le limba, qu'on exploite pour son bois. Une partie est protégée : la réserve de Luki, où des gardes surveillent la forêt et où des chercheurs étudient les arbres et les animaux. Les villages voisins y cueillent ce que la forêt donne : les feuilles de fumbwa, qu'on cuisine avec de l'arachide ou du poisson fumé, les champignons après la pluie, et les chenilles à la bonne saison.\n\n" +
      "Mais la forêt recule. On coupe les arbres pour faire du charbon de bois, le makala, qui part en sacs vers Boma, Matadi et Kinshasa, et l'on brûle la brousse pour préparer les champs. Dans les villes, l'autre souci, ce sont les ordures et l'eau : un sachet jeté dans le caniveau bouche les égouts, et l'eau sale apporte les maladies. Le samedi matin, beaucoup de quartiers font encore le salongo, le travail collectif : on balaie, on désherbe, on cure les caniveaux ensemble."
  }
}, [
  // ═══════════ L1 : la forêt et la cueillette ═══════════
  lv('u23-l1', 'Dans la forêt de Luki', 'vocabulaire', [
    m('lukaya', 'lukaya', 'feuille', 'nom', { pl: 'makaya', cl: '11/6 (lu-/ma-)', note: "Surtout au pluriel : makaya ya nti, les feuilles de l'arbre." }),
    m('fololo', 'fololo', 'fleur', 'nom', { pl: 'bafololo', cl: '1a/2 (Ø/ba-)', note: "Du français, comme en lingala.", av: true }),
    m('kisina', 'kisina', 'racine', 'nom', { autres: ['origine'], pl: 'bisina', cl: '7/8 (ki-/bi-)', note: "Le même mot dit aussi l'origine d'une chose.", av: true }),
    m('mfumbwa', 'mfumbwa', 'fumbwa', 'nom', { autres: ['feuilles de fumbwa'], note: "Des feuilles de liane qu'on cueille en forêt, coupées très fin et cuisinées avec de l'arachide ou du poisson fumé.", av: true }),
    m('mbinzu', 'mbinzu', 'chenilles', 'nom', { autres: ['chenille'], note: "On les ramasse sur les arbres à la bonne saison, on les fait sécher ou on les cuisine en sauce.", av: true }),
    m('kulunda', 'kulunda', 'protéger', 'verbe', { autres: ['garder', 'conserver', 'surveiller'], note: "Kulunda mfinda : protéger la forêt.", av: true })
  ], {
    phrases: [
      p('Makaya ya nti yai kele nene.', 'Les feuilles de cet arbre sont grandes.'),
      p('Fololo yai kele kitoko mingi.', 'Cette fleur est très belle.'),
      p('Bisina ya nti ke nwa masa.', "Les racines de l'arbre boivent l'eau.", { av: true }),
      p('Mama ke buka mfumbwa na mfinda.', 'Maman cueille du fumbwa dans la forêt.', { av: true }),
      p('Mbinzu kele madia ya mbote.', 'Les chenilles, c’est un bon plat.', { av: true }),
      p('Mfinda kele ti mfunu mingi.', 'La forêt est très importante.', { av: true }),
      p('Tata Wumba ke lunda mfinda ya Luki.', 'Tata Wumba garde la forêt de Luki.', { av: true }),
      p('Zenga nti ve!', "Ne coupe pas l'arbre !"),
      p('Mbinzu ke dia makaya.', 'Les chenilles mangent les feuilles.'),
      p('Na mfinda, banti kele mingi.', "Dans la forêt, il y a beaucoup d'arbres.")
    ],
    scene: sc('champ', 'matin', 'collines-lac',
      [WUMBA('montre', 'droite', null, 'Tala makaya ya nti yai.'), MAKANZU('ecoute', 'gauche'), NSUMBU('parle', 'gauche', null, 'Mbinzu ke dia makaya!')],
      ['arbre', 'fleur'],
      "Samedi, neuf heures, à la lisière de la forêt de Luki, à une heure de Boma. Le club nature du lycée est venu en camionnette. Tata Wumba, le garde, montre aux élèves un arbre si haut qu'on n'en voit pas la cime.",
      [
        r('Tata Wumba', 'Tala makaya ya nti yai. Beto fwete lunda mfinda.', 'Regardez les feuilles de cet arbre. Nous devons protéger la forêt.', { av: true }),
        r('Makanzu', 'Mama na mono ke buka mfumbwa na mfinda.', 'Ma mère cueille du fumbwa dans la forêt.', { av: true }),
        r('Nsumbu', 'Tala! Mbinzu ke dia makaya!', 'Regarde ! Des chenilles mangent les feuilles !')
      ]),
    situations: [
      si("Ton petit frère veut couper un jeune arbre pour s'amuser.", ['Zenga nti ve!', 'Zenga nti nswalu!', 'Tala nti!'], 0, "Ve à la fin transforme l'ordre en défense : ne coupe pas !"),
      si("Ta copine te montre une fleur rouge au bord du chemin.", ['Fololo yai kele kitoko mingi!', 'Fololo yai kele mbi.', 'Mbinzu yai kele kitoko.'], 0, "Fololo : la fleur. Mbinzu, ce sont les chenilles.", { av: true }),
      si("Ta grand-mère part en forêt avec son panier. Tu demandes si elle va cueillir du fumbwa.", ['Nge ke kwenda kubuka mfumbwa?', 'Nge ke kwenda kuteka mfumbwa?', 'Nge ke kwenda kuloba?'], 0, "Kubuka : cueillir. Kuteka, c'est vendre, et kuloba, pêcher.", { av: true }),
      si("Le garde forestier t'explique son métier.", ['Mono ke lunda mfinda.', 'Mono ke zenga mfinda.', 'Mono ke yoka mfinda.'], 0, "Kulunda : protéger, garder. Couper ou brûler la forêt, c'est justement ce qu'il empêche.", { av: true })
    ],
    plusLoin: [
      pl('nkambala', "l'iroko, un très grand arbre", { av: true }),
      pl('ndimba', 'le limba, un arbre du Mayombe', { av: true }),
      pl('luwa', 'le champignon', { av: true }),
      pl('kinzenze', 'le criquet, la sauterelle', { av: true })
    ]
  }),

  // ═══════════ L2 : l'eau propre et les ordures ═══════════
  lv('u23-l2', 'Le samedi du salongo', 'vocabulaire', [
    m('mvindu', 'mvindu', 'saleté', 'nom', { autres: ['ordures', 'déchets', 'sale'], note: "Le même mot sert d'adjectif : masa ya mvindu, de l'eau sale." }),
    m('kulosa', 'kulosa', 'jeter', 'verbe', { autres: ['lancer'], note: "Losa mvindu na dibulu : jette les ordures dans le trou." }),
    m('salongo', 'salongo', 'travail collectif', 'nom', { autres: ['salongo'], note: "Le travail fait ensemble par tout le quartier, souvent le samedi matin : on balaie, on désherbe, on nettoie les caniveaux." }),
    m('kubola', 'kubola', 'pourrir', 'verbe', { autres: ['se décomposer'], note: "Mbuma me bola : le fruit est pourri.", av: true }),
    m('kusukula', 'kusukula', 'laver', 'verbe', { autres: ['rincer', 'nettoyer'], note: "Kusukula maboko : se laver les mains.", av: true }),
    m('nto', 'nto', 'source', 'nom', { autres: ["point d'eau"], pl: 'banto', cl: '1a/2 (Ø/ba-)', note: "L'endroit où l'eau sort de la terre. Masa ya nto : l'eau de source.", av: true }),
    m('sabuni', 'sabuni', 'savon', 'nom', { note: "Comme en lingala et en kiswahili." })
  ], {
    phrases: [
      p('Losa mvindu na dibulu.', 'Jette les ordures dans le trou.'),
      p('Losa mvindu na nzila ve!', "Ne jette pas d'ordures dans la rue !"),
      p('Na suka, beto ke sala salongo na kartie.', 'Ce matin, nous faisons le salongo dans le quartier.'),
      p('Mvindu ke bola mpi ke nata maladi.', 'Les ordures pourrissent et apportent des maladies.', { av: true }),
      p('Masa ya nto kele ya mbote.', "L'eau de la source est bonne.", { av: true }),
      p('Sukula maboko ti sabuni.', 'Lave-toi les mains avec du savon.', { av: true }),
      p('Mama ke sukula malonga.', 'Maman rince les assiettes.', { av: true }),
      p('Beto ke komba lupangu konso suka.', 'Nous balayons la parcelle chaque matin.'),
      p('Bana ke nata masa ya nto.', "Les enfants rapportent l'eau de la source.", { av: true }),
      p('Mvindu kele mingi na nto.', 'Il y a beaucoup de saletés à la source.', { av: true })
    ],
    scene: sc('rue', 'matin', 'fleuve',
      [NKANZA('montre', 'droite', null, 'Beno losa mvindu na dibulu!'), NSUMBU('parle', 'gauche', null, 'Mvindu kele mingi na nto!'), MAKANZU('porte', 'gauche', 'balai', 'Beto ta komba.')],
      ['seau', 'savon'],
      "Le samedi suivant, à sept heures, dans le quartier de l'école, à Boma. C'est le jour du salongo : les voisins balaient la rue, et le club nature s'occupe de la source, en bas de la pente.",
      [
        r('Mama Nkanza', 'Bubu, beto ke sala salongo. Beno losa mvindu na dibulu!', "Aujourd'hui, on fait le salongo. Jetez les ordures dans le trou !"),
        r('Nsumbu', 'Mama, mvindu kele mingi na nto!', 'Madame, il y a beaucoup de saletés à la source !', { av: true }),
        r('Makanzu', 'Beto ta komba, ebuna beto ta sukula maboko ti sabuni.', 'On va balayer, puis on se lavera les mains au savon.', { av: true })
      ]),
    situations: [
      si("Ton camarade jette sa bouteille vide dans le caniveau.", ['Losa mvindu na nzila ve!', 'Losa mvindu na nzila!', 'Sukula mvindu!'], 0, "Avec ve à la fin, c'est une défense. Sans ve, tu l'encouragerais à salir la rue !"),
      si("Avant le repas, ta petite sœur tend la main vers le plat sans s'être lavé les mains.", ['Sukula maboko ti sabuni ntete!', 'Dia nswalu!', 'Losa sabuni!'], 0, "Ntete : d'abord. On se lave les mains au savon avant de manger.", { av: true }),
      si("Un voisin demande pourquoi tout le quartier balaie ce samedi matin.", ['Beto ke sala salongo.', 'Beto ke sala feti.', 'Beto ke sala makwela.'], 0, "Le salongo : le travail fait ensemble par le quartier."),
      si("Ta mère se demande si l'eau de la source est bonne à boire. Le club l'a nettoyée.", ['Masa ya nto kele ya mbote.', 'Masa ya nto kele ya mvindu.', 'Nto kele ntama mingi.'], 0, "Ya mbote : bonne. Ya mvindu : sale.", { av: true })
    ],
    plusLoin: [
      pl('pulasitiki', 'le plastique, le sachet', { av: true }),
      pl('putulu', 'la cendre', { av: true }),
      pl('kupangusa', 'essuyer', { av: true }),
      pl('kusesa', 'filtrer, tamiser', { av: true })
    ]
  }),

  // ═══════════ L3 : grammaire, il faut / il ne faut pas ═══════════
  lv('u23-l3', 'Il faut, il ne faut pas', 'grammaire', [
    m('kubika', 'kubika', 'laisser', 'verbe', { autres: ['arrêter de', 'cesser', 'abandonner'], note: "Bika ! : laisse ! arrête ! Bika kusala yo : arrête de faire ça." }),
    m('kubebisa', 'kubebisa', 'abîmer', 'verbe', { autres: ['détruire', 'gâter', 'gâcher'], note: "De kubeba, s'abîmer, avec -isa : faire s'abîmer." }),
    m('nsiku', 'nsiku', 'règle', 'nom', { autres: ['loi', 'règlement'], pl: 'bansiku', cl: '1a/2 (Ø/ba-)', av: true })
  ], {
    fiche: 'g-fwete',
    phrases: [
      p('Beto fwete lunda mfinda.', 'Nous devons protéger la forêt.', { av: true }),
      p('Beto fwete kuna banti mingi.', "Il faut planter beaucoup d'arbres."),
      p('Nge fwete losa mvindu na nzila ve.', "Tu ne dois pas jeter d'ordures dans la rue.", { av: true }),
      p('Bika kuzenga banti!', "Arrête de couper les arbres !", { av: true }),
      p('Bantu ke bebisa mfinda.', 'Les gens détruisent la forêt.'),
      p('Kuyoka mfinda kele mbote ve.', "Brûler la forêt, ce n'est pas bien.", { av: true }),
      p('Beto fwete sukula maboko konso ntangu.', 'Il faut toujours se laver les mains.', { av: true }),
      p('Nsiku yai kele ti mfunu.', 'Cette règle est importante.', { av: true })
    ],
    exercices: [
      tr('Beto ___ kuna banti mingi.', "Il faut planter beaucoup d'arbres.", ['fwete', 'lenda', 'kele'], 0, "Fwete : devoir, il faut. Lenda dirait seulement qu'on peut."),
      ch("Comment dis-tu « Tu ne dois pas jeter d'ordures dans la rue » ?", ['Nge fwete losa mvindu na nzila ve.', 'Nge fwete losa mvindu na nzila.', 'Losa mvindu na nzila!'], 0, "Fwete… ve : ne pas devoir, il ne faut pas. Ve se met tout à la fin.", { av: true }),
      tr('Bika ___ banti!', "Arrête de couper les arbres !", ['kuzenga', 'zenga', 'zengaka'], 0, "Après bika (arrête de), le verbe garde son ku-.", { av: true }),
      ch('Que veut dire « Bantu ke bebisa mfinda » ?', ['Les gens détruisent la forêt.', 'Les gens protègent la forêt.', 'Les gens plantent la forêt.'], 0, "Kubebisa : abîmer, détruire. Protéger, c'est kulunda."),
      ch('Pour donner une règle à toute la classe, tu commences par…', ['Beto fwete…', 'Mono ke banza nde…', 'Keti…'], 0, "Beto fwete : nous devons, il faut. Mono ke banza nde donne seulement ton avis, et keti pose une question."),
      tr('Kuyoka mfinda kele mbote ___.', "Brûler la forêt, ce n'est pas bien.", ['ve', 'mingi', 'kibeni'], 0, "Kele mbote ve : ce n'est pas bien. Avec mingi ou kibeni, tu dirais que c'est très bien !"),
      ch('Après fwete, le verbe…', ['perd son ku- : fwete kuna', 'garde son ku- : fwete kukuna', 'prend -aka : fwete kunaka'], 0, "Comme après ke ou ta : beto fwete kuna banti, il faut planter des arbres.")
    ],
    scene: sc('salle-de-classe', 'matin', 'fleuve',
      [NKANZA('ecrit', 'droite', 'craie', 'Beto sonika nsiku.'), MAKANZU_ECOLE('parle', 'gauche', null, 'Beto fwete kuna banti!'), NSUMBU_ECOLE('parle', 'gauche', null, 'Bika kuzenga banti!')],
      ['tableau-noir'],
      "Lundi, en classe. Mama Nkanza veut afficher dans le couloir les règles du club nature. Elle écrit au tableau ; les élèves proposent.",
      [
        r('Mama Nkanza', 'Beto sonika nsiku ya mfinda.', 'Écrivons les règles de la forêt.', { av: true }),
        r('Makanzu', 'Beto fwete kuna banti mingi!', "Il faut planter beaucoup d'arbres !"),
        r('Nsumbu', 'Mpi beto tuba na bantu: bika kuzenga banti!', 'Et disons aux gens : arrêtez de couper les arbres !', { av: true })
      ]),
    situations: [
      si("Un voisin brûle des herbes au pied des jeunes arbres de l'école. Tu lui dis poliment que ce n'est pas bien.", ['Tata, kuyoka matiti awa kele mbote ve.', 'Tata, kuyoka matiti awa kele mbote.', 'Tata, yoka matiti nswalu!'], 0, "Kele mbote ve : ce n'est pas bien. Les deux autres phrases l'encourageraient.", { av: true }),
      si("Ton club cherche une action pour la nature. Tu proposes de planter des arbres.", ['Beto fwete kuna banti.', 'Beto fwete zenga banti.', 'Beto fwete yoka banti.'], 0, "Kukuna : planter. Après fwete, le verbe perd son ku- : fwete kuna."),
      si("Ton ami arrache les fleurs du jardin de l'école.", ['Bika kubebisa bafololo!', 'Buka bafololo mingi!', 'Kuna bafololo!'], 0, "Bika : arrête de. Kubebisa : abîmer.", { av: true })
    ]
  }),

  // ═══════════ L4 : dialogue, planter un arbre ═══════════
  lv('u23-l4', 'Dix arbres pour l’école', 'dialogue', [
    m('kimvuka', 'kimvuka', 'groupe', 'nom', { autres: ['club', 'association', 'assemblée'], pl: 'bimvuka', cl: '7/8 (ki-/bi-)', av: true }),
    m('kunwisa', 'kunwisa', 'arroser', 'verbe', { autres: ['faire boire', 'abreuver'], note: "De kunwa, boire, avec -isa : faire boire. Kunwisa nti masa : arroser un arbre.", av: true })
  ], {
    phrases: [],
    dialogue: {
      contexte: "Mercredi après-midi, dans la cour du lycée. Le club a reçu dix jeunes arbres de la réserve de Luki.",
      personnes: { A: 'Makanzu', B: 'Nsumbu' },
      repliques: [
        r('A', 'Nsumbu, kimvuka na beto ta kuna banti kumi bubu.', "Nsumbu, notre club plante dix arbres aujourd'hui.", { av: true }),
        r('B', 'Kumi! Beto ta kuna yo wapi?', 'Dix ! On les plante où ?'),
        r('A', 'Awa, na lweka ya lupangu ya nzo-nkanda.', "Ici, au bord de la cour de l'école."),
        r('B', 'Tima dibulu, mono ta nata banti.', "Creuse le trou, j'apporte les arbres."),
        r('A', 'Mbote. Na nima, beto fwete nwisa yo masa.', 'Bien. Après, il faudra les arroser.', { av: true }),
        r('B', 'Konso kilumbu?', 'Chaque jour ?'),
        r('A', 'Ee, na sivu, konso kilumbu, sambu yo ke yuma nswalu.', "Oui, en saison sèche, chaque jour, parce qu'ils sèchent vite."),
        r('B', 'Na nima ya bamvula kumi, nzo-nkanda ta vanda ti mfinda fioti!', "Dans dix ans, l'école aura une petite forêt !", { av: true }),
        r('A', 'Mpi bana ta pema na nsi ya banti.', 'Et les élèves se reposeront sous les arbres.')
      ]
    },
    exercices: [
      ch("Combien d'arbres le club plante-t-il ?", ['Dix', 'Deux', 'Cent'], 0, "« Banti kumi » : dix arbres."),
      ch('Qui apporte les arbres ?', ['Nsumbu', 'Makanzu', 'Mama Nkanza'], 0, "Nsumbu dit : « Tima dibulu, mono ta nata banti. »"),
      ch('Pourquoi faut-il arroser chaque jour ?', ['Parce qu’en saison sèche, les arbres sèchent vite', 'Parce que le maître le veut', 'Pour avoir des fruits la semaine prochaine'], 0, "« Na sivu… sambu yo ke yuma nswalu. »"),
      ch("Qu'aura l'école dans dix ans ?", ['Une petite forêt', 'Un nouveau bâtiment', 'Un terrain de football'], 0, "« Nzo-nkanda ta vanda ti mfinda fioti! »")
    ],
    scene: sc('cour-ecole', 'midi', 'fleuve',
      [MAKANZU_ECOLE('parle', 'droite', null, 'Awa, na lweka ya lupangu.'), NSUMBU_ECOLE('porte', 'gauche', 'arbre', 'Mono ta nata banti.')],
      ['seau', 'arbre'],
      "Mercredi, deux heures, au bord de la cour du lycée de Boma. Les jeunes arbres attendent dans leurs sachets noirs. Makanzu a déjà retroussé ses manches."),
    situations: [
      si("La saison sèche commence. Tu rappelles au club qu'il faut arroser les jeunes arbres.", ['Beto fwete nwisa banti masa.', 'Beto fwete zenga banti.', 'Beto fwete nwa masa.'], 0, "Kunwisa : faire boire, arroser. Beto fwete nwa masa voudrait dire que c'est vous qui devez boire !", { av: true }),
      si("Le directeur demande qui a planté les arbres de la cour. C'est votre club.", ['Kimvuka na beto kunaka yo.', 'Kimvuka na beto zengaka yo.', 'Bantu ya kartie yokaka yo.'], 0, "Kunaka : a planté (de kukuna). Zengaka : a coupé.", { av: true }),
      si("Ton ami demande où planter le manguier. Tu montres un endroit tout près de la maison.", ['Awa, pene-pene ya nzo.', 'Kuna, ntama mingi.', 'Na kati ya nzo.'], 0, "Awa : ici. Un arbre ne se plante ni très loin ni dans la maison !")
    ]
  })
], {
  images: { fololo: 'fleur', sabuni: 'savon' },
  noms: ['makanzu', 'nsumbu', 'nkanza', 'wumba', 'luki'],
  fiche: {
    id: 'g-fwete',
    titre: 'Il faut, il ne faut pas : fwete et bika',
    resume: "Fwete + verbe sans ku- : il faut, on doit (beto fwete kuna banti) ; fwete… ve : il ne faut pas ; bika + verbe en ku- : arrête de ; kele mbote ve : ce n'est pas bien.",
    blocs: [
      T("Pour protéger la nature, on a besoin de règles : il faut planter, il ne faut pas brûler. En kikongo ya leta, le mot clé est fwete, « devoir ». Il se met devant le verbe, à la place de ke, et le verbe perd son ku- : beto fwete kuna banti, nous devons planter des arbres, il faut planter des arbres. Avec beto, la règle vaut pour tout le monde."),
      TAB(['Pour dire…', 'Kikongo ya leta', 'Français'], [
        ['il faut', 'Beto fwete kuna banti.', 'Il faut planter des arbres.'],
        ['tu dois', 'Nge fwete sukula maboko.', 'Tu dois te laver les mains.'],
        ['il ne faut pas', 'Beto fwete yoka mfinda ve.', 'Il ne faut pas brûler la forêt.'],
        ['arrête de', 'Bika kuzenga banti !', 'Arrête de couper les arbres !'],
        ["ce n'est pas bien de", 'Kulosa mvindu kele mbote ve.', "Ce n'est pas bien de jeter des ordures."],
        ['ne fais pas', 'Losa mvindu na nzila ve !', "Ne jette pas d'ordures dans la rue !"]
      ]),
      T("Pour la défense, tu as trois moyens. Le plus direct : l'ordre avec ve à la fin, losa mvindu ve, ne jette pas d'ordures. Le plus général : fwete… ve, nge fwete losa mvindu na nzila ve, tu ne dois pas jeter d'ordures dans la rue. Et pour quelqu'un qui le fait déjà, bika, « laisse, arrête », suivi du verbe qui garde son ku- : bika kuzenga banti !, arrête de couper les arbres !"),
      T("Pour juger une action, mets le verbe entier en tête, comme un nom : kuyoka mfinda kele mbote ve, brûler la forêt, ce n'est pas bien ; kukuna banti kele mbote mingi, planter des arbres, c'est très bien. C'est la tournure des affiches et des panneaux."),
      EX(
        ['Beto fwete kuna banti mingi.', "Il faut planter beaucoup d'arbres."],
        ['Nge fwete losa mvindu na nzila ve.', "Tu ne dois pas jeter d'ordures dans la rue.", true],
        ['Bika kuzenga banti!', 'Arrête de couper les arbres !', true],
        ['Kuyoka mfinda kele mbote ve.', "Brûler la forêt, ce n'est pas bien.", true]
      ),
      A("Attention au faux ami : kuna, sans ku-, peut être le verbe planter (kukuna) ou le mot là-bas. Beto fwete kuna banti : il faut planter des arbres. Banti kele kuna : les arbres sont là-bas. C'est la place dans la phrase qui tranche : après fwete, ke ou ta, c'est le verbe.")
    ]
  }
});
