// Unité 19 (niveau 2) : Compter et calculer. Le feuilleton : Mbombo, à
// Mwene-Ditu. Les grands nombres en classe avec Tatu Mutanda, les comptes du
// soir au kiosque de sa mère, Mamu Ngoyi, la monnaie chez le boulanger, puis
// son propre maître qui vient acheter au kiosque… avec un trop gros billet.
import { P, L, C, T, R, X, Pe, E, S, M } from './h.mjs';

const texte = (t) => ({ type: 'texte', texte: t });
const astuce = (t) => ({ type: 'astuce', texte: t });
const tableau = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exemples = (...ex) => ({ type: 'exemples', exemples: ex });

export const images = {};

export const fiches = [
  {
    id: 'g-calcul',
    titre: 'Les grands nombres et le calcul',
    resume: "Dizaines, centaines et milliers sont des noms (makumi, nkama, binunu) : le nombre qui les suit s'accorde avec eux, et l'on relie le tout par ne, du plus grand au plus petit.",
    blocs: [
      texte("Tu sais compter jusqu'à dix et tu connais lukama (cent) et cinunu (mille). Pour aller plus loin, retiens que les dizaines, les centaines et les milliers sont des noms au pluriel, et que le nombre qui les suit s'accorde avec eux, comme avec n'importe quel nom. Makumi est en ma- : makumi abidi, vingt ; makumi atanu, cinquante. Nkama est en n- : nkama ibidi, deux cents. Binunu est en bi- : binunu bibidi, deux mille. Ensuite, on assemble avec ne, du plus grand au plus petit."),
      tableau(['Nombre', 'Ciluba'], [
        ['20', 'makumi abidi'],
        ['30', 'makumi asatu'],
        ['45', 'makumi anayi ne itanu'],
        ['250', 'nkama ibidi ne makumi atanu'],
        ['500', 'nkama itanu'],
        ['1 500', 'cinunu ne nkama itanu'],
        ['2 000', 'binunu bibidi'],
        ['10 000', 'binunu dikumi']
      ]),
      texte("Pour calculer, le ciluba emploie des verbes de tous les jours. Kubueja, ajouter (« faire entrer ») ; kuabanya, partager ; et pour multiplier, on compte les fois, misangu : isatu misangu inayi, trois fois quatre. Pour une soustraction, on dit surtout ce qui reste, avec kushala : ndi ne nkama itanu, ngakasumba diampa dia nkama ibidi, nkama isatu idi ishala, il reste trois cents."),
      tableau(['Français', 'Ciluba'], [
        ['ajouter', 'kubueja'],
        ['partager', 'kuabanya'],
        ['trois fois quatre', 'isatu misangu inayi'],
        ['il reste trois cents', 'nkama isatu idi ishala'],
        ['rendre (la monnaie)', 'kupingaja'],
        ['le premier, le dernier', 'wa kumpala, wa ndekelu']
      ]),
      exemples(
        X('Ndi ne makuta nkama itanu.', "J'ai cinq cents francs."),
        X('Nkama isatu idi ishala.', 'Il reste trois cents francs.', true),
        X('Isatu misangu inayi : dikumi ne ibidi.', 'Trois fois quatre : douze.', true),
        X('Tuabanye mangu dikumi.', 'Partageons dix mangues.', true)
      ),
      astuce("Le ciluba n'a pas de mot exact pour « la moitié » : on parle d'une part, ndambu, ou d'un morceau. Et pour les prix, les gens disent souvent le nombre tout seul, sans « francs » : « Nkama itanu ! », cinq cents. Ce sont les francs congolais, bien sûr.")
    ]
  }
];

const mbombo = (pose, regard, bulle = null, tenue = 'uniforme', tient = null) => Pe('Mbombo', 'ado', 'f', tenue, 'cacao', 'nattes', pose, regard, tient, bulle);
const mutanda = (pose, regard, bulle = null, tenue = 'chemise', tient = null) => Pe('Tatu Mutanda', 'adulte', 'm', tenue, 'ebene', 'courts', pose, regard, tient, bulle);
const ngoyi = (pose, regard, bulle = null) => Pe('Mamu Ngoyi', 'adulte', 'f', 'pagne', 'brun', 'foulard', pose, regard, null, bulle);

export const unite = {
  id: 'u19',
  titre: 'Compter et calculer',
  objectif: "Compter jusqu'à mille et au-delà, dire les prix, ajouter, partager, multiplier, dire ce qui reste et rendre la monnaie.",
  grammaire: ['g-calcul'],
  culture: {
    titre: 'Compter en francs congolais',
    texte:
      "Au marché de Mwene-Ditu comme partout au Kasaï, on compte en francs congolais, et les prix montent vite dans les centaines et les milliers : un pain, quelques centaines de francs ; un pagne, des dizaines de milliers. Pour les grosses dépenses, une moto ou une parcelle, beaucoup de gens comptent en dollars. Il faut donc avoir l'oreille rapide pour les grands nombres.\n\nDans les petits kiosques, ce sont souvent les enfants qui tiennent la caisse après l'école. Ils calculent de tête, plus vite que la calculatrice du téléphone, et savent qu'un gros billet le matin, avant que la monnaie n'ait circulé, c'est un vrai casse-tête."
  },
  lecons: [
    {
      id: 'u19-l1', titre: 'Les grands nombres', type: 'vocabulaire',
      lex: [
        L('makumi-abidi', 'makumi abidi', 'vingt', 'nombre', { ex: ['Ndi ne bidimu makumi abidi.', "J'ai vingt ans."], note: 'Deux dizaines : makumi, pluriel de dikumi, et abidi, accordé en ma-.' }),
        L('makumi-asatu', 'makumi asatu', 'trente', 'nombre'),
        L('makumi-atanu', 'makumi atanu', 'cinquante', 'nombre', { ex: ['Tatu udi ne bidimu makumi atanu.', 'Papa a cinquante ans.'] }),
        L('nkama-ibidi', 'nkama ibidi', 'deux cents', 'nombre', { note: 'Nkama, pluriel de lukama, est en n- : le nombre prend i-.' }),
        L('nkama-itanu', 'nkama itanu', 'cinq cents', 'nombre', { ex: ['Ndi ne makuta nkama itanu.', "J'ai cinq cents francs."] }),
        L('binunu-bibidi', 'binunu bibidi', 'deux mille', 'nombre', { note: 'Binunu, pluriel de cinunu, est en bi- : bibidi, bitanu…' }),
        L('binunu-dikumi', 'binunu dikumi', 'dix mille', 'nombre'),
        L('miliyo', 'miliyo', 'million', 'nombre', { note: 'Emprunté au français.', av: true })
      ],
      phrases: [
        P('Ndi ne bidimu makumi abidi.', "J'ai vingt ans."),
        P('Tatu udi ne bidimu makumi atanu.', 'Papa a cinquante ans.'),
        P('Mu kalasa kudi balongi makumi asatu.', 'Il y a trente élèves dans la classe.', { av: true }),
        P('Diampa dia nkama ibidi.', 'Un pain à deux cents francs.'),
        P('Ndi ne makuta nkama itanu.', "J'ai cinq cents francs."),
        P('Cilamba cia binunu dikumi.', 'Un pagne à dix mille francs.'),
        P('Binunu bibidi ne nkama itanu.', 'Deux mille cinq cents.'),
        P('Makumi abidi ne itanu.', 'Vingt-cinq.'),
        P('Kalasa kadi ne balongi makumi atanu.', 'La classe compte cinquante élèves.')
      ],
      scene: {
        decor: 'salle-de-classe', moment: 'matin', paysage: 'terre-rouge',
        personnages: [
          mutanda('parle', 'droite', 'Balongi bungi kayi ?', 'chemise', 'craie'),
          mbombo('ecrit', 'gauche', 'Balongi makumi asatu, tatu.')
        ],
        objets: ['tableau-noir', 'cahier'],
        recit: "Lundi, huit heures, dans une école de Mwene-Ditu. Tatu Mutanda, le maître, a écrit de grands nombres au tableau. Pour commencer, il demande à Mbombo de compter ses camarades.",
        echange: [
          E('Tatu Mutanda', 'Balongi bungi kayi ?', "Combien d'élèves ?"),
          E('Mbombo', 'Balongi makumi asatu, tatu.', 'Trente élèves, monsieur.'),
          E('Tatu Mutanda', 'Bimpe be, Mbombo !', 'Très bien, Mbombo !')
        ]
      },
      situations: [
        S("Un agent du recensement demande l'âge de ton père. Il a cinquante ans.", ['Tatu udi ne bidimu makumi atanu.', 'Tatu udi ne bidimu makumi abidi.', 'Tatu udi ne bidimu itanu.'], 0, 'makumi atanu, cinq dizaines : cinquante. Itanu tout seul, ce serait cinq ans !'),
        S("Le directeur demande combien d'élèves il y a dans ta classe. Vous êtes trente.", ['Balongi makumi asatu.', 'Balongi makumi abidi.', 'Balongi basatu.'], 0, 'makumi asatu, trente. Balongi basatu, ce ne serait que trois élèves.'),
        S("Au marché, la vendeuse demande combien d'argent tu as. Tu as cinq cents francs.", ['Ndi ne makuta nkama itanu.', 'Ndi ne makuta nkama ibidi.', 'Ndi ne makuta binunu bitanu.'], 0, 'nkama itanu, cinq cents. Binunu bitanu, ce serait cinq mille.'),
        S("Ta mère demande le prix du pagne que tu as repéré. Il coûte dix mille francs.", ['Cilamba cia binunu dikumi.', 'Cilamba cia binunu bibidi.', 'Diampa dia nkama ibidi.'], 0, 'binunu dikumi, dix milliers : dix mille.')
      ],
      plusLoin: [
        M('makumi anayi', 'quarante'),
        M('makumi asambombo', 'soixante'),
        M('makumi muanda mutekete', 'soixante-dix'),
        M('makumi citema', 'quatre-vingt-dix'),
        M('nkama muanda mukulu', 'huit cents')
      ]
    },
    {
      id: 'u19-l2', titre: 'Ajouter, partager, multiplier', type: 'vocabulaire',
      lex: [
        L('kubueja', 'kubueja', 'ajouter', 'verbe', { af: ['faire entrer', 'mettre dedans'], ex: ['Ngakabueja nkama ibidi.', "J'ai ajouté deux cents francs."], note: 'De kubuela, entrer : mot à mot « faire entrer ».', av: true }),
        L('musangu', 'musangu', 'fois', 'nom', { pl: 'misangu', cl: '3/4 (mu-/mi-)', ex: ['Ngakaya ku Kananga misangu isatu.', 'Je suis allé à Kananga trois fois.'] }),
        L('kuabanya', 'kuabanya', 'partager', 'verbe', { af: ['diviser', 'distribuer'], ex: ['Tuakabanya mangu dikumi.', 'Nous avons partagé dix mangues.'] }),
        L('kupita', 'kupita', 'passer', 'verbe', { af: ['dépasser'], ex: ['Bisi wakapita.', 'Le bus est passé.'] }),
        L('kukepa', 'kukepa', 'diminuer', 'verbe', { af: ['baisser', 'devenir petit'], ex: ['Mushinga wakakepa.', 'Le prix a baissé.'], av: true }),
        L('kuvudija', 'kuvudija', 'augmenter', 'verbe', { af: ['multiplier', 'rendre nombreux'], ex: ['Ngenda mushinga udi uvudija mushinga.', 'Le commerçant augmente le prix.'], av: true }),
        L('ndambu', 'ndambu', 'part', 'nom', { af: ['morceau', 'moitié', 'un peu'], cl: '9 (n-)', ex: ['Mpeshaku ndambu.', "Donne-m'en une part, s'il te plaît."], av: true })
      ],
      phrases: [
        P('Ngakabueja nkama ibidi.', "J'ai ajouté deux cents francs."),
        P('Isatu misangu inayi : dikumi ne ibidi.', 'Trois fois quatre : douze.', { av: true }),
        P('Tuakabanya mangu dikumi.', 'Nous avons partagé dix mangues.'),
        P('Ngakaya ku Kananga misangu isatu.', 'Je suis allé à Kananga trois fois.'),
        P('Mushinga wakakepa.', 'Le prix a baissé.', { av: true }),
        P('Bisi wakapita.', 'Le bus est passé.'),
        P('Mpeshaku ndambu.', "Donne-m'en une part, s'il te plaît.", { av: true }),
        P('Ngenda mushinga udi uvudija mushinga.', 'Le commerçant augmente le prix.'),
        P('Misangu ibidi, misangu isatu.', 'Deux fois, trois fois.')
      ],
      scene: {
        decor: 'rue', moment: 'soir', paysage: 'terre-rouge',
        personnages: [
          ngoyi('assis', 'droite', 'Kudi makuta bungi kayi ?'),
          mbombo('ecrit', 'gauche', 'Binunu bibidi ne nkama itanu.', 'robe', 'cahier')
        ],
        objets: ['boutique', 'argent', 'pain'],
        recit: "Six heures du soir, au kiosque de Mamu Ngoyi, au bord d'une rue de Mwene-Ditu. Le kiosque ferme. Mbombo compte les billets de la journée et note tout dans son cahier.",
        echange: [
          E('Mamu Ngoyi', 'Mbombo, kudi makuta bungi kayi ?', "Mbombo, combien d'argent y a-t-il ?"),
          E('Mbombo', 'Binunu bibidi ne nkama itanu.', 'Deux mille cinq cents.'),
          E('Mamu Ngoyi', 'Bimpe be, muananyi !', "Très bien, mon enfant !")
        ]
      },
      situations: [
        S("Ton petit frère et toi avez reçu dix mangues. Ta mère demande ce que vous en avez fait. Vous les avez partagées.", ['Tuakabanya mangu dikumi.', 'Ndi musue mangu ibidi.', 'Bisi wakapita.'], 0, 'tuakabanya, nous avons partagé.'),
        S("Tu arrives en courant à l'arrêt : trop tard, le bus vient de partir. Ton ami demande ce qui se passe.", ['Bisi wakapita.', 'Bisi wakafika !', 'Bisi udi wenda lukasa.'], 0, 'wakapita, il est passé : il est déjà loin.'),
        S("Le maître demande combien font trois fois quatre.", ['Isatu misangu inayi : dikumi ne ibidi.', 'Isatu misangu inayi : dikumi.', 'Misangu ibidi, misangu isatu.'], 0, 'Trois fois quatre font douze : dikumi ne ibidi.', true),
        S("Ta copine mange un beignet. Tu lui en demandes un morceau.", ['Mpeshaku ndambu.', 'Mpeshaku nsakidilu.', 'Ngakabueja nkama ibidi.'], 0, "ndambu, une part. Le nsakidilu, c'est le petit supplément du marchand.", true)
      ],
      plusLoin: [
        M('misangu', 'les fois'),
        M('kumusha', 'enlever, soustraire', true),
        M('kufuanangana', 'être égal (et aussi : aller ensemble)'),
        M('cituha', 'un morceau', true),
        M('bungi bumue', 'le même nombre', true)
      ]
    },
    {
      id: 'u19-l3', titre: 'Il reste combien ?', type: 'grammaire', fiche: 'g-calcul',
      lex: [
        L('kupingaja', 'kupingaja', 'rendre', 'verbe', { af: ['rapporter', 'faire revenir'], ex: ['Mpingajaku makuta anyi.', "Rends-moi mon argent, s'il te plaît."], note: 'De kupingana, revenir : « faire revenir ».', av: true }),
        L('falanga', 'falanga', 'franc', 'nom', { af: ['argent'], pl: 'falanga', cl: '9/10 (n-)', note: 'Le franc congolais. On dit aussi tout simplement makuta.', av: true }),
        L('wa-kumpala', 'wa kumpala', 'premier', 'expression', { af: ['première'], note: "Mot à mot « de devant ». S'accorde : muana wa kumpala, dituku dia kumpala." }),
        L('wa-ndekelu', 'wa ndekelu', 'dernier', 'expression', { af: ['dernière'], note: "S'accorde comme wa kumpala : bisi wa ndekelu, le dernier bus." })
      ],
      phrases: [
        P('Nkama isatu idi ishala.', 'Il reste trois cents francs.', { av: true }),
        P('Mpingajaku makuta anyi.', "Rends-moi mon argent, s'il te plaît.", { av: true }),
        P('Muana wa kumpala udi Mbombo.', "L'aînée, c'est Mbombo.", { vf: ['Le premier enfant, c’est Mbombo.'] }),
        P('Bisi wa ndekelu wakapita.', 'Le dernier bus est passé.'),
        P('Falanga cinunu.', 'Mille francs.', { av: true }),
        P('Tuabanye mangu dikumi.', 'Partageons dix mangues.', { av: true }),
        P('Ndi ne makuta binunu bibidi.', "J'ai deux mille francs.")
      ],
      exercices: [
        T('Ndi ne bidimu makumi ___ .', "J'ai vingt ans.", ['abidi', 'ibidi', 'babidi'], 0, 'makumi est en ma- : abidi.'),
        T('Nkama ___ ne makumi atanu.', 'Deux cent cinquante.', ['ibidi', 'abidi', 'bibidi'], 0, 'nkama, pluriel de lukama, est en n- : ibidi.'),
        T('Binunu ___ .', 'Deux mille.', ['bibidi', 'ibidi', 'abidi'], 0, 'binunu, pluriel de cinunu, est en bi- : bibidi.'),
        C('Comment dit-on 1 500 ?', ['cinunu ne nkama itanu', 'nkama itanu ne cinunu', 'binunu itanu'], 0, 'Du plus grand au plus petit, relié par ne : cinunu ne nkama itanu.'),
        C('« Isatu misangu inayi » veut dire…', ['trois fois quatre', 'trois plus quatre', 'trois moins quatre'], 0, 'misangu, les fois : trois, quatre fois.', true),
        T('Nkama isatu idi ___ .', 'Il reste trois cents francs.', ['ishala', 'bishala', 'ashala'], 0, 'nkama est en n- : idi ishala.', true),
        C('Comment dit-on « le dernier bus » ?', ['bisi wa ndekelu', 'bisi wa kumpala', 'ndekelu bisi'], 0, 'wa ndekelu, le dernier ; wa kumpala, le premier. Comme tout « de », il vient après le nom.'),
        T('Tatu udi ne bidimu makumi ___ .', 'Papa a cinquante ans.', ['atanu', 'itanu', 'bitanu'], 0, 'makumi, en ma- : atanu.')
      ],
      scene: {
        decor: 'marche', moment: 'matin', paysage: 'terre-rouge',
        personnages: [
          mbombo('parle', 'droite', 'Angataku nkama itanu.', 'robe'),
          Pe('Tatu Lukusa', 'adulte', 'm', 'tshirt', 'brun', 'casquette', 'montre', 'gauche', 'pain', 'Nkama isatu idi ishala.')
        ],
        objets: ['pain', 'argent'],
        recit: "Samedi matin, au marché. Mbombo achète le pain pour la maison chez Tatu Lukusa, le boulanger. Elle a un billet de cinq cents francs ; le pain en coûte deux cents.",
        echange: [
          E('Mbombo', 'Diampa dia nkama ibidi. Angataku nkama itanu.', 'Un pain à deux cents. Tenez, cinq cents.'),
          E('Tatu Lukusa', 'Nkama isatu idi ishala. Angataku.', 'Il reste trois cents. Tiens.', true),
          E('Mbombo', 'Tuasakidila, tatu !', 'Merci, papa !')
        ]
      },
      situations: [
        S("Tu as donné mille francs pour un pain de deux cents. Le vendeur oublie ta monnaie.", ['Mpingajaku makuta anyi.', 'Mpeshaku nsakidilu.', 'Puekesha kakese.'], 0, 'mpingajaku, rends-moi s’il te plaît. Il ne s’agit ni du supplément ni du prix.', true),
        S("Ta mère demande combien il te reste après tes achats. Il reste trois cents francs.", ['Nkama isatu idi ishala.', 'Ndi ne makuta nkama itanu.', 'Falanga cinunu.'], 0, 'idi ishala, ils restent : nkama isatu, trois cents.', true),
        S("Ton oncle demande qui est l'aînée de la famille. C'est Mbombo.", ['Muana wa kumpala udi Mbombo.', 'Muana wa ndekelu udi Mbombo.', 'Mbombo udi mukese.'], 0, 'wa kumpala, le premier : l’aîné. Wa ndekelu, ce serait le petit dernier.'),
        S("Il est tard et tu attends à l'arrêt. Un passant te prévient que le dernier bus est passé.", ['Bisi wa ndekelu wakapita.', 'Bisi wa kumpala wakapita.', 'Bisi wakafika !'], 0, 'wa ndekelu, le dernier : il n’y en aura plus ce soir.')
      ]
    },
    {
      id: 'u19-l4', titre: 'Pas assez de monnaie', type: 'dialogue',
      lex: [
        L('kupanga', 'kupanga', 'manquer', 'verbe', { af: ['ne pas suffire'], ex: ['Makuta adi apanga.', "L'argent manque."], av: true })
      ],
      dialogue: {
        contexte: "Mardi, sept heures du matin, au kiosque de Mamu Ngoyi. Mbombo tient la caisse avant de partir à l'école. Le premier client du jour, c'est… Tatu Mutanda, son maître.",
        personnes: { A: 'Mbombo', B: 'Tatu Mutanda' },
        repliques: [
          R('B', 'Moyo, Mbombo ! Ndi musue mampa asatu ne nsukadi.', 'Bonjour, Mbombo ! Je voudrais trois pains et du sucre.'),
          R('A', 'Moyo, tatu ! Mampa asatu : nkama isambombo.', 'Bonjour, monsieur ! Trois pains : six cents francs.'),
          R('B', 'Ne nsukadi ?', 'Et le sucre ?'),
          R('A', 'Nsukadi, nkama inayi. Bionso : cinunu.', 'Le sucre, quatre cents. En tout : mille francs.'),
          R('B', 'Angataku binunu bibidi.', 'Tiens, deux mille.'),
          R('A', 'Kadi makuta a kupingaja adi apanga, tatu.', "Mais je n'ai pas assez de monnaie à rendre, monsieur.", true),
          R('B', 'Kakuena bualu. Pingajaku binunu bibidi, angata cinunu.', 'Pas de problème. Rends-moi les deux mille, et prends un billet de mille.', true),
          R('A', 'Bimpe, tatu. Mampa asatu ne nsukadi : cinunu.', 'D’accord, monsieur. Trois pains et le sucre : mille francs.'),
          R('B', 'Mbombo, udi ubala bimpe be !', 'Mbombo, tu calcules très bien !'),
          R('A', 'Tuasakidila, tatu ! Mulongeshi wanyi udi muimpe.', 'Merci, monsieur ! J’ai un bon maître.')
        ]
      },
      exercices: [
        C('Que veut acheter Tatu Mutanda ?', ['Trois pains et du sucre', 'Deux pains et du lait', 'Du sucre seulement'], 0, '« Ndi musue mampa asatu ne nsukadi. »'),
        C('Combien coûtent les trois pains ?', ['Six cents francs', 'Trois cents francs', 'Mille francs'], 0, '« Mampa asatu : nkama isambombo » : six centaines.'),
        C('Quel est le problème quand il paie avec deux mille francs ?', ["Mbombo n'a pas assez de monnaie", 'Il ne reste plus de pain', 'Le sucre a augmenté'], 0, '« Makuta a kupingaja adi apanga » : l’argent à rendre manque.'),
        C('Combien paie-t-il finalement ?', ['Mille francs', 'Deux mille francs', 'Six cents francs'], 0, '« Mampa asatu ne nsukadi : cinunu » : six cents plus quatre cents, mille.')
      ],
      scene: {
        decor: 'rue', moment: 'matin', paysage: 'terre-rouge',
        personnages: [
          mutanda('parle', 'droite', 'Angataku binunu bibidi.', 'costume', 'argent'),
          mbombo('ecoute', 'gauche', 'Bionso : cinunu.', 'uniforme')
        ],
        objets: ['boutique', 'pain', 'sucre'],
        recit: "Sept heures du matin. Le kiosque vient d'ouvrir et la caisse est presque vide. Mbombo, déjà en uniforme, voit arriver son maître, en costume, un gros billet à la main."
      },
      situations: [
        S("Un client te tend un gros billet, mais ta caisse est presque vide. Tu lui dis que tu n'as pas assez de monnaie.", ['Makuta a kupingaja adi apanga.', 'Mpingajaku makuta anyi.', 'Nkama isatu idi ishala.'], 0, 'adi apanga, ils manquent : l’argent à rendre ne suffit pas.', true),
        S("Une cliente prend trois pains et du sucre. Tu lui annonces le total : mille francs.", ['Bionso : cinunu.', 'Bionso : nkama itanu.', 'Mampa asatu : nkama isambombo.'], 0, 'bionso, le tout : cinunu, mille.'),
        S("Ton maître te félicite parce que tu calcules vite. Tu le remercies.", ['Tuasakidila, tatu !', 'Kakuena bualu.', 'Shala bimpe, tatu !'], 0, 'tuasakidila, merci. Shala bimpe, ce serait lui dire au revoir.')
      ]
    }
  ]
};
