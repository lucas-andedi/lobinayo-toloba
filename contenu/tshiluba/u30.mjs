// Unité 30 (niveau 4, la vie de tous les jours) : L'argent du ménage. Le
// feuilleton : à Tshikapa, Kazadi, quinze ans, son père, Tatu Kabongo,
// enseignant, sa mère, Mamu Kapuku, qui vend au marché, et Tatu Mutanda, le
// boutiquier de la rue. Le jour de la paie, la vieille dette chez Tatu Mutanda,
// les courses où l'on ne peut pas tout acheter, puis Kazadi envoyé rembourser.
// Mots relevés dans le corpus de textes traduits (contrat §13) : difutu,
// kubadika, kufila, kujimija, kuteka ku luseke, lutatu lua makuta, dibanza,
// kusomba makuta, kusombesha, kufuta dibanza, kubuela mabanza, kukumbana.
import { P, L, C, T, R, X, Pe, E, S, M } from './h.mjs';

const texte = (t) => ({ type: 'texte', texte: t });
const astuce = (t) => ({ type: 'astuce', texte: t });
const tableau = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exemples = (...ex) => ({ type: 'exemples', exemples: ex });

export const images = { difutu: 'argent' };

export const fiches = [
  {
    id: 'g-pouvoir',
    titre: 'Je peux, je ne peux pas : ndi mua…',
    resume: "« Pouvoir » se dit mua + infinitif, après le verbe être : ndi mua kusumba, je peux acheter. Au négatif : ciena mua… to. Pour demander la permission : ndi mua… anyi ?",
    blocs: [
      texte("Quand l'argent manque, on passe sa journée à dire ce qu'on peut et ce qu'on ne peut pas faire. En ciluba, c'est très simple : on prend le verbe être que tu connais (ndi, udi, tudi…), on ajoute le petit mot mua, et le verbe suit à l'infinitif, avec son ku-. Ndi mua kusumba diampa : je peux acheter du pain. Mua ne change jamais."),
      tableau(['Personne', 'Je peux…', 'Je ne peux pas…'], [
        ['je', 'ndi mua…', 'ciena mua… to'],
        ['tu', 'udi mua…', 'kuena mua… to'],
        ['il, elle', 'udi mua…', 'kena mua… to'],
        ['nous', 'tudi mua…', 'katuena mua… to'],
        ['vous', 'nudi mua…', 'kanuena mua… to'],
        ['ils, elles', 'badi mua…', 'kabena mua… to']
      ]),
      texte("Le négatif, tu le connais déjà : ce sont les formes de la négation (ciena, kuena, kena…), suivies de mua et de l'infinitif, et la phrase se ferme par to. Pour demander la permission, prends la phrase affirmative et ajoute anyi à la fin : ndi mua kuya ku cisalu anyi ?, est-ce que je peux aller au marché ?"),
      exemples(
        X('Ndi mua kusumba diampa.', 'Je peux acheter du pain.'),
        X('Katuena mua kusumba nzolo to.', 'Nous ne pouvons pas acheter de poulet.'),
        X('Udi mua kuteka makuta ku luseke.', "Tu peux mettre de l'argent de côté."),
        X('Ciena mua kufuta lelu to.', "Je ne peux pas payer aujourd'hui."),
        X('Ndi mua kuya ku cisalu anyi ?', 'Est-ce que je peux aller au marché ?'),
        X('Kabena mua kufuta dibanza to.', 'Ils ne peuvent pas rembourser la dette.')
      ),
      astuce("Trois petits mots, trois sens différents, à ne pas mélanger : ndi mua kudia, je peux manger ; ndi ne cia kudia, je dois manger ; ndi musue kudia, je veux manger. Et udi mua veut aussi dire « il se peut que » : udi mua kulua malaba, il viendra peut-être demain.")
    ]
  }
];

const kazadi = (pose, regard, bulle = null, tenue = 'tshirt', tient = null) => Pe('Kazadi', 'ado', 'm', tenue, 'cannelle', 'ras', pose, regard, tient, bulle);
const kabongo = (pose, regard, bulle = null, tient = null) => Pe('Tatu Kabongo', 'adulte', 'm', 'chemise', 'brun', 'courts', pose, regard, tient, bulle);
const kapuku = (pose, regard, bulle = null, tient = null) => Pe('Mamu Kapuku', 'adulte', 'f', 'pagne', 'cacao', 'foulard', pose, regard, tient, bulle);
const mutanda = (pose, regard, bulle = null) => Pe('Tatu Mutanda', 'aine', 'm', 'boubou', 'ebene', 'gris', pose, regard, null, bulle);

export const unite = {
  id: 'u30',
  titre: "L'argent du ménage",
  objectif: 'Parler du salaire et des dépenses de la maison, économiser, emprunter, prêter, rembourser une dette, acheter à crédit, dire ce que l’on peut et ne peut pas acheter.',
  grammaire: ['g-pouvoir'],
  culture: {
    titre: 'Ku dibanza : le carnet du boutiquier',
    texte:
      "Dans chaque rue de Tshikapa, de Kananga ou de Mbuji-Mayi, il y a une boutique où l'on achète le sucre, l'huile, le savon et le pétrole lampant à l'unité. Et presque chaque boutiquier tient un cahier, celui des clients qui achètent ku dibanza, à crédit. On paie à la fin du mois, quand le salaire, difutu, tombe enfin, ou quand la récolte et le petit commerce rapportent. Le cahier repose sur la confiance : le boutiquier connaît chaque famille, et une famille qui ne rembourse pas ne trouve plus personne pour lui faire crédit.\n\nPour mettre de l'argent de côté, kuteka makuta ku luseke, beaucoup de mamans du marché cotisent ensemble dans une tontine : chacune verse une somme chaque semaine, et chaque semaine, l'une d'elles reçoit le tout. C'est ainsi qu'on paie les frais de l'école à la rentrée de septembre, qu'on achète une tôle pour le toit ou une machine à coudre."
  },
  lecons: [
    {
      id: 'u30-l1', titre: 'Le jour de la paie', type: 'vocabulaire',
      lex: [
        L('difutu', 'difutu', 'salaire', 'nom', { af: ['paie'], pl: 'mafutu', cl: '5/6 (di-/ma-)', ex: ['Tatu udi upeta difutu ku ngondo.', 'Papa touche son salaire chaque mois.'], note: 'De kufuta, payer : « ce qu’on te paie ».' }),
        L('kubadika', 'kubadika', 'compter', 'verbe', { af: ['calculer'], ex: ['Tatu udi ubadika makuta.', "Papa compte l'argent."] }),
        L('kufila', 'kufila', 'donner', 'verbe', { af: ['verser', 'offrir'], ex: ['Tatu udi ufila makuta a kalasa.', "Papa verse l'argent de l'école."] }),
        L('kujimija', 'kujimija', 'gaspiller', 'verbe', { af: ['perdre'], ex: ['Kujimiji makuta to.', "Ne gaspille pas l'argent."], note: 'Kujimija diba : perdre son temps.' }),
        L('kuteka-ku-luseke', 'kuteka ku luseke', 'mettre de côté', 'expression', { af: ['économiser', 'épargner'], ex: ['Mamu udi uteka makuta ku luseke.', "Maman met de l'argent de côté."], note: 'Mot à mot « poser sur le côté ».' }),
        L('lutatu', 'lutatu', 'difficulté', 'nom', { af: ['problème'], pl: 'ntatu', cl: '11/10 (lu-/n-)', ex: ['Tudi ne lutatu lua makuta.', "Nous avons des difficultés d'argent."] })
      ],
      phrases: [
        P('Tatu udi upeta difutu ku ngondo.', 'Papa touche son salaire chaque mois.'),
        P('Tatu udi ubadika makuta.', "Papa compte l'argent."),
        P('Tatu udi ufila makuta a kalasa.', "Papa verse l'argent de l'école.", { vf: ["Papa paie les frais scolaires."] }),
        P('Kujimiji makuta to.', "Ne gaspille pas l'argent."),
        P('Mamu udi uteka makuta ku luseke.', "Maman met de l'argent de côté.", { vf: ['Maman économise.'] }),
        P('Tudi ne lutatu lua makuta.', "Nous avons des difficultés d'argent."),
        P('Difutu dia tatu didi dikese.', 'Le salaire de papa est petit.', { av: true }),
        P('Mamu udi upana bintu ku cisalu.', 'Maman vend des choses au marché.'),
        P('Kazadi udi ubadika makuta a mamu.', "Kazadi compte l'argent de maman.")
      ],
      scene: {
        decor: 'salon', moment: 'soir', paysage: 'aucun',
        personnages: [
          kabongo('assis', 'droite', 'Difutu dianyi didi dikese.'),
          kapuku('assis', 'gauche', 'Tudi ne lutatu lua makuta.'),
          kazadi('ecoute', 'gauche')
        ],
        objets: ['argent', 'table', 'lampe'],
        recit: "Le 30 du mois, à Tshikapa. Tatu Kabongo rentre de l'école avec son enveloppe. Toute la famille s'assoit autour de la petite table du salon : il faut payer les frais de l'école, le sac de farine, le pétrole, et garder quelque chose pour la fin du mois.",
        echange: [
          E('Tatu Kabongo', 'Difutu dianyi didi dikese.', 'Mon salaire est petit.', true),
          E('Mamu Kapuku', 'Tudi ne lutatu lua makuta.', "Nous avons des difficultés d'argent."),
          E('Kazadi', 'Mamu udi uteka makuta ku luseke.', "Maman met de l'argent de côté.")
        ]
      },
      situations: [
        S("Ton petit frère veut dépenser tout son argent de poche en bonbons dès le premier jour.", ['Kujimiji makuta to.', 'Tatu udi ubadika makuta.', 'Tudi ne lutatu lua makuta.'], 0, 'kujimija : gaspiller.'),
        S("Ta tante demande pourquoi ta mère garde une petite boîte fermée sous le lit.", ['Mamu udi uteka makuta ku luseke.', 'Mamu udi upana bintu ku cisalu.', 'Kujimiji makuta to.'], 0, 'kuteka ku luseke : mettre de côté, économiser.'),
        S("Ton ami demande pourquoi ton père n'a pas encore acheté de nouvelles chaussures à la famille.", ['Tudi ne lutatu lua makuta.', 'Tatu udi ufila makuta a kalasa.', 'Mamu udi uteka makuta ku luseke.'], 0, 'lutatu lua makuta : des difficultés d’argent.'),
        S("À la fin du mois, ton père revient de l'école avec une enveloppe. Ta grand-mère demande ce que c'est.", ['Difutu dia tatu.', 'Makuta a kalasa.', 'Lutatu lua makuta.'], 0, 'difutu : le salaire.')
      ],
      plusLoin: [
        M('mafutu', 'les salaires'),
        M('lupetu', "l'argent"),
        M('ntatu ya makuta', "les problèmes d'argent"),
        M('makuta makese', "peu d'argent"),
        M('kujimija diba', 'perdre son temps'),
        M('cilemba', 'la tontine', true)
      ]
    },
    {
      id: 'u30-l2', titre: 'Dettes et crédit', type: 'vocabulaire',
      lex: [
        L('dibanza', 'dibanza', 'dette', 'nom', { pl: 'mabanza', cl: '5/6 (di-/ma-)', ex: ['Tudi ne dibanza kudi Tatu Mutanda.', 'Nous avons une dette chez Papa Mutanda.'], note: 'Dibanza veut aussi dire « obligation, responsabilité ».' }),
        L('kusomba-makuta', 'kusomba makuta', "emprunter de l'argent", 'expression', { ex: ['Tatu wakasomba makuta.', "Papa a emprunté de l'argent."], note: 'Kusomba veut aussi dire habiter, s’asseoir : avec makuta, c’est emprunter.' }),
        L('kusombesha', 'kusombesha', 'prêter', 'verbe', { ex: ['Mutanda udi usombesha bantu makuta.', "Mutanda prête de l'argent aux gens."], av: true }),
        L('kufuta-dibanza', 'kufuta dibanza', 'rembourser', 'expression', { af: ['payer sa dette'], ex: ['Ndi ne cia kufuta dibanza.', 'Je dois rembourser la dette.'] }),
        L('kubuela-mabanza', 'kubuela mabanza', "s'endetter", 'expression', { ex: ['Tatu kena musue kubuela mabanza to.', "Papa ne veut pas s'endetter."], note: 'Mot à mot « entrer dans les dettes ».' }),
        L('kusumba-ku-dibanza', 'kusumba ku dibanza', 'acheter à crédit', 'expression', { ex: ['Mamu udi usumba ku dibanza.', 'Maman achète à crédit.'], av: true })
      ],
      phrases: [
        P('Tudi ne dibanza kudi Tatu Mutanda.', 'Nous avons une dette chez Papa Mutanda.'),
        P('Tatu wakasomba makuta.', "Papa a emprunté de l'argent."),
        P('Mutanda udi usombesha bantu makuta.', "Mutanda prête de l'argent aux gens.", { av: true }),
        P('Ndi ne cia kufuta dibanza.', 'Je dois rembourser la dette.'),
        P('Tatu kena musue kubuela mabanza to.', "Papa ne veut pas s'endetter."),
        P('Mamu udi usumba ku dibanza.', 'Maman achète à crédit.', { av: true }),
        P('Mamu udi usumba nsukadi ne mafuta.', "Maman achète du sucre et de l'huile."),
        P('Tudi ne cia kufuta dibanza malaba.', 'Nous devons rembourser la dette demain.'),
        P('Tatu Mutanda udi ne mukanda.', 'Papa Mutanda a un cahier.', { av: true })
      ],
      scene: {
        decor: 'rue', moment: 'midi', paysage: 'terre-rouge',
        personnages: [
          kapuku('parle', 'droite', 'Ndi nsumba ku dibanza.'),
          mutanda('ecoute', 'gauche', 'Udi ne dibanza.')
        ],
        objets: ['boutique', 'sucre', 'huile'],
        recit: "Midi, devant la boutique de Tatu Mutanda, dans une rue de sable de Tshikapa. Mamu Kapuku veut prendre du sucre et de l'huile. Tatu Mutanda ouvre son vieux cahier et suit une ligne du doigt.",
        echange: [
          E('Mamu Kapuku', 'Ndi nsumba ku dibanza, tatu.', "J'achète à crédit, papa.", true),
          E('Tatu Mutanda', 'Udi ne dibanza dia ngondo mukuabu.', "Tu as encore une dette du mois dernier.", true),
          E('Mamu Kapuku', 'Ndi mfuta dibanza malaba.', 'Je rembourse la dette demain.', true)
        ]
      },
      situations: [
        S("Ton père n'a plus d'argent pour le transport. Il en demande à son collègue et promet de le rendre lundi.", ['Tatu wakasomba makuta.', 'Tatu udi upeta difutu.', 'Tatu udi ufila makuta a kalasa.'], 0, 'kusomba makuta : emprunter de l’argent.'),
        S("La voisine propose d'acheter un poste de radio en payant chaque mois. Ton père refuse.", ['Tatu kena musue kubuela mabanza to.', 'Tudi ne dibanza kudi Tatu Mutanda.', 'Mamu udi uteka makuta ku luseke.'], 0, 'kubuela mabanza : s’endetter.'),
        S("Ta mère t'envoie chez le boutiquier avec l'argent qu'elle lui doit.", ['Ndi ne cia kufuta dibanza.', 'Ndi nsumba ku dibanza.', 'Ndi musue kusomba makuta.'], 0, 'kufuta dibanza : rembourser.', true),
        S("Ton cousin demande pourquoi tout le quartier va voir Tatu Mutanda quand il manque d'argent.", ['Mutanda udi usombesha bantu makuta.', 'Mutanda udi ne lutatu lua makuta.', 'Mutanda wakasomba makuta.'], 0, 'kusombesha : prêter.', true)
      ],
      plusLoin: [
        M('mabanza', 'les dettes'),
        M('kufuta mabanza', 'payer ses dettes'),
        M('musombeshanganyi', 'le prêteur', true),
        M('kudibueja mu mabanza', "s'endetter"),
        M('bupika bua mabanza', "l'esclavage des dettes", true)
      ]
    },
    {
      id: 'u30-l3', titre: 'Je peux, je ne peux pas', type: 'grammaire', fiche: 'g-pouvoir',
      lex: [
        L('kukumbana', 'kukumbana', 'suffire', 'verbe', { af: ['être assez'], ex: ['Makuta aa kaena akumbana to.', "Cet argent ne suffit pas."], av: true })
      ],
      phrases: [
        P('Ndi mua kusumba diampa.', 'Je peux acheter du pain.'),
        P('Katuena mua kusumba nzolo to.', 'Nous ne pouvons pas acheter de poulet.'),
        P('Udi mua kuteka makuta ku luseke.', "Tu peux mettre de l'argent de côté."),
        P('Ciena mua kufuta lelu to.', "Je ne peux pas payer aujourd'hui."),
        P('Ndi mua kuya ku cisalu anyi ?', 'Est-ce que je peux aller au marché ?'),
        P('Kabena mua kufuta dibanza to.', 'Ils ne peuvent pas rembourser la dette.'),
        P('Makuta aa kaena akumbana to.', "Cet argent ne suffit pas.", { av: true })
      ],
      exercices: [
        T('Ndi ___ kusumba diampa.', 'Je peux acheter du pain.', ['mua', 'ne cia', 'musue'], 0, 'pouvoir : mua. Ne cia, c’est devoir ; musue, vouloir.'),
        T('___ mua kusumba nzolo to.', 'Nous ne pouvons pas acheter de poulet.', ['Katuena', 'Kabena', 'Ciena'], 0, 'nous, au négatif : katuena.'),
        C("Comment dit-on « Je ne peux pas payer aujourd'hui » ?", ['Ciena mua kufuta lelu to.', 'Ndi mua kufuta lelu.', 'Ndi ne cia kufuta lelu.'], 0, 'ciena mua… to : je ne peux pas.'),
        C('Comment demander la permission d’aller au marché ?', ['Ndi mua kuya ku cisalu anyi ?', 'Ndi nya ku cisalu.', 'Ciena mua kuya ku cisalu to.'], 0, 'La phrase affirmative + anyi : est-ce que je peux… ?'),
        T('Udi mua ___ makuta ku luseke.', "Tu peux mettre de l'argent de côté.", ['kuteka', 'uteka', 'teka'], 0, 'Après mua, le verbe reste à l’infinitif : kuteka.'),
        C('Que veut dire « ndi ne cia kudia » ?', ['Je dois manger', 'Je peux manger', 'Je veux manger'], 0, 'ne cia : devoir.'),
        T('Kabena mua kufuta dibanza ___.', 'Ils ne peuvent pas rembourser la dette.', ['to', 'anyi', 'ne'], 0, 'La phrase négative se ferme par to.'),
        C('Que veut dire « udi mua kulua malaba » ?', ['Il viendra peut-être demain', 'Il doit venir demain', 'Il ne viendra pas demain'], 0, 'udi mua : il se peut que.', true)
      ],
      scene: {
        decor: 'marche', moment: 'matin', paysage: 'terre-rouge',
        personnages: [
          kazadi('montre', 'droite', 'Ndi mua kusumba nzolo ?', 'tshirt', null),
          kapuku('parle', 'gauche', 'Katuena mua kusumba nzolo to.', 'bassine')
        ],
        objets: ['poulet', 'poisson-sale', 'manioc'],
        recit: "Samedi matin, au grand marché de Tshikapa. Kazadi porte la bassine et montre les poulets. Mamu Kapuku compte les billets qui lui restent : ce sera du poisson salé et des feuilles de manioc.",
        echange: [
          E('Kazadi', 'Ndi mua kusumba nzolo anyi ?', 'Est-ce que je peux acheter un poulet ?'),
          E('Mamu Kapuku', 'Katuena mua kusumba nzolo to.', 'Nous ne pouvons pas acheter de poulet.'),
          E('Mamu Kapuku', 'Makuta aa kaena akumbana to.', "Cet argent ne suffit pas.", true)
        ]
      },
      situations: [
        S("Tu veux aller jouer chez ton cousin. Tu demandes la permission à ton père.", ['Ndi mua kuya anyi ?', 'Ciena mua kuya to.', 'Ndi ne cia kuya.'], 0, 'ndi mua… anyi ? : est-ce que je peux… ?', true),
        S("Le vendeur te propose deux régimes de bananes, mais tu n'as que 500 francs.", ['Makuta aa kaena akumbana to.', 'Ndi mua kusumba diampa.', 'Udi mua kuteka makuta ku luseke.'], 0, 'kukumbana : suffire.', true),
        S("Ton ami te demande de lui payer une boisson. Ta poche est vide.", ['Ciena mua kufuta lelu to.', 'Ndi mua kufuta lelu.', 'Kabena mua kufuta dibanza to.'], 0, 'ciena mua… to : je ne peux pas.'),
        S("Ta petite sœur veut une poupée à 10 000 francs. Ta mère lui explique.", ['Katuena mua kusumba to.', 'Ndi mua kusumba diampa.', 'Tatu udi ubadika makuta.'], 0, 'katuena mua… to : nous ne pouvons pas.')
      ]
    },
    {
      id: 'u30-l4', titre: 'Chez le boutiquier', type: 'dialogue',
      lex: [
        L('ndambu-wa-makuta', 'ndambu wa makuta', "une partie de l'argent", 'expression', { af: ['un acompte'], ex: ['Ndi nfuta ndambu wa makuta.', "Je paie une partie de l'argent."], note: 'ndambu : une part, une partie.' })
      ],
      dialogue: {
        contexte: "Le lendemain de la paie. Mamu Kapuku envoie Kazadi chez Tatu Mutanda avec 5 000 francs, pour rembourser une partie de la dette et acheter du sucre.",
        personnes: { A: 'Kazadi', B: 'Tatu Mutanda' },
        repliques: [
          R('A', 'Moyo, tatu. Mamu udi untuma.', "Bonjour, papa. C'est maman qui m'envoie.", true),
          R('B', 'Moyo, Kazadi. Udi ne makuta anyi ?', "Bonjour, Kazadi. Tu as de l'argent ?"),
          R('A', 'Eyo. Ndi nfuta ndambu wa makuta.', "Oui. Je paie une partie de l'argent."),
          R('B', 'Bimpe. Dibanza dienu didi dikese mpindieu.', 'Bien. Votre dette est petite maintenant.', true),
          R('A', 'Ndi mua kusumba nsukadi anyi ?', 'Est-ce que je peux acheter du sucre ?'),
          R('B', 'Eyo. Kadi kuena mua kusumba ku dibanza to.', 'Oui. Mais tu ne peux pas acheter à crédit.', true),
          R('A', 'Ndi mfuta lelu, tatu.', "Je paie aujourd'hui, papa.", true),
          R('B', 'Bimpe be. Wamba ne mamu webe : tuasakidila.', 'Très bien. Dis à ta maman : merci.', true)
        ]
      },
      exercices: [
        C('Qui envoie Kazadi chez le boutiquier ?', ['Sa mère', 'Son père', 'Son professeur'], 0, '« Mamu udi untuma. »'),
        C('Que fait Kazadi avec l’argent ?', ['Il rembourse une partie de la dette', 'Il achète un poulet', 'Il le met de côté'], 0, '« Ndi nfuta ndambu wa makuta. »'),
        C('Que veut-il acheter ?', ['Du sucre', "De l'huile", 'Du pain'], 0, '« Ndi mua kusumba nsukadi anyi ? »'),
        C('Peut-il acheter à crédit ?', ['Non, il doit payer comptant', 'Oui, sans problème', 'Seulement le samedi'], 0, '« Kuena mua kusumba ku dibanza to. »')
      ],
      scene: {
        decor: 'rue', moment: 'matin', paysage: 'terre-rouge',
        personnages: [
          kazadi('parle', 'droite', 'Ndi nfuta ndambu.', 'tshirt'),
          mutanda('ecoute', 'gauche', 'Bimpe be.')
        ],
        objets: ['boutique', 'argent', 'sucre'],
        recit: "Huit heures, devant la boutique de Tatu Mutanda. Kazadi tend les billets froissés. Le vieil homme mouille son doigt, compte deux fois, puis raye une ligne dans son cahier."
      },
      situations: [
        S("Tu n'as que la moitié de l'argent que ta famille doit à la vendeuse de farine.", ['Ndi nfuta ndambu wa makuta.', 'Ndi nsumba ku dibanza.', 'Tatu wakasomba makuta.'], 0, 'ndambu wa makuta : une partie de l’argent.', true),
        S("Le boutiquier te demande si tu veux encore prendre à crédit. Tu préfères payer tout de suite.", ['Ndi mfuta lelu.', 'Ndi nsumba ku dibanza.', 'Tudi ne lutatu lua makuta.'], 0, 'Tu paies aujourd’hui : ndi mfuta lelu.', true),
        S("Tu entres dans la boutique ; le vieux boutiquier ne te connaît pas encore. Tu dis pourquoi tu viens.", ['Mamu udi untuma.', 'Udi ne makuta anyi ?', 'Bimpe be.'], 0, 'kutuma : envoyer. Mamu udi untuma : c’est maman qui m’envoie.', true)
      ]
    }
  ]
};
