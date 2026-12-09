// Unité 14 (niveau 2) : La nature et les saisons. Le feuilleton : Mpoyi et sa
// sœur Musau, à Tshikapa, au bord de la rivière Kasaï. L'averse au retour de
// l'école, la rivière et la forêt avec leur père, la chaleur de midi dans la cour
// de l'école, puis le voyage chez la grand-mère, remis à la saison sèche.
import { P, L, C, T, R, X, Pe, E, S, M } from './h.mjs';

const texte = (t) => ({ type: 'texte', texte: t });
const astuce = (t) => ({ type: 'astuce', texte: t });
const tableau = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exemples = (...ex) => ({ type: 'exemples', exemples: ex });

export const images = { mvula: 'pluie', ditutu: 'nuage', muci: 'arbre', mukuna: 'montagne' };

export const fiches = [
  {
    id: 'g-meteo',
    titre: "Il pleut, il fait chaud : dire le temps qu'il fait",
    resume: "Pour la chaleur, le froid ou le vent, le ciluba dit « il y a » : kudi luya, il fait chaud. Pour la pluie, c'est la pluie qui agit : mvula udi uloka.",
    blocs: [
      texte("En français, on dit « il fait chaud », avec un « il » qui ne désigne personne. Le ciluba dit plutôt « il y a de la chaleur » : kudi luya. Tu connais ce kudi depuis la ville et le marché. Il sert pour tout ce qu'on sent dans l'air : kudi mashika, il fait froid ; kudi lupepele, il y a du vent. Au négatif, c'est kakuena… to : kakuena mvula to, il ne pleut pas."),
      tableau(['Français', 'Ciluba'], [
        ['Il fait chaud.', 'Kudi luya.'],
        ['Il fait froid.', 'Kudi mashika.'],
        ['Il y a du vent.', 'Kudi lupepele.'],
        ['Il fait frais (à l’ombre).', 'Kudi citelele.'],
        ['Il pleut.', 'Mvula udi uloka.'],
        ['Il a plu hier.', 'Mvula wakaloka makelela.'],
        ['Il pleuvra demain.', 'Mvula nealoke malaba.'],
        ['Il ne pleut pas.', 'Kakuena mvula to.'],
        ['Le soleil brille.', 'Diba didi dikenka.']
      ]),
      texte("Pour la pluie et le soleil, la phrase a un vrai sujet : mvula udi uloka, « la pluie tombe » ; diba didi dikenka, « le soleil brille ». Le verbe s'accorde avec ce sujet et se met à tous les temps : wakaloka, il a plu ; nealoke, il pleuvra. Pour situer un moment dans l'année, on dit mu mvula, pendant la saison des pluies, et mu mushipu, pendant la saison sèche."),
      exemples(
        X('Lelu kudi luya be.', "Aujourd'hui, il fait très chaud."),
        X('Mu mushipu kakuena mvula to.', 'Pendant la saison sèche, il ne pleut pas.'),
        X('Mvula nealoke malaba.', 'Il pleuvra demain.'),
        X('Diba didi dikenka.', 'Le soleil brille.')
      ),
      astuce("Diba veut dire à la fois le soleil et l'heure. Si l'on te demande « Diba kayi ? », on veut savoir l'heure ; si l'on te dit « Diba didi dikenka », on parle du soleil. Et ne cherche pas de « il » dans kudi luya : le ku- du début est celui de « là, alentour », comme dans ku cisalu.")
    ]
  }
];

const mpoyi = (pose, regard, bulle = null, tenue = 'uniforme', tient = null) => Pe('Mpoyi', 'ado', 'm', tenue, 'ebene', 'ras', pose, regard, tient, bulle);
const musau = (pose, regard, bulle = null, tenue = 'uniforme', tient = null) => Pe('Musau', 'ado', 'f', tenue, 'cacao', 'tresses', pose, regard, tient, bulle);
const tshibangu = (pose, regard, bulle = null) => Pe('Tatu Tshibangu', 'adulte', 'm', 'chemise', 'ebene', 'courts', pose, regard, null, bulle);

export const unite = {
  id: 'u14',
  titre: 'La nature et les saisons',
  objectif: "Parler de la pluie, du soleil, du vent et du froid, nommer la rivière, la forêt et la colline, et dire en quelle saison on est.",
  grammaire: ['g-meteo'],
  culture: {
    titre: 'Mvula et mushipu : les deux saisons du Kasaï',
    texte:
      "Au Kasaï, on ne parle pas de printemps ni d'hiver. L'année se partage entre la saison des pluies, qu'on appelle simplement mvula, la pluie, et la saison sèche, mushipu. Les pluies reviennent vers septembre et durent une bonne partie de l'année ; la saison sèche tombe de juin à août, pendant les grandes vacances. C'est aussi la saison la plus fraîche : les matins de juillet, à Tshikapa ou à Mbuji-Mayi, on sort un pull.\n\nEn saison des pluies, les routes de terre deviennent difficiles, et les averses arrivent vite : un gros nuage, un coup de vent, et en quelques minutes la rue se transforme en ruisseau de terre rouge. Pour un voyage au village, beaucoup de familles attendent donc mushipu, quand les rivières baissent et que les routes sèchent."
  },
  lecons: [
    {
      id: 'u14-l1', titre: 'La pluie et le vent', type: 'vocabulaire',
      lex: [
        L('mvula', 'mvula', 'pluie', 'nom', { af: ['saison des pluies'], cl: '9 (n-)', ex: ['Mvula wakaloka makelela.', 'Il a plu hier.'], note: 'Le même mot désigne la saison des pluies : mu mvula, pendant les pluies.' }),
        L('kuloka', 'kuloka', 'pleuvoir', 'verbe', { af: ['tomber (la pluie)'], ex: ['Mvula udi uloka.', 'Il pleut.'], note: 'Toujours avec mvula pour sujet : « la pluie tombe ».' }),
        L('lupepele', 'lupepele', 'vent', 'nom', { cl: '11 (lu-)', ex: ['Kudi lupepele be.', 'Il y a beaucoup de vent.'] }),
        L('mashika', 'mashika', 'froid', 'nom', { af: ['fraîcheur'], cl: '6 (ma-)', ex: ['Lelu kudi mashika.', "Aujourd'hui, il fait froid."] }),
        L('munya', 'munya', 'soleil (la lumière)', 'nom', { af: ['chaleur du soleil', 'lumière du jour'], cl: '3 (mu-)', note: "Diba, c'est l'astre ; munya, sa lumière et sa chaleur.", av: true }),
        L('mutoto', 'mutoto', 'étoile', 'nom', { pl: 'mitoto', cl: '3/4 (mu-/mi-)' }),
        L('ditutu', 'ditutu', 'nuage', 'nom', { pl: 'matutu', cl: '5/6 (di-/ma-)', av: true }),
        L('kuuma', 'kuuma', 'sécher', 'verbe', { af: ['devenir sec'], ex: ['Bilamba bidi biuma.', 'Le linge sèche.'] })
      ],
      phrases: [
        P('Mvula udi uloka.', 'Il pleut.'),
        P('Mvula wakaloka makelela.', 'Il a plu hier.'),
        P('Kudi lupepele be.', 'Il y a beaucoup de vent.', { vf: ['Il y a un vent fort.'] }),
        P('Lelu kudi mashika.', "Aujourd'hui, il fait froid."),
        P('Kudi mitoto ya bungi.', "Il y a beaucoup d'étoiles."),
        P('Kudi matutu a bungi.', 'Il y a beaucoup de nuages.'),
        P('Bilamba bidi biuma.', 'Le linge sèche.'),
        P('Munya udi mukole lelu.', "Le soleil tape fort aujourd'hui.", { av: true }),
        P('Mvula ne lupepele.', 'La pluie et le vent.')
      ],
      scene: {
        decor: 'rue', moment: 'midi', paysage: 'fleuve',
        personnages: [
          musau('court', 'droite', 'Mvula udi uloka !', 'uniforme', 'cartable'),
          mpoyi('court', 'droite', 'Eyo, kudi lupepele be !')
        ],
        objets: ['pluie', 'nuage'],
        recit: "Midi et demi, à Tshikapa. Mpoyi et sa sœur Musau rentrent de l'école quand un gros nuage noir arrive au-dessus de la rivière. Un coup de vent soulève la poussière, puis les premières gouttes tombent.",
        echange: [
          E('Musau', 'Mvula udi uloka !', 'Il pleut !'),
          E('Mpoyi', 'Eyo, kudi lupepele be !', 'Oui, et quel vent !'),
          E('Musau', 'Lelu kudi mashika.', "Il fait froid aujourd'hui.")
        ]
      },
      situations: [
        S("Ta mère, dans la cuisine, demande s'il pleut encore dehors. Il pleut toujours.", ['Mvula udi uloka.', 'Kakuena mvula to.', 'Mvula wakaloka makelela.'], 0, "udi uloka, il pleut maintenant. Wakaloka makelela, c'était hier."),
        S("Ton petit frère veut sortir en t-shirt ce matin de juillet. Tu lui dis qu'il fait froid.", ['Lelu kudi mashika.', 'Lelu kudi luya.', 'Kudi mitoto ya bungi.'], 0, 'kudi mashika, il fait froid. Kudi luya, il fait chaud : il sortirait en t-shirt !'),
        S("Le soir, dans la cour, ta cousine regarde le ciel sans lune. Tu lui montres combien il y a d'étoiles.", ['Kudi mitoto ya bungi.', 'Kudi matutu a bungi.', 'Mvula udi uloka.'], 0, 'mitoto, les étoiles. Matutu, ce sont les nuages : on ne verrait pas les étoiles !'),
        S("Ta mère demande si le linge étendu ce matin commence à sécher.", ['Bilamba bidi biuma.', 'Bilamba bidi bitoke.', 'Bilamba bidi bikese.'], 0, 'biuma, ils sèchent, de kuuma. Bitoke voudrait dire blancs ou propres.')
      ],
      plusLoin: [
        M('diulu', 'le ciel (le même mot que le nez, avec une autre mélodie)'),
        M('dikubakuba', 'coup de tonnerre', true),
        M('dibungi', 'brouillard', true),
        M('mitoto', 'les étoiles'),
        M('cihupu', 'tempête', true)
      ]
    },
    {
      id: 'u14-l2', titre: 'La rivière et la forêt', type: 'vocabulaire',
      lex: [
        L('muci', 'muci', 'arbre', 'nom', { af: ['bois', 'bâton'], pl: 'mici', cl: '3/4 (mu-/mi-)', ex: ['Muci eu udi mule be.', 'Cet arbre est très haut.'] }),
        L('ditu', 'ditu', 'forêt', 'nom', { pl: 'matu', cl: '5/6 (di-/ma-)', ex: ['Nyama idi mu ditu.', 'Les animaux sont dans la forêt.'] }),
        L('cisuku', 'cisuku', 'brousse', 'nom', { af: ['hautes herbes'], pl: 'bisuku', cl: '7/8 (ci-/bi-)', ex: ['Nyoka udi mu cisuku.', 'Le serpent est dans les hautes herbes.'] }),
        L('mpata', 'mpata', 'savane', 'nom', { af: ['plaine'], pl: 'mpata', cl: '9/10 (n-/n-)', note: 'Les grands espaces d’herbes, sans forêt.' }),
        L('mukuna', 'mukuna', 'colline', 'nom', { af: ['montagne'], pl: 'mikuna', cl: '3/4 (mu-/mi-)', ex: ['Nzubu wetu udi pa mukuna.', 'Notre maison est sur la colline.'] }),
        L('dibue', 'dibue', 'pierre', 'nom', { af: ['caillou', 'rocher'], pl: 'mabue', cl: '5/6 (di-/ma-)' }),
        L('buloba', 'buloba', 'terre', 'nom', { af: ['sol', 'monde', 'pays'], cl: '14 (bu-)', ex: ['Buloba budi bukunze.', 'La terre est rouge.'] }),
        L('dibeji', 'dibeji', 'feuille', 'nom', { pl: 'mabeji', cl: '5/6 (di-/ma-)', ex: ['Mabeji adi panshi.', 'Les feuilles sont par terre.'], note: 'Les feuilles de manioc qu’on mange ont leur propre nom : matamba.', av: true }),
        L('kusabuka', 'kusabuka', 'traverser (une rivière)', 'verbe', { af: ['passer de l’autre côté'], ex: ['Tudi tusabuka musulu.', 'Nous traversons la rivière.'] })
      ],
      phrases: [
        P('Muci eu udi mule be.', 'Cet arbre est très haut.'),
        P('Nyama idi mu ditu.', 'Les animaux sont dans la forêt.'),
        P('Nzubu wetu udi pa mukuna.', 'Notre maison est sur la colline.'),
        P('Buloba budi bukunze.', 'La terre est rouge.'),
        P('Mabeji adi panshi.', 'Les feuilles sont par terre.'),
        P('Tudi tusabuka musulu.', 'Nous traversons la rivière.'),
        P('Kudi mabue a bungi mu musulu.', 'Il y a beaucoup de pierres dans la rivière.'),
        P('Nyoka udi mu cisuku.', 'Le serpent est dans les hautes herbes.'),
        P('Mpata udi munene be.', 'La savane est immense.', { av: true }),
        P('Musulu Kasai udi munene.', 'La rivière Kasaï est grande.')
      ],
      scene: {
        decor: 'fleuve', moment: 'matin', paysage: 'fleuve',
        personnages: [
          musau('montre', 'droite', 'Musulu Kasai udi munene be !', 'robe'),
          tshibangu('parle', 'gauche', 'Ku dia bakaji kudi ditu.'),
          mpoyi('ecoute', 'gauche', null, 'tshirt')
        ],
        objets: ['pirogue', 'arbre'],
        recit: "Dimanche matin, au bord de la rivière Kasaï, à Tshikapa. Tatu Tshibangu a emmené Mpoyi et Musau regarder les pirogues qui font la traversée. En face, la rive est couverte d'arbres.",
        echange: [
          E('Musau', 'Musulu Kasai udi munene be !', 'La rivière Kasaï est vraiment grande !'),
          E('Tatu Tshibangu', 'Eyo. Ku dia bakaji kudi ditu.', 'Oui. Et sur la gauche, il y a la forêt.'),
          E('Mpoyi', 'Nyama idi mu ditu anyi ?', 'Il y a des animaux dans la forêt ?')
        ]
      },
      situations: [
        S("Ton cousin de Kinshasa s'étonne que tes chaussures soient toutes rouges. Tu lui parles de la terre d'ici.", ['Buloba budi bukunze.', 'Mabeji adi panshi.', 'Muci eu udi mule be.'], 0, 'buloba, la terre ; budi bukunze, elle est rouge. La terre rouge du Kasaï colle à tout !'),
        S("Ton ami demande où habite ta grand-mère. Sa maison est sur la colline.", ['Nzubu wende udi pa mukuna.', 'Nzubu wende udi mu ditu.', 'Nzubu wende udi mu musulu.'], 0, 'pa mukuna, sur la colline. Une maison dans la rivière, ce serait mouillé !'),
        S("Le passeur demande ce que vous faites au bord de l'eau avec vos sacs. Vous allez de l'autre côté.", ['Tudi tusabuka musulu.', 'Tudi tuya ku kalasa.', 'Nyama idi mu ditu.'], 0, "tudi tusabuka, nous traversons. C'est exactement son métier !"),
        S("Ta petite sœur veut aller jouer dans les hautes herbes derrière la maison. Tu l'en empêches.", ['Nyoka udi mu cisuku.', 'Mabeji adi panshi.', 'Mpata udi munene be.'], 0, 'cisuku, les hautes herbes, la brousse : là où se cachent les serpents.')
      ],
      plusLoin: [
        M('matu', 'les forêts (pluriel de ditu)'),
        M('dijiba', 'lac'),
        M('cilongo', 'fleur', true),
        M('mutunda', 'termitière', true),
        M('lupongo', 'vallée profonde', true)
      ]
    },
    {
      id: 'u14-l3', titre: "Il fait chaud : dire le temps qu'il fait", type: 'grammaire', fiche: 'g-meteo',
      lex: [
        L('mushipu', 'mushipu', 'saison sèche', 'nom', { cl: '3 (mu-)', ex: ['Mu mushipu kakuena mvula to.', 'Pendant la saison sèche, il ne pleut pas.'], note: 'De juin à août au Kasaï, pendant les grandes vacances.' }),
        L('citelele', 'citelele', 'fraîcheur', 'nom', { af: ['ombre fraîche'], cl: '7 (ci-)', ex: ['Kudi citelele kuno.', 'Il fait frais ici.'], av: true }),
        L('kukenka', 'kukenka', 'briller', 'verbe', { af: ['éclairer'], ex: ['Diba didi dikenka.', 'Le soleil brille.'] })
      ],
      phrases: [
        P('Lelu kudi luya be.', "Aujourd'hui, il fait très chaud."),
        P('Kakuena mvula to.', 'Il ne pleut pas.'),
        P('Diba didi dikenka.', 'Le soleil brille.'),
        P('Mvula nealoke malaba.', 'Il pleuvra demain.'),
        P('Mu mushipu kakuena mvula to.', 'Pendant la saison sèche, il ne pleut pas.'),
        P('Mu mushipu kudi mashika.', 'Pendant la saison sèche, il fait frais.'),
        P('Kudi citelele kuno.', 'Il fait frais ici.', { av: true })
      ],
      exercices: [
        T('Lelu ___ luya be.', "Aujourd'hui, il fait très chaud.", ['kudi', 'udi', 'didi'], 0, 'Pour la chaleur, le froid, le vent : kudi, « il y a ».'),
        T('Mvula udi ___ .', 'Il pleut.', ['uloka', 'wakaloka', 'nealoke'], 0, 'Au présent : udi uloka. Wakaloka est un passé, nealoke un futur.'),
        T('Mvula ___ makelela.', 'Il a plu hier.', ['wakaloka', 'nealoke', 'udi uloka'], 0, 'Un fait terminé : le passé en -aka-, wa-ka-loka. Avec le passé, makelela veut dire hier.'),
        T('Mvula ___ malaba.', 'Il pleuvra demain.', ['nealoke', 'wakaloka', 'kakuena'], 0, 'Le futur : ne- + a- (pour « il ») + le verbe en -e, ne-a-loke.'),
        T('___ mvula to.', 'Il ne pleut pas.', ['Kakuena', 'Kudi', 'Ciena'], 0, "Le contraire de kudi est kakuena… to. Ciena, c'est « je ne suis pas »."),
        C('Comment dit-on « il fait froid » ?', ['Kudi mashika.', 'Ndi mashika.', 'Mashika udi uloka.'], 0, '« Il y a du froid » : kudi mashika. Seule la pluie « tombe » (uloka).'),
        T('Diba ___ dikenka.', 'Le soleil brille.', ['didi', 'udi', 'kudi'], 0, 'diba est en di- : di-di di-kenka.'),
        C('« Mu mushipu » veut dire…', ['pendant la saison sèche', 'pendant la saison des pluies', 'pendant la nuit'], 0, 'mushipu, la saison sèche. Pendant les pluies, on dit mu mvula.')
      ],
      scene: {
        decor: 'cour-ecole', moment: 'midi', paysage: 'fleuve',
        personnages: [
          mpoyi('parle', 'droite', 'Lelu kudi luya be !'),
          musau('assis', 'gauche', 'Eyo. Diba didi dikenka.')
        ],
        objets: ['arbre', 'soleil'],
        recit: "Mardi, midi, la récréation. Pas un nuage au-dessus de Tshikapa et la cour de l'école brûle sous les pieds. Mpoyi rejoint sa sœur, déjà installée à l'ombre du grand manguier.",
        echange: [
          E('Mpoyi', 'Lelu kudi luya be !', "Il fait très chaud aujourd'hui !"),
          E('Musau', 'Eyo. Diba didi dikenka.', 'Oui. Le soleil tape.'),
          E('Mpoyi', 'Kudi citelele kuno.', 'Il fait frais ici.', true)
        ]
      },
      situations: [
        S("Ton oncle t'appelle de Lubumbashi et demande quel temps il fait à Tshikapa. Il fait très chaud.", ['Lelu kudi luya be.', 'Lelu kudi mashika.', 'Mvula udi uloka.'], 0, 'kudi luya, il fait chaud ; be, très.'),
        S("Ta mère hésite à laver les draps. La radio a annoncé de la pluie pour demain.", ['Mvula nealoke malaba.', 'Mvula wakaloka makelela.', 'Kakuena mvula to.'], 0, 'nealoke, il pleuvra : un futur, donc malaba veut dire demain.'),
        S("En pleine chaleur, ton camarade cherche où s'asseoir. Tu as trouvé un coin d'ombre.", ['Kudi citelele kuno.', 'Kudi luya kuno.', 'Diba didi dikenka.'], 0, "citelele, la fraîcheur de l'ombre ; kuno, ici.", true),
        S("Un visiteur demande s'il pleut beaucoup en juillet au Kasaï. Juillet, c'est la saison sèche.", ['Mu mushipu kakuena mvula to.', 'Mvula udi uloka.', 'Mvula nealoke malaba.'], 0, 'mu mushipu, pendant la saison sèche ; kakuena mvula to, il ne pleut pas.')
      ]
    },
    {
      id: 'u14-l4', titre: 'Attendre la saison sèche', type: 'dialogue',
      lex: [
        L('cikondo', 'cikondo', 'saison', 'nom', { af: ['époque', 'période', 'moment'], pl: 'bikondo', cl: '7/8 (ci-/bi-)', ex: ['Tudi mu cikondo cia mvula.', 'Nous sommes en saison des pluies.'] }),
        L('kubanga', 'kubanga', 'commencer', 'verbe', { af: ['débuter'], ex: ['Mvula wakabanga.', 'Les pluies ont commencé.'] })
      ],
      dialogue: {
        contexte: "Un soir de décembre, à Tshikapa. Musau voudrait aller voir sa grand-mère, qui vit dans un village de l'autre côté de la rivière Kasaï. Elle en parle à son père, Tatu Tshibangu.",
        personnes: { A: 'Musau', B: 'Tatu Tshibangu' },
        repliques: [
          R('A', 'Tatu, netuye kudi kaku mu ngondo eu anyi ?', 'Papa, on ira chez grand-mère ce mois-ci ?'),
          R('B', 'To, muananyi. Mpindieu tudi mu cikondo cia mvula.', 'Non, mon enfant. Nous sommes en pleine saison des pluies.'),
          R('A', 'Mvula udi uloka dituku dionso ?', 'Il pleut tous les jours ?', true),
          R('B', 'Mvula wakabanga, njila idi mibi.', 'Les pluies ont commencé, les routes sont mauvaises.'),
          R('A', 'Kadi musulu ?', 'Et la rivière ?'),
          R('B', 'Musulu udi munene be.', 'La rivière est très haute.'),
          R('A', 'Netuye kudi kaku dituku kayi ?', 'Alors, quand irons-nous chez grand-mère ?'),
          R('B', 'Mu mushipu. Kakuena mvula to, musulu udi mukese.', 'Pendant la saison sèche. Il ne pleut pas, et la rivière est basse.'),
          R('A', 'Bimpe ! Netumone kaku mu mushipu.', 'Super ! Nous verrons grand-mère à la saison sèche.'),
          R('B', 'Eyo. Kadi lelu, angataku cifulu : mvula nealoke.', "Oui. Mais aujourd'hui, prends un chapeau : il va pleuvoir.")
        ]
      },
      exercices: [
        C('Où vit la grand-mère de Musau ?', ["Dans un village de l'autre côté de la rivière Kasaï", 'À Kinshasa', 'À Mbuji-Mayi'], 0, "C'est le contexte de la scène : de l'autre côté de la rivière, d'où l'importance de son niveau."),
        C('Pourquoi le père ne veut-il pas partir ce mois-ci ?', ['La saison des pluies a commencé : routes mauvaises, rivière haute', "Il n'a pas d'argent", 'La grand-mère est en voyage'], 0, '« Mvula wakabanga, njila idi mibi… Musulu udi munene be. »'),
        C('Quand iront-ils chez la grand-mère ?', ['Pendant la saison sèche', 'Demain', 'Dimanche prochain'], 0, '« Mu mushipu » : pendant la saison sèche.'),
        C("Que doit prendre Musau aujourd'hui ?", ['Un chapeau, car il va pleuvoir', 'Un pagne neuf', 'Des œufs pour sa grand-mère'], 0, '« Angataku cifulu : mvula nealoke. »')
      ],
      scene: {
        decor: 'salon', moment: 'soir', paysage: 'fleuve',
        personnages: [
          musau('parle', 'droite', 'Tatu, netuye kudi kaku ?', 'robe'),
          tshibangu('assis', 'gauche', 'Tudi mu cikondo cia mvula.')
        ],
        objets: ['lampe', 'radio'],
        recit: "Huit heures du soir, au salon. Dehors, la pluie tambourine sur le toit de tôle. Musau s'assoit près de son père, qui écoute les nouvelles à la radio."
      },
      situations: [
        S("Ton amie de Kinshasa demande en quelle saison vous êtes, en décembre, au Kasaï.", ['Tudi mu cikondo cia mvula.', 'Tudi mu mushipu.', 'Tudi mu dialumingu.'], 0, 'En décembre, les pluies : cikondo cia mvula. Mushipu, la saison sèche, revient en juin.'),
        S("La radio annonce de la pluie. Ta sœur sort faire une course. Tu lui dis de prendre un chapeau.", ['Angataku cifulu.', 'Vula cifulu.', 'Tetaku nkanzu eu.'], 0, 'angataku, prends s’il te plaît. Vula, ce serait « enlève ».'),
        S("Le chauffeur demande pourquoi vous ne partez pas au village maintenant. Les pluies ont commencé et la route est mauvaise.", ['Mvula wakabanga, njila idi mibi.', 'Kakuena mvula to.', 'Musulu udi mukese.'], 0, 'wakabanga, elles ont commencé ; njila idi mibi, les routes sont mauvaises.')
      ]
    }
  ]
};
