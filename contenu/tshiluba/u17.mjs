// Unité 17 (niveau 2) : Chasse, pêche et travail des champs. Le feuilleton :
// Kabasele, à Tshikapa, au bord de la rivière Kasaï. La pêche à l'aube avec son
// père, Tatu Kasonga ; l'arc de l'oncle Ilunga, chasseur ; le récit de la journée
// à sa mère, Mamu Kalanga ; puis le bilan du soir avec l'oncle.
import { P, L, C, T, R, X, Pe, E, S, M } from './h.mjs';

const texte = (t) => ({ type: 'texte', texte: t });
const astuce = (t) => ({ type: 'astuce', texte: t });
const tableau = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exemples = (...ex) => ({ type: 'exemples', exemples: ex });

export const images = { buatu: 'pirogue', mulobi: 'pecheur' };

export const fiches = [
  {
    id: 'g-recit',
    titre: 'Raconter sa journée : le passé, bua et pashishe',
    resume: "Pour raconter, chaque action se met au passé en -aka- ; pashishe et kunyima enchaînent les étapes, et bua + infinitif dit dans quel but : ngakaya ku musulu bua kuloba.",
    blocs: [
      texte("Tu connais le passé en -aka- depuis l'unité 9. Pour raconter une journée entière, il suffit de l'employer pour chaque action, l'une après l'autre, et de relier les étapes avec de petits mots : pashishe, ensuite ; kunyima, après ; mu dinda, le matin. Et pour dire pourquoi tu as fait quelque chose, ajoute bua suivi de l'infinitif : ngakaya ku musulu bua kuloba, je suis allé à la rivière pour pêcher."),
      tableau(['Français', 'Ciluba'], [
        ['Je me suis levé tôt le matin.', 'Ngakajuka mu dinda.'],
        ['Je suis allé à la rivière pour pêcher.', 'Ngakaya ku musulu bua kuloba.'],
        ['Nous avons lancé le filet.', 'Tuakela bukuondo.'],
        ['Nous avons attrapé beaucoup de poissons.', 'Tuakakuata mishipa ya bungi.'],
        ['Ensuite, nous sommes rentrés.', 'Pashishe, tuakapingana.'],
        ['Après, j’ai dormi.', 'Kunyima, ngakalala.']
      ]),
      texte("Quand le verbe commence par une voyelle, le a de -aka- se fond avec elle, comme dans wakenza que tu connais : kuela, lancer, donne tuakela ; kuipata, chasser, donne ngakipata ; kuangula, ramasser, donne ngakangula."),
      tableau(['Verbe', 'je (passé)', 'nous (passé)'], [
        ['kuloba (pêcher)', 'ngakaloba', 'tuakaloba'],
        ['kudima (cultiver)', 'ngakadima', 'tuakadima'],
        ['kuela (lancer)', 'ngakela', 'tuakela'],
        ['kuipata (chasser)', 'ngakipata', 'tuakipata'],
        ['kuangula (ramasser)', 'ngakangula', 'tuakangula']
      ]),
      exemples(
        X('Ngakaya ku musulu bua kuloba.', 'Je suis allé à la rivière pour pêcher.'),
        X('Pashishe, tuakapingana.', 'Ensuite, nous sommes rentrés.'),
        X('Tatu wakadima ne lukasu.', 'Papa a cultivé avec la houe.'),
        X('Wakaya ku ditu bua cinyi ?', 'Pourquoi es-tu allé à la forêt ?')
      ),
      astuce("Retiens bua cinyi ?, « pour quoi ? », c'est-à-dire « pourquoi ? ». La réponse reprend souvent le même bua : « Bua kuangula meshi », pour ramasser des chenilles. Et dans un récit, ne repasse pas au présent en cours de route : en ciluba comme en français, une histoire reste au passé jusqu'au bout.")
    ]
  }
];

const kabasele = (pose, regard, bulle = null, tient = null) => Pe('Kabasele', 'ado', 'm', 'tshirt', 'ebene', 'ras', pose, regard, tient, bulle);
const kasonga = (pose, regard, bulle = null, tient = null) => Pe('Tatu Kasonga', 'adulte', 'm', 'chemise', 'brun', 'casquette', pose, regard, tient, bulle);
const ilunga = (pose, regard, bulle = null, tient = null) => Pe('Tatu Ilunga', 'adulte', 'm', 'chemise', 'ebene', 'courts', pose, regard, tient, bulle);

export const unite = {
  id: 'u17',
  titre: 'Chasse, pêche et travail des champs',
  objectif: "Parler de la pêche, de la chasse et des outils du champ, et raconter sa journée de travail au passé.",
  grammaire: ['g-recit'],
  culture: {
    titre: 'Tshikapa, au bord de la rivière Kasaï',
    texte:
      "Tshikapa est bâtie là où la rivière Tshikapa rejoint la Kasaï. La rivière nourrit la ville : avant le lever du soleil, les pêcheurs poussent leurs pirogues, lancent les filets et relèvent les nasses posées la veille. Le poisson part ensuite au marché, frais ou fumé. La région est aussi connue pour ses diamants, qu'on cherche dans le gravier des rivières.\n\nAutour des villages, on chasse encore au piège, et dans certaines saisons, toute la famille va en forêt ramasser les chenilles, meshi, que l'on fait sécher ou frire : un vrai régal au Kasaï. Le reste du temps, c'est la houe, lukasu, qui rythme les journées dans les champs de manioc et de maïs."
  },
  lecons: [
    {
      id: 'u17-l1', titre: 'À la pêche', type: 'vocabulaire',
      lex: [
        L('kuloba', 'kuloba', 'pêcher', 'verbe', { ex: ['Tatu udi uloba mishipa.', 'Papa pêche des poissons.'] }),
        L('buatu', 'buatu', 'pirogue', 'nom', { af: ['barque'], cl: '14 (bu-)', ex: ['Buatu budi pa musulu.', 'La pirogue est sur la rivière.'] }),
        L('mubambu', 'mubambu', 'pagaie', 'nom', { pl: 'mibambu', cl: '3/4 (mu-/mi-)', av: true }),
        L('bukuondo', 'bukuondo', 'filet (de pêche)', 'nom', { cl: '14 (bu-)', ex: ['Tatu udi wela bukuondo.', 'Papa lance le filet.'], av: true }),
        L('ndobo', 'ndobo', 'hameçon', 'nom', { pl: 'ndobo', cl: '9/10 (n-/n-)', av: true }),
        L('mukinda', 'mukinda', 'nasse', 'nom', { af: ['piège à poissons'], pl: 'mikinda', cl: '3/4 (mu-/mi-)', note: 'Le panier tressé qu’on pose dans l’eau et qu’on relève le lendemain.', av: true }),
        L('mulobi', 'mulobi', 'pêcheur', 'nom', { pl: 'balobi', cl: '1/2 (mu-/ba-)', ex: ['Tatu Kasonga udi mulobi.', 'Papa Kasonga est pêcheur.'], note: 'De kuloba, pêcher.', av: true }),
        L('kuowela', 'kuowela', 'nager', 'verbe', { af: ['se baigner'], ex: ['Bana badi bowela mu musulu.', 'Les enfants nagent dans la rivière.'], av: true })
      ],
      phrases: [
        P('Tatu Kasonga udi mulobi.', 'Papa Kasonga est pêcheur.'),
        P('Tatu udi uloba mishipa.', 'Papa pêche des poissons.'),
        P('Buatu budi pa musulu.', 'La pirogue est sur la rivière.'),
        P('Tatu udi wela bukuondo.', 'Papa lance le filet.'),
        P('Mpeshaku mubambu.', "Passe-moi la pagaie, s'il te plaît."),
        P('Bana badi bowela mu musulu.', 'Les enfants nagent dans la rivière.'),
        P('Mishipa idi mu mukinda.', 'Les poissons sont dans la nasse.'),
        P('Kabasele udi ne ndobo ibidi.', 'Kabasele a deux hameçons.'),
        P('Balobi badi ku musulu mu dinda.', 'Les pêcheurs sont à la rivière le matin.')
      ],
      scene: {
        decor: 'fleuve', moment: 'matin', paysage: 'fleuve',
        personnages: [
          kasonga('debout', 'droite', 'Kabasele, mpeshaku mubambu.'),
          kabasele('assis', 'gauche', 'Angataku, tatu.')
        ],
        objets: ['pirogue', 'poisson'],
        recit: "Cinq heures et demie du matin, sur la rivière Kasaï, à Tshikapa. Le ciel commence à peine à pâlir. Tatu Kasonga se tient debout à l'arrière de la pirogue ; Kabasele, assis au milieu, garde la pagaie et la nasse.",
        echange: [
          E('Tatu Kasonga', 'Kabasele, mpeshaku mubambu.', 'Kabasele, passe-moi la pagaie.'),
          E('Kabasele', 'Angataku, tatu.', 'Tiens, papa.'),
          E('Tatu Kasonga', 'Mishipa idi mu mukinda !', 'Il y a des poissons dans la nasse !')
        ]
      },
      situations: [
        S("Un camarade demande le métier de ton oncle, qui part chaque matin sur la rivière avec sa pirogue.", ['Udi mulobi.', 'Udi mudimi.', 'Udi mutungi.'], 0, 'mulobi, le pêcheur. Mudimi cultive les champs, mutungi coud les habits.'),
        S("Dans la pirogue, la pagaie est près de ton père et c'est ton tour de ramer.", ['Mpeshaku mubambu.', 'Mpeshaku bukuondo.', 'Mpeshaku ndobo.'], 0, 'mubambu, la pagaie. Le filet et l’hameçon ne t’aideront pas à avancer.'),
        S("Ta mère demande où sont les petits garçons du voisin. Ils se baignent à la rivière.", ['Bana badi bowela mu musulu.', 'Bana badi ku kalasa.', 'Balobi badi ku musulu.'], 0, 'bowela, ils nagent. Balobi, ce sont les pêcheurs.'),
        S("Ta sœur demande si la nasse posée hier a pris quelque chose. Elle est pleine.", ['Mishipa idi mu mukinda.', 'Kakuena mushipa to.', 'Buatu budi pa musulu.'], 0, 'mishipa idi mu mukinda, les poissons sont dans la nasse.')
      ],
      plusLoin: [
        M('balobi', 'les pêcheurs'),
        M('kuita', 'ramer, pagayer', true),
        M('lukobo', 'crochet en bois', true),
        M('mishipa ya bungi', 'beaucoup de poissons')
      ]
    },
    {
      id: 'u17-l2', titre: 'À la chasse', type: 'vocabulaire',
      lex: [
        L('kuipata', 'kuipata', 'chasser', 'verbe', { ex: ['Tatu Ilunga udi uipata mu ditu.', 'Papa Ilunga chasse dans la forêt.'], av: true }),
        L('cilembi', 'cilembi', 'chasseur', 'nom', { pl: 'bilembi', cl: '7/8 (ci-/bi-)', note: 'Un nom de personne en ci- : il s’accorde pourtant comme une personne, cilembi udi…', av: true }),
        L('cingoma', 'cingoma', 'fusil', 'nom', { pl: 'bingoma', cl: '7/8 (ci-/bi-)', av: true }),
        L('difuma', 'difuma', 'lance', 'nom', { pl: 'mafuma', cl: '5/6 (di-/ma-)' }),
        L('buta', 'buta', 'arc', 'nom', { cl: '14 (bu-)' }),
        L('mukete', 'mukete', 'flèche', 'nom', { pl: 'mikete', cl: '3/4 (mu-/mi-)', av: true }),
        L('kuteya', 'kuteya', 'tendre un piège', 'verbe', { ex: ['Ndi nteya buteyi.', 'Je tends un piège.'] }),
        L('buteyi', 'buteyi', 'piège', 'nom', { cl: '14 (bu-)', note: 'De kuteya, tendre un piège.', av: true }),
        L('kulonda', 'kulonda', 'suivre', 'verbe', { af: ['poursuivre'], ex: ['Mbua idi ilonda nyama.', "Les chiens suivent l'animal."] })
      ],
      phrases: [
        P('Tatu Ilunga udi cilembi.', 'Papa Ilunga est chasseur.'),
        P('Tatu Ilunga udi uipata mu ditu.', 'Papa Ilunga chasse dans la forêt.'),
        P('Cilembi udi ne buta ne mikete.', 'Le chasseur a un arc et des flèches.'),
        P('Difuma didi mule.', 'La lance est longue.'),
        P('Ndi nteya buteyi mu cisuku.', 'Je tends un piège dans la brousse.'),
        P('Mbua idi ilonda nyama.', "Les chiens suivent l'animal."),
        P('Cingoma cidi kudi tatu.', 'Le fusil est chez papa.'),
        P('Nyama udi mu buteyi !', "L'animal est dans le piège !"),
        P('Tuakamona nyama mu ditu.', 'Nous avons vu un animal dans la forêt.')
      ],
      scene: {
        decor: 'parcelle', moment: 'soir', paysage: 'fleuve',
        personnages: [
          kabasele('parle', 'droite', 'Manseba, udi ne cingoma ?'),
          ilunga('montre', 'gauche', 'Ndi ne buta ne mikete.')
        ],
        objets: ['lampe', 'chien'],
        recit: "Le soir, dans la cour. Tatu Ilunga, l'oncle maternel de Kabasele, est passé à la maison avant de rentrer au village. Il chasse depuis sa jeunesse et Kabasele ne se lasse pas de ses histoires.",
        echange: [
          E('Kabasele', 'Manseba, udi ne cingoma anyi ?', 'Tonton, tu as un fusil ?'),
          E('Tatu Ilunga', 'To. Ndi ne buta ne mikete.', "Non. J'ai un arc et des flèches."),
          E('Tatu Ilunga', 'Malaba, netuye ku ditu.', 'Demain, nous irons en forêt.')
        ]
      },
      situations: [
        S("Un visiteur demande ce que fait ton oncle, qui part en forêt avec son arc.", ['Udi cilembi.', 'Udi mulobi.', 'Udi mulongeshi.'], 0, 'cilembi, le chasseur. Mulobi, le pêcheur, va sur la rivière.'),
        S("Tu installes un piège derrière le champ. Ton cousin demande ce que tu fais.", ['Ndi nteya buteyi.', 'Ndi nkosa nsapola.', 'Ndi ndisha nzolo.'], 0, 'nteya buteyi, je tends un piège.'),
        S("Le matin, tu vas voir ton piège : il y a une bête dedans. Tu appelles ton oncle.", ['Nyama udi mu buteyi !', 'Nyama idi mu ditu.', 'Mbua idi ilonda nyama.'], 0, 'mu buteyi, dans le piège. Elle n’est plus dans la forêt !'),
        S("Pendant la chasse, ton oncle demande pourquoi les chiens filent vers la brousse.", ['Mbua idi ilonda nyama.', 'Mbua idi ibuluka.', 'Cingoma cidi kudi tatu.'], 0, 'ilonda, ils suivent : ils ont trouvé une piste.')
      ],
      plusLoin: [
        M('bilembi', 'les chasseurs'),
        M('lukinda', 'piège (autre nom)', true),
        M('dijimba', 'fosse pour piéger les animaux', true),
        M('kuasa', 'tirer (à l’arc)', true),
        M('mpasu', 'sauterelles', true)
      ]
    },
    {
      id: 'u17-l3', titre: 'Raconter sa journée', type: 'grammaire', fiche: 'g-recit',
      lex: [
        L('lukasu', 'lukasu', 'houe', 'nom', { pl: 'nkasu', cl: '11/10 (lu-/n-)', ex: ['Tatu wakadima ne lukasu.', 'Papa a cultivé avec la houe.'] }),
        L('cisui', 'cisui', 'hache', 'nom', { pl: 'bisui', cl: '7/8 (ci-/bi-)', av: true }),
        L('bua', 'bua', 'pour', 'mot-outil', { af: ['afin de', 'à cause de'], ex: ['Ngakaya ku musulu bua kuloba.', 'Je suis allé à la rivière pour pêcher.'], note: 'Bua cinyi ? : pourquoi ?' }),
        L('kunyima', 'kunyima', 'après', 'adverbe', { af: ['derrière', 'plus tard'], note: 'Le contraire de kumpala, devant, avant.' })
      ],
      phrases: [
        P('Ngakajuka mu dinda.', 'Je me suis levé tôt le matin.'),
        P('Ngakaya ku musulu bua kuloba.', 'Je suis allé à la rivière pour pêcher.'),
        P('Tuakela bukuondo.', 'Nous avons lancé le filet.'),
        P('Tuakakuata mishipa ya bungi.', 'Nous avons attrapé beaucoup de poissons.'),
        P('Pashishe, tuakapingana.', 'Ensuite, nous sommes rentrés.'),
        P('Tatu wakadima ne lukasu.', 'Papa a cultivé avec la houe.'),
        P('Kunyima, ngakalala.', "Après, j'ai dormi."),
        P('Wakaya ku ditu bua cinyi ?', 'Pourquoi es-tu allé à la forêt ?')
      ],
      exercices: [
        T('Makelela ___ ku musulu.', 'Hier, je suis allé à la rivière.', ['ngakaya', 'nenye', 'ndi nya'], 0, "Un récit d'hier : le passé, nga-ka-ya. Nenye est un futur, ndi nya un présent."),
        T('Tuetu ___ bukuondo.', 'Nous avons lancé le filet.', ['tuakela', 'tuakaela', 'netuele'], 0, 'Le a de -aka- se fond avec le e de ela : tuakela, comme wakenza.'),
        T('Ngakaya ku musulu ___ kuloba.', 'Je suis allé à la rivière pour pêcher.', ['bua', 'ne', 'ku'], 0, 'bua + infinitif : pour, afin de.'),
        C('Que veut dire « bua cinyi ? » ?', ['pourquoi ?', 'avec quoi ?', 'où ?'], 0, 'bua, pour ; cinyi, quoi : « pour quoi ? », pourquoi ?'),
        T('Pashishe, bobu ___ .', 'Ensuite, ils sont rentrés.', ['bakapingana', 'tuakapingana', 'nebapingane'], 0, 'ba- pour « ils », -aka- pour le passé : ba-ka-pingana.'),
        C('Dans un récit, « pashishe » veut dire…', ['ensuite', 'hier', 'pourquoi'], 0, 'pashishe, ensuite : il enchaîne les étapes du récit.'),
        T('Tatu ___ ne lukasu.', 'Papa a cultivé avec la houe.', ['wakadima', 'udi udima', 'neadime'], 0, 'Le récit se raconte au passé : wa-ka-dima.'),
        C('Comment dit-on « j’ai chassé » ?', ['ngakipata', 'ngakaipata', 'ngipata'], 0, 'Le a de -aka- se fond avec le i de ipata : nga-k-ipata, comme wakiba, il a volé.', true)
      ],
      scene: {
        decor: 'parcelle', moment: 'soir', paysage: 'fleuve',
        personnages: [
          Pe('Mamu Kalanga', 'adulte', 'f', 'pagne', 'cacao', 'foulard', 'assis', 'droite', null, 'Lelu wakenza cinyi ?'),
          kabasele('parle', 'gauche', 'Ngakaya ku musulu.', 'poisson')
        ],
        objets: ['marmite', 'mbabula'],
        recit: "Six heures du soir, à la maison. Mamu Kalanga épluche le manioc près du mbabula. Kabasele rentre, la houe sur l'épaule et un poisson à la main, et s'assoit à côté d'elle pour raconter sa journée.",
        echange: [
          E('Mamu Kalanga', 'Kabasele, lelu wakenza cinyi ?', "Kabasele, qu'as-tu fait aujourd'hui ?"),
          E('Kabasele', 'Ngakaya ku musulu bua kuloba.', 'Je suis allé à la rivière pour pêcher.'),
          E('Kabasele', 'Pashishe, ngakadima ne lukasu.', "Ensuite, j'ai travaillé au champ avec la houe.")
        ]
      },
      situations: [
        S("Ta mère demande pourquoi tu es parti si tôt ce matin. Tu es allé pêcher.", ['Ngakaya ku musulu bua kuloba.', 'Nenye ku musulu bua kuloba.', 'Ndi nya ku kalasa.'], 0, "C'est fait : le passé, ngakaya. Nenye, j'irai, parlerait de demain."),
        S("Le maître demande ce que vous avez fait après la pêche. Vous êtes rentrés.", ['Pashishe, tuakapingana.', 'Pashishe, tudi tupingana.', 'Tuakela bukuondo.'], 0, 'tuakapingana, nous sommes rentrés : on reste au passé dans le récit.'),
        S("Ton petit frère rentre de la forêt les mains vides. Tu lui demandes pourquoi il y était allé.", ['Wakaya ku ditu bua cinyi ?', 'Wakaya ku ditu ?', 'Udi uya ku ditu ?'], 0, 'bua cinyi ?, pourquoi ? Les deux autres questions demandent seulement s’il y est allé.'),
        S("Le soir, ton grand-père demande ce que ton père a fait au champ. Il a travaillé la terre à la houe.", ['Tatu wakadima ne lukasu.', 'Tatu udi uloba mishipa.', 'Tatu udi mulobi.'], 0, 'wakadima, il a cultivé. Les deux autres phrases parlent de pêche, pas de champ.')
      ]
    },
    {
      id: 'u17-l4', titre: 'Une longue journée', type: 'dialogue',
      lex: [
        L('kuangula', 'kuangula', 'ramasser', 'verbe', { af: ['cueillir', 'récolter (à la main)'], ex: ['Ngakangula nkunyi.', "J'ai ramassé du bois."] }),
        L('meshi', 'meshi', 'chenilles (comestibles)', 'nom', { cl: '6 (ma-)', note: 'Un régal au Kasaï : on les ramasse en forêt, puis on les fait sécher ou frire.', av: true })
      ],
      dialogue: {
        contexte: "Huit heures du soir. Tatu Ilunga repasse par la maison avant de rentrer au village. Kabasele, fatigué mais fier, lui raconte sa journée.",
        personnes: { A: 'Kabasele', B: 'Tatu Ilunga' },
        repliques: [
          R('B', 'Kabasele ! Lelu wakenza cinyi ?', "Kabasele ! Qu'as-tu fait aujourd'hui ?"),
          R('A', 'Mu dindadinda, ngakaya ku musulu ne tatu.', "Très tôt ce matin, je suis allé à la rivière avec papa.", true),
          R('B', 'Nuakakuata mishipa ya bungi anyi ?', 'Vous avez attrapé beaucoup de poissons ?'),
          R('A', 'Eyo ! Mishipa dikumi ne itanu !', 'Oui ! Quinze poissons !'),
          R('B', 'Bimpe be ! Pashishe ?', 'Très bien ! Et ensuite ?'),
          R('A', 'Pashishe, ngakaya mu ditu bua kuangula meshi.', 'Ensuite, je suis allé en forêt ramasser des chenilles.'),
          R('B', 'Meshi ! Wakapeta a bungi anyi ?', "Des chenilles ! Tu en as trouvé beaucoup ?", true),
          R('A', 'Kakese. Kadi mamu wakapana mishipa ku cisalu.', 'Un peu. Mais maman a vendu les poissons au marché.'),
          R('B', 'Lelu wakenza mudimu mukole !', "Tu as beaucoup travaillé aujourd'hui !", true),
          R('A', 'Eyo, manseba. Mpindieu ndi musue kulala !', 'Oui, tonton. Maintenant, je veux dormir !')
        ]
      },
      exercices: [
        C('Avec qui Kabasele est-il allé à la rivière ?', ['Avec son père', 'Avec son oncle', 'Avec sa mère'], 0, '« Ngakaya ku musulu ne tatu. »'),
        C('Combien de poissons ont-ils attrapés ?', ['Quinze', 'Cinq', 'Dix'], 0, '« Mishipa dikumi ne itanu » : dix et cinq, quinze.'),
        C('Pourquoi Kabasele est-il allé en forêt ?', ['Pour ramasser des chenilles', 'Pour chasser avec un arc', 'Pour couper du bois'], 0, '« Bua kuangula meshi » : pour ramasser des chenilles.'),
        C('Qui a vendu les poissons ?', ['Sa mère, au marché', 'Son oncle', 'Personne, ils les ont mangés'], 0, '« Mamu wakapana mishipa ku cisalu. »')
      ],
      scene: {
        decor: 'salon', moment: 'nuit', paysage: 'fleuve',
        personnages: [
          ilunga('assis', 'droite', 'Lelu wakenza cinyi ?'),
          kabasele('parle', 'gauche', 'Mishipa dikumi ne itanu !')
        ],
        objets: ['lampe', 'poisson'],
        recit: "Huit heures du soir, au salon, à la lumière de la lampe. Tatu Ilunga a posé son sac près de la porte. Kabasele bâille entre deux phrases, mais il tient à tout raconter."
      },
      situations: [
        S("Ton oncle demande ce que tu as fait ce matin. Tu es allé à la rivière avec ton père.", ['Ngakaya ku musulu ne tatu.', 'Nenye ku musulu ne tatu.', 'Tatu udi mulobi.'], 0, 'ngakaya, je suis allé : le matin est passé.'),
        S("Ta tante veut savoir pourquoi tu es allé en forêt. Tu y as ramassé des chenilles.", ['Ngakaya bua kuangula meshi.', 'Ngakaya bua kuloba.', 'Ngakaya bua kuipata.'], 0, 'bua kuangula meshi, pour ramasser des chenilles. Kuloba, c’est pêcher ; kuipata, chasser.'),
        S("Tu rentres épuisé d'une longue journée. Ta mère te propose de manger ; toi, tu veux surtout dormir.", ['Ndi musue kulala.', 'Ndi musue kudia.', 'Ndi musue kuloba.'], 0, 'kulala, dormir. Ndi musue kudia, ce serait accepter le repas.')
      ]
    }
  ]
};
