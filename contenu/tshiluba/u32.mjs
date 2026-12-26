// Unité 32 (niveau 4, la vie de tous les jours) : Parents et ados. Le
// feuilleton : à Mbuji-Mayi, quartier Dibindi, Ngoyi, seize ans, son père,
// Tatu Mulumba, et sa mère, Mamu Mujinga. Les conseils de papa sous le
// manguier, la fête où Ngoyi veut aller, le soir où son père raconte sa propre
// jeunesse, puis la permission négociée et le bulletin dont ses parents sont fiers.
// Mots relevés dans le corpus de textes traduits (contrat §13) : kubela,
// mubelu, kutumikila, nsonga, kujinga, dipangadika, kulomba, dianyisha,
// kuanyisha, nsombelu, kumvuangana, pancivua muana, kudisua ne.
import { P, L, C, T, R, X, Pe, E, S, M } from './h.mjs';

const texte = (t) => ({ type: 'texte', texte: t });
const astuce = (t) => ({ type: 'astuce', texte: t });
const tableau = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exemples = (...ex) => ({ type: 'exemples', exemples: ex });

export const images = {};

export const fiches = [
  {
    id: 'g-quand',
    titre: 'Quand tu viens… : pandi, paudi, padiye…',
    resume: "« Quand » se dit en remplaçant le verbe être par pa- collé à la personne : pandi, paudi, padiye, patudi, panudi, padibu. Paudi ulua, ndi nsanka : quand tu viens, je suis content.",
    blocs: [
      texte("Les parents parlent souvent avec des « quand » : quand tu rentres tard, quand nous avons un problème, quand j'étais jeune… En ciluba, pas besoin d'un mot à part. Tu prends le verbe être (ndi, udi, tudi…) et tu le fais commencer par pa- : ndi devient pandi, udi devient paudi, tudi devient patudi. Le verbe qui suit ne change pas. Ce pa-, c'est le même que dans pa mesa, « sur la table » : il marque un point précis, ici un moment."),
      tableau(['Personne', 'Quand…', 'Exemple'], [
        ['je', 'pandi', 'Pandi mucioke, ndi ndala.'],
        ['tu', 'paudi', 'Paudi ulua, ndi nsanka.'],
        ['il, elle', 'padiye', 'Padiye upingana, tudi tudia pamue.'],
        ['nous', 'patudi', 'Patudi ne lutatu, tudi tuyukila.'],
        ['vous', 'panudi', 'Panudi nunaya, nudi nusanka.'],
        ['ils, elles', 'padibu', 'Padibu bambela, ndi nteleja.']
      ]),
      texte("Pour « il, elle » et « ils, elles », la personne passe après di : padiye, padibu. Devant un nom, on dit simplement padi : padi tatu ulua, quand papa vient. Et pour parler du passé, on emploie vua : pancivua muana, quand j'étais enfant ; pavua tatu nsonga, quand papa était jeune."),
      exemples(
        X('Paudi ulua, ndi nsanka.', 'Quand tu viens, je suis content.'),
        X('Padiye upingana, tudi tudia pamue.', 'Quand il rentre, nous mangeons ensemble.'),
        X('Patudi ne lutatu, tudi tuyukila ne baledi.', 'Quand nous avons un problème, nous en parlons avec les parents.'),
        X('Padibu bambela, ndi nteleja.', "Quand ils me conseillent, j'écoute.", true),
        X('Pandi mucioke, ndi ndala.', 'Quand je suis fatigué, je dors.'),
        X('Pancivua muana, ngakasomba ku Kananga.', "Quand j'étais enfant, j'habitais à Kananga."),
        X('Pavua tatu nsonga, uvua unaya ndundu.', 'Quand papa était jeune, il jouait au football.', true)
      ),
      astuce("Écoute bien le début : udi ulua, tu viens ; paudi ulua, quand tu viens. Une seule syllabe en plus, et la phrase attend une suite. C'est pourquoi une phrase en pa- ne reste jamais seule : paudi ulua…, et alors ? Ndi nsanka, je suis content.")
    ]
  }
];

const ngoyi = (pose, regard, bulle = null, tenue = 'robe', tient = null) => Pe('Ngoyi', 'ado', 'f', tenue, 'noisette', 'tresses', pose, regard, tient, bulle);
const mulumba = (pose, regard, bulle = null) => Pe('Tatu Mulumba', 'adulte', 'm', 'chemise', 'cacao', 'courts', pose, regard, null, bulle);
const mujinga = (pose, regard, bulle = null, tient = null) => Pe('Mamu Mujinga', 'adulte', 'f', 'pagne', 'brun', 'foulard', pose, regard, tient, bulle);

export const unite = {
  id: 'u32',
  titre: 'Parents et ados',
  objectif: 'Recevoir et donner un conseil, obéir, demander la permission, parler des règles de la maison et de la liberté, parler ensemble et dire qu’on est fier de quelqu’un.',
  grammaire: ['g-quand'],
  culture: {
    titre: 'Mibelu : les conseils sous le manguier',
    texte:
      "Dans beaucoup de familles de Mbuji-Mayi, les conseils, mibelu, se donnent le soir, dans la parcelle, quand le travail est fini. Le père ou la mère appelle l'enfant, le fait asseoir, et parle longtemps, souvent avec des histoires et des proverbes. L'enfant écoute sans couper la parole : couper un aîné, c'est lui manquer de respect. Mais beaucoup de parents d'aujourd'hui le disent eux-mêmes : il faut aussi savoir écouter son enfant, kuyukila nende, causer avec lui.\n\nUn nsonga, un jeune, vit entre deux mondes : la maison, où l'on obéit, kutumikila, et la rue, l'école, le téléphone, où l'on veut sa liberté, budikadidi. Demander la permission, kulomba dianyisha, reste la règle pour sortir le soir, pour une fête ou un voyage. Et quand le bulletin est bon, on ne l'oublie pas de sitôt : le père en parle à ses frères, la mère à ses voisines, et toute la famille est fière."
  },
  lecons: [
    {
      id: 'u32-l1', titre: 'Les conseils de papa', type: 'vocabulaire',
      lex: [
        L('kubela', 'kubela', 'conseiller', 'verbe', { af: ['donner un conseil', 'exhorter'], ex: ['Tatu udi umbela.', 'Papa me conseille.'] }),
        L('mubelu', 'mubelu', 'conseil', 'nom', { pl: 'mibelu', cl: '3/4 (mu-/mi-)', ex: ['Mibelu ya tatu idi mimpe.', 'Les conseils de papa sont bons.'] }),
        L('kutumikila', 'kutumikila', 'obéir', 'verbe', { ex: ['Bana badi batumikila baledi babu.', 'Les enfants obéissent à leurs parents.'] }),
        L('nsonga', 'nsonga', 'jeune', 'nom', { af: ['adolescent', 'adolescente'], pl: 'bansonga', cl: '1a/2', ex: ['Ngoyi udi nsonga.', 'Ngoyi est une adolescente.'], note: 'Tu connais nsongakaji, la jeune fille, et nsongalume, le jeune homme.' }),
        L('kujinga', 'kujinga', 'avoir envie de', 'verbe', { af: ['désirer', 'vouloir'], ex: ['Ngoyi udi ujinga kuya ku cibilu.', "Ngoyi a envie d'aller à la fête."] }),
        L('dipangadika', 'dipangadika', 'décision', 'nom', { pl: 'mapangadika', cl: '5/6 (di-/ma-)', ex: ['Tatu wakangata dipangadika.', 'Papa a pris une décision.'], note: 'Kuangata dipangadika : prendre une décision.' })
      ],
      phrases: [
        P('Tatu udi umbela.', 'Papa me conseille.', { vf: ['Papa me donne des conseils.'] }),
        P('Mibelu ya tatu idi mimpe.', 'Les conseils de papa sont bons.'),
        P('Bana badi batumikila baledi babu.', 'Les enfants obéissent à leurs parents.'),
        P('Ngoyi udi nsonga.', 'Ngoyi est une adolescente.'),
        P('Ngoyi udi ujinga kuya ku cibilu.', "Ngoyi a envie d'aller à la fête."),
        P('Tatu wakangata dipangadika.', 'Papa a pris une décision.'),
        P('Tatu udi umbela bimpe.', 'Papa me conseille bien.'),
        P('Bansonga badi ne meji a bungi.', 'Les jeunes ont beaucoup d’idées.', { av: true }),
        P('Mamu udi umbela bimpe.', 'Maman me conseille bien.', { av: true })
      ],
      scene: {
        decor: 'parcelle', moment: 'soir', paysage: 'terre-rouge',
        personnages: [
          mulumba('parle', 'droite', 'Mibelu yanyi idi mimpe.'),
          ngoyi('assis', 'gauche', null, 'pagne')
        ],
        objets: ['chaise', 'lampe'],
        recit: "Vingt heures, à Dibindi. Le courant est coupé ; une lampe brûle sous le manguier. Tatu Mulumba a appelé Ngoyi : sa tante l'a vue rentrer de l'école avec des garçons qu'il ne connaît pas. Il parle doucement, longtemps.",
        echange: [
          E('Tatu Mulumba', 'Ngoyi, udi nsonga mpindieu.', "Ngoyi, tu es une jeune fille maintenant."),
          E('Ngoyi', 'Eyo, tatu. Ndi nteleja.', "Oui, papa. J'écoute.", true),
          E('Tatu Mulumba', 'Mibelu yanyi idi mimpe.', 'Mes conseils sont bons.')
        ]
      },
      situations: [
        S("Ta tante te voit pensive après une longue conversation avec ton père. Tu lui expliques.", ['Tatu udi umbela.', 'Tatu wakangata dipangadika.', 'Ngoyi udi nsonga.'], 0, 'kubela : conseiller. Tatu udi umbela : papa me conseille.'),
        S("Un voisin félicite tes petits frères parce qu'ils rangent dès que ta mère le demande.", ['Bana badi batumikila baledi babu.', 'Bansonga badi ne meji a bungi.', 'Mibelu ya tatu idi mimpe.'], 0, 'kutumikila : obéir.'),
        S("Ta sœur ne parle que de l'anniversaire de sa copine samedi. Ta mère demande ce qu'elle a.", ['Udi ujinga kuya ku cibilu.', 'Udi utumikila baledi.', 'Udi nsonga.'], 0, 'kujinga : avoir envie de.'),
        S("Ton père a décidé que tu iras finir l'année chez ton oncle à Kananga. Tu l'annonces à ton ami.", ['Tatu wakangata dipangadika.', 'Tatu udi umbela.', 'Mibelu ya tatu idi mimpe.'], 0, 'kuangata dipangadika : prendre une décision.')
      ],
      plusLoin: [
        M('mibelu', 'les conseils'),
        M('mapangadika', 'les décisions'),
        M('bansonga', 'les jeunes'),
        M('dilongesha', "l'enseignement, la recommandation"),
        M('kupangadika', 'décider'),
        M('baledi', 'les parents')
      ]
    },
    {
      id: 'u32-l2', titre: 'Permission et liberté', type: 'vocabulaire',
      lex: [
        L('kulomba', 'kulomba', 'demander', 'verbe', { ex: ['Ngoyi udi ulomba makuta.', "Ngoyi demande de l'argent."], note: 'Tu connais ndi nkulomba, « je te demande », qui veut dire s’il te plaît.' }),
        L('dianyisha', 'dianyisha', 'permission', 'nom', { af: ['autorisation'], cl: '5 (di-)', ex: ['Ngoyi udi ulomba dianyisha.', 'Ngoyi demande la permission.'], note: 'Dianyisha veut aussi dire « reconnaissance » : kuleja dianyisha, remercier.' }),
        L('kuanyisha', 'kuanyisha', 'être d’accord', 'verbe', { af: ['approuver', 'permettre'], ex: ['Mamu udi wanyisha.', "Maman est d'accord."] }),
        L('nsombelu', 'nsombelu', 'mode de vie', 'nom', { af: ['la vie', 'la situation'], cl: '9 (n-)', ex: ['Nsombelu wa bansonga udi mukole.', 'La vie des jeunes est difficile.'], note: 'De kusomba, habiter : « la manière de vivre ».' }),
        L('kumvuangana', 'kumvuangana', "s'entendre", 'verbe', { af: ['se comprendre'], ex: ['Ngoyi ne mamu badi bumvuangana.', "Ngoyi et maman s'entendent bien."], note: 'On y reconnaît -angan-, l’un l’autre : « s’entendre l’un l’autre ».' })
      ],
      phrases: [
        P('Ngoyi udi ulomba makuta.', "Ngoyi demande de l'argent."),
        P('Ngoyi udi ulomba dianyisha.', 'Ngoyi demande la permission.', { av: true }),
        P('Mamu udi wanyisha.', "Maman est d'accord."),
        P('Nsombelu wa bansonga udi mukole.', 'La vie des jeunes est difficile.', { av: true }),
        P('Ngoyi ne mamu badi bumvuangana.', "Ngoyi et maman s'entendent bien."),
        P('Tatu udi ukandika.', 'Papa interdit.', { av: true }),
        P('Ngoyi udi ujinga budikadidi.', 'Ngoyi a envie de liberté.'),
        P('Mukenji wa nzubu udi mukole.', 'La règle de la maison est sévère.', { av: true }),
        P('Udi ne cia kupingana kumpala kua butuku.', 'Tu dois rentrer avant la nuit.', { av: true })
      ],
      scene: {
        decor: 'cuisine-cour', moment: 'midi', paysage: 'terre-rouge',
        personnages: [
          ngoyi('parle', 'droite', 'Ndi ndomba dianyisha.', 'robe'),
          mujinga('ecoute', 'gauche', null, null)
        ],
        objets: ['marmite', 'mbabula'],
        recit: "Samedi midi, dans la cuisine de la cour. Ngoyi épluche le manioc à côté de sa mère et choisit son moment : l'anniversaire de Kanku, sa camarade de classe, a lieu ce soir dans une parcelle de Bipemba.",
        echange: [
          E('Ngoyi', 'Mamu, ndi ndomba dianyisha.', 'Maman, je demande la permission.', true),
          E('Mamu Mujinga', 'Lomba tatu webe.', 'Demande à ton père.', true),
          E('Ngoyi', 'Tatu udi ukandika !', 'Papa interdit !', true)
        ]
      },
      situations: [
        S("Tu veux aller au match du quartier avec tes cousins. Avant de partir, tu vas voir ton père.", ['Ndi ndomba dianyisha, tatu.', 'Tatu udi ukandika.', 'Mamu udi wanyisha.'], 0, 'kulomba dianyisha : demander la permission.', true),
        S("Ton petit frère demande s'il peut accompagner la voisine au marché. Ta mère a dit oui.", ['Mamu udi wanyisha.', 'Mamu udi ukandika.', 'Mamu udi ulomba makuta.'], 0, 'kuanyisha : être d’accord.'),
        S("Ta grand-mère s'étonne que ta mère et toi riiez toujours ensemble.", ['Tudi tumvuangana.', 'Tudi tulomba dianyisha.', 'Nsombelu wa bansonga udi mukole.'], 0, 'kumvuangana : s’entendre.', true),
        S("Ton père refuse que tu sortes après la nuit tombée. Ton ami veut savoir pourquoi tu ne viens pas.", ['Tatu udi ukandika.', 'Tatu udi wanyisha.', 'Tatu udi umbela.'], 0, 'kukandika : interdire.')
      ],
      plusLoin: [
        M('budikadidi', 'la liberté, l’indépendance'),
        M('mikenji ya nzubu', 'les règles de la maison', true),
        M('kudisunguila', 'choisir soi-même', true),
        M('kulomba dianyisha', 'demander la permission', true),
        M('kuleja dianyisha', 'remercier, montrer sa reconnaissance')
      ]
    },
    {
      id: 'u32-l3', titre: 'Quand j’étais jeune', type: 'grammaire', fiche: 'g-quand',
      lex: [
        L('pancivua-muana', 'pancivua muana', "quand j'étais enfant", 'expression', { ex: ['Pancivua muana, ngakasomba ku Kananga.', "Quand j'étais enfant, j'habitais à Kananga."], note: 'Pancivua nsonga : quand j’étais jeune.' })
      ],
      phrases: [
        P('Paudi ulua, ndi nsanka.', 'Quand tu viens, je suis content.', { vf: ['Quand tu viens, je suis contente.'] }),
        P('Padiye upingana, tudi tudia pamue.', 'Quand il rentre, nous mangeons ensemble.'),
        P('Patudi ne lutatu, tudi tuyukila ne baledi.', 'Quand nous avons un problème, nous en parlons avec les parents.'),
        P('Padibu bambela, ndi nteleja.', "Quand ils me conseillent, j'écoute.", { av: true }),
        P('Pandi mucioke, ndi ndala.', 'Quand je suis fatigué, je dors.'),
        P('Pancivua muana, ngakasomba ku Kananga.', "Quand j'étais enfant, j'habitais à Kananga."),
        P('Pavua tatu nsonga, uvua unaya ndundu.', 'Quand papa était jeune, il jouait au football.', { av: true })
      ],
      exercices: [
        T('___ ulua, ndi nsanka.', 'Quand tu viens, je suis content.', ['Paudi', 'Udi', 'Pandi'], 0, 'quand tu : paudi. Udi ulua, c’est seulement « tu viens ».'),
        T('___ upingana, tudi tudia pamue.', 'Quand il rentre, nous mangeons ensemble.', ['Padiye', 'Padibu', 'Patudi'], 0, 'quand il : padiye.'),
        C('Comment dit-on « quand nous avons un problème » ?', ['patudi ne lutatu', 'tudi ne lutatu', 'padibu ne lutatu'], 0, 'quand nous : patudi.'),
        T('Pandi ___, ndi ndala.', 'Quand je suis fatigué, je dors.', ['mucioke', 'ucioka', 'kucioka'], 0, 'On dit ndi mucioke, je suis fatigué ; donc pandi mucioke.'),
        C("Que veut dire « pancivua muana » ?", ["Quand j'étais enfant", 'Quand tu seras grand', 'Mon enfant'], 0, 'vua : le passé ; pancivua : quand j’étais.'),
        T('___ bambela, ndi nteleja.', "Quand ils me conseillent, j'écoute.", ['Padibu', 'Paudi', 'Panudi'], 0, 'quand ils : padibu.', true),
        C('Quelle phrase attend une suite ?', ['Paudi ulua…', 'Udi ulua.', 'Ndi nsanka.'], 0, 'Une phrase en pa- annonce ce qui se passe « quand » : il faut la suite.'),
        C("Comment dit-on « quand papa vient » ?", ['padi tatu ulua', 'paudi tatu ulua', 'tatu udi ulua'], 0, 'Devant un nom : padi.', true)
      ],
      scene: {
        decor: 'salon', moment: 'soir', paysage: 'aucun',
        personnages: [
          mulumba('rit', 'droite', 'Pancivua muana…'),
          ngoyi('ecoute', 'gauche', null, 'pagne'),
          mujinga('assis', 'gauche', null)
        ],
        objets: ['television', 'chaise'],
        recit: "Le même soir, au salon. Tatu Mulumba a dit non pour la fête, puis il s'est tu longtemps. Maintenant il raconte : quand il avait l'âge de Ngoyi, à Kananga, il faisait le mur pour aller jouer au football, et son père l'attendait au portail.",
        echange: [
          E('Tatu Mulumba', 'Pancivua muana, ngakasomba ku Kananga.', "Quand j'étais enfant, j'habitais à Kananga."),
          E('Mamu Mujinga', 'Pavua tatu nsonga, uvua unaya ndundu.', 'Quand papa était jeune, il jouait au football.', true),
          E('Ngoyi', 'Paudi ulua, ndi nsanka, tatu.', 'Quand tu viens, je suis contente, papa.')
        ]
      },
      situations: [
        S("Ton grand-père raconte qu'il allait à la pêche quand il était petit. Tu le racontes à ton cousin.", ['Pavua kaku muana, uvua uya ku musulu.', 'Kaku udi uya ku musulu.', 'Paudi ulua, ndi nsanka.'], 0, 'pavua… : quand il était…', true),
        S("Ta mère demande ce que tu fais quand tu es fatigué après l'école.", ['Pandi mucioke, ndi ndala.', 'Ndi mucioke.', 'Padiye upingana, tudi tudia pamue.'], 0, 'pandi : quand je suis.'),
        S("Ta tante te demande quand vous mangez, le soir, dans ta famille.", ['Padi tatu upingana, tudi tudia.', 'Tatu udi upingana.', 'Pancivua muana, ngakasomba ku Kananga.'], 0, 'padi tatu… : quand papa…', true),
        S("Ton amie rend souvent visite à ta famille. Tu lui dis ta joie.", ['Paudi ulua, ndi nsanka.', 'Udi ulua.', 'Padibu bambela, ndi nteleja.'], 0, 'paudi ulua : quand tu viens.')
      ]
    },
    {
      id: 'u32-l4', titre: 'Une permission négociée', type: 'dialogue',
      lex: [
        L('kudisua-ne', 'kudisua ne', 'être fier de', 'expression', { ex: ['Ndi ndisua nebe.', 'Je suis fier de toi.'], note: 'Kudisua : se vanter, se sentir fier ; ne : de.', av: true })
      ],
      dialogue: {
        contexte: "Une semaine plus tard. Les bulletins sont tombés : Ngoyi est deuxième de sa classe. Kanku organise une petite fête de fin d'année samedi après-midi. Ngoyi retourne voir son père.",
        personnes: { A: 'Ngoyi', B: 'Tatu Mulumba' },
        repliques: [
          R('A', 'Tatu, ndi mua kuya ku cibilu cia Kanku anyi ?', 'Papa, est-ce que je peux aller à la fête de Kanku ?'),
          R('B', 'Cibilu kayi ? Butuku anyi ?', 'Quelle fête ? La nuit ?'),
          R('A', 'Midi too ne dilolo, tatu.', "De midi jusqu'au soir, papa."),
          R('B', 'Mamu webe udi wanyisha anyi ?', "Ta maman est d'accord ?"),
          R('A', 'Eyo. Ndi ngenda ne yaya.', 'Oui. J’y vais avec ma grande sœur.', true),
          R('B', 'Bimpe. Kadi pingana kumpala kua butuku.', 'Bien. Mais rentre avant la nuit.', true),
          R('A', 'Tuasakidila, tatu ! Ndi ntumikila.', "Merci, papa ! J'obéis.", true),
          R('B', 'Udi mulongi muimpe. Ndi ndisua nebe.', 'Tu es une bonne élève. Je suis fier de toi.', true)
        ]
      },
      exercices: [
        C('Que demande Ngoyi ?', ["La permission d'aller à une fête", "De l'argent pour l'école", 'Un téléphone'], 0, '« Ndi mua kuya ku cibilu cia Kanku anyi ? »'),
        C('Quand a lieu la fête ?', ["De midi jusqu'au soir", 'Toute la nuit', 'Le dimanche matin'], 0, '« Midi too ne dilolo. »'),
        C('Avec qui Ngoyi y va-t-elle ?', ['Avec sa grande sœur', 'Avec son père', 'Toute seule'], 0, '« Ndi ngenda ne yaya. »'),
        C('Pourquoi son père est-il fier ?', ['Elle est une bonne élève', 'Elle cuisine bien', 'Elle a gagné un match'], 0, '« Udi mulongi muimpe. Ndi ndisua nebe. »')
      ],
      scene: {
        decor: 'parcelle', moment: 'matin', paysage: 'terre-rouge',
        personnages: [
          ngoyi('parle', 'droite', 'Ndi mua kuya anyi ?', 'robe', 'cahier'),
          mulumba('rit', 'gauche', 'Ndi ndisua nebe.')
        ],
        objets: ['cahier'],
        recit: "Samedi matin, sous le manguier de Dibindi. Ngoyi tient son bulletin contre sa poitrine. Tatu Mulumba lit la moyenne deux fois, ôte ses lunettes et sourit pour la première fois de la semaine."
      },
      situations: [
        S("Ton petit frère a porté seul les bidons d'eau pour la voisine malade. Tu le félicites.", ['Ndi ndisua nebe.', 'Ndi ndomba dianyisha.', 'Tatu udi ukandika.'], 0, 'kudisua ne : être fier de.', true),
        S("Tu veux aller étudier chez ta camarade cet après-midi. Tu demandes à ta mère.", ['Ndi mua kuya anyi ?', 'Ciena mua kuya to.', 'Ndi ngenda ne yaya.'], 0, 'ndi mua… anyi ? : est-ce que je peux… ?'),
        S("Ton père te rappelle l'heure de retour. Tu promets de respecter la règle.", ['Ndi ntumikila, tatu.', 'Tatu udi ukandika.', 'Mamu webe udi wanyisha anyi ?'], 0, 'kutumikila : obéir.', true)
      ]
    }
  ]
};
