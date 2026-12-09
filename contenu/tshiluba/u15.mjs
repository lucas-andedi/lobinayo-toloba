// Unité 15 (niveau 2) : Fruits et produits des champs. Le feuilleton : Mujinga
// et ses parents, Mamu Bitota et Tatu Kayembe, à Kananga. L'étal de fruits au
// marché, la récolte du maïs, le champ de papa, puis la vente du maïs à Tatu
// Kalonji, un commerçant.
import { P, L, C, T, R, X, Pe, E, S, M } from './h.mjs';

const texte = (t) => ({ type: 'texte', texte: t });
const astuce = (t) => ({ type: 'astuce', texte: t });
const tableau = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exemples = (...ex) => ({ type: 'exemples', exemples: ex });

export const images = { mangu: 'mangue', divoka: 'avocat', dikonde: 'banane-plantain', matamata: 'tomate', nsapola: 'oignon', matala: 'mais', mudimi: 'cultivateur' };

export const fiches = [
  {
    id: 'g-de',
    titre: 'Le petit mot « de » : wa, ba, cia, dia…',
    resume: "Pour dire « le champ de papa », le ciluba relie les deux noms par un petit mot qui prend la marque du PREMIER nom : budimi bua tatu, bana ba Kayembe.",
    blocs: [
      texte("En français, « de » ne change jamais : le champ de papa, les enfants de Kayembe. En ciluba, ce petit mot s'habille aux couleurs du premier nom. Il commence par la marque de sa famille et finit par -a : muana wa Kayembe, l'enfant de Kayembe ; bana ba Kayembe, ses enfants ; cilamba cia mamu, le pagne de maman ; budimi bua tatu, le champ de papa. C'est exactement le début du possessif que tu connais déjà : wa-nyi, ba-nyi, cia-nyi."),
      tableau(['Premier nom', '« de »', 'Exemple', 'Traduction'], [
        ['muntu / bantu', 'wa / ba', 'muana wa Kayembe / bana ba Kayembe', "l'enfant de Kayembe / les enfants de Kayembe"],
        ['muci / mici', 'wa / ya', 'muci wa mangu / mici ya mangu', 'le manguier / les manguiers'],
        ['dimuma / mamuma', 'dia / a', 'dimuma dia muci / mamuma a muci', "le fruit de l'arbre / les fruits de l'arbre"],
        ['cilamba / bilamba', 'cia / bia', 'cilamba cia mamu / bilamba bia mamu', 'le pagne de maman / les habits de maman'],
        ['nzubu / nzubu', 'wa / ya', 'nzubu wa kaku / nzubu ya kaku', 'la maison de grand-mère / les maisons de grand-mère'],
        ['budimi / madimi', 'bua / a', 'budimi bua tatu / madimi a tatu', 'le champ de papa / les champs de papa']
      ]),
      texte("Le même petit mot dit aussi de quoi une chose est faite, ou à quoi elle sert : dilonga dia matala, une assiette de maïs ; mayi a mashika, de l'eau froide. Et tu l'as déjà rencontré plusieurs fois sans le remarquer : disama dia luya, « la maladie de la chaleur », la fièvre ; cilamba cia kale, « un pagne d'autrefois », un vieux pagne ; ku dia balume, « du côté des hommes », à droite."),
      exemples(
        X('Budimi bua tatu budi bunene.', 'Le champ de papa est grand.'),
        X('Mamuma a muci wa mangu adi mimpe.', 'Les fruits du manguier sont bons.'),
        X('Dilonga dimue dia matala.', 'Une assiette de maïs.'),
        X('Bana ba Kayembe badi mu kalasa.', 'Les enfants de Kayembe sont en classe.')
      ),
      astuce("Pour trouver la bonne forme, regarde toujours le PREMIER nom, jamais le second. Bana ba Kayembe : c'est bana (en ba-) qui commande, pas Kayembe. Et muci wa mangu, « l'arbre de la mangue », c'est le manguier : en ciluba, on nomme l'arbre par son fruit.")
    ]
  }
];

const mujinga = (pose, regard, bulle = null, tenue = 'pagne', tient = null) => Pe('Mujinga', 'ado', 'f', tenue, 'cannelle', 'tresses', pose, regard, tient, bulle);
const bitota = (pose, regard, bulle = null, tient = null) => Pe('Mamu Bitota', 'adulte', 'f', 'pagne', 'brun', 'foulard', pose, regard, tient, bulle);
const kayembe = (pose, regard, bulle = null, tient = null) => Pe('Tatu Kayembe', 'adulte', 'm', 'chemise', 'ebene', 'casquette', pose, regard, tient, bulle);

export const unite = {
  id: 'u15',
  titre: 'Fruits et produits des champs',
  objectif: "Nommer les fruits et les légumes du marché, parler du champ, de la récolte et de la farine, et vendre sa récolte.",
  grammaire: ['g-de'],
  culture: {
    titre: 'Matala et ciomba : le bidia du Kasaï',
    texte:
      "Autour de Kananga, on cultive beaucoup de maïs, matala, à côté du manioc, ciomba. Les deux finissent souvent dans la même marmite : au Kasaï, le bidia se prépare volontiers avec un mélange de farine de maïs et de farine de manioc, alors qu'à Kinshasa le fufu est surtout fait de manioc. Le maïs séché est égrené, puis moulu en farine, bukula, au moulin du quartier ou, dans les villages, à la main.\n\nAu marché, la récolte se vend souvent à la mesure : une assiette, un seau, un sac. Et quand tu achètes une bonne quantité, la vendeuse ajoute une poignée : c'est le nsakidilu, que tu as appris avec les prix. Le refuser serait étrange, le réclamer est permis."
  },
  lecons: [
    {
      id: 'u15-l1', titre: "À l'étal de fruits", type: 'vocabulaire',
      lex: [
        L('mangu', 'mangu', 'mangue', 'nom', { pl: 'mangu', cl: '9/10 (n-/n-)', ex: ['Ndi musue mangu ibidi.', 'Je veux deux mangues.'], note: "On entend aussi mango. L'arbre se dit muci wa mangu, le manguier.", av: true }),
        L('divoka', 'divoka', 'avocat (fruit)', 'nom', { pl: 'mavoka', cl: '5/6 (di-/ma-)', ex: ['Mavoka adi mimpe be.', 'Les avocats sont très bons.'], av: true }),
        L('dimuma', 'dimuma', 'fruit', 'nom', { pl: 'mamuma', cl: '5/6 (di-/ma-)', note: 'On l’emploie surtout au pluriel : mamuma, les fruits.' }),
        L('dikonde', 'dikonde', 'banane plantain', 'nom', { pl: 'makonde', cl: '5/6 (di-/ma-)', note: 'La banane douce, celle qu’on mange crue, c’est cibote.' }),
        L('matamata', 'matamata', 'tomate', 'nom', { af: ['tomates'], cl: '6 (ma-)', note: 'Venu du portugais. La même forme sert pour une ou plusieurs tomates.', av: true }),
        L('nsapola', 'nsapola', 'oignon', 'nom', { pl: 'nsapola', cl: '9/10 (n-/n-)', av: true })
      ],
      phrases: [
        P('Ndi musue mangu ibidi.', 'Je veux deux mangues.'),
        P('Mavoka adi mimpe be.', 'Les avocats sont très bons.'),
        P('Mamu udi upana matamata.', 'Maman vend des tomates.'),
        P('Nsapola ne matamata.', 'Des oignons et des tomates.'),
        P('Makonde adi ne mushinga mukole.', 'Les plantains coûtent cher.', { av: true }),
        P('Ndi nsumba divoka dimue.', "J'achète un avocat."),
        P('Bana badi badia mangu.', 'Les enfants mangent des mangues.'),
        P('Makonde abidi ne mavoka asatu.', 'Deux plantains et trois avocats.'),
        P('Mamuma adi ku cisalu.', 'Les fruits sont au marché.')
      ],
      scene: {
        decor: 'marche', moment: 'matin', paysage: 'terre-rouge',
        personnages: [
          Pe('Mamu Ngoyi', 'adulte', 'f', 'robe', 'ebene', 'chignon', 'parle', 'droite', null, 'Ndi musue mangu ibidi.'),
          mujinga('debout', 'gauche', 'Angataku, mamu.', 'pagne', 'mangue'),
          bitota('assis', 'gauche')
        ],
        objets: ['mangue', 'avocat', 'tomate', 'banane-plantain'],
        recit: "Samedi, huit heures, au marché de Kananga. Mujinga aide sa mère, Mamu Bitota, à l'étal de fruits : des mangues en pyramide, des avocats, des tas de tomates et des régimes de plantains. Une cliente s'arrête.",
        echange: [
          E('Mamu Ngoyi', 'Ndi musue mangu ibidi.', 'Je voudrais deux mangues.'),
          E('Mujinga', 'Angataku, mamu.', 'Tenez, maman.'),
          E('Mamu Ngoyi', 'Mavoka adi mimpe be !', 'Les avocats ont l’air très bons !')
        ]
      },
      situations: [
        S("Tu veux acheter deux mangues pour toi et ton petit frère.", ['Ndi musue mangu ibidi.', 'Ndi musue mangu umue.', 'Mamu udi upana mangu.'], 0, 'ibidi, deux. Umue, une seule : ton frère serait déçu !'),
        S("Ta mère prépare la sauce et demande ce qu'il faut acheter. Il manque des oignons et des tomates.", ['Nsapola ne matamata.', 'Makonde ne mavoka.', 'Mamuma adi ku cisalu.'], 0, 'nsapola, les oignons ; matamata, les tomates : la base de la sauce.'),
        S("Le vendeur demande ce que tu prends. Tu prends un seul avocat.", ['Ndi nsumba divoka dimue.', 'Ndi nsumba mavoka asatu.', 'Bana badi badia mangu.'], 0, 'divoka dimue, un avocat. Mavoka asatu, ce serait trois.'),
        S("Ton cousin de passage demande où trouver des fruits en ville.", ['Mamuma adi ku cisalu.', 'Nsapola ne matamata.', 'Ndi musue mangu ibidi.'], 0, 'mamuma, les fruits ; ku cisalu, au marché.')
      ],
      plusLoin: [
        M('mamuma', 'les fruits'),
        M('dikaka', 'ananas', true),
        M('lulungu', 'piment', true),
        M('dioji', 'courge', true),
        M('kupia', 'mûrir, cuire (le même verbe que « brûler »)', true)
      ]
    },
    {
      id: 'u15-l2', titre: 'Le jour de la récolte', type: 'vocabulaire',
      lex: [
        L('matala', 'matala', 'maïs', 'nom', { cl: '6 (ma-)', ex: ['Matala adi mimpe.', 'Le maïs est beau.'], note: 'Un épi seul se dit ditala.' }),
        L('kukuna', 'kukuna', 'semer', 'verbe', { af: ['planter'], ex: ['Tudi tukuna matala.', 'Nous semons du maïs.'] }),
        L('kukuola', 'kukuola', 'récolter', 'verbe', { af: ['cueillir (le maïs)'], ex: ['Tudi tukuola matala.', 'Nous récoltons le maïs.'], av: true }),
        L('kumena', 'kumena', 'pousser', 'verbe', { af: ['germer'], ex: ['Matala adi amena.', 'Le maïs pousse.'], av: true }),
        L('bukula', 'bukula', 'farine', 'nom', { cl: '14 (bu-)', ex: ['Bukula budi butoke.', 'La farine est blanche.'] }),
        L('kupela', 'kupela', 'moudre', 'verbe', { af: ['écraser (le grain)'], ex: ['Mamu udi upela matala.', 'Maman moud le maïs.'], av: true }),
        L('mudimi', 'mudimi', 'cultivateur', 'nom', { af: ['cultivatrice', 'paysan'], pl: 'badimi', cl: '1/2 (mu-/ba-)', ex: ['Tatu udi mudimi.', 'Papa est cultivateur.'], note: 'De kudima, cultiver.' })
      ],
      phrases: [
        P('Tatu udi mudimi.', 'Papa est cultivateur.'),
        P('Tudi tukuna matala mu budimi.', 'Nous semons du maïs au champ.'),
        P('Matala adi amena.', 'Le maïs pousse.'),
        P('Tudi tukuola matala.', 'Nous récoltons le maïs.'),
        P('Mamu udi upela matala.', 'Maman moud le maïs.'),
        P('Bukula budi butoke.', 'La farine est blanche.'),
        P('Badimi badi mu budimi.', 'Les cultivateurs sont au champ.'),
        P('Tatu udi udima ciomba ne matala.', 'Papa cultive du manioc et du maïs.'),
        P('Ndi musue bukula.', 'Je veux de la farine.')
      ],
      scene: {
        decor: 'champ', moment: 'matin', paysage: 'savane',
        personnages: [
          kayembe('parle', 'droite', 'Lelu tudi tukuola matala.'),
          mujinga('porte', 'gauche', 'Matala adi mimpe be !', 'pagne', 'mais'),
          bitota('rit', 'gauche', 'Tatu udi mudimi muimpe !')
        ],
        objets: ['mais', 'manioc', 'bassine'],
        recit: "Un samedi matin, dans le champ de la famille, à la sortie de Kananga. Les épis ont séché sur pied : c'est le jour de la récolte. Tatu Kayembe casse les épis, Mujinga et sa mère remplissent les bassines.",
        echange: [
          E('Tatu Kayembe', 'Lelu tudi tukuola matala.', "Aujourd'hui, nous récoltons le maïs."),
          E('Mujinga', 'Matala adi mimpe be !', 'Le maïs est très beau !'),
          E('Mamu Bitota', 'Tatu udi mudimi muimpe !', 'Papa est un bon cultivateur !')
        ]
      },
      situations: [
        S("Un camarade demande le métier de ton père. Il cultive ses champs.", ['Tatu udi mudimi.', 'Tatu udi mulongeshi.', 'Tatu udi ngenda mushinga.'], 0, 'mudimi, le cultivateur. Mulongeshi, enseignant ; ngenda mushinga, commerçant.'),
        S("Ta grand-mère, au téléphone, demande ce que vous faites au champ aujourd'hui. Vous ramassez les épis.", ['Tudi tukuola matala.', 'Tudi tukuna matala.', 'Matala adi amena.'], 0, 'tukuola, nous récoltons. Tukuna, nous semons : ça, c’était au début de la saison.', true),
        S("Ta voisine demande ce que fait ta mère, penchée sur la pierre à moudre.", ['Mamu udi upela matala.', 'Mamu udi wowesha bilamba.', 'Mamu udi upana matamata.'], 0, 'upela, elle moud. Wowesha bilamba, elle laverait le linge.', true),
        S("Au marché, une cliente veut savoir si ta farine est bien blanche.", ['Bukula budi butoke.', 'Badimi badi mu budimi.', 'Matala adi amena.'], 0, 'butoke, blanche, accordé avec bukula (en bu-).')
      ],
      plusLoin: [
        M('ditala', 'un épi de maïs'),
        M('badimi', 'les cultivateurs'),
        M('mponda', 'millet', true),
        M('kudiunda', 'grandir, pousser'),
        M('mpelu', 'pierre à moudre', true)
      ]
    },
    {
      id: 'u15-l3', titre: 'Le champ de papa : le petit mot « de »', type: 'grammaire', fiche: 'g-de',
      lex: [
        L('mukuabu', 'mukuabu', 'autre', 'adjectif', { af: ['un autre'], ex: ['Bantu bakuabu badi ku cisalu.', "D'autres gens sont au marché."], note: "S'accorde comme un adjectif : muntu mukuabu, bantu bakuabu, cintu cikuabu." }),
        L('mubanji', 'mubanji', 'riche', 'nom', { af: ['personne riche'], pl: 'babanji', cl: '1/2 (mu-/ba-)', note: 'La richesse : bubanji.' }),
        L('mupele', 'mupele', 'pauvre', 'nom', { af: ['personne pauvre'], pl: 'bapele', cl: '1/2 (mu-/ba-)', av: true })
      ],
      phrases: [
        P('Budimi bua tatu budi bunene.', 'Le champ de papa est grand.'),
        P('Muana wa Kayembe udi mudimi.', 'Le fils de Kayembe est cultivateur.'),
        P('Mamuma a muci wa mangu adi mimpe.', 'Les fruits du manguier sont bons.'),
        P('Cilamba cia mamu cidi cikunze.', 'Le pagne de maman est rouge.'),
        P('Mudimi mukuabu udi mu budimi.', 'Un autre cultivateur est au champ.'),
        P('Mubanji udi ne madimi a bungi.', "Le riche a beaucoup de champs."),
        P('Bantu bakuabu badi bapele.', "D'autres gens sont pauvres.", { av: true })
      ],
      exercices: [
        T('Muana ___ Kayembe udi mu kalasa.', "L'enfant de Kayembe est en classe.", ['wa', 'ba', 'cia'], 0, 'muana, une personne au singulier : wa.'),
        T('Bana ___ Kayembe badi mu kalasa.', 'Les enfants de Kayembe sont en classe.', ['ba', 'wa', 'bia'], 0, 'bana est en ba- : ba. C’est le premier nom qui commande, pas Kayembe.'),
        T('Cilamba ___ mamu cidi cikunze.', 'Le pagne de maman est rouge.', ['cia', 'wa', 'dia'], 0, 'cilamba est en ci- : cia.'),
        T('Budimi ___ tatu budi bunene.', 'Le champ de papa est grand.', ['bua', 'wa', 'a'], 0, 'budimi est en bu- : bua.'),
        T('Mamuma ___ muci adi mimpe.', "Les fruits de l'arbre sont bons.", ['a', 'dia', 'ya'], 0, 'mamuma est en ma- : a. Au singulier, on dirait dimuma dia muci.'),
        C('Dans « disama dia luya », pourquoi dia ?', ['Parce que disama est en di-', 'Parce que luya est en lu-', "Parce que c'est un verbe"], 0, 'Le « de » prend la marque du premier nom : disama, en di-, donne dia.'),
        T('Nzubu ___ kaku idi mipia.', 'Les maisons de grand-mère sont neuves.', ['ya', 'wa', 'bia'], 0, 'Plusieurs maisons : nzubu au pluriel prend ya, comme le possessif yanyi.'),
        C("Comment dit-on « d'autres gens » ?", ['bantu bakuabu', 'bantu mukuabu', 'bakuabu bantu'], 0, 'mukuabu s’accorde comme un adjectif et se place après le nom : bantu bakuabu.')
      ],
      scene: {
        decor: 'champ', moment: 'midi', paysage: 'savane',
        personnages: [
          mujinga('montre', 'droite', 'Budimi bua tatu budi bunene !'),
          Pe('Kapuku', 'ado', 'f', 'robe', 'noisette', 'nattes', 'ecoute', 'gauche', null, 'Muci wa mangu udi kuepi ?')
        ],
        objets: ['arbre', 'mangue'],
        recit: "Midi. Kapuku, une camarade de classe de Mujinga, vient pour la première fois au champ de la famille. Mujinga lui fait faire le tour, jusqu'au vieux manguier qui donne de l'ombre aux travailleurs.",
        echange: [
          E('Mujinga', 'Budimi bua tatu budi bunene !', 'Le champ de papa est grand !'),
          E('Kapuku', 'Eyo. Muci wa mangu udi kuepi ?', 'Oui. Où est le manguier ?'),
          E('Mujinga', 'Kumpala, pabuipi ne njila.', 'Devant, près du chemin.')
        ]
      },
      situations: [
        S("Une voisine demande à qui appartient ce grand champ. C'est celui de ton père.", ['Budimi bua tatu.', 'Budimi bua mamu.', 'Madimi a tatu.'], 0, 'budimi bua tatu, le champ de papa. Madimi, ce serait plusieurs champs.'),
        S("Ta tante cherche les enfants de Kayembe. Ils sont en classe.", ['Bana ba Kayembe badi mu kalasa.', 'Muana wa Kayembe udi mu kalasa.', 'Bana ba Kayembe badi mu budimi.'], 0, 'bana ba Kayembe, les enfants (plusieurs) ; mu kalasa, en classe.'),
        S("Ton père demande qui est cet homme qui travaille au fond du champ. C'est un autre cultivateur.", ['Mudimi mukuabu udi mu budimi.', 'Tatu udi mudimi.', 'Badimi badi mu budimi.'], 0, 'mudimi mukuabu, un autre cultivateur : mukuabu suit le nom.'),
        S("Ton petit frère demande d'où viennent les fruits du panier. Ils viennent du manguier de la cour.", ['Mamuma a muci wa mangu.', 'Muana wa Kayembe.', 'Cilamba cia mamu.'], 0, 'mamuma a muci wa mangu, les fruits de l’arbre à mangues.')
      ]
    },
    {
      id: 'u15-l4', titre: 'Vendre sa récolte', type: 'dialogue',
      lex: [
        L('kusumbisha', 'kusumbisha', 'vendre', 'verbe', { af: ['faire acheter'], ex: ['Ndi nsumbisha matala.', 'Je vends du maïs.'], note: 'De kusumba, acheter : mot à mot « faire acheter ». Tu connais aussi kupana, vendre.', av: true })
      ],
      dialogue: {
        contexte: "Le samedi suivant, au marché de Kananga. Mujinga tient l'étal pendant que sa mère se repose. Tatu Kalonji, un commerçant venu de Mbuji-Mayi, s'arrête devant les bassines de maïs.",
        personnes: { A: 'Mujinga', B: 'Tatu Kalonji' },
        repliques: [
          R('B', 'Moyo, muananyi ! Udi upana cinyi lelu ?', "Bonjour, mon enfant ! Qu'est-ce que tu vends aujourd'hui ?"),
          R('A', 'Moyo, tatu. Ndi nsumbisha matala ne bukula.', 'Bonjour, papa. Je vends du maïs et de la farine.'),
          R('B', 'Dilonga dimue dia matala, mushinga kayi ?', "Une assiette de maïs, c'est combien ?"),
          R('A', 'Nkama itanu, tatu.', 'Cinq cents francs, papa.'),
          R('B', 'Mushinga mukole ! Puekesha kakese.', "C'est cher ! Baisse un peu."),
          R('A', 'To, tatu. Matala anyi adi mimpe be.', 'Non, papa. Mon maïs est très bon.'),
          R('B', 'Bimpe. Ndi nsumba malonga dikumi. Mpeshaku nsakidilu.', "Bon. J'en prends dix assiettes. Donne-moi un petit supplément."),
          R('A', 'Eyo, tatu. Malonga dikumi : binunu bitanu.', 'Oui, papa. Dix assiettes : cinq mille francs.'),
          R('B', 'Angataku makuta.', "Tiens, voici l'argent."),
          R('A', 'Tuasakidila ! Kudi kabidi makonde ne mangu.', 'Merci ! Il y a aussi des plantains et des mangues.')
        ]
      },
      exercices: [
        C('Que vend Mujinga ?', ['Du maïs et de la farine', 'Des pagnes', 'Du poisson'], 0, '« Ndi nsumbisha matala ne bukula. »'),
        C('Combien coûte une assiette de maïs ?', ['Cinq cents francs', 'Mille francs', 'Cent francs'], 0, '« Nkama itanu » : cinq centaines, cinq cents francs.'),
        C("Combien d'assiettes le commerçant achète-t-il ?", ['Dix', 'Deux', 'Cinq'], 0, '« Ndi nsumba malonga dikumi » : dix assiettes.'),
        C('Combien paie-t-il en tout ?', ['Cinq mille francs', 'Cinq cents francs', 'Dix mille francs'], 0, '« Binunu bitanu » : cinq milliers. Dix fois cinq cents font bien cinq mille.')
      ],
      scene: {
        decor: 'marche', moment: 'matin', paysage: 'terre-rouge',
        personnages: [
          Pe('Tatu Kalonji', 'adulte', 'm', 'costume', 'cacao', 'casquette', 'montre', 'droite', null, 'Puekesha kakese.'),
          mujinga('parle', 'gauche', 'Ndi nsumbisha matala.', 'pagne')
        ],
        objets: ['mais', 'assiette', 'bassine', 'argent'],
        recit: "Neuf heures, le marché bat son plein. Devant Mujinga, trois bassines de maïs en grains et un sac de farine ouvert. Tatu Kalonji, chapeau sur la tête, plonge la main dans le maïs pour juger la qualité."
      },
      situations: [
        S("Au marché, le prix des arachides te paraît trop élevé. Tu demandes à la vendeuse de baisser.", ['Mushinga mukole ! Puekesha kakese.', 'Angataku makuta.', 'Mpeshaku nsakidilu.'], 0, 'mushinga mukole, c’est cher ; puekesha kakese, baisse un peu.'),
        S("Une cliente demande ce que tu vends. Tu vends du maïs et de la farine.", ['Ndi nsumbisha matala ne bukula.', 'Ndi nsumba matala ne bukula.', 'Ndi ndia matala ne bukula.'], 0, "nsumbisha, je vends ; nsumba, j'achète. Ne les confonds pas devant un client !"),
        S("Tu viens d'acheter dix assiettes de maïs. Tu demandes le petit supplément, comme le veut l'usage.", ['Mpeshaku nsakidilu.', 'Puekesha kakese.', 'Tuasakidila !'], 0, 'nsakidilu, le petit supplément ; mpeshaku, donne-moi s’il te plaît.')
      ]
    }
  ]
};
