// Niveau 2, unité 12 : Couleurs et vêtements (contrat §8).
// Feuilleton : à Bandal, Ornella prépare sa tenue pour le mariage de sa cousine, du marché au couturier.
import { L, P, C, T, R } from './lib.mjs';

const tx = (texte) => ({ type: 'texte', texte });
const ast = (texte) => ({ type: 'astuce', texte });
const tab = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exs = (...l) => ({ type: 'exemples', exemples: l.map(([texte, fr, o]) => ({ texte, fr, ...(o ?? {}) })) });

export const fiches = [
  {
    id: 'g-couleurs',
    titre: 'Décrire un habit : la couleur, la taille, celui-ci ou celui-là',
    resume: "La couleur suit le nom avec ya (semisi ya mpembe) ; les adjectifs en mo- passent en mi- au pluriel ; oyo et wana montrent.",
    blocs: [
      tx("Au marché, il faut savoir dire trois choses : la couleur que tu veux, si l'habit est trop grand ou trop petit, et lequel tu montres. Le lingala range tout cela APRÈS le nom, jamais devant : on dit « la chemise de blanc », semisi ya mpembe."),
      tab(['Français', 'Lingala', 'Remarque'], [
        ['une chemise blanche', 'semisi ya mpembe', 'la couleur après le nom, avec ya'],
        ['un pagne bleu', 'liputa ya bule', 'bule vient du français « bleu »'],
        ['un habit noir', 'elamba ya moindo', ''],
        ['la voiture rouge', 'motuka ya motane', 'motane : rouge, mais aussi clair, roux'],
        ['du vert', 'langi ya pondu', '« couleur des feuilles de manioc »'],
        ['quelle couleur ?', 'langi nini ?', 'olingi langi nini ? : tu veux quelle couleur ?'],
      ]),
      tx("Après ezali, la couleur se dit aussi sans ya : « motuka na ye ezali moindo », sa voiture est noire. Et les couleurs ne changent jamais au pluriel : « maputa ya bule », des pagnes bleus."),
      tx("Les adjectifs qui commencent par mo- s'accordent : mo- au singulier, mi- au pluriel, quel que soit le nom. Moke → mike, monene → minene, molai → milai, mokuse → mikuse. « Mwana moke », un petit enfant ; « bana mike », des petits enfants. Les autres adjectifs ne bougent pas : peto, kitoko, sika, malamu."),
      tab(['Singulier', 'Pluriel', 'Français'], [
        ['moke', 'mike', 'petit'],
        ['monene', 'minene', 'grand, gros'],
        ['molai', 'milai', 'long, grand (de taille)'],
        ['mokuse', 'mikuse', 'court, petit (de taille)'],
      ]),
      tx("Mingi veut dire « beaucoup », donc « très » ou « trop » selon la situation. « Ezali monene mingi » : elle est très grande, ou bien elle est trop grande, quand tu l'essaies et qu'elle tombe de tes épaules. Pour montrer, oyo désigne ce qui est tout près de toi, wana ce qui est un peu plus loin : « liputa oyo to liputa wana ? », ce pagne-ci ou ce pagne-là ?"),
      exs(
        ['Nalingi semisi ya mpembe.', 'Je veux une chemise blanche.'],
        ['Pantalo oyo ezali molai mingi.', 'Ce pantalon est trop long.'],
        ['Bana mike bazali kosakana.', 'Les petits enfants jouent.'],
        ['Liputa oyo to liputa wana?', 'Ce pagne-ci ou ce pagne-là ?'],
      ),
      ast("Pense à « ya » comme au « de » d'une étiquette : la chemise de blanc, le pagne de bleu. Le nom d'abord, sa couleur ensuite, exactement comme « la maison de papa », ndako ya tata."),
    ],
  },
];

export const images = {
  semisi: 'chemise', pantalo: 'pantalon', sapato: 'chaussures', ekoti: 'chapeau', liputa: 'pagne', mosoni: 'couturier',
};

export const propres = ['Ornella', 'Blandine', 'Cédric', 'Nadège', 'Mbuyi', 'Liberté'];

export default {
  id: 'u12',
  titre: 'Couleurs et vêtements',
  objectif: "Dire les couleurs, nommer ses habits, s'habiller et faire retoucher un habit trop grand chez le couturier.",
  grammaire: ['g-couleurs'],
  culture: {
    titre: 'Le pagne, le couturier et la sape',
    texte: "À Kinshasa, on achète rarement une robe toute faite pour une fête. On choisit un pagne au marché, puis on l'apporte au couturier du quartier, qui travaille souvent sur sa machine devant sa porte, au bord de la rue. Pour un mariage ou un deuil, toute la famille s'habille parfois dans le même pagne : on le reconnaît de loin, et c'est voulu.\n\nKinshasa est aussi la ville de la sape, la Société des ambianceurs et des personnes élégantes. Le chanteur Papa Wemba en a fait une véritable « religion kitendi », la religion de l'habit. Les sapeurs paradent dans des costumes aux couleurs vives, et un bon sapeur sait qu'on ne porte jamais plus de trois couleurs à la fois.",
  },
  lecons: [
    {
      id: 'u12-l1', titre: 'Les couleurs', type: 'vocabulaire',
      nouveaux: [
        L('langi', 'langi', 'couleur', 'nom', { autresFr: ['peinture'], pluriel: 'balangi', classe: '9/10 (pluriel en ba-)', note: "« Langi nini ? » : quelle couleur ? Le mot sert aussi pour la peinture d'un mur." }),
        L('motane', 'motane', 'rouge', 'adjectif', { autresFr: ['clair', 'roux', 'mûr'], note: "Le mot couvre tout ce qui est rouge, rose, roux ou clair. Un fruit motane est un fruit mûr." }),
        L('mpembe', 'mpembe', 'blanc', 'adjectif', { autresFr: ['blanche'], note: "Le club de football DCMP, c'est Daring Club Motema Pembe : le cœur blanc." }),
        L('moindo', 'moindo', 'noir', 'adjectif', { autresFr: ['noire', 'foncé'], note: "Pour une personne, moindo veut dire « un Noir », pluriel baindo." }),
        L('bule', 'bule', 'bleu', 'adjectif', { autresFr: ['bleue'], note: "Venu du français. Pour un bleu très foncé, on entend aussi bozinga." }),
        L('langi-ya-pondu', 'langi ya pondu', 'vert', 'expression', { autresFr: ['verte'], note: "Mot à mot « la couleur des feuilles de manioc ». Beaucoup de Kinois disent aussi simplement « vert »." }),
        L('liputa', 'liputa', 'pagne', 'nom', { pluriel: 'maputa', classe: '5/6 (li-/ma-)', note: "Le tissu imprimé qu'on porte noué ou qu'on fait coudre. Un « liputa » de bonne qualité est un vrai cadeau." }),
        L('to', 'to', 'ou', 'mot-outil', { autresFr: ['ou bien'], ex: ['Motane to mpembe?', 'Rouge ou blanc ?'] }),
      ],
      phrases: [
        P('Olingi langi nini?', 'Tu veux quelle couleur ?', { vfr: ['Quelle couleur veux-tu ?'] }),
        P('Nalingi langi ya bule.', 'Je veux du bleu.', { vfr: ["J'aime le bleu."] }),
        P('Liputa oyo ezali kitoko mingi.', 'Ce pagne est très beau.'),
        P('Motane to mpembe?', 'Rouge ou blanc ?'),
        P('Koko azali na suki ya mpembe.', 'Grand-père a les cheveux blancs.', { vfr: ['Grand-mère a les cheveux blancs.'] }),
        P('Mama asombi maputa mibale.', 'Maman a acheté deux pagnes.'),
      ],
      exercices: [],
    },
    {
      id: 'u12-l2', titre: 'Mes habits', type: 'vocabulaire',
      nouveaux: [
        L('semisi', 'semisi', 'chemise', 'nom', { autresFr: ['chemisier'], pluriel: 'basemisi', classe: '9/10 (pluriel en ba-)', note: "Du français. On entend aussi somisi." }),
        L('pantalo', 'pantalo', 'pantalon', 'nom', { pluriel: 'bapantalo', classe: '9/10 (pluriel en ba-)', note: "On entend aussi patalo." }),
        L('sapato', 'sapato', 'chaussure', 'nom', { autresFr: ['chaussures', 'souliers'], pluriel: 'basapato', classe: '1a/2 (ba-)', note: "Du portugais sapato. Souvent pour la paire entière : « sapato na ngai », mes chaussures." }),
        L('ekoti', 'ekoti', 'chapeau', 'nom', { autresFr: ['casquette', 'bonnet'], pluriel: 'bikoti', classe: '7/8 (e-/bi-)', aVerifier: true }),
        L('kitambala', 'kitambala', 'foulard', 'nom', { autresFr: ['foulard de tête', 'fichu'], pluriel: 'bakitambala', classe: '9/10 (pluriel en ba-)', note: "Le foulard que les mamans nouent sur la tête, souvent dans le même pagne que la tenue." }),
        L('lipapa', 'lipapa', 'sandale', 'nom', { autresFr: ['babouche', 'tong'], pluriel: 'mapapa', classe: '5/6 (li-/ma-)', note: "Au pluriel, mapapa : les sandales, les tongs de tous les jours." }),
        L('kitendi', 'kitendi', 'habit', 'nom', { autresFr: ['tissu', 'vêtement de luxe'], pluriel: 'bitendi', classe: '7/8 (ki-/bi-)', note: "Venu du kikongo. C'est le mot des sapeurs : « religion kitendi », la religion de l'habit." }),
        L('kolongola', 'kolongola', 'enlever', 'verbe', { autresFr: ['ôter', 'retirer'], ex: ['Longola sapato na yo.', 'Enlève tes chaussures.'] }),
      ],
      phrases: [
        P('Lata semisi na yo.', 'Mets ta chemise.'),
        P('Longola sapato na yo.', 'Enlève tes chaussures.'),
        P('Pantalo oyo ya nani?', 'À qui est ce pantalon ?'),
        P('Mama alati kitambala ya motane.', 'Maman porte un foulard rouge.'),
        P('Nasombi mapapa sika.', "J'ai acheté des sandales neuves."),
        P('Ekoti na ngai ezali wapi?', 'Où est mon chapeau ?'),
      ],
      exercices: [],
    },
    {
      id: 'u12-l3', titre: "C'est trop grand !", type: 'grammaire', fiche: 'g-couleurs',
      nouveaux: [
        L('molai', 'molai', 'long', 'adjectif', { autresFr: ['grand (de taille)', 'haut'], pluriel: 'milai', note: "Pour une personne : grand, élancé. « Azali molai » : il est grand. À Kinshasa on dit souvent mulai." }),
        L('mokuse', 'mokuse', 'court', 'adjectif', { autresFr: ['petit (de taille)'], pluriel: 'mikuse', note: "Pour une personne : petit de taille. On entend aussi mukuse." }),
        L('peto', 'peto', 'propre', 'adjectif', { autresFr: ['net', 'pur'], ex: ['Semisi na yo ezali peto.', 'Ta chemise est propre.'] }),
        L('mbindo', 'mbindo', 'saleté', 'nom', { autresFr: ['sale', 'crasse'], classe: '9/10', note: "Un nom, mais il s'emploie comme « sale » après ezali : « elamba ezali mbindo », l'habit est sale." }),
      ],
      phrases: [
        P('Pantalo oyo ezali molai mingi.', 'Ce pantalon est trop long.'),
        P('Semisi oyo ezali monene mingi.', 'Cette chemise est trop grande.'),
        P('Liputa oyo to liputa wana?', 'Ce pagne-ci ou ce pagne-là ?'),
        P('Sapato oyo ezali moke mingi.', 'Ces chaussures sont trop petites.'),
        P('Elamba na yo ezali mbindo.', 'Ton habit est sale.'),
        P('Yaya azali molai, leki azali mokuse.', "L'aînée est grande, la cadette est petite.", { vfr: ["Le grand frère est grand, le petit est petit."] }),
        P('Maputa ya bule ezali kitoko.', 'Les pagnes bleus sont beaux.'),
      ],
      exercices: [
        C("Comment dit-on « une chemise blanche » ?", ['semisi ya mpembe', 'mpembe ya semisi', 'mpembe semisi'], 0, "Le nom d'abord, la couleur ensuite, reliée par ya : semisi ya mpembe."),
        T('Pantalo oyo ezali ___ mingi.', 'Ce pantalon est trop long.', ['molai', 'mokuse', 'moindo'], 0, "Molai : long. Mokuse, c'est court, et moindo, noir."),
        C("« Ezali monene mingi » peut vouloir dire :", ['très grand, ou trop grand', 'pas assez grand', 'un peu grand'], 0, "Mingi, c'est « beaucoup » : selon la situation, très ou trop."),
        T('Bana ___ bazali kosakana.', 'Les petits enfants jouent.', ['mike', 'moke', 'mokuse'], 0, "Bana est au pluriel : moke devient mike."),
        C('Tu montres le pagne posé juste devant toi :', ['liputa oyo', 'liputa wana', 'liputa mosusu'], 0, "Oyo : celui-ci, tout près. Wana : celui-là, un peu plus loin. Mosusu : un autre."),
        T('Elamba na yo ezali ___, sukola yango.', 'Ton habit est sale, lave-le.', ['mbindo', 'peto', 'sika'], 0, "Mbindo : la saleté. On lave ce qui est sale, pas ce qui est propre (peto) ou neuf (sika)."),
        C("Pour demander « tu veux quelle couleur ? » :", ['Olingi langi nini?', 'Olingi langi boni?', 'Olingi langi wapi?'], 0, "Nini après le nom : langi nini, quelle couleur. Boni demande combien, wapi demande où."),
        T('Mituka ___ ezali na balabala.', "Il y a de grosses voitures sur l'avenue.", ['minene', 'monene', 'mpembe'], 0, "Mituka est le pluriel de motuka : monene devient minene."),
      ],
    },
    {
      id: 'u12-l4', titre: 'Chez le couturier', type: 'dialogue',
      nouveaux: [
        L('mosoni', 'mosoni', 'couturier', 'nom', { autresFr: ['couturière', 'tailleur'], pluriel: 'basoni', classe: '1/2 (mo-/ba-)', note: "Celui qui coud : vient de kosona." }),
        L('kosona', 'kosona', 'coudre', 'verbe', { ex: ['Mosoni asoni elamba na ngai.', 'Le couturier a cousu mon habit.'] }),
        L('komeka', 'komeka', 'essayer', 'verbe', { autresFr: ['goûter', 'mesurer'], ex: ['Meka yango.', 'Essaie-le.'], note: "On essaie un habit, on goûte une sauce : c'est le même verbe." }),
        L('kobongisa', 'kobongisa', 'arranger', 'verbe', { autresFr: ['réparer', 'retoucher', 'préparer'], ex: ['Nakobongisa yango.', 'Je vais l’arranger.'] }),
        L('kokoka', 'kokoka', 'pouvoir', 'verbe', { autresFr: ['suffire', 'être capable'], ex: ['Ekoki!', 'Ça suffit !'], note: "Deux usages très courants : « nakoki » (je peux) et « ekoki ! » (ça suffit, c'est bon)." }),
      ],
      phrases: [],
      dialogue: {
        contexte: "À Bandal, devant l'atelier de Papa Mbuyi, le couturier du quartier, qui coud à sa machine au bord de la rue. Ornella vient essayer l'habit qu'il lui a cousu dans le pagne bleu, pour le mariage de sa cousine.",
        personnes: { A: 'Ornella', B: 'Papa Mbuyi' },
        repliques: [
          R('B', 'Mbote, Ornella! Nasilisi elamba na yo.', "Bonjour, Ornella ! J'ai fini ton habit."),
          R('A', 'Matondi, tata! Nakoki komeka yango?', "Merci, papa ! Je peux l'essayer ?"),
          R('B', 'Ee, meka yango.', "Oui, essaie-le."),
          R('A', 'Tata, ezali monene mingi!', "Papa, il est trop grand !"),
          R('B', 'Likambo te. Nakobongisa yango lelo.', "Pas de problème. Je le retouche aujourd'hui."),
          R('A', 'Mpe ezali molai mingi.', "Et il est trop long, aussi."),
          R('B', 'Nakosona yango lisusu. Yaka lobi.', 'Je vais le recoudre. Reviens demain.'),
          R('A', 'Lobi nakoya. Ntalo boni?', 'Je viendrai demain. Ça fait combien ?'),
          R('B', 'Mama na yo afuti nyonso. Ekoki!', 'Ta mère a déjà tout payé. C’est bon !'),
          R('A', 'Matondi mingi, tata Mbuyi!', 'Merci beaucoup, papa Mbuyi !'),
        ],
      },
      exercices: [
        C("Pourquoi Ornella vient-elle chez Papa Mbuyi ?", ['Pour essayer son habit', 'Pour acheter un pagne', 'Pour apprendre à coudre'], 0, "« Nakoki komeka yango ? » : je peux l'essayer ?"),
        C("Quel est le problème de l'habit ?", ['Il est trop grand et trop long', 'Il est trop petit', "Il n'a pas la bonne couleur"], 0, "« Ezali monene mingi », puis « ezali molai mingi »."),
        C('Quand Ornella doit-elle revenir ?', ['Demain', 'Samedi', 'Dans une semaine'], 0, "« Yaka lobi » : reviens demain."),
        C('Combien Ornella doit-elle payer ?', ['Rien : sa mère a déjà tout payé', 'Mille francs', 'La moitié du prix'], 0, "« Mama na yo afuti nyonso » : ta mère a tout payé."),
      ],
    },
  ],
};
