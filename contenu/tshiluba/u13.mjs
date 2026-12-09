// Unité 13 (niveau 2) : Les animaux. Le feuilleton : Muamba passe ses vacances
// chez son grand-père, Kaku Nkongolo, dans un village près de Mwene-Ditu. Les
// bêtes de la cour, les histoires du soir, le compte des bêtes au retour du
// pâturage, puis un serpent près des poules.
import { P, L, C, T, R, X, Pe, E, S, M } from './h.mjs';

const texte = (t) => ({ type: 'texte', texte: t });
const astuce = (t) => ({ type: 'astuce', texte: t });
const tableau = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exemples = (...ex) => ({ type: 'exemples', exemples: ex });

export const images = {
  mbua: 'chien', kambishi: 'chat', ngulube: 'cochon', ngombe: 'vache', diyi: 'oeuf',
  nyunyi: 'oiseau', nyoka: 'serpent', nkima: 'singe', ngandu: 'crocodile', kamue: 'moustique'
};

export const fiches = [
  {
    id: 'g-animaux',
    titre: 'Un chien, des chiens : le pluriel des noms d’animaux',
    resume: "La plupart des noms d'animaux sont dans la famille en n- : ils ne changent pas au pluriel, et c'est l'accord qui dit s'il y en a un ou plusieurs.",
    blocs: [
      texte("Mbua, le chien ; ngombe, la vache ; nyoka, le serpent ; nyunyi, l'oiseau ; nzolo, la poule ; mbuji, la chèvre. Presque tous les noms d'animaux commencent par n- ou m- et appartiennent à la même famille, celle de nzubu. Leur secret : ils ne bougent pas au pluriel. Un chien, mbua ; dix chiens, mbua. Comment savoir alors ? Écoute le mot qui suit : le verbe, le possessif ou le nombre changent, eux."),
      tableau(['Singulier', 'Pluriel', 'Il est…', 'Ils sont…'], [
        ['mbua (chien)', 'mbua', 'mbua udi…', 'mbua idi…'],
        ['ngombe (vache)', 'ngombe', 'ngombe udi…', 'ngombe idi…'],
        ['mukoko (mouton)', 'mikoko', 'mukoko udi…', 'mikoko idi…'],
        ['cimuna (bête)', 'bimuna', 'cimuna cidi…', 'bimuna bidi…'],
        ['diyi (œuf)', 'mayi', 'diyi didi…', 'mayi adi…'],
        ['kamue (moustique)', 'tumue', 'kamue kadi…', 'tumue tudi…']
      ]),
      texte("Même chose avec le possessif et les nombres : mbua wanyi, mon chien, mais mbua yanyi, mes chiens ; mbua umue, un chien, mais mbua ibidi, deux chiens. Les autres animaux suivent la famille de leur début : mukoko, mikoko (comme mukanda, mikanda) ; cimuna, bimuna (comme cisalu, bisalu)."),
      tableau(['un', 'deux', 'trois'], [
        ['mbua umue', 'mbua ibidi', 'mbua isatu'],
        ['mukoko umue', 'mikoko ibidi', 'mikoko isatu'],
        ['cimuna cimue', 'bimuna bibidi', 'bimuna bisatu'],
        ['diyi dimue', 'mayi abidi', 'mayi asatu']
      ]),
      exemples(
        X('Mbua wanyi udi mu nzubu.', 'Mon chien est dans la maison.'),
        X('Mbua yanyi idi mu nzubu.', 'Mes chiens sont dans la maison.'),
        X('Kaku udi ne ngombe isatu.', 'Grand-père a trois vaches.'),
        X('Kambua udi mukese be.', 'Le petit chien est tout petit.', true)
      ),
      astuce("Pour parler d'un petit animal, on remplace souvent le début du nom par ka- (et tu- au pluriel) : mbua, le chien, devient kambua, le chiot ; nyunyi devient kanyunyi, l'oisillon. C'est ce même ka- qu'on trouve dans kamue, le moustique. Et attention à mayi : c'est le pluriel de diyi, les œufs, mais c'est aussi l'eau. Mayi abidi, ce sont deux œufs ; on ne compte pas l'eau !")
    ]
  }
];

const muamba = (pose, regard, bulle = null, tient = null) => Pe('Muamba', 'ado', 'm', 'tshirt', 'cannelle', 'courts', pose, regard, tient, bulle);
const kaku = (pose, regard, bulle = null, tient = null) => Pe('Kaku Nkongolo', 'aine', 'm', 'chemise', 'ebene', 'gris', pose, regard, tient, bulle);
const tshiamala = (pose, regard, bulle = null) => Pe('Tshiamala', 'enfant', 'f', 'robe', 'cacao', 'nattes', pose, regard, null, bulle);

export const unite = {
  id: 'u13',
  titre: 'Les animaux',
  objectif: "Nommer les animaux de la cour et de la brousse, les insectes et les oiseaux, et dire s'il y en a un ou plusieurs.",
  grammaire: ['g-animaux'],
  culture: {
    titre: 'Des animaux dans les noms des gens et des villes',
    texte:
      "Au Kasaï, les animaux ne sont pas seulement dans la cour : ils sont aussi dans les noms. Ngandu, le crocodile, et Nkashama, le léopard, sont des noms de personnes très répandus ; tu as sûrement un camarade qui s'appelle ainsi. Le nom même de Mbuji-Mayi, la ville du diamant, est celui de la rivière qui la traverse, et il se lit avec deux mots que tu connais : mbuji, la chèvre, et mayi, l'eau.\n\nDans les villages autour de Mwene-Ditu ou de Kabinda, presque chaque parcelle a ses poules et ses chèvres. Elles ne sont pas là pour faire joli : une chèvre, c'est une petite épargne sur quatre pattes, qu'on vend pour payer l'école ou qu'on offre quand une famille reçoit pour une grande occasion."
  },
  lecons: [
    {
      id: 'u13-l1', titre: 'Dans la cour de grand-père', type: 'vocabulaire',
      lex: [
        L('mbua', 'mbua', 'chien', 'nom', { pl: 'mbua', cl: '9/10 (n-/n-)', ex: ['Mbua wanyi udi mu nzubu.', 'Mon chien est dans la maison.'] }),
        L('kambishi', 'kambishi', 'chat', 'nom', { pl: 'tumbishi', cl: '12/13 (ka-/tu-)', ex: ['Kambishi udi ulala pa nkuasa.', 'Le chat dort sur la chaise.'], note: 'On entend aussi mpushi, emprunté à l’anglais « pussy ».', av: true }),
        L('ngulube', 'ngulube', 'cochon', 'nom', { af: ['porc'], pl: 'ngulube', cl: '9/10 (n-/n-)', ex: ['Ngulube udi udia.', 'Le cochon mange.'] }),
        L('ngombe', 'ngombe', 'vache', 'nom', { af: ['bœuf'], pl: 'ngombe', cl: '9/10 (n-/n-)' }),
        L('mukoko', 'mukoko', 'mouton', 'nom', { af: ['brebis'], pl: 'mikoko', cl: '3/4 (mu-/mi-)' }),
        L('diyi', 'diyi', 'œuf', 'nom', { pl: 'mayi', cl: '5/6 (di-/ma-)', ex: ['Ndi musue mayi abidi.', 'Je veux deux œufs.'], note: "Au pluriel, mayi : le même mot que l'eau ! Mayi abidi, deux œufs." }),
        L('cimuna', 'cimuna', 'bête (domestique)', 'nom', { af: ['animal de la maison', 'bétail'], pl: 'bimuna', cl: '7/8 (ci-/bi-)', note: 'Les animaux qu’on élève : chèvres, moutons, vaches, porcs.' }),
        L('kulama', 'kulama', "s'occuper de", 'verbe', { af: ['garder', 'élever (des bêtes)', 'surveiller'], ex: ['Kaku udi ulama bimuna.', "Grand-père s'occupe des bêtes."] }),
        L('kudisha', 'kudisha', 'nourrir', 'verbe', { af: ['donner à manger'], ex: ['Ndi ndisha nzolo.', 'Je nourris les poules.'], note: 'Mot à mot « faire manger », de kudia.' })
      ],
      phrases: [
        P('Kaku udi ne mbua munene.', 'Grand-père a un gros chien.'),
        P('Kaku udi ne ngombe isatu.', 'Grand-père a trois vaches.'),
        P('Ngulube udi udia.', 'Le cochon mange.'),
        P('Ndi ndisha nzolo.', 'Je nourris les poules.'),
        P('Mikoko idi mu budimi.', 'Les moutons sont dans le champ.'),
        P('Ndi musue mayi abidi.', 'Je veux deux œufs.'),
        P('Kambishi udi ulala pa nkuasa.', 'Le chat dort sur la chaise.'),
        P('Kaku udi ulama bimuna.', "Grand-père s'occupe des bêtes."),
        P('Diyi dimue didi panshi.', 'Un œuf est par terre.')
      ],
      scene: {
        decor: 'parcelle', moment: 'matin', paysage: 'savane',
        personnages: [
          kaku('assis', 'droite', 'Muamba, udi wenza cinyi ?'),
          muamba('porte', 'gauche', 'Ndi ndisha nzolo, kaku.', 'mais')
        ],
        objets: ['poule', 'chien', 'chevre'],
        recit: "Sept heures du matin, dans la parcelle de Kaku Nkongolo, au village, à quelques kilomètres de Mwene-Ditu. Muamba, quatorze ans, passe ses vacances chez son grand-père. Il jette des grains de maïs aux poules ; le chien dort à l'ombre et les chèvres tirent sur leur corde.",
        echange: [
          E('Kaku Nkongolo', 'Muamba, udi wenza cinyi ?', "Muamba, qu'est-ce que tu fais ?"),
          E('Muamba', 'Ndi ndisha nzolo, kaku.', 'Je nourris les poules, grand-père.'),
          E('Kaku Nkongolo', 'Bimpe be, muananyi !', "C'est très bien, mon enfant !")
        ]
      },
      situations: [
        S("Ton grand-père te demande ce que tu fais au milieu des poules avec un seau de grains.", ['Ndi ndisha nzolo.', 'Ndi ndia nzolo.', 'Ndi nkeba nzolo.'], 0, "ndisha, je nourris (« je fais manger »). Ndi ndia nzolo voudrait dire que tu manges du poulet !"),
        S("Le voisin demande combien de vaches a ton grand-père. Il en a trois.", ['Kaku udi ne ngombe isatu.', 'Kaku udi ne ngombe umue.', 'Kaku udi ne mbuji isatu.'], 0, 'ngombe, les vaches ; isatu, trois. Mbuji, ce sont des chèvres.'),
        S("Ta tante cherche le chat partout. Il dort sur la chaise.", ['Kambishi udi ulala pa nkuasa.', 'Mbua wanyi udi mu nzubu.', 'Ngulube udi udia.'], 0, 'kambishi, le chat ; udi ulala, il dort ; pa nkuasa, sur la chaise.'),
        S("Ta mère te demande ce que tu veux pour le petit déjeuner. Tu veux deux œufs.", ['Ndi musue mayi abidi.', 'Ndi musue mayi.', 'Ndi musue nzolo.'], 0, "mayi abidi, deux œufs. Mayi tout seul, on comprendrait que tu as soif !")
      ],
      plusLoin: [
        M('citila', 'coq', true),
        M('mpumbu', 'bouc', true),
        M('mpatu', 'canard', true),
        M('lusengu', 'corne'),
        M('mulami', 'gardien de bêtes, berger')
      ]
    },
    {
      id: 'u13-l2', titre: 'Les bêtes de la brousse', type: 'vocabulaire',
      lex: [
        L('nyama', 'nyama', 'animal (sauvage)', 'nom', { af: ['bête'], pl: 'nyama', cl: '9/10 (n-/n-)', note: 'Pour la viande qu’on mange, on dit munyinyi.' }),
        L('nyunyi', 'nyunyi', 'oiseau', 'nom', { pl: 'nyunyi', cl: '9/10 (n-/n-)' }),
        L('nyoka', 'nyoka', 'serpent', 'nom', { pl: 'nyoka', cl: '9/10 (n-/n-)' }),
        L('nkima', 'nkima', 'singe', 'nom', { pl: 'nkima', cl: '9/10 (n-/n-)', ex: ['Nkima udi udia cibote.', 'Le singe mange une banane.'] }),
        L('ngandu', 'ngandu', 'crocodile', 'nom', { pl: 'ngandu', cl: '9/10 (n-/n-)', note: 'C’est aussi un nom de personne très répandu au Kasaï.' }),
        L('ntambue', 'ntambue', 'lion', 'nom', { pl: 'ntambue', cl: '9/10 (n-/n-)' }),
        L('nzovu', 'nzovu', 'éléphant', 'nom', { pl: 'nzovu', cl: '9/10 (n-/n-)' }),
        L('nkuvu', 'nkuvu', 'tortue', 'nom', { pl: 'nkuvu', cl: '9/10 (n-/n-)' }),
        L('kusuma', 'kusuma', 'mordre', 'verbe', { af: ['piquer'], ex: ['Nyoka udi usuma.', 'Le serpent mord.'] })
      ],
      phrases: [
        P('Ntambue udi nyama munene.', 'Le lion est un grand animal.'),
        P('Nzovu udi munene be.', "L'éléphant est très gros."),
        P('Kudi nyunyi ya bungi.', "Il y a beaucoup d'oiseaux."),
        P('Nyoka udi usuma.', 'Le serpent mord.'),
        P('Nkima udi udia cibote.', 'Le singe mange une banane.'),
        P('Ngandu udi mu musulu.', 'Le crocodile est dans la rivière.'),
        P('Ciena mmona nkuvu to.', 'Je ne vois pas la tortue.'),
        P('Tuakamona nkima ne nyunyi.', 'Nous avons vu des singes et des oiseaux.'),
        P('Nyunyi udi mukese, nzovu udi munene.', "L'oiseau est petit, l'éléphant est grand.")
      ],
      scene: {
        decor: 'parcelle', moment: 'soir', paysage: 'savane',
        personnages: [
          tshiamala('assis', 'droite', 'Nyoka udi usuma anyi ?'),
          kaku('parle', 'gauche', 'Eyo, nyoka udi usuma.'),
          muamba('ecoute', 'gauche')
        ],
        objets: ['lampe', 'feu'],
        recit: "Le soir, autour du feu, devant la maison de Kaku Nkongolo. Les enfants du voisinage sont venus écouter le grand-père parler des bêtes de la brousse. La petite Tshiamala, six ans, n'aime pas du tout les serpents.",
        echange: [
          E('Tshiamala', 'Nyoka udi usuma anyi ?', 'Le serpent, il mord ?'),
          E('Kaku Nkongolo', 'Eyo, nyoka udi usuma.', 'Oui, le serpent mord.'),
          E('Muamba', 'Kucinyi, Tshiamala !', "N'aie pas peur, Tshiamala !")
        ]
      },
      situations: [
        S("Ta petite cousine regarde l'image d'un éléphant et demande si c'est un petit animal.", ['Nzovu udi munene be.', 'Nzovu udi mukese.', 'Nyunyi udi mukese.'], 0, "munene be, très gros. Mukese, c'est petit : pas vraiment l'éléphant !"),
        S("Au bord de la rivière, ton ami veut se baigner. Tu as vu un crocodile dans l'eau.", ['Ngandu udi mu musulu.', 'Nkima udi udia cibote.', 'Kudi nyunyi ya bungi.'], 0, "ngandu, le crocodile, mu musulu, dans la rivière. Les singes et les oiseaux ne l'empêcheront pas de nager."),
        S("Ton petit frère veut attraper un serpent dans l'herbe. Tu le préviens.", ['Nyoka udi usuma !', 'Nyoka udi mukese.', 'Ciena mmona nkuvu to.'], 0, "udi usuma, il mord. Dire qu'il est petit l'encouragerait !"),
        S("Le maître demande ce que la classe a vu pendant la sortie en brousse.", ['Tuakamona nkima ne nyunyi.', 'Tudi tuya ku kalasa.', 'Nkima udi udia cibote.'], 0, "tuakamona, nous avons vu : c'est un récit, donc le passé.")
      ],
      plusLoin: [
        M('nkashama', 'léopard'),
        M('nguvu', 'hippopotame'),
        M('nkusu', 'perroquet'),
        M('lunyuki', 'abeille'),
        M('buci', 'miel'),
        M('mbowo', 'buffle', true)
      ]
    },
    {
      id: 'u13-l3', titre: 'Un chien, des chiens', type: 'grammaire', fiche: 'g-animaux',
      lex: [
        L('mpuku', 'mpuku', 'rat', 'nom', { af: ['souris'], pl: 'mpuku', cl: '9/10 (n-/n-)', ex: ['Mpuku udi mu cikuku.', 'Il y a un rat dans la cuisine.'] }),
        L('kamue', 'kamue', 'moustique', 'nom', { pl: 'tumue', cl: '12/13 (ka-/tu-)', ex: ['Tumue tudi mu nzubu.', 'Les moustiques sont dans la maison.'], av: true }),
        L('cishi', 'cishi', 'insecte', 'nom', { af: ['bestiole', 'ver'], pl: 'bishi', cl: '7/8 (ci-/bi-)', av: true }),
        L('mukila', 'mukila', 'queue', 'nom', { pl: 'mikila', cl: '3/4 (mu-/mi-)', ex: ['Mbua udi ne mukila mule.', 'Le chien a une longue queue.'] })
      ],
      phrases: [
        P('Kaku udi ne mbua ibidi.', 'Grand-père a deux chiens.'),
        P('Ngombe idi mu budimi.', 'Les vaches sont dans le champ.'),
        P('Mikoko yanyi idi minene.', 'Mes moutons sont gros.'),
        P('Mayi asatu adi pa mesa.', 'Trois œufs sont sur la table.', { vf: ['Il y a trois œufs sur la table.'] }),
        P('Mpuku udi mu cikuku.', 'Il y a un rat dans la cuisine.', { vf: ['Le rat est dans la cuisine.'] }),
        P('Tumue tudi mu nzubu.', 'Les moustiques sont dans la maison.'),
        P('Mbua udi ne mukila mule.', 'Le chien a une longue queue.'),
        P('Bishi bidi bikese.', 'Les insectes sont petits.')
      ],
      exercices: [
        T('Mbua yanyi ___ mu nzubu.', 'Mes chiens sont dans la maison.', ['idi', 'udi', 'badi'], 0, "Au pluriel, mbua ne change pas : c'est le verbe qui le dit. Idi, ils sont, pour les noms en n- au pluriel."),
        T('Mbua ___ udi mu nzubu.', 'Mon chien est dans la maison.', ['wanyi', 'yanyi', 'bianyi'], 0, 'Un seul chien : wanyi, comme nzubu wanyi. Yanyi serait pour plusieurs chiens.'),
        T('Kaku udi ne ngombe ___.', 'Grand-père a deux vaches.', ['ibidi', 'babidi', 'bibidi'], 0, 'Les noms en n- prennent i- au pluriel : ngombe ibidi, comme nzubu ibidi.'),
        C('Comment dit-on « trois moutons » ?', ['mikoko isatu', 'mukoko isatu', 'mikoko basatu'], 0, 'mukoko fait son pluriel en mi- : mikoko, et le nombre prend i- : isatu.'),
        T('Mayi ___ pa mesa.', 'Les œufs sont sur la table.', ['adi', 'didi', 'idi'], 0, 'mayi, pluriel de diyi, est en ma- : adi.'),
        T('Bimuna ___ bidi bimpe.', 'Mes bêtes vont bien.', ['bianyi', 'cianyi', 'wanyi'], 0, 'bimuna est en bi- : le possessif prend bi-, bianyi.'),
        C("Pourquoi « mayi » peut-il te tromper ?", ["C'est le pluriel de diyi (les œufs), et aussi le mot pour l'eau", 'Il veut dire « chien »', 'Il ne se dit qu’au singulier'], 0, 'Mayi, ce sont des œufs ou de l’eau. La mélodie et la phrase tranchent : mayi abidi, deux œufs.'),
        C('« Tumue tudi mu nzubu » veut dire…', ['Les moustiques sont dans la maison', 'Nous sommes dans la maison', 'Les moustiques sont dehors'], 0, "tumue (pluriel de kamue) est en tu- : son verbe est tudi, la même forme que « nous sommes ». Le nom devant te dit de qui on parle.")
      ],
      scene: {
        decor: 'parcelle', moment: 'soir', paysage: 'savane',
        personnages: [
          kaku('parle', 'droite', 'Kudi ngombe bungi kayi ?'),
          muamba('montre', 'gauche', 'Ngombe isatu ne mikoko itanu.')
        ],
        objets: ['vache', 'chien'],
        recit: "Six heures du soir. Les bêtes rentrent du pâturage dans un nuage de poussière rouge. Kaku Nkongolo, appuyé sur son bâton, demande à Muamba de les compter avant de fermer l'enclos.",
        echange: [
          E('Kaku Nkongolo', 'Kudi ngombe bungi kayi ?', 'Il y a combien de vaches ?'),
          E('Muamba', 'Ngombe isatu ne mikoko itanu.', 'Trois vaches et cinq moutons.'),
          E('Kaku Nkongolo', 'Bimpe. Mbua yanyi idi kuepi ?', 'Bien. Et mes chiens, où sont-ils ?')
        ]
      },
      situations: [
        S("Ton grand-père demande combien de chiens il a. Il en a deux.", ['Udi ne mbua ibidi.', 'Udi ne mbua babidi.', 'Udi ne mbua umue.'], 0, 'mbua est en n- : deux se dit ibidi. Babidi, c’est pour les personnes (bantu babidi).'),
        S("Tu ne vois plus tes deux chiens. Tu demandes où ils sont.", ['Mbua yanyi idi kuepi ?', 'Mbua wanyi udi kuepi ?', 'Ngombe idi kuepi ?'], 0, 'Deux chiens : mbua yanyi idi… Wanyi et udi, ce serait pour un seul chien.'),
        S("La nuit, tu entends bourdonner autour de ta tête. Tu préviens ton frère.", ['Tumue tudi mu nzubu.', 'Tudi mu nzubu.', 'Mpuku udi mu cikuku.'], 0, 'tumue tudi…, les moustiques sont… Sans tumue, « tudi mu nzubu » veut juste dire « nous sommes dans la maison ».'),
        S("Ta mère demande combien d'œufs il reste. Il y en a trois sur la table.", ['Mayi asatu adi pa mesa.', 'Mayi isatu adi pa mesa.', 'Diyi dimue didi pa mesa.'], 0, 'mayi est en ma- : trois se dit asatu. Isatu, c’est pour les noms en n- ou en mi-.')
      ]
    },
    {
      id: 'u13-l4', titre: 'Un serpent près des poules !', type: 'dialogue',
      lex: [
        L('kushipa', 'kushipa', 'tuer', 'verbe', { ex: ['Netushipe nyoka anyi ?', 'On tue le serpent ?'] }),
        L('kubuluka', 'kubuluka', 'aboyer', 'verbe', { ex: ['Mbua idi ibuluka.', 'Les chiens aboient.'], av: true })
      ],
      dialogue: {
        contexte: "Midi, chez Kaku Nkongolo. Les chiens se mettent à aboyer du côté des poules. Muamba court voir, puis appelle son grand-père, qui se repose dans la maison.",
        personnes: { A: 'Muamba', B: 'Kaku Nkongolo' },
        repliques: [
          R('A', 'Kaku ! Mbua idi ibuluka be !', 'Grand-père ! Les chiens aboient très fort !', true),
          R('B', 'Bualu kayi, Muamba ?', "Qu'est-ce qui se passe, Muamba ?"),
          R('A', 'Nyoka udi pabuipi ne nzolo ! Udi mule, mufike.', 'Il y a un serpent près des poules ! Il est long et noir.'),
          R('B', 'Kuyi pabuipi to ! Nyoka udi usuma.', "Ne t'approche pas ! Le serpent mord.", true),
          R('A', 'Netushipe nyoka anyi ?', 'On tue le serpent ?'),
          R('B', 'To, muananyi. Indila kuno ne Tshiamala.', 'Non, mon enfant. Attends ici avec Tshiamala.'),
          R('A', 'Kaku, nyoka udi kuepi ?', 'Grand-père, où est le serpent ?'),
          R('B', 'Wakaya kule. Kakuena bualu to.', "Il est parti loin. Il n'y a plus de problème."),
          R('A', 'Nzolo yonso idi bimpe anyi ?', 'Toutes les poules vont bien ?'),
          R('B', 'Eyo. Mbua yanyi idi mimpe be !', 'Oui. Mes chiens sont vraiment bons !', true)
        ]
      },
      exercices: [
        C('Pourquoi Muamba appelle-t-il son grand-père ?', ['Les chiens aboient : il y a un serpent près des poules', "Une vache s'est perdue", 'Il a faim'], 0, '« Mbua idi ibuluka… Nyoka udi pabuipi ne nzolo » : les chiens aboient, un serpent est près des poules.'),
        C('Comment est le serpent ?', ['Long et noir', 'Petit et rouge', 'Gros et blanc'], 0, '« Udi mule, mufike » : mule, long ; mufike, noir.'),
        C('Que répond le grand-père quand Muamba veut tuer le serpent ?', ['Non, attends ici avec Tshiamala', 'Oui, vas-y vite', 'Appelle la police'], 0, '« To, muananyi. Indila kuno ne Tshiamala. »'),
        C("Comment l'histoire se termine-t-elle ?", ['Le serpent est parti loin et les poules vont bien', 'Le chien a été mordu', 'Le serpent est entré dans la maison'], 0, '« Wakaya kule » : il est parti loin. « Nzolo yonso idi bimpe » : toutes les poules vont bien.')
      ],
      scene: {
        decor: 'parcelle', moment: 'midi', paysage: 'savane',
        personnages: [
          muamba('montre', 'droite', 'Nyoka udi pabuipi ne nzolo !'),
          kaku('parle', 'gauche', 'Kuyi pabuipi to !'),
          tshiamala('ecoute', 'gauche')
        ],
        objets: ['serpent', 'poule', 'chien'],
        recit: "Midi, le soleil tape sur la cour. Derrière le poulailler, les deux chiens aboient sans arrêt et les poules s'éparpillent. Muamba montre du doigt quelque chose de long et noir dans l'herbe."
      },
      situations: [
        S("Un serpent traverse la cour où joue ton petit frère. Tu lui cries de ne pas s'approcher.", ['Kuyi pabuipi to !', 'Netushipe nyoka anyi ?', 'Kakuena bualu to.'], 0, "kuyi… to, ne va pas : c'est un ordre au négatif. Pabuipi, près.", true),
        S("Ton grand-père, de la maison, demande pourquoi les chiens font tant de bruit.", ['Nyoka udi pabuipi ne nzolo.', 'Mbua yanyi idi mimpe.', 'Nzolo yonso idi bimpe.'], 0, "Il demande la cause du bruit : le serpent près des poules."),
        S("Après l'alerte, ta grand-mère demande où est passé le serpent. Il est parti loin.", ['Wakaya kule.', 'Udi pabuipi.', 'Udi mu nzubu.'], 0, 'wakaya kule, il est parti loin. Les deux autres réponses lui feraient très peur !')
      ]
    }
  ]
};
