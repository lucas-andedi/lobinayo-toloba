// Unité 12 (niveau 2) : Couleurs et vêtements. Le feuilleton : Tshiela et sa
// mère, Mamu Mbombo, à Kananga, préparent le mariage de la cousine Ntumba.
// Le pagne au marché, la lessive du matin, les couleurs au salon, puis l'essayage
// chez Tatu Kalombo, le couturier : la robe est trop grande.
import { P, L, C, T, R, X, Pe, E, S, M } from './h.mjs';

const texte = (t) => ({ type: 'texte', texte: t });
const astuce = (t) => ({ type: 'astuce', texte: t });
const tableau = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exemples = (...ex) => ({ type: 'exemples', exemples: ex });

export const images = { cilamba: 'pagne', shemize: 'chemise', nkanzu: 'robe', cifulu: 'chapeau', cisabata: 'chaussures', mutungi: 'couturier' };

export const fiches = [
  {
    id: 'g-couleurs',
    titre: 'Blanc, noir, rouge : les couleurs s’accordent',
    resume: "Les couleurs sont des adjectifs : elles se placent après le nom et prennent sa marque, cilamba citoke, bilamba bitoke.",
    blocs: [
      texte("Le ciluba a trois vrais mots de couleur : -toke, blanc ; -fike, noir ; -kunze, rouge. Ce sont des adjectifs, et tu sais déjà comment ils marchent depuis -nene et -kese : ils viennent après le nom et prennent sa marque de famille. Cilamba citoke, un pagne blanc ; bilamba bitoke, des habits blancs ; nkanzu mukunze, une robe rouge. Avec le verbe être, la marque revient deux fois : bisabata bidi bifike, les chaussures sont noires."),
      tableau(['Nom', 'blanc', 'noir', 'rouge'], [
        ['cilamba / bilamba', 'citoke / bitoke', 'cifike / bifike', 'cikunze / bikunze'],
        ['nkanzu / nkanzu', 'mutoke / mitoke', 'mufike / mifike', 'mukunze / mikunze'],
        ['mukanda / mikanda', 'mutoke / mitoke', 'mufike / mifike', 'mukunze / mikunze'],
        ['dilonga / malonga', 'ditoke / matoke', 'difike / mafike', 'dikunze / makunze']
      ]),
      texte("Et les autres couleurs ? Mufike couvre aussi les teintes sombres, le bleu foncé ou le vert foncé, et mukunze les tons rouges et orangés. Pour le jaune, le vert ou le bleu, beaucoup de gens prennent tout simplement le mot français : nkanzu wa bleu, une robe bleue. Tu entendras aussi les trois couleurs prononcées -toka, -fika, -kunza : bisabata bitoka, des chaussures blanches."),
      exemples(
        X('Cilamba cianyi cidi citoke.', 'Mon pagne est blanc.'),
        X('Bisabata bianyi bidi bifike.', 'Mes chaussures sont noires.'),
        X('Nkanzu mukunze udi mulengele.', 'La robe rouge est belle.'),
        X('Malonga adi matoke.', 'Les assiettes sont blanches.')
      ),
      astuce("-toke veut aussi dire « propre », et -fike se dit d'un habit sale : bilamba bitoke, ce sont des habits blancs, ou des habits propres. Au marché comme à la lessive, regarde bien de quoi on parle. Et -pia, neuf, suit la même règle : cilamba cipia, bisabata bipia.")
    ]
  }
];

const tshiela = (pose, regard, bulle = null, tenue = 'robe', tient = null) => Pe('Tshiela', 'ado', 'f', tenue, 'brun', 'nattes', pose, regard, tient, bulle);
const mbombo = (pose, regard, bulle = null, tient = null) => Pe('Mamu Mbombo', 'adulte', 'f', 'pagne', 'cacao', 'foulard', pose, regard, tient, bulle);
const kanyinda = (pose, regard, bulle = null) => Pe('Kanyinda', 'ado', 'm', 'chemise', 'brun', 'courts', pose, regard, null, bulle);
const kalombo = (pose, regard, bulle = null, tient = null) => Pe('Tatu Kalombo', 'adulte', 'm', 'chemise', 'ebene', 'courts', pose, regard, tient, bulle);

export const unite = {
  id: 'u12',
  titre: 'Couleurs et vêtements',
  objectif: "Dire les couleurs, nommer les habits, acheter un pagne, essayer un vêtement et dire qu'il est trop grand.",
  grammaire: ['g-couleurs'],
  culture: {
    titre: 'Cilamba : le pagne qui a donné son nom aux habits',
    texte:
      "Regarde bien ces deux mots : cilamba, le pagne, et bilamba, les habits. C'est le même mot, au singulier et au pluriel. Pour dire « mes vêtements », on dit bilamba bianyi, littéralement « mes pagnes ». Le pagne n'est pas seulement un tissu qu'on noue autour de la taille : on l'apporte chez le couturier, qui en fait une robe, une jupe et un foulard assortis.\n\nAvant un mariage ou une grande fête de l'église, les femmes d'une même famille choisissent souvent le même pagne, chacune le faisant coudre à son goût. Dans les jours qui précèdent, les couturiers de Kananga et de Mbuji-Mayi travaillent tard le soir, et l'on passe et repasse à l'atelier pour l'essayage."
  },
  lecons: [
    {
      id: 'u12-l1', titre: 'Blanc, noir, rouge', type: 'vocabulaire',
      lex: [
        L('mutoke', 'mutoke', 'blanc', 'adjectif', { af: ['propre', 'clair'], ex: ['Cilamba cianyi cidi citoke.', 'Mon pagne est blanc.'], note: "S'accorde avec le nom : cilamba citoke, bilamba bitoke. Veut aussi dire « propre ». On entend aussi la forme -toka : bisabata bitoka.", av: true }),
        L('mufike', 'mufike', 'noir', 'adjectif', { af: ['foncé', 'sombre'], ex: ['Mbuji mufike.', 'Une chèvre noire.'], note: "S'accorde : cifike, bifike. Se dit aussi des couleurs sombres et d'un habit sale. On entend aussi -fika.", av: true }),
        L('mukunze', 'mukunze', 'rouge', 'adjectif', { af: ['orangé'], ex: ['Cilamba cikunze.', 'Un pagne rouge.'], note: "S'accorde : cikunze, bikunze. On entend aussi -kunza.", av: true }),
        L('cilamba', 'cilamba', 'pagne', 'nom', { af: ['tissu', 'vêtement'], pl: 'bilamba', cl: '7/8 (ci-/bi-)', note: "Au pluriel, bilamba veut dire « les habits » en général." }),
        L('mupia', 'mupia', 'neuf', 'adjectif', { af: ['nouveau'], ex: ['Cilamba cipia.', 'Un pagne neuf.'], note: "S'accorde : cipia, bipia. Ne confonds pas avec kupia, brûler : la mélodie et la phrase font la différence." }),
        L('mulengele', 'mulengele', 'beau', 'adjectif', { af: ['belle', 'joli'], ex: ['Cilamba cidi cilengele.', 'Le pagne est beau.'], note: "S'accorde : cilengele, bilengele. La beauté se dit bulenga.", av: true }),
        L('kuleja', 'kuleja', 'montrer', 'verbe', { af: ['indiquer'], ex: ['Ndejaku cilamba cikunze.', "Montre-moi le pagne rouge, s'il te plaît."], note: 'Ndejaku : n- (moi) + leja + -ku. Le l devient d après n-, comme dans ndala.' })
      ],
      phrases: [
        P('Cilamba cianyi cidi citoke.', 'Mon pagne est blanc.'),
        P('Ndejaku cilamba cikunze.', "Montre-moi le pagne rouge, s'il te plaît."),
        P('Mamu udi musue cilamba cipia.', 'Maman veut un pagne neuf.'),
        P('Cilamba cikunze cidi cilengele.', 'Le pagne rouge est beau.'),
        P('Mbuji mufike udi mu nzubu.', 'La chèvre noire est dans la maison.'),
        P('Cilamba cia kale cidi citoke.', 'Le vieux pagne est blanc.'),
        P('Udi mulengele be !', 'Tu es très belle !', { vf: ['Elle est très belle !', 'Tu es très beau !'] }),
        P('Cilamba cipia cidi ne mushinga mukole.', 'Le pagne neuf coûte cher.', { av: true }),
        P('Ndejaku cilamba cipia.', "Montre-moi le pagne neuf, s'il te plaît.")
      ],
      scene: {
        decor: 'marche', moment: 'matin', paysage: 'terre-rouge',
        personnages: [
          mbombo('montre', 'droite', 'Ndejaku cilamba cikunze.'),
          tshiela('rit', 'droite', 'Cidi cilengele be !'),
          Pe('Mamu Mujinga', 'adulte', 'f', 'pagne', 'ebene', 'foulard', 'porte', 'gauche', 'pagne', 'Angataku. Cilamba cipia.')
        ],
        objets: ['pagne', 'table'],
        recit: "Jeudi matin, au marché de Kananga. Tshiela et sa mère, Mamu Mbombo, cherchent un pagne pour le mariage de Ntumba, la cousine, samedi prochain. Mamu Mujinga, la vendeuse, déplie ses pagnes un à un.",
        echange: [
          E('Mamu Mbombo', 'Ndejaku cilamba cikunze.', "Montre-moi le pagne rouge, s'il te plaît."),
          E('Mamu Mujinga', 'Angataku. Cilamba cipia.', "Tiens, prends. C'est un pagne neuf."),
          E('Tshiela', 'Cidi cilengele be !', "Il est très beau !")
        ]
      },
      situations: [
        S("Au marché, tu veux voir de plus près un pagne rouge plié en haut de la pile.", ['Ndejaku cilamba cikunze.', 'Cilamba cianyi cidi citoke.', 'Mamu udi musue cilamba cipia.'], 0, "ndejaku, montre-moi s'il te plaît. La deuxième phrase parle de ton pagne à toi, pas de celui de la vendeuse."),
        S("Ta sœur sort de la chambre dans sa tenue de fête. Tu la trouves très belle.", ['Udi mulengele be !', 'Udi mubi be !', 'Udi musue cilamba cipia.'], 0, "mulengele, beau, belle. Mubi veut dire laid ou méchant : elle ne te parlerait plus de la journée !"),
        S("La vendeuse demande quelle couleur tu cherches. Tu veux du blanc.", ['Ndi musue cilamba citoke.', 'Ndi musue cilamba cikunze.', 'Mbuji mufike udi mu nzubu.'], 0, "citoke, blanc, accordé avec cilamba. Cikunze, ce serait rouge."),
        S("Ta grand-mère demande si le pagne que tu portes est neuf. Il a déjà quelques années.", ['Cilamba cia kale.', 'Cilamba cipia.', 'Cilamba cikunze.'], 0, "cia kale, « d'autrefois » : vieux. Cipia voudrait dire neuf.")
      ],
      plusLoin: [
        M('citoke', 'blanc, et aussi « propre »'),
        M('bilamba bipia', 'des habits neufs'),
        M('bulenga', 'la beauté'),
        M('mukunzuluke', 'jaune (de la même racine que « rouge »)', true),
        M('kutoka', 'être blanc, être propre', true),
        M('dikala', 'couleur (Dikala kayi ? Quelle couleur ?)', true)
      ]
    },
    {
      id: 'u12-l2', titre: "S'habiller", type: 'vocabulaire',
      lex: [
        L('shemize', 'shemize', 'chemise', 'nom', { cl: '9/10 (n-)', ex: ['Shemize wanyi udi mutoke.', 'Ma chemise est blanche.'], note: 'Emprunté au français ; la prononciation varie d’un quartier à l’autre.', av: true }),
        L('nkanzu', 'nkanzu', 'robe', 'nom', { af: ['tunique'], pl: 'nkanzu', cl: '9/10 (n-/n-)', ex: ['Nkanzu webe udi mulengele.', 'Ta robe est belle.'], av: true }),
        L('cifulu', 'cifulu', 'chapeau', 'nom', { pl: 'bifulu', cl: '7/8 (ci-/bi-)', ex: ['Tatu udi ne cifulu cifike.', 'Papa a un chapeau noir.'] }),
        L('cisabata', 'cisabata', 'chaussure', 'nom', { pl: 'bisabata', cl: '7/8 (ci-/bi-)', ex: ['Bisabata bianyi bidi bikese.', 'Mes chaussures sont petites.'], note: 'On parle presque toujours au pluriel : bisabata, les chaussures.', av: true }),
        L('kuvula', 'kuvula', 'enlever (un habit)', 'verbe', { af: ['se déshabiller', 'ôter'], ex: ['Vula bisabata biebe.', 'Enlève tes chaussures.'], note: 'Le contraire de kuvuala, mettre un habit.' }),
        L('kuteta', 'kuteta', 'essayer', 'verbe', { af: ['tenter', 'mettre à l’épreuve'], ex: ['Tetaku nkanzu eu.', "Essaie cette robe, s'il te plaît."] }),
        L('kuowesha', 'kuowesha', 'laver (quelque chose)', 'verbe', { af: ['faire la lessive'], ex: ['Mamu udi wowesha bilamba.', 'Maman lave le linge.'], note: 'De kuowa, se laver : kuowesha, c’est « faire laver », laver le linge ou un enfant.', av: true }),
        L('kutunga', 'kutunga', 'coudre', 'verbe', { ex: ['Tatu Kalombo udi utunga nkanzu.', 'Papa Kalombo coud une robe.'] })
      ],
      phrases: [
        P('Shemize wanyi udi mutoke.', 'Ma chemise est blanche.'),
        P('Tetaku nkanzu eu.', "Essaie cette robe, s'il te plaît."),
        P('Vula bisabata biebe.', 'Enlève tes chaussures.'),
        P('Tatu udi ne cifulu cifike.', 'Papa a un chapeau noir.'),
        P('Mamu udi wowesha bilamba.', 'Maman lave le linge.', { vf: ['Maman fait la lessive.'] }),
        P('Bisabata bianyi bidi bikese.', 'Mes chaussures sont petites.', { vf: ['Mes chaussures sont trop petites.'] }),
        P('Nkanzu webe udi mulengele.', 'Ta robe est belle.'),
        P('Tatu Kalombo udi utunga nkanzu.', 'Papa Kalombo coud une robe.'),
        P('Ndi musue shemize mukunze.', 'Je veux une chemise rouge.')
      ],
      scene: {
        decor: 'parcelle', moment: 'matin', paysage: 'terre-rouge',
        personnages: [
          mbombo('assis', 'droite', 'Vula bisabata biebe !', 'bassine'),
          tshiela('debout', 'droite', 'Mamu udi wowesha bilamba.', 'pagne'),
          kanyinda('debout', 'gauche', 'Eyo, mamu.')
        ],
        objets: ['bassine', 'savon', 'seau'],
        recit: "Vendredi, huit heures, dans la parcelle de la famille à Kananga. Mamu Mbombo lave le linge dans la bassine et Tshiela étend les habits propres sur l'herbe. Kanyinda arrive du terrain de foot, les chaussures pleines de terre rouge, et fonce droit sur le linge.",
        echange: [
          E('Mamu Mbombo', 'Vula bisabata biebe !', 'Enlève tes chaussures !'),
          E('Kanyinda', 'Eyo, mamu.', 'Oui, maman.'),
          E('Tshiela', 'Mamu udi wowesha bilamba.', 'Maman lave le linge.')
        ]
      },
      situations: [
        S("Ton cousin entre au salon avec des chaussures pleines de boue. Tu lui demandes de les enlever.", ['Vula bisabata biebe.', 'Tetaku nkanzu eu.', 'Bisabata bianyi bidi bikese.'], 0, "vula, enlève. Tetaku, essaie : il ne s'agit pas d'essayer une robe !"),
        S("Ta petite sœur hésite devant une robe chez la couturière. Tu lui dis de la passer.", ['Tetaku nkanzu eu.', 'Vula bisabata biebe.', 'Nkanzu webe udi mulengele.'], 0, "tetaku, essaie s'il te plaît. Elle ne l'a pas encore sur elle : trop tôt pour dire qu'elle est belle."),
        S("Ton ami demande ce que fait ta mère, penchée sur la bassine dans la cour.", ['Mamu udi wowesha bilamba.', 'Mamu udi ulamba biakudia.', 'Tatu Kalombo udi utunga nkanzu.'], 0, "wowesha bilamba, elle lave le linge. Ulamba biakudia, elle ferait la cuisine."),
        S("Tes chaussures de l'an dernier te serrent les pieds. Tu l'expliques à ton père.", ['Bisabata bianyi bidi bikese.', 'Bisabata bianyi bidi binene.', 'Tatu udi ne cifulu cifike.'], 0, "bikese, petites. Binene voudrait dire qu'elles sont grandes.")
      ],
      plusLoin: [
        M('mupanu', 'pantalon', true),
        M('kusukula', 'rincer, laver la vaisselle', true),
        M('mukuba', 'ceinture', true),
        M('kashingi', 'aiguille', true),
        M('buanda', 'fil à coudre', true)
      ]
    },
    {
      id: 'u12-l3', titre: 'Les couleurs s’accordent', type: 'grammaire', fiche: 'g-couleurs',
      lex: [
        L('kabidi', 'kabidi', 'aussi', 'adverbe', { af: ['encore', 'de nouveau'], ex: ['Meme kabidi.', 'Moi aussi.'] }),
        L('cintu', 'cintu', 'chose', 'nom', { af: ['objet', 'affaire'], pl: 'bintu', cl: '7/8 (ci-/bi-)', ex: ['Bintu bionso bidi bitoke.', 'Toutes les choses sont blanches.'] }),
        L('kufuanangana', 'kufuanangana', 'aller ensemble', 'verbe', { af: ['se ressembler', 'être assorti'], ex: ['Shemize ne cifulu bidi bifuanangana.', 'La chemise et le chapeau vont ensemble.'], av: true }),
        L('muipi', 'muipi', 'court', 'adjectif', { af: ['petit de taille'], note: "Le contraire de mule, long. S'accorde : nkanzu muipi, bilamba bipi.", av: true })
      ],
      phrases: [
        P('Bilamba bitoke bidi bimpe.', 'Les habits blancs sont beaux.', { vf: ['Les vêtements blancs sont beaux.'] }),
        P('Bisabata bianyi bidi bifike.', 'Mes chaussures sont noires.'),
        P('Nkanzu mukunze udi mulengele.', 'La robe rouge est belle.'),
        P('Malonga adi matoke.', 'Les assiettes sont blanches.'),
        P('Shemize ne cifulu bidi bifuanangana.', 'La chemise et le chapeau vont ensemble.', { av: true }),
        P('Meme kabidi, ndi musue cilamba cikunze.', 'Moi aussi, je veux un pagne rouge.'),
        P('Bintu bionso bidi bitoke.', 'Tout est blanc.', { vf: ['Toutes les choses sont blanches.'] })
      ],
      exercices: [
        T('Cilamba cianyi cidi ___.', 'Mon pagne est blanc.', ['citoke', 'mutoke', 'bitoke'], 0, "cilamba est en ci- : l'adjectif prend ci- lui aussi, citoke."),
        T('Bisabata bidi ___.', 'Les chaussures sont noires.', ['bifike', 'cifike', 'mifike'], 0, 'bisabata, pluriel en bi- : bidi bifike.'),
        T('Nkanzu webe udi ___.', 'Ta robe est rouge.', ['mukunze', 'cikunze', 'dikunze'], 0, "nkanzu (famille en n-) s'accorde au singulier comme les noms en mu- : udi mukunze."),
        T('Malonga adi ___.', 'Les assiettes sont blanches.', ['matoke', 'bitoke', 'mitoke'], 0, 'malonga, pluriel de dilonga, est en ma- : adi matoke.'),
        T('Mikanda idi ___.', 'Les livres sont rouges.', ['mikunze', 'bikunze', 'makunze'], 0, 'mikanda est en mi- : idi mikunze.'),
        C('Comment dit-on « des chaussures neuves » ?', ['bisabata bipia', 'bisabata cipia', 'bipia bisabata'], 0, "L'adjectif vient après le nom et prend sa marque : bi-sabata bi-pia."),
        C('« Bilamba bitoke » peut vouloir dire…', ['des habits blancs, ou des habits propres', 'des habits sales', 'des habits rouges'], 0, '-toke veut dire blanc, et aussi propre. Un habit sale, on le dit plutôt bifike.'),
        C('Que veut dire « Meme kabidi » ?', ['Moi aussi', 'Moi seul', 'Et toi ?'], 0, 'kabidi : aussi, encore. Meme kabidi : moi aussi. « Et toi ? » se dit kadi wewe ?')
      ],
      scene: {
        decor: 'salon', moment: 'soir', paysage: 'terre-rouge',
        personnages: [
          kanyinda('montre', 'droite', 'Bisabata bianyi bidi bifike.'),
          tshiela('rit', 'gauche', 'Bidi bifuanangana !')
        ],
        objets: ['chaussures', 'chapeau', 'television'],
        recit: "Vendredi soir, au salon. Kanyinda essaie la tenue qu'il mettra au mariage : chemise blanche, chapeau blanc, chaussures noires cirées. Tshiela, assise sur le fauteuil, donne son avis.",
        echange: [
          E('Kanyinda', 'Bisabata bianyi bidi bifike.', 'Mes chaussures sont noires.'),
          E('Tshiela', 'Shemize webe udi mutoke. Bidi bifuanangana !', 'Ta chemise est blanche. Ça va bien ensemble !', true),
          E('Kanyinda', 'Nkanzu webe udi mulengele kabidi.', 'Ta robe est belle aussi.')
        ]
      },
      situations: [
        S("Ton père demande de quelle couleur sont tes nouvelles chaussures. Elles sont noires.", ['Bisabata bianyi bidi bifike.', 'Bisabata bianyi bidi bitoke.', 'Bisabata bianyi bidi bikese.'], 0, 'bifike, noires. Bitoke voudrait dire blanches ; bikese, petites.'),
        S("Ton amie dit qu'elle veut un pagne rouge pour la fête. Toi aussi.", ['Meme kabidi.', 'Kadi wewe ?', 'Meme.'], 0, 'meme kabidi, moi aussi. « Kadi wewe ? », et toi ?, lui renverrait la question.'),
        S("Ton frère a mis une chemise blanche et un chapeau blanc. Tu trouves que ça va bien ensemble.", ['Bidi bifuanangana.', 'Bidi bikese.', 'Bidi bifike.'], 0, 'bifuanangana, ils vont ensemble. Bikese, petits ; bifike, noirs.', true),
        S("Ta tante demande comment est la robe de la mariée. Elle est blanche.", ['Nkanzu wende udi mutoke.', 'Nkanzu wende udi mukunze.', 'Nkanzu wende udi muipi.'], 0, 'mutoke, blanche, accordé avec nkanzu. Mukunze serait rouge, muipi courte.')
      ]
    },
    {
      id: 'u12-l4', titre: "C'est trop grand !", type: 'dialogue',
      lex: [
        L('diselu', 'diselu', 'mariage', 'nom', { af: ['noces'], pl: 'maselu', cl: '5/6 (di-/ma-)', ex: ['Diselu didi mu disambombo.', 'Le mariage est samedi.'], note: 'De kusela, se marier.' }),
        L('mutungi', 'mutungi', 'couturier', 'nom', { af: ['couturière', 'tailleur'], pl: 'batungi', cl: '1/2 (mu-/ba-)', note: 'De kutunga, coudre : « celui qui coud ». On entend aussi mutungi wa bilamba.', av: true })
      ],
      dialogue: {
        contexte: "Vendredi après-midi, dans l'atelier de Tatu Kalombo, le couturier, au bord d'une rue de Kananga. Tshiela vient essayer la robe cousue dans le pagne rouge, pour le mariage du lendemain.",
        personnes: { A: 'Tshiela', B: 'Tatu Kalombo' },
        repliques: [
          R('B', 'Tshiela, tetaku nkanzu webe mupia.', "Tshiela, essaie ta nouvelle robe, s'il te plaît."),
          R('A', 'Eyo, tatu… Udi munene be !', 'Oui, papa… Elle est trop grande !'),
          R('B', 'Ndi mmona. Udi mule kabidi.', 'Je vois. Et elle est trop longue aussi.'),
          R('A', 'Diselu didi mu disambombo, tatu !', 'Le mariage est samedi, papa !'),
          R('B', 'Kucinyi. Nentunge kabidi lelu.', "Ne t'inquiète pas. Je la reprends aujourd'hui.", true),
          R('A', 'Kadi bisabata bianyi bidi bikese be.', 'Et mes chaussures sont trop petites.'),
          R('B', 'Bisabata ? Ciena ntunga bisabata to !', 'Les chaussures ? Moi, je ne couds pas de chaussures !'),
          R('A', 'Ndi mumanye, tatu ! Nenye ku cisalu ne mamu.', "Je sais, papa ! J'irai au marché avec maman."),
          R('B', 'Bimpe. Lua malaba dinda.', 'Bon. Reviens demain matin.', true),
          R('A', 'Tuasakidila, tatu ! Shala bimpe.', 'Merci, papa ! Au revoir.')
        ]
      },
      exercices: [
        C('Quel est le problème de la robe ?', ['Elle est trop grande et trop longue', 'Elle est trop courte', 'Elle est sale'], 0, '« Udi munene be ! … Udi mule kabidi » : trop grande, et trop longue aussi.'),
        C('Quand a lieu le mariage ?', ['Samedi', 'Dimanche', "Aujourd'hui"], 0, '« Diselu didi mu disambombo » : disambombo, samedi.'),
        C('Pourquoi Tshiela ira-t-elle au marché avec sa mère ?', ['Ses chaussures sont trop petites', 'Elle veut un chapeau', 'Elle doit vendre des pagnes'], 0, '« Bisabata bianyi bidi bikese be » : ses chaussures sont trop petites, et le couturier ne coud pas de chaussures !'),
        C('Quand Tshiela doit-elle revenir chez le couturier ?', ['Demain matin', 'Samedi soir', 'Lundi'], 0, "« Lua malaba dinda » : viens demain matin. Avec un ordre, malaba ne peut être que demain.")
      ],
      scene: {
        decor: 'rue', moment: 'midi', paysage: 'terre-rouge',
        personnages: [
          kalombo('parle', 'droite', 'Ndi mmona. Udi mule kabidi.'),
          tshiela('montre', 'gauche', 'Udi munene be !')
        ],
        objets: ['robe', 'chaussures'],
        recit: "Vendredi, deux heures de l'après-midi. Devant son atelier, Tatu Kalombo a installé sa machine à coudre à l'ombre d'un parasol. Tshiela sort de derrière le rideau dans la robe rouge, qui traîne par terre."
      },
      situations: [
        S("Le couturier te tend la robe qu'il vient de finir. Tu la passes : elle flotte autour de toi.", ['Udi munene be !', 'Udi mukese be !', 'Udi mulengele be !'], 0, "munene be, très grande : trop grande. Mukese serait le problème inverse."),
        S("Le couturier promet de reprendre ta chemise pour demain. Tu le remercies en partant.", ['Tuasakidila, tatu ! Shala bimpe.', 'Waya bimpe, tatu !', 'Tetaku nkanzu eu.'], 0, "Tu pars et il reste : shala bimpe. Waya bimpe se dit à celui qui s'en va."),
        S("Une amie te demande quand a lieu le mariage de ta cousine. C'est samedi.", ['Diselu didi mu disambombo.', 'Diselu didi mu dialumingu.', 'Diselu didi lelu.'], 0, 'disambombo, samedi. Dialumingu, c’est dimanche.'),
        S("Le couturier demande quand tu reviendras chercher la robe. Tu reviendras samedi.", ['Nempingane mu disambombo.', 'Ngakaya ku cisalu.', 'Ciena ntunga bisabata to.'], 0, "nempingane, je reviendrai : un futur. Ngakaya, je suis allé, raconte le passé.")
      ]
    }
  ]
};
