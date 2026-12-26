// Unité 29 (niveau 4, la vie de tous les jours) : L'amitié. Le feuilleton : à
// Mbuji-Mayi, quartier Bipemba, Kapinga et Ntumba, quinze ans, amies depuis la
// première primaire. Le secret confié un soir, la dispute quand toute la
// classe le connaît, la réconciliation, puis Kabasele et sa bande qui veulent
// entraîner Kapinga à sécher les cours.
// Mots relevés dans le corpus de textes traduits (contrat §13) : kueyemena,
// dieyemena, mulunda wa pa muoyo, musokoko, kushiya, kuyukila, matandu,
// mukawu, kulengejangana, kufuila luse, kulomba luse, cilema, kubenga, kusaka.
import { P, L, C, T, R, X, Pe, E, S, M } from './h.mjs';

const texte = (t) => ({ type: 'texte', texte: t });
const astuce = (t) => ({ type: 'astuce', texte: t });
const tableau = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exemples = (...ex) => ({ type: 'exemples', exemples: ex });

export const images = {};

export const fiches = [
  {
    id: 'g-avec',
    titre: 'Avec moi, avec toi : nanyi, nebe, nende…',
    resume: "« Avec » se dit ne devant un nom : ne Ntumba, avec Ntumba. Devant « moi, toi, lui… », ne se soude au pronom : nanyi, nebe, nende, netu, nenu, nabu.",
    blocs: [
      texte("Une amie, c'est quelqu'un avec qui on va partout. Pour dire « avec », le ciluba emploie le petit mot ne, celui qui veut aussi dire « et » : Kapinga ne Ntumba, Kapinga et Ntumba ; ndi nya ku cisalu ne Ntumba, je vais au marché avec Ntumba. Mais quand tu veux dire « avec moi », « avec toi », « avec elle », tu ne dis pas ne meme : ne se soude au pronom et forme un seul mot."),
      tableau(['Avec…', 'Ciluba', 'Exemple'], [
        ['moi', 'nanyi', 'Ntumba udi uya nanyi.'],
        ['toi', 'nebe', 'Ndi nebe.'],
        ['lui, elle', 'nende', 'Kapinga udi uyukila nende.'],
        ['nous', 'netu', 'Lua netu !'],
        ['vous', 'nenu', 'Tudi basue kuya nenu.'],
        ['eux, elles', 'nabu', 'Bana badi banaya nabu.']
      ]),
      texte("Regarde la fin de ces mots : -anyi, -ebe, -ende, -etu, -enu, -abu. Ce sont les mêmes finales que les possessifs (wanyi, webe, wende…). Et souviens-toi que « avoir », en ciluba, c'est « être avec » : ndi ne mulunda, j'ai un ami. Alors ndi nende peut vouloir dire « je suis avec lui » ou, en parlant d'une chose, « je l'ai »."),
      exemples(
        X('Ntumba udi uya nanyi ku cisalu.', 'Ntumba va au marché avec moi.'),
        X('Kuena nkayebe to, ndi nebe.', "Tu n'es pas seule, je suis avec toi."),
        X('Kapinga udi uyukila nende.', 'Kapinga bavarde avec elle.'),
        X('Lua netu ku musulu !', 'Viens avec nous à la rivière !'),
        X('Tudi basue kuya nenu.', 'Nous voulons aller avec vous.'),
        X('Bana badi banaya nabu.', 'Les enfants jouent avec eux.')
      ),
      astuce("Devant un nom ou un prénom, garde ne tout seul : ne Ntumba, ne mamu, ne balunda banyi. Le mot soudé, nanyi ou nende, remplace la personne, il ne s'ajoute pas à elle. On ne dit donc pas « nende Ntumba », mais « ne Ntumba » ou simplement « nende ».")
    ]
  }
];

const kapinga = (pose, regard, bulle = null, tenue = 'robe', tient = null) => Pe('Kapinga', 'ado', 'f', tenue, 'cacao', 'tresses', pose, regard, tient, bulle);
const ntumba = (pose, regard, bulle = null, tenue = 'pagne', tient = null) => Pe('Ntumba', 'ado', 'f', tenue, 'miel', 'nattes', pose, regard, tient, bulle);
const kabasele = (pose, regard, bulle = null) => Pe('Kabasele', 'ado', 'm', 'tshirt', 'ebene', 'casquette', pose, regard, null, bulle);

export const unite = {
  id: 'u29',
  titre: "L'amitié",
  objectif: 'Parler d’un vrai ami et de la confiance, garder un secret, se disputer et se réconcilier, demander pardon et pardonner, savoir dire non à la bande.',
  grammaire: ['g-avec'],
  culture: {
    titre: 'Mulunda wa pa muoyo : l’ami du cœur',
    texte:
      "En ciluba, l'ami se dit mulunda, et l'amitié bulunda. Pour parler de l'ami le plus proche, celui à qui on dit tout, on ajoute « du cœur » : mulunda wa pa muoyo. À Mbuji-Mayi, ces amitiés-là naissent souvent sur les bancs de l'école primaire ou dans la même rue, et elles durent toute une vie. Les deux familles finissent par se connaître, on se rend visite pour les fêtes, et l'on dit volontiers de l'ami de son enfant : « c'est aussi mon enfant ».\n\nLes disputes, matandu, font partie de l'amitié. Ce qui compte, c'est la manière d'en sortir. Le ciluba a un verbe pour cela, kulengejangana, « s'arranger l'un avec l'autre », se réconcilier. On va voir l'autre, on dit ndi nkulomba luse, je te demande pardon, et l'autre répond ndi nkufuila luse, je te pardonne. Luse, c'est la pitié, la tendresse : pardonner, c'est « avoir de la tendresse pour quelqu'un »."
  },
  lecons: [
    {
      id: 'u29-l1', titre: 'Une vraie amie', type: 'vocabulaire',
      lex: [
        L('kueyemena', 'kueyemena', 'faire confiance', 'verbe', { af: ['avoir confiance', 'compter sur'], ex: ['Ndi nkueyemena.', "J'ai confiance en toi."] }),
        L('dieyemena', 'dieyemena', 'confiance', 'nom', { cl: '5 (di-)', ex: ['Bulunda budi ne dieyemena.', "L'amitié repose sur la confiance."] }),
        L('mulunda-wa-pa-muoyo', 'mulunda wa pa muoyo', 'ami intime', 'expression', { af: ['meilleur ami', 'meilleure amie'], ex: ['Ntumba udi mulunda wanyi wa pa muoyo.', 'Ntumba est ma meilleure amie.'], note: 'Mot à mot « l’ami de sur le cœur ». Au pluriel : balunda ba pa muoyo.' }),
        L('musokoko', 'musokoko', 'secret', 'nom', { pl: 'misokoko', cl: '3/4 (mu-/mi-)', ex: ['Udi mua kulama musokoko anyi ?', 'Peux-tu garder un secret ?'], note: 'Mu musokoko : en secret, en cachette.' }),
        L('kushiya', 'kushiya', 'abandonner', 'verbe', { af: ['laisser', 'quitter'], ex: ['Mulunda wa bulelela kena ukushiya to.', "Un vrai ami ne t'abandonne pas."] }),
        L('kuyukila', 'kuyukila', 'bavarder', 'verbe', { af: ['causer', 'parler avec'], ex: ['Tudi tuyukila pamue.', 'Nous bavardons ensemble.'] })
      ],
      phrases: [
        P('Ndi nkueyemena.', "J'ai confiance en toi.", { vf: ['Je te fais confiance.'] }),
        P('Bulunda budi ne dieyemena.', "L'amitié repose sur la confiance.", { av: true }),
        P('Ntumba udi mulunda wanyi wa pa muoyo.', 'Ntumba est ma meilleure amie.'),
        P('Udi mua kulama musokoko anyi ?', 'Peux-tu garder un secret ?', { av: true }),
        P('Mulunda wa bulelela kena ukushiya to.', "Un vrai ami ne t'abandonne pas."),
        P('Tudi tuyukila pamue.', 'Nous bavardons ensemble.'),
        P('Kapinga ne Ntumba badi balunda.', 'Kapinga et Ntumba sont amies.'),
        P('Ntumba udi wamba bulelela.', 'Ntumba dit la vérité.'),
        P('Ndi nkueyemena, mulunda wanyi.', "Je te fais confiance, mon amie.")
      ],
      scene: {
        decor: 'parcelle', moment: 'soir', paysage: 'terre-rouge',
        personnages: [
          kapinga('assis', 'droite', 'Ndi nkueyemena.'),
          ntumba('assis', 'gauche', 'Tudi tuyukila pamue.')
        ],
        objets: ['lampe', 'chaise'],
        recit: "Dix-huit heures à Bipemba, sous le manguier de la parcelle de Ntumba. Les deux amies se tressent les cheveux à la lueur d'une lampe. Kapinga baisse la voix : elle a raté son devoir de mathématiques et n'ose pas le dire à ses parents.",
        echange: [
          E('Kapinga', 'Udi mua kulama musokoko anyi ?', 'Tu peux garder un secret ?', true),
          E('Ntumba', 'Eyo. Ndi mulunda webe wa pa muoyo.', 'Oui. Je suis ta meilleure amie.'),
          E('Kapinga', 'Ndi nkueyemena.', "J'ai confiance en toi.")
        ]
      },
      situations: [
        S("Ta camarade te confie que ses parents vont déménager. Elle te demande de ne rien dire. Tu lui réponds que tu sais garder un secret.", ['Ndi mua kulama musokoko.', 'Tudi tuyukila pamue.', 'Ntumba udi wamba bulelela.'], 0, 'kulama musokoko : garder un secret.', true),
        S("Ta grand-mère te demande qui est cette fille qui vient tous les jours à la maison.", ['Udi mulunda wanyi wa pa muoyo.', 'Udi mulongeshi wanyi.', 'Udi muenyi.'], 0, 'mulunda wa pa muoyo : l’amie intime.'),
        S("Ton amie hésite à te prêter son cahier. Tu la rassures : elle peut compter sur toi.", ['Tudi tuyukila pamue.', 'Ndi nkueyemena.', 'Mulunda wa bulelela kena ukushiya to.'], 2, 'Ici, c’est toi qui dois la rassurer : un vrai ami ne laisse pas tomber. Ndi nkueyemena dirait que toi, tu lui fais confiance.', true),
        S("Le soir, ta mère te demande ce que vous faites, ta cousine et toi, sur la natte.", ['Tudi tuyukila pamue.', 'Tudi tulala.', 'Tudi tudia.'], 0, 'kuyukila : bavarder.')
      ],
      plusLoin: [
        M('bulunda bulelela', 'la vraie amitié'),
        M('balunda ba pa muoyo', 'les amis intimes'),
        M('mu musokoko', 'en secret'),
        M('kulamata', 's’attacher à, rester fidèle', true),
        M('balunda babi', 'les mauvaises fréquentations'),
        M('kuyukila ne', 'bavarder avec')
      ]
    },
    {
      id: 'u29-l2', titre: 'La dispute', type: 'vocabulaire',
      lex: [
        L('matandu', 'matandu', 'dispute', 'nom', { af: ['querelle'], cl: '6 (ma-)', ex: ['Matandu adi anyanga bulunda.', "Les disputes abîment l'amitié."], note: 'S’emploie au pluriel.' }),
        L('mukawu', 'mukawu', 'jalousie', 'nom', { af: ['envie'], cl: '3 (mu-)', ex: ['Mukawu udi mubi.', 'La jalousie est mauvaise.'] }),
        L('cilema', 'cilema', 'faute', 'nom', { af: ['tort', 'défaut'], pl: 'bilema', cl: '7/8 (ci-/bi-)', ex: ['Ngakenza cilema.', "J'ai commis une faute."] }),
        L('kulomba-luse', 'kulomba luse', 'demander pardon', 'expression', { af: ["s'excuser"], ex: ['Ndi nkulomba luse.', 'Je te demande pardon.'], note: 'Luse, c’est la pitié, la tendresse. Tu connais ndi nkulomba : s’il te plaît.' }),
        L('kufuila-luse', 'kufuila luse', 'pardonner', 'expression', { ex: ['Ndi nkufuila luse.', 'Je te pardonne.'], note: 'Mot à mot « avoir de la tendresse pour quelqu’un ». Ndi mmufuila luse : je lui pardonne.' }),
        L('kulengejangana', 'kulengejangana', 'se réconcilier', 'verbe', { af: ['faire la paix'], ex: ['Badi balengejangana.', 'Elles se réconcilient.'], note: 'On y reconnaît -angan-, « l’un l’autre ».' })
      ],
      phrases: [
        P('Matandu adi anyanga bulunda.', "Les disputes abîment l'amitié."),
        P('Mukawu udi mubi.', 'La jalousie est mauvaise.'),
        P('Ngakenza cilema.', "J'ai commis une faute.", { vf: ["J'ai eu tort."] }),
        P('Ndi nkulomba luse.', 'Je te demande pardon.', { vf: ['Je m’excuse.'] }),
        P('Ndi nkufuila luse.', 'Je te pardonne.'),
        P('Badi balengejangana.', 'Elles se réconcilient.', { vf: ['Ils se réconcilient.'] }),
        P('Kapinga udi ne ciji.', 'Kapinga est en colère.'),
        P('Mbombo udi ne mukawu.', 'Mbombo est jalouse.'),
        P('Ndi nkulomba luse, Ntumba.', 'Je te demande pardon, Ntumba.')
      ],
      scene: {
        decor: 'cour-ecole', moment: 'matin', paysage: 'terre-rouge',
        personnages: [
          kapinga('parle', 'droite', 'Ndi nkulomba luse.', 'uniforme'),
          ntumba('ecoute', 'gauche', 'Ndi nkufuila luse.', 'uniforme')
        ],
        objets: ['cartable'],
        recit: "Lundi, à la récréation. Toute la classe parle du devoir raté de Kapinga, qui a accusé Ntumba devant tout le monde. Puis la vérité éclate : c'est Mbombo, jalouse de leur amitié, qui écoutait derrière le mur. Kapinga va trouver Ntumba près du mât du drapeau.",
        echange: [
          E('Kapinga', 'Ngakenza cilema. Ndi nkulomba luse.', "J'ai eu tort. Je te demande pardon."),
          E('Ntumba', 'Ndi nkufuila luse.', 'Je te pardonne.'),
          E('Kapinga', 'Matandu adi anyanga bulunda.', "Les disputes abîment l'amitié.")
        ]
      },
      situations: [
        S("Tu as marché sur le pied de ta voisine de banc. Elle grimace.", ['Ndi nkulomba luse.', 'Ndi nkufuila luse.', 'Mukawu udi mubi.'], 0, 'Tu es en tort : tu demandes pardon. Ndi nkufuila luse, c’est la réponse de l’autre.'),
        S("Ton petit frère a cassé ton stylo et vient te demander pardon. Tu acceptes.", ['Ndi nkufuila luse.', 'Ndi nkulomba luse.', 'Ngakenza cilema.'], 0, 'kufuila luse : pardonner.'),
        S("Une élève dit du mal de ta cousine parce que celle-ci a eu la meilleure note. Tu le dis à ta mère.", ['Udi ne mukawu.', 'Udi ne dieyemena.', 'Udi ne disanka.'], 0, 'mukawu : la jalousie.'),
        S("Tes deux amies se sont disputées hier, et ce matin elles rient de nouveau ensemble. Tu le racontes.", ['Badi balengejangana.', 'Badi ne ciji.', 'Matandu adi anyanga bulunda.'], 0, 'kulengejangana : se réconcilier.')
      ],
      plusLoin: [
        M('dikokangana', 'la dispute, la querelle', true),
        M('kukokangana', 'se disputer, se quereller', true),
        M('dilengejangana', 'la réconciliation'),
        M('dilekela', 'le pardon'),
        M('bilema', 'les fautes, les défauts'),
        M('mulunda mukuabu', 'un autre ami')
      ]
    },
    {
      id: 'u29-l3', titre: 'Avec moi, avec toi', type: 'grammaire', fiche: 'g-avec',
      lex: [
        L('kubenga', 'kubenga', 'refuser', 'verbe', { af: ['dire non'], ex: ['Ndi mbenga.', 'Je refuse.'], note: 'Kubenga kuya : refuser d’aller. Ntumba udi ubenga : Ntumba refuse.' })
      ],
      phrases: [
        P('Ntumba udi uya nanyi ku cisalu.', 'Ntumba va au marché avec moi.'),
        P('Kuena nkayebe to, ndi nebe.', "Tu n'es pas seule, je suis avec toi."),
        P('Kapinga udi uyukila nende.', 'Kapinga bavarde avec elle.'),
        P('Lua netu ku musulu !', 'Viens avec nous à la rivière !'),
        P('Tudi basue kuya nenu.', 'Nous voulons aller avec vous.'),
        P('Bana badi banaya nabu.', 'Les enfants jouent avec eux.'),
        P('Ntumba udi ubenga.', 'Ntumba refuse.')
      ],
      exercices: [
        T('Ntumba udi uya ___ ku cisalu.', 'Ntumba va au marché avec moi.', ['nanyi', 'nebe', 'nabu'], 0, 'avec moi : nanyi.'),
        T('Kuena nkayebe to, ndi ___.', "Tu n'es pas seule, je suis avec toi.", ['nebe', 'nanyi', 'nende'], 0, 'avec toi : nebe.'),
        C('Comment dit-on « Viens avec nous ! » ?', ['Lua netu !', 'Lua nenu !', 'Lua nabu !'], 0, 'avec nous : netu. Nenu, c’est « avec vous ».'),
        T('Kapinga udi uyukila ___.', 'Kapinga bavarde avec elle.', ['nende', 'netu', 'nanyi'], 0, 'avec lui, avec elle : nende.'),
        C('Que veut dire « Tudi basue kuya nenu » ?', ['Nous voulons aller avec vous', 'Nous voulons aller avec eux', 'Vous voulez aller avec nous'], 0, 'nenu : avec vous.'),
        T('Bana badi banaya ___.', 'Les enfants jouent avec eux.', ['nabu', 'nebe', 'nenu'], 0, 'avec eux : nabu.'),
        C('Comment dit-on « avec Ntumba » ?', ['ne Ntumba', 'nende Ntumba', 'nanyi Ntumba'], 0, 'Devant un nom, ne reste seul : ne Ntumba.'),
        C('Kabasele veut que Ntumba sèche le cours. Que fait-elle ?', ['Ntumba udi ubenga.', 'Ntumba udi uyukila nende.', 'Ntumba udi uya nanyi.'], 0, 'kubenga : refuser.')
      ],
      scene: {
        decor: 'marche', moment: 'midi', paysage: 'terre-rouge',
        personnages: [
          ntumba('parle', 'droite', 'Ndi nebe.'),
          kapinga('rit', 'gauche', 'Ntumba udi uya nanyi.', 'robe', null)
        ],
        objets: ['tomate', 'oignon'],
        recit: "Samedi, au marché de Bipemba. Les deux amies sont de nouveau inséparables : Ntumba accompagne Kapinga, qui fait les courses pour sa mère, et elles s'arrêtent à chaque étal pour saluer quelqu'un.",
        echange: [
          E('Kapinga', 'Ntumba udi uya nanyi ku cisalu.', 'Ntumba vient au marché avec moi.'),
          E('Ntumba', 'Eyo. Ndi nebe.', 'Oui. Je suis avec toi.'),
          E('Kapinga', 'Tudi basue kuya nenu, mamu.', 'Nous voulons aller avec vous, maman.')
        ]
      },
      situations: [
        S("Ta sœur part à la rivière avec ses amies. Tu veux les accompagner.", ['Ndi musue kuya nenu.', 'Ndi musue kuya nanyi.', 'Bana badi banaya nabu.'], 0, 'avec vous : nenu. Nanyi voudrait dire « avec moi ».', true),
        S("Ta cousine a peur d'aller seule chez le docteur. Tu la rassures.", ['Kuena nkayebe to, ndi nebe.', 'Lua netu ku musulu !', 'Ntumba udi ubenga.'], 0, 'ndi nebe : je suis avec toi.'),
        S("Tes camarades vont jouer au ballon ; tu invites le nouvel élève à venir.", ['Lua netu !', 'Lua nabu !', 'Ndi nebe.'], 0, 'avec nous : netu.'),
        S("Ton père demande avec qui ta petite sœur bavarde au portail. Tu montres la voisine.", ['Udi uyukila nende.', 'Udi uyukila nanyi.', 'Udi uyukila nenu.'], 0, 'avec elle : nende.')
      ]
    },
    {
      id: 'u29-l4', titre: 'Dire non à la bande', type: 'dialogue',
      lex: [
        L('kusaka', 'kusaka', 'pousser à', 'verbe', { af: ['forcer', 'faire pression'], ex: ['Balunda babi badi bakusaka ku malu mabi.', 'Les mauvais amis te poussent à mal faire.'] })
      ],
      dialogue: {
        contexte: "Mardi, à la sortie de la récréation. Kabasele et sa bande veulent aller à l'anniversaire d'un cousin pendant le cours de l'après-midi, et ils insistent pour que Kapinga vienne avec eux.",
        personnes: { A: 'Kabasele', B: 'Kapinga' },
        repliques: [
          R('A', 'Kapinga, lua netu ku cibilu !', 'Kapinga, viens à la fête avec nous !'),
          R('B', 'Tudi ne kalasa. Ndi mbenga.', 'Nous avons cours. Je refuse.', true),
          R('A', 'Bonso badi baya ! Lua netu !', 'Tout le monde y va ! Viens avec nous !'),
          R('B', 'Kabasele, kuena ne cia kunsaka to.', "Kabasele, tu n'as pas à me forcer.", true),
          R('A', 'Udi ne buowa anyi ?', 'Tu as peur ?'),
          R('B', 'Ciena ne buowa to. Ndi nya ku kalasa ne Ntumba.', "Je n'ai pas peur. Je vais en classe avec Ntumba."),
          R('A', 'Ntumba udi uya nebe anyi ?', 'Ntumba vient avec toi ?'),
          R('B', 'Eyo. Ntumba udi mulunda wanyi wa pa muoyo.', 'Oui. Ntumba est ma meilleure amie.')
        ]
      },
      exercices: [
        C('Que veut Kabasele ?', ['Que Kapinga sèche le cours avec eux', 'Que Kapinga lui prête son cahier', 'Que Kapinga rentre chez elle'], 0, '« Lua netu ku cibilu ! » alors qu’il y a cours.'),
        C('Que répond Kapinga ?', ['Elle refuse', 'Elle accepte', 'Elle se met à pleurer'], 0, '« Ndi mbenga. »'),
        C('Kapinga a-t-elle peur ?', ['Non', 'Oui, très peur', 'Elle ne répond pas'], 0, '« Ciena ne buowa to. »'),
        C('Avec qui va-t-elle en classe ?', ['Avec Ntumba', 'Avec Kabasele', 'Toute seule'], 0, '« Ndi nya ku kalasa ne Ntumba. »')
      ],
      scene: {
        decor: 'rue', moment: 'midi', paysage: 'terre-rouge',
        personnages: [
          kabasele('montre', 'droite', 'Lua netu !'),
          kapinga('debout', 'gauche', 'Ndi mbenga.', 'uniforme')
        ],
        objets: ['cartable'],
        recit: "Treize heures, devant le kiosque de crédit, en face de l'école. Kabasele, casquette à l'envers, montre le bout de la rue à trois garçons de sa bande. Kapinga serre son cartable contre elle ; Ntumba l'attend devant la porte de la classe."
      },
      situations: [
        S("Des garçons de ta rue veulent t'entraîner à fumer derrière le marché. Tu dis non.", ['Ndi mbenga.', 'Lua netu !', 'Ndi nebe.'], 0, 'kubenga : refuser. Ndi mbenga : je refuse.', true),
        S("Ton amie a résisté à la bande qui voulait l'entraîner. Tu expliques à ta mère pourquoi elle a bien fait.", ['Balunda babi badi bakusaka ku malu mabi.', 'Matandu adi anyanga bulunda.', 'Tudi tuyukila pamue.'], 0, 'kusaka : pousser à. Balunda babi : les mauvais amis.'),
        S("Un camarade insiste lourdement pour que tu le suives au lieu d'aller en classe. Tu le remets à sa place.", ['Kuena ne cia kunsaka to.', 'Ndi nkufuila luse.', 'Udi mua kulama musokoko anyi ?'], 0, 'kuena ne cia kunsaka to : tu n’as pas à me forcer.', true)
      ]
    }
  ]
};
