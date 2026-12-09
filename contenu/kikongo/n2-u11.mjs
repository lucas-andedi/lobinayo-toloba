import { m, p, ch, tr, r, sc, si, pl, lv, unite, P, T, A, TAB, EX } from './n2-aides.mjs';

// ── U11, Boma : un samedi agité pour Lukau, Nsona et le petit Mpanzu ──
const LUKAU = P('Lukau', 'ado', 'm', 'tshirt', 'cacao', 'courts');
const NSONA = P('Nsona', 'ado', 'f', 'robe', 'brun', 'tresses');
const MPANZU = P('Mpanzu', 'enfant', 'm', 'tshirt', 'noisette', 'ras');
const NKIAMBI = P('Mama Nkiambi', 'adulte', 'f', 'pagne', 'ebene', 'foulard');
const MABIALA = P('Tata Mabiala', 'adulte', 'm', 'chemise', 'cannelle', 'ras');
const POLICIER = P('Le policier', 'adulte', 'm', 'chemise', 'ebene', 'casquette');

export const u11 = unite({
  id: 'u11',
  titre: 'Les urgences',
  objectif: "Appeler à l'aide, crier au voleur ou au feu, prévenir la police, dire qu'on est blessé ou perdu.",
  grammaire: ['g-kana'],
  culture: {
    titre: 'Un enfant perdu ? Tout le marché le cherche',
    texte:
      "À Boma comme à Kikwit, un enfant qui s'égare au marché ne reste pas seul longtemps. Les vendeuses le font asseoir près de leur étal, lui demandent son nom et celui de sa maman, et quelqu'un finit par le conduire au poste de police le plus proche. Quand la famille reste introuvable, on passe par la radio : les radios locales lisent des avis de recherche, avec le nom de l'enfant, ses habits et l'endroit où l'on peut venir le chercher. À l'église aussi, le dimanche, les annonces servent à ça.\n\n" +
      "Alors apprends à ton petit frère à dire son nom, celui de ses parents et le nom de son quartier, en kikongo et en français. Et retiens les cris qui font accourir tout le monde : « Tiya ! » pour le feu, « Muyibi ! » pour le voleur, « Beno sadisa ! » pour tout le reste."
  },
}, [
  // ═══════════ L1 : au voleur ! ═══════════
  lv('u11-l1', 'Muyibi ! Au voleur !', 'vocabulaire', [
    m('lusadisu', 'lusadisu', 'aide', 'nom', { autres: ['secours'], note: "Le nom qui va avec kusadisa, aider. Kulomba lusadisu : demander de l'aide. Pour crier « à l'aide ! », on dit plutôt le verbe : Beno sadisa ! (aidez !)." }),
    m('muyibi', 'muyibi', 'voleur', 'nom', { autres: ['voleuse'], pl: 'miyibi', cl: '1/4 (mu-/mi-)', ex: ['Muyibi! Muyibi!', 'Au voleur ! Au voleur !'], note: "Crié deux fois, c'est l'alerte qu'on entend au marché. Pour le pluriel, on entend aussi bamuyibi.", av: true }),
    m('kuyiba', 'kuyiba', 'voler', 'verbe', { autres: ['dérober'], note: "Voler une chose, pas voler dans le ciel. Muyibi me yiba telefone : le voleur a volé un téléphone." }),
    m('polisi', 'polisi', 'police', 'nom', { autres: ['policier', 'policière', 'agent de police'], pl: 'bapolisi', cl: '1a/2 (Ø/ba-)', note: "Vient du français. Désigne la police comme l'agent : binga polisi, appelle la police. Pour s'adresser poliment à un agent : tata polisi.", av: true }),
    m('kutina', 'kutina', 'fuir', 'verbe', { autres: ["s'enfuir", 'se sauver'], note: "Muyibi me tina : le voleur s'est enfui.", av: true }),
    m('kusimba', 'kusimba', 'attraper', 'verbe', { autres: ['tenir', 'saisir'], note: "Simba diboko na mono : tiens-moi la main. Bo me simba muyibi : on a attrapé le voleur." }),
    m('telefone', 'telefone', 'téléphone', 'nom', { pl: 'batelefone', cl: '1a/2 (Ø/ba-)', note: "Vient du français ; on l'écrit aussi telefoni. Kubinga na telefone : appeler au téléphone.", av: true }),
    m('makelele', 'makelele', 'bruit', 'nom', { autres: ['cris', 'vacarme', 'tapage'], note: "Kusala makelele : faire du bruit, crier. Le même mot existe en lingala." })
  ], {
    phrases: [
      p('Muyibi! Muyibi!', 'Au voleur ! Au voleur !'),
      p('Beno sadisa mono!', 'Aidez-moi !', { vf: ["À l'aide !"] }),
      p('Muyibi me yiba telefone na mono.', 'Le voleur a volé mon téléphone.'),
      p('Bantu ke sala makelele na zandu.', 'Les gens crient au marché.', { vf: ['Les gens font du bruit au marché.'] }),
      p('Muyibi ke tina nswalu.', "Le voleur s'enfuit en courant.", { vf: ["Le voleur s'enfuit vite."] }),
      p('Bo me simba muyibi.', 'Ils ont attrapé le voleur.', { vf: ['On a attrapé le voleur.'] }),
      p('Binga polisi nswalu!', 'Appelle vite la police !'),
      p('Mono ke lomba lusadisu.', "Je demande de l'aide."),
      p('Polisi me kwisa na zandu.', 'La police est arrivée au marché.'),
      p('Nani yibaka mbongo na mama?', "Qui a volé l'argent de maman ?")
    ],
    scene: sc('marche', 'matin', 'fleuve',
      [LUKAU('court', 'droite', null, 'Muyibi! Muyibi!'), NKIAMBI('montre', 'gauche', null, 'Beno sadisa mono!')],
      ['bassine', 'poisson', 'telephone'],
      "Samedi, neuf heures, au marché de Boma, à deux pas du fleuve. Un garçon vient d'arracher le téléphone de Mama Nkiambi, la vendeuse de poisson, et il file entre les étals. Lukau, qui achetait du pain juste à côté, se met à crier.",
      [
        r('Mama Nkiambi', 'Muyibi! Beno sadisa mono!', 'Au voleur ! Aidez-moi !'),
        r('Lukau', 'Muyibi! Muyibi! Beno simba yandi!', 'Au voleur ! Au voleur ! Attrapez-le !'),
        r('Mama Nkiambi', 'Yandi me yiba telefone na mono!', 'Il a volé mon téléphone !')
      ]),
    situations: [
      si("Au marché, un garçon arrache le sac d'une vieille maman et s'enfuit. Tu cries pour alerter les gens.", ['Muyibi! Muyibi!', 'Mbote na beno!', 'Kwenda malembe!'], 0, "Muyibi, crié deux fois, fait tourner toutes les têtes. Les deux autres phrases saluent ou souhaitent bonne route."),
      si("Ta grand-mère s'est sentie mal dans la rue et ne peut plus marcher. Tu appelles les passants à l'aide.", ['Beno sadisa mono!', 'Beno bikala mbote!', 'Beno kota na nzo!'], 0, "Beno sadisa : aidez ! Beno bikala mbote, c'est pour dire au revoir, et beno kota, pour faire entrer des invités."),
      si("On a volé la moto de ton oncle pendant la nuit. Tu dis à ton grand frère ce qu'il faut faire.", ['Binga polisi nswalu!', 'Binga munganga nswalu!', 'Binga shofere nswalu!'], 0, "Pour un vol, on appelle la police : polisi. Le médecin, c'est pour un blessé ou un malade."),
      si("Les gens du marché ont rattrapé le voleur. Tu l'annonces à ta mère.", ['Bo me simba muyibi.', 'Muyibi me tina.', 'Polisi me yiba telefone.'], 0, "Simba : attraper. Muyibi me tina dirait au contraire qu'il s'est enfui.")
    ],
    plusLoin: [
      pl('kunwana', 'se battre'),
      pl('kubebisa', 'abîmer, détruire'),
      pl('kulosa', 'jeter, lancer'),
      pl('kubuka', 'casser, briser')
    ]
  }),

  // ═══════════ L2 : au feu ! ═══════════
  lv('u11-l2', 'Tiya ! Au feu !', 'vocabulaire', [
    m('kupia', 'kupia', 'brûler', 'verbe', { autres: ['prendre feu', 'être en feu'], note: "Pour ce qui brûle tout seul : kikuku ke pia, la cuisine brûle. On l'écrit aussi kupya.", av: true }),
    m('makala', 'makala', 'charbon de bois', 'nom', { autres: ['charbon', 'braise'], note: "Le charbon de bois qu'on met dans le mbabula. On l'achète au sac ou au petit tas, au marché." }),
    m('kuzima', 'kuzima', 'éteindre', 'verbe', { note: "Kuzima tiya : éteindre le feu ; kuzima mwinda : éteindre la lampe. Tu entendras aussi kuzimisa.", av: true }),
    m('mwisi', 'mwisi', 'fumée', 'nom', { note: "Mwisi kele mingi : il y a beaucoup de fumée.", av: true }),
    m('kubwa', 'kubwa', 'tomber', 'verbe', { autres: ['faire une chute'], note: "Au passé : bwaka, il est tombé. Mwana me bwa : l'enfant est tombé." }),
    m('mputa', 'mputa', 'blessure', 'nom', { autres: ['plaie'], pl: 'bamputa', cl: '1a/2 (Ø/ba-)', note: "Kele ti mputa : être blessé, avoir une plaie. Mputa na dikulu : une blessure à la jambe." }),
    m('kukeba', 'kukeba', 'faire attention', 'verbe', { autres: ['prendre garde', 'surveiller'], ex: ['Keba na tiya!', 'Attention au feu !'], note: "Keba ! tout seul, c'est « attention ! ». Kukeba bana : surveiller les enfants." }),
    m('kufwa', 'kufwa', 'mourir', 'verbe', { note: "Me fwa : être mort. Pour en parler avec délicatesse, beaucoup de gens disent plutôt : yandi me kwenda, il est parti." })
  ], {
    phrases: [
      p('Tiya! Tiya! Beno sadisa!', "Au feu ! Au feu ! À l'aide !"),
      p('Kikuku ke pia!', 'La cuisine brûle !', { av: true }),
      p('Mwisi kele mingi na lupangu.', 'Il y a beaucoup de fumée dans la parcelle.', { av: true }),
      p('Beto zima tiya nswalu!', 'Éteignons vite le feu !'),
      p('Nata masa, beto zima tiya.', "Apporte de l'eau, on éteint le feu."),
      p('Makala kele na kikuku.', 'Le charbon est dans la cuisine.'),
      p('Mpanzu bwaka na nzila.', 'Mpanzu est tombé dans la rue.'),
      p('Yandi kele ti mputa na dikulu.', 'Il a une blessure à la jambe.', { vf: ['Il est blessé à la jambe.'] }),
      p('Keba na tiya!', 'Attention au feu !'),
      p('Muntu mosi ve me fwa.', "Personne n'est mort.")
    ],
    scene: sc('cuisine-cour', 'soir', 'fleuve',
      [LUKAU('montre', 'droite', null, 'Tiya! Tiya!'), NSONA('porte', 'gauche', 'seau', 'Beto zima tiya nswalu!'), MPANZU('assis', 'gauche')],
      ['mbabula', 'feu', 'marmite'],
      "Sept heures du soir, dans la cuisine de la cour. Un sac de charbon posé trop près du mbabula a pris feu. Lukau donne l'alerte, Nsona arrive en courant avec un seau d'eau, et le petit Mpanzu, qui voulait tout voir, est tombé par terre.",
      [
        r('Lukau', 'Tiya! Tiya! Beno sadisa!', "Au feu ! Au feu ! À l'aide !"),
        r('Nsona', 'Beto zima tiya nswalu!', 'Éteignons vite le feu !'),
        r('Lukau', 'Mpanzu, keba! Yandi me bwa.', "Mpanzu, attention ! Oh, il est tombé."),
        r('Nsona', 'Nge kele ti mputa, Mpanzu?', 'Tu es blessé, Mpanzu ?')
      ]),
    situations: [
      si("De la fumée sort de la cuisine de ta voisine, et personne ne semble l'avoir vue. Tu cries pour prévenir.", ['Tiya! Tiya!', 'Muyibi! Muyibi!', 'Mbote na beno!'], 0, "Tiya, le feu : c'est le cri pour un incendie. Muyibi, c'est pour un voleur."),
      si("Ton petit frère joue tout près du mbabula où cuit le repas. Tu le préviens.", ['Keba na tiya!', 'Zima tiya!', 'Nata makala!'], 0, "Keba na tiya : attention au feu. On ne va pas éteindre le feu qui cuit le repas !"),
      si("Ton ami vient de tomber de vélo. Tu veux savoir s'il est blessé.", ['Nge kele ti mputa?', 'Nge ke wa nzala?', 'Nge me yiba?'], 0, "Kele ti mputa : avoir une blessure. Les deux autres questions demandent s'il a faim ou s'il a volé."),
      si("Le feu est éteint et personne n'est blessé. Tu rassures ta mère au téléphone.", ['Muntu mosi ve kele ti mputa.', 'Kikuku ke pia!', 'Beno sadisa mono!'], 0, "Muntu mosi ve : personne. Les deux autres phrases donneraient l'alerte, alors que tout va bien.")
    ],
    plusLoin: [
      pl('kufuka', 'couvrir', { av: true }),
      pl('kupela', "s'allumer, briller", { av: true }),
      pl('kulenga', 'trembler', { av: true }),
      pl('mpasi ya ngolo', 'une forte douleur')
    ]
  }),

  // ═══════════ L3 : grammaire, kana et ntangu ═══════════
  lv('u11-l3', 'Kana nge me zimbala…', 'grammaire', [
    m('kuzimbala', 'kuzimbala', 'se perdre', 'verbe', { autres: ['être perdu', 'disparaître'], note: "Mwana me zimbala : l'enfant s'est perdu. C'est la personne (ou la chose) elle-même qui disparaît.", av: true }),
    m('kuzimbisa', 'kuzimbisa', 'perdre', 'verbe', { autres: ['égarer'], note: "Perdre quelque chose : mono me zimbisa mbongo, j'ai perdu de l'argent. Comparer avec kuzimbala, se perdre.", av: true }),
    m('kukanga', 'kukanga', 'attacher', 'verbe', { autres: ['arrêter', 'fermer', 'enfermer'], note: "Kukanga muyibi : arrêter un voleur. Kukanga nsinga : nouer une corde. Le contraire, ouvrir, se dit kukangula." })
  ], {
    fiche: 'g-kana',
    phrases: [
      p('Kana nge me zimbala, binga tata.', 'Si tu te perds, appelle papa.', { vf: ['Si tu es perdu, appelle papa.'] }),
      p('Kana nge ke mona tiya, binga bantu.', 'Si tu vois du feu, appelle les gens.'),
      p('Kana mvula ke noka, vanda na nzo.', "S'il pleut, reste à la maison."),
      p('Ntangu muyibi kwisaka, mono vandaka na zandu.', "Quand le voleur est venu, j'étais au marché.", { av: true }),
      p('Ntangu yandi bwaka, yandi dilaka mingi.', 'Quand il est tombé, il a beaucoup pleuré.', { av: true }),
      p('Kana nge me zimbisa mbongo, tuba na mama.', "Si tu as perdu de l'argent, dis-le à maman."),
      p('Polisi me kanga muyibi.', 'La police a arrêté le voleur.'),
      p('Kana nge ke wa mpasi, kwenda na lupitalu.', "Si tu as mal, va à l'hôpital.")
    ],
    exercices: [
      ch('Comment dit-on « si tu te perds » ?', ['kana nge me zimbala', 'ntangu nge zimbalaka', 'nge me zimbala ve'], 0, "Kana ouvre la condition. Ntangu nge zimbalaka raconterait un fait passé : quand tu t'es perdu."),
      tr('___ mvula ke noka, vanda na nzo.', "S'il pleut, reste à la maison.", ['Kana', 'Ebuna', 'Kansi'], 0, "Kana : si. Ebuna (alors) et kansi (mais) ne posent pas de condition."),
      tr('Kana nge ___ zimbala, binga tata.', 'Si tu te perds, appelle papa.', ['me', 've', 'ta'], 0, "Me zimbala : tu t'es perdu, tu es perdu. Ta irait au futur, et ve à la fin de la phrase."),
      tr('Ntangu muyibi ___, mono vandaka na zandu.', "Quand le voleur est venu, j'étais au marché.", ['kwisaka', 'ke kwisa', 'ta kwisa'], 0, "On raconte : avec ntangu, les deux parties restent au passé en -aka, kwisaka comme vandaka."),
      ch("Quelle phrase veut dire « Quand il est tombé, il a pleuré » ?", ['Ntangu yandi bwaka, yandi dilaka.', 'Kana yandi ke bwa, yandi ta dila.', 'Yandi bwaka ve, yandi dilaka.'], 0, "Ntangu + passé raconte ce qui est arrivé. Kana pose une condition : s'il tombe, il pleurera."),
      ch('« Mono me zimbisa mbongo » veut dire…', ["J'ai perdu de l'argent.", 'Je me suis perdu.', "J'ai trouvé de l'argent."], 0, "Zimbala : se perdre soi-même. Zimbisa : perdre une chose. Le -isa fait porter l'action sur l'objet."),
      ch('Où se place kana dans la phrase ?', ['Au début de la condition', 'À la fin de la phrase', 'Juste après le verbe'], 0, "Comme « si » en français : kana mvula ke noka, vanda na nzo."),
      tr('Kana nge ke wa mpasi, kwenda na ___.', "Si tu as mal, va à l'hôpital.", ['lupitalu', 'dibundu', 'zandu'], 0, "Lupitalu : l'hôpital. Dibundu, c'est l'église, et zandu, le marché.")
    ],
    scene: sc('salon', 'matin', 'fleuve',
      [MABIALA('parle', 'droite', null, 'Kana nge me zimbala'), MPANZU('ecoute', 'gauche'), LUKAU('assis', 'gauche')],
      ['chaise', 'telephone'],
      "Le lendemain matin, avant d'aller au grand marché du port, Tata Mabiala fait asseoir les garçons. Après le feu d'hier soir, il veut que chacun sache quoi faire si quelque chose arrive.",
      [
        r('Tata Mabiala', 'Mpanzu, kana nge me zimbala, vanda kaka na kisika yina.', "Mpanzu, si tu te perds, reste là où tu es."),
        r('Mpanzu', 'Ebuna, mono ta sala inki?', 'Et après, je fais quoi ?'),
        r('Tata Mabiala', 'Ntangu nge ke mona polisi, binga yandi.', 'Quand tu vois un policier, appelle-le.', { av: true })
      ]),
    situations: [
      si("Ta petite sœur va seule au marché pour la première fois. Tu lui donnes un conseil.", ['Kana nge me zimbala, binga mono.', 'Ntangu nge zimbalaka, mono dilaka.', 'Nge me zimbala ve.'], 0, "Un conseil pour plus tard commence par kana, si. La deuxième phrase raconte un fait passé, la troisième constate qu'elle ne s'est pas perdue."),
      si("Ton ami te demande où tu étais quand le voleur est arrivé. Tu étais au marché.", ['Ntangu muyibi kwisaka, mono vandaka na zandu.', 'Kana muyibi ke kwisa, mono ta vanda na zandu.', 'Muyibi me kwisa na zandu.'], 0, "Tu racontes : ntangu et le passé en -aka. Avec kana et ta, tu parlerais d'une chose qui n'est pas encore arrivée.", { av: true }),
      si("Ton cousin fouille ses poches partout, l'air inquiet. Tu lui demandes s'il a perdu son argent.", ['Nge me zimbisa mbongo?', 'Nge me zimbala?', 'Nge me yiba mbongo?'], 0, "Zimbisa : perdre une chose. Nge me zimbala ? demanderait s'il s'est perdu lui-même.")
    ]
  }),

  // ═══════════ L4 : dialogue, Mpanzu a disparu ═══════════
  lv('u11-l4', 'Mpanzu a disparu', 'dialogue', [
    m('kulanda', 'kulanda', 'suivre', 'verbe', { autres: ['accompagner'], note: "Landa mono ! : suis-moi !" }),
    m('kumonisa', 'kumonisa', 'montrer', 'verbe', { autres: ['faire voir', 'indiquer'], note: "Vient de kumona, voir : faire voir. Monisa mono nzila : montre-moi le chemin." }),
    m('nsangu', 'nsangu', 'nouvelle', 'nom', { autres: ['nouvelles', 'information', 'informations'], pl: 'bansangu', cl: '1a/2 (Ø/ba-)', note: "Nsangu ya mbote : une bonne nouvelle. Les informations à la radio, ce sont aussi bansangu." }),
    m('boloko', 'boloko', 'prison', 'nom', { autres: ['cachot'], note: "Kele na boloko : être en prison. Le même mot se dit en lingala." })
  ], {
    phrases: [],
    dialogue: {
      contexte: "Dimanche midi, au marché près du port de Boma. Nsona a lâché un instant la main de Mpanzu, et il a disparu dans la foule. Elle court vers un policier.",
      personnes: { A: 'Nsona', B: 'Le policier' },
      repliques: [
        r('A', 'Tata polisi, pardo! Leke na mono me zimbala.', "Monsieur l'agent, s'il vous plaît ! Mon petit frère s'est perdu."),
        r('B', 'Zina na yandi kele nani?', "Comment s'appelle-t-il ?"),
        r('A', 'Zina na yandi kele Mpanzu. Yandi kele ti bamvula sambanu.', 'Il s’appelle Mpanzu. Il a six ans.'),
        r('B', 'Beno vandaka wapi ntangu yandi zimbalaka?', "Où étiez-vous quand il s'est perdu ?"),
        r('A', 'Beto vandaka na zandu, pene-pene ya nzadi.', 'Nous étions au marché, près du fleuve.'),
        r('B', 'Kwisa, landa mono. Monisa mono kisika yina.', "Viens, suis-moi. Montre-moi l'endroit."),
        r('B', 'Nsangu ya mbote! Mwana mosi kele na bilo ya polisi.', 'Bonne nouvelle ! Un enfant est au bureau de la police.'),
        r('A', 'Yandi kele Mpanzu! Matondo mingi, tata!', "C'est Mpanzu ! Merci beaucoup, monsieur !"),
        r('B', 'Mpi muyibi ya zandu, yandi kele na boloko.', 'Et le voleur du marché, il est en prison.', { av: true }),
        r('A', 'Nsangu yai kele mbote kibeni!', 'Voilà une très bonne nouvelle !')
      ]
    },
    exercices: [
      ch('Qui s’est perdu ?', ['Le petit frère de Nsona', 'La mère de Nsona', 'Le policier'], 0, "« Leke na mono me zimbala » : mon petit frère s'est perdu."),
      ch('Où étaient-ils quand Mpanzu a disparu ?', ['Au marché, près du fleuve', "À l'école", "À l'hôpital"], 0, "« Beto vandaka na zandu, pene-pene ya nzadi. »"),
      ch('Où le policier trouve-t-il Mpanzu ?', ['Au bureau de la police', 'En prison', 'Chez le médecin'], 0, "« Mwana mosi kele na bilo ya polisi » : un enfant est au bureau de la police."),
      ch('Quelle autre nouvelle donne le policier ?', ['Le voleur du marché est en prison.', 'Le feu est éteint.', 'Mpanzu est blessé.'], 0, "« Muyibi ya zandu, yandi kele na boloko. »")
    ],
    scene: sc('marche', 'midi', 'fleuve',
      [NSONA('parle', 'droite', null, 'Leke na mono me zimbala.'), POLICIER('ecoute', 'gauche', null, 'Zina na yandi kele nani?')],
      ['bassine', 'banane'],
      "Dimanche midi, le grand marché près du port de Boma est plein. Nsona a lâché la main de Mpanzu le temps de payer des bananes, et il n'est plus là. Elle repère la casquette d'un policier au bout de l'allée."),
    situations: [
      si("Un policier te demande le nom de ton petit frère perdu. Il s'appelle Mpanzu.", ['Zina na yandi kele Mpanzu.', 'Zina na mono kele Mpanzu.', 'Mpanzu me zimbala ve.'], 0, "Na yandi : son nom à lui. Zina na mono, ce serait ton propre nom."),
      si("Tu veux que le policier vienne avec toi voir l'endroit où ton frère a disparu.", ['Landa mono, tata.', 'Kwenda na boloko, tata.', 'Mono me zimbala, tata.'], 0, "Landa mono : suis-moi. Kwenda na boloko, c'est « va en prison » : à ne pas dire à un policier !"),
      si("Tu as retrouvé ton petit frère. Tu appelles ta mère pour la rassurer.", ['Nsangu ya mbote: Mpanzu kele ti mono!', 'Mpanzu me zimbala!', 'Muyibi me tina!'], 0, "Nsangu ya mbote : une bonne nouvelle. Kele ti mono : il est avec moi.")
    ]
  })
], {
  images: { polisi: 'policier', telefone: 'telephone' },
  noms: ['nsona', 'mpanzu', 'nkiambi'],
  fiche: {
    id: 'g-kana',
    titre: 'Si et quand : kana et ntangu',
    resume: "Kana ouvre une condition (si…) ; ntangu raconte le moment où une chose est arrivée (quand…). Les deux se placent en tête de phrase.",
    blocs: [
      T("Pour prévenir, conseiller ou donner une consigne de sécurité, tu as besoin de « si ». En kikongo ya leta, c'est kana. Tu le mets au début, tu dis la condition, puis ce qu'il faut faire : Kana nge me zimbala, binga tata. Si tu te perds, appelle papa. L'ordre des mots est le même qu'en français."),
      TAB(['Si… (kana)', 'alors…', 'Traduction'], [
        ['Kana mvula ke noka,', 'vanda na nzo.', "S'il pleut, reste à la maison."],
        ['Kana nge me zimbala,', 'binga tata.', 'Si tu te perds, appelle papa.'],
        ['Kana nge ke wa mpasi,', 'kwenda na lupitalu.', "Si tu as mal, va à l'hôpital."],
        ['Kana nge ke mona tiya,', 'binga bantu.', 'Si tu vois du feu, appelle les gens.'],
        ['Kana nge ke landa mono,', 'nge ta zimbala ve.', 'Si tu me suis, tu ne te perdras pas.']
      ]),
      T("Regarde le petit mot devant le verbe de la condition. Ke parle de ce qui se passe ou de ce qui arrive d'habitude : kana mvula ke noka, s'il pleut. Me parle de ce qui est déjà arrivé : kana nge me zimbala, si tu t'es perdu. Après la virgule, on trouve souvent un ordre (le verbe nu : binga, vanda, kwenda) ou un futur avec ta."),
      T("Kana sert aussi pour ce qui revient à chaque fois : kana mama ke kwisa, bana ke sepela, quand maman arrive, les enfants sont contents. Pour raconter un moment précis du passé, prends plutôt ntangu, « le moment » : ntangu muyibi kwisaka, mono vandaka na zandu, quand le voleur est venu, j'étais au marché. Avec ntangu, les deux parties du récit restent au passé en -aka."),
      EX(
        ['Kana nge me zimbisa mbongo, tuba na mama.', "Si tu as perdu de l'argent, dis-le à maman."],
        ['Kana nge ke landa mono, nge ta zimbala ve.', 'Si tu me suis, tu ne te perdras pas.'],
        ['Ntangu yandi bwaka, yandi dilaka mingi.', 'Quand il est tombé, il a beaucoup pleuré.', true],
        ['Ntangu polisi kwisaka, muyibi tinaka.', "Quand la police est arrivée, le voleur s'est enfui.", true]
      ),
      A("Ne confonds pas zimbala et zimbisa. Mono me zimbala : je me suis perdu, c'est moi qui ne retrouve plus le chemin. Mono me zimbisa telefone : j'ai perdu le téléphone, c'est l'objet qui a disparu. Tu connais déjà ce jeu entre deux verbes : kuyobila, se laver, et kuyobisa, laver quelque chose.")
    ]
  }
});
