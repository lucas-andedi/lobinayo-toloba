// Unité 31 (niveau 4, la vie de tous les jours) : Prendre soin de soi. Le
// feuilleton : à Kananga, commune de Katoka, Mutombo, seize ans, joue au
// football dans l'équipe du quartier ; sa grande sœur Tshibola est élève
// infirmière ; leur grand-père, Kaku Kayembe, a ses vieilles habitudes. Le
// garçon épuisé qui veille trop tard, le sport et l'eau, les habitudes de la
// maison, puis la veille du match.
// Mots relevés dans le corpus de textes traduits (contrat §13) : tulu,
// kucioka, kuikisha, dikisha, kutabalela, makanda a mubidi, manaya, maluvu,
// makanya, misangu yonso, kuowa bianza, pa cibidilu, kudilama.
import { P, L, C, T, R, X, Pe, E, S, M } from './h.mjs';

const texte = (t) => ({ type: 'texte', texte: t });
const astuce = (t) => ({ type: 'astuce', texte: t });
const tableau = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exemples = (...ex) => ({ type: 'exemples', exemples: ex });

export const images = {};

export const fiches = [
  {
    id: 'g-habitude',
    titre: "D'habitude : ntu, utu, tutu…",
    resume: "Pour dire ce qu'on fait d'habitude, on remplace le verbe être (ndi, udi, tudi…) par ntu, utu, tutu, nutu, batu : tutu tudia, d'habitude nous mangeons. Pa cibidilu, « régulièrement », renforce l'idée.",
    blocs: [
      texte("Ndi ndala, c'est « je dors », maintenant. Mais pour parler de ses habitudes (je me couche tôt, nous mangeons des légumes, il fait du sport le samedi), le ciluba change le premier mot : à la place de ndi, udi, tudi…, il met ntu, utu, tutu, nutu, batu. Le verbe qui suit, lui, ne bouge pas. Tu avais aperçu cette forme dans la fiche du présent ; la voici en entier."),
      tableau(['Personne', 'Maintenant', "D'habitude"], [
        ['je', 'ndi ndala', 'ntu ndala'],
        ['tu', 'udi ulala', 'utu ulala'],
        ['il, elle', 'udi ulala', 'utu ulala'],
        ['nous', 'tudi tulala', 'tutu tulala'],
        ['vous', 'nudi nulala', 'nutu nulala'],
        ['ils, elles', 'badi balala', 'batu balala']
      ]),
      texte("Cette forme est partout dans les conseils de santé, parce qu'un conseil parle d'habitudes : batu banua maluvu, ils boivent (d'habitude) de l'alcool ; tutu tuowa bianza, nous nous lavons les mains. Pour insister, ajoute pa cibidilu, régulièrement, ou misangu yonso, toujours. Au négatif, tu entendras citu… to : citu nnua maluvu to, je ne bois jamais d'alcool."),
      exemples(
        X('Ntu ndala too ne dinda.', "D'habitude, je dors jusqu'au matin."),
        X('Tutu tunaya manaya pa cibidilu.', 'Nous faisons du sport régulièrement.'),
        X('Batu banua mayi a bungi.', "D'habitude, ils boivent beaucoup d'eau."),
        X('Utu udia bimpe anyi ?', "Est-ce que tu manges bien, d'habitude ?"),
        X('Kaku utu unua makanya.', "Grand-père fume, d'habitude."),
        X('Citu nnua maluvu to.', "Je ne bois jamais d'alcool.", true)
      ),
      astuce("Repère le tu de ntu, utu, tutu : c'est lui qui annonce l'habitude. Ne le confonds pas avec tudi, nous sommes. Tudi tulala : nous dormons (en ce moment) ; tutu tulala : nous dormons (d'habitude). Une seule lettre change, tout le sens aussi.")
    ]
  }
];

const mutombo = (pose, regard, bulle = null, tenue = 'sport', tient = null) => Pe('Mutombo', 'ado', 'm', tenue, 'ebene', 'ras', pose, regard, tient, bulle);
const tshibola = (pose, regard, bulle = null, tenue = 'blouse', tient = null) => Pe('Tshibola', 'adulte', 'f', tenue, 'brun', 'chignon', pose, regard, tient, bulle);
const kayembe = (pose, regard, bulle = null) => Pe('Kaku Kayembe', 'aine', 'm', 'boubou', 'cacao', 'gris', pose, regard, null, bulle);

export const unite = {
  id: 'u31',
  titre: 'Prendre soin de soi',
  objectif: 'Parler du sommeil et de la fatigue, du sport, de l’eau et de la nourriture, de l’alcool et du tabac, se laver les mains, et dire ce que l’on fait d’habitude.',
  grammaire: ['g-habitude'],
  culture: {
    titre: 'Makanda a mubidi : les forces du corps',
    texte:
      "Pour parler de la santé, le ciluba dit volontiers makanda a mubidi, les forces du corps. Prendre soin de sa santé, c'est kutabalela makanda a mubidi : les garder comme on garde un champ. À Kananga, les infirmières des centres de santé le répètent dans les causeries du matin : dormir assez, boire de l'eau propre, se laver les mains avant de manger et après les toilettes, manger des légumes, des feuilles de manioc et du poisson, pas seulement du pain et des boissons sucrées.\n\nL'alcool, maluvu, a toute sa place dans les fêtes du Kasaï, du vin de palme des villages aux bières de la ville, et le tabac, makanya, se fume encore beaucoup chez les anciens. Le ciluba dit d'ailleurs kunua makanya, « boire le tabac ». Les jeunes en parlent avec leurs grands-parents en mesurant leurs mots : on ne fait pas la leçon à un aîné, on lui demande plutôt comment il se sent, et on lui parle de ses petits-enfants."
  },
  lecons: [
    {
      id: 'u31-l1', titre: 'Le sommeil et la fatigue', type: 'vocabulaire',
      lex: [
        L('tulu', 'tulu', 'sommeil', 'nom', { cl: '13 (tu-)', ex: ['Mutombo udi ulala tulu tukole.', 'Mutombo dort profondément.'], note: 'Kulala tulu tukole : dormir d’un sommeil profond.' }),
        L('kucioka', 'kucioka', 'être fatigué', 'verbe', { af: ['se fatiguer'], ex: ['Ndi mucioke.', 'Je suis fatigué.'], note: 'On dit surtout ndi mucioke ; à plusieurs, tudi bacioke.' }),
        L('kuikisha', 'kuikisha', 'se reposer', 'verbe', { ex: ['Ikisha kakese.', 'Repose-toi un peu.'] }),
        L('dikisha', 'dikisha', 'repos', 'nom', { af: ['vacances'], cl: '5 (di-)', ex: ['Mubidi udi ne dijinga dia dikisha.', 'Le corps a besoin de repos.'] }),
        L('kutabalela', 'kutabalela', 'prendre soin de', 'verbe', { af: ["s'occuper de", 'veiller sur'], ex: ['Tabalela mubidi webe.', 'Prends soin de ton corps.'] }),
        L('makanda-a-mubidi', 'makanda a mubidi', 'santé', 'expression', { af: ['forces physiques'], ex: ['Makanda ebe a mubidi adi ne mushinga.', 'Ta santé est précieuse.'], note: 'Mot à mot « les forces du corps ».' })
      ],
      phrases: [
        P('Mutombo udi ulala tulu tukole.', 'Mutombo dort profondément.'),
        P('Ndi mucioke.', 'Je suis fatigué.', { vf: ['Je suis fatiguée.'] }),
        P('Ikisha kakese.', 'Repose-toi un peu.'),
        P('Mubidi udi ne dijinga dia dikisha.', 'Le corps a besoin de repos.'),
        P('Tabalela mubidi webe.', 'Prends soin de ton corps.'),
        P('Makanda ebe a mubidi adi ne mushinga.', 'Ta santé est précieuse.'),
        P('Mutombo udi mucioke be.', 'Mutombo est très fatigué.'),
        P('Tabalela makanda ebe a mubidi.', 'Prends soin de ta santé.'),
        P('Ndi mucioke, ndi musue kulala.', 'Je suis fatigué, je veux dormir.')
      ],
      scene: {
        decor: 'chambre', moment: 'matin', paysage: 'aucun',
        personnages: [
          mutombo('allonge', 'droite', 'Ndi mucioke.', 'tshirt'),
          tshibola('parle', 'gauche', 'Ikisha kakese.', 'pagne')
        ],
        objets: ['telephone', 'lit'],
        recit: "Six heures et demie, à Katoka. Mutombo devait partir à l'entraînement, mais il est encore couché, le téléphone à côté de l'oreiller : il a regardé des matchs jusqu'à deux heures du matin. Sa grande sœur Tshibola ouvre la fenêtre.",
        echange: [
          E('Mutombo', 'Ndi mucioke, ndi musue kulala.', 'Je suis fatigué, je veux dormir.'),
          E('Tshibola', 'Mubidi udi ne dijinga dia dikisha.', 'Le corps a besoin de repos.'),
          E('Tshibola', 'Tabalela mubidi webe, Mutombo.', 'Prends soin de ton corps, Mutombo.')
        ]
      },
      situations: [
        S("Tu as porté de l'eau toute la matinée. Ta tante te demande pourquoi tu t'assois si lourdement.", ['Ndi mucioke.', 'Ndi musue kunaya.', 'Mutombo udi ulala tulu tukole.'], 0, 'ndi mucioke : je suis fatigué.'),
        S("Ta mère rentre du marché épuisée. Tu lui proposes une chaise.", ['Ikisha kakese, mamu.', 'Tabalela mubidi webe.', 'Ndi mucioke.'], 0, 'ikisha : repose-toi.'),
        S("Ton petit frère s'est endormi sur la natte au milieu du bruit. Ton père demande s'il faut le réveiller.", ['Udi ulala tulu tukole.', 'Udi mucioke be.', 'Mubidi udi ne dijinga dia dikisha.'], 0, 'kulala tulu tukole : dormir profondément.'),
        S("Ton ami ne mange plus et travaille la nuit pour ses examens. Tu t'inquiètes pour lui.", ['Makanda ebe a mubidi adi ne mushinga.', 'Ikisha kakese.', 'Ndi musue kulala.'], 0, 'makanda a mubidi : la santé.')
      ],
      plusLoin: [
        M('butekete', 'la fatigue, la faiblesse'),
        M('bukalanga', 'la bonne santé, la vigueur', true),
        M('bacioke', 'fatigués'),
        M('kupangila tulu', 'ne pas arriver à dormir', true),
        M('kuikishila', 'se reposer (quelque part)', true)
      ]
    },
    {
      id: 'u31-l2', titre: 'Bouger, boire, se laver', type: 'vocabulaire',
      lex: [
        L('kunaya-manaya', 'kunaya manaya', 'faire du sport', 'expression', { af: ['jouer'], ex: ['Mutombo udi unaya manaya dinda dionso.', 'Mutombo fait du sport chaque matin.'], note: 'Manaya, pluriel de dinaya, le jeu : les jeux, le sport.' }),
        L('maluvu', 'maluvu', 'alcool', 'nom', { af: ['boisson alcoolisée', 'vin de palme'], cl: '6 (ma-)', ex: ['Maluvu adi anyanga mubidi.', "L'alcool abîme le corps."] }),
        L('makanya', 'makanya', 'tabac', 'nom', { af: ['cigarette'], cl: '6 (ma-)', ex: ['Dinua dia makanya didi dibi.', 'Fumer est mauvais.'], note: 'Fumer se dit « boire le tabac » : kunua makanya. Le programme écrit aussi mfuanka.' }),
        L('misangu-yonso', 'misangu yonso', 'toujours', 'expression', { af: ['chaque fois'], ex: ['Owa bianza misangu yonso.', 'Lave-toi toujours les mains.'], note: 'Mot à mot « toutes les fois » : misangu est le pluriel de musangu.' }),
        L('kuowa-bianza', 'kuowa bianza', 'se laver les mains', 'expression', { ex: ['Tudi tuowa bianza kumpala kua kudia.', 'Nous nous lavons les mains avant de manger.'] })
      ],
      phrases: [
        P('Mutombo udi unaya manaya dinda dionso.', 'Mutombo fait du sport chaque matin.'),
        P('Maluvu adi anyanga mubidi.', "L'alcool abîme le corps."),
        P('Dinua dia makanya didi dibi.', 'Fumer est mauvais.', { vf: ['Fumer, c’est mauvais.'] }),
        P('Owa bianza misangu yonso.', 'Lave-toi toujours les mains.'),
        P('Tudi tuowa bianza kumpala kua kudia.', 'Nous nous lavons les mains avant de manger.'),
        P('Nua mayi a bungi.', "Bois beaucoup d'eau."),
        P('Kaku udi unua makanya.', 'Grand-père fume.'),
        P('Mutombo kena unua maluvu to.', "Mutombo ne boit pas d'alcool."),
        P('Udi ne cia kudia matamba ne mushipa.', 'Tu dois manger des feuilles de manioc et du poisson.')
      ],
      scene: {
        decor: 'terrain-foot', moment: 'matin', paysage: 'terre-rouge',
        personnages: [
          mutombo('court', 'droite', 'Nua mayi a bungi !'),
          Pe('Kalonji', 'ado', 'm', 'sport', 'cannelle', 'courts', 'debout', 'gauche', 'bidon', null)
        ],
        objets: ['ballon', 'eau', 'bidon'],
        recit: "Samedi, sept heures, sur le terrain de terre de Katoka. Mutombo a enfin dormi ; il court ses tours de terrain avec Kalonji, son coéquipier. Au bord du terrain, un bidon d'eau passe de main en main.",
        echange: [
          E('Mutombo', 'Nua mayi a bungi, Kalonji !', "Bois beaucoup d'eau, Kalonji !"),
          E('Kalonji', 'Tudi tunaya manaya dinda dionso.', 'Nous faisons du sport chaque matin.', true),
          E('Mutombo', 'Maluvu adi anyanga mubidi.', "L'alcool abîme le corps.")
        ]
      },
      situations: [
        S("Avant le repas, ton petit cousin s'assoit les mains pleines de terre.", ['Owa bianza misangu yonso.', 'Nua mayi a bungi.', 'Ikisha kakese.'], 0, 'kuowa bianza : se laver les mains, misangu yonso : toujours.'),
        S("À une fête, on te tend un verre de bière. Tu expliques à ton cousin pourquoi tu refuses.", ['Maluvu adi anyanga mubidi.', 'Tudi tuowa bianza kumpala kua kudia.', 'Mutombo udi unaya manaya dinda dionso.'], 0, 'maluvu : l’alcool.'),
        S("Ton camarade a la tête qui tourne après le match sous le soleil.", ['Nua mayi a bungi.', 'Owa bianza misangu yonso.', 'Dinua dia makanya didi dibi.'], 0, 'nua mayi a bungi : bois beaucoup d’eau.'),
        S("Ton oncle allume une cigarette à côté du bébé. Tu le dis à ta mère, inquiet.", ['Dinua dia makanya didi dibi.', 'Mutombo kena unua maluvu to.', 'Nua mayi a bungi.'], 0, 'dinua dia makanya : le fait de fumer.')
      ],
      plusLoin: [
        M('mfuanka', 'le tabac'),
        M('dinua', 'le fait de boire'),
        M('bunuavi', "l'ivrognerie", true),
        M('mankenda a mubidi', "l'hygiène du corps"),
        M('kunua makanya', 'fumer'),
        M('kulekela kunua', 'arrêter de boire')
      ]
    },
    {
      id: 'u31-l3', titre: "D'habitude…", type: 'grammaire', fiche: 'g-habitude',
      lex: [
        L('pa-cibidilu', 'pa cibidilu', "d'habitude", 'expression', { af: ['régulièrement'], ex: ['Tutu tunaya manaya pa cibidilu.', 'Nous faisons du sport régulièrement.'], note: 'De cibidilu, l’habitude.' })
      ],
      phrases: [
        P('Ntu ndala too ne dinda.', "D'habitude, je dors jusqu'au matin."),
        P('Tutu tunaya manaya pa cibidilu.', 'Nous faisons du sport régulièrement.'),
        P('Batu banua mayi a bungi.', "D'habitude, ils boivent beaucoup d'eau."),
        P('Utu udia bimpe anyi ?', "Est-ce que tu manges bien, d'habitude ?"),
        P('Kaku utu unua makanya.', "Grand-père fume, d'habitude."),
        P('Tutu tuowa bianza misangu yonso.', 'Nous nous lavons toujours les mains.'),
        P('Citu nnua maluvu to.', "Je ne bois jamais d'alcool.", { av: true })
      ],
      exercices: [
        T('___ ndala too ne dinda.', "D'habitude, je dors jusqu'au matin.", ['Ntu', 'Ndi', 'Tutu'], 0, "je, d'habitude : ntu. Ndi ndala, c'est « je dors » maintenant."),
        T('Tutu ___ manaya pa cibidilu.', 'Nous faisons du sport régulièrement.', ['tunaya', 'banaya', 'unaya'], 0, 'Après tutu, le verbe garde la marque de « nous » : tu-naya.'),
        C("Comment dit-on « D'habitude, ils boivent beaucoup d'eau » ?", ['Batu banua mayi a bungi.', 'Badi banua mayi a bungi.', 'Tutu tunua mayi a bungi.'], 0, "ils, d'habitude : batu."),
        C('Quelle phrase parle de ce qui se passe maintenant ?', ['Tudi tulala.', 'Tutu tulala.', 'Batu balala.'], 0, "tudi : maintenant ; tutu, batu : d'habitude."),
        T('Kaku ___ unua makanya.', "Grand-père fume, d'habitude.", ['utu', 'ntu', 'batu'], 0, "il, d'habitude : utu."),
        C('Que veut dire « pa cibidilu » ?', ['Régulièrement', 'Jamais', 'Hier'], 0, 'cibidilu : l’habitude.'),
        T('Utu udia ___ anyi ?', "Est-ce que tu manges bien, d'habitude ?", ['bimpe', 'mubi', 'kale'], 0, 'bimpe : bien.'),
        C("Comment dit-on « Je ne bois jamais d'alcool » ?", ['Citu nnua maluvu to.', 'Ntu nnua maluvu.', 'Kaku utu unua maluvu.'], 0, "Le négatif de l'habitude : citu… to.", true)
      ],
      scene: {
        decor: 'cuisine-cour', moment: 'soir', paysage: 'terre-rouge',
        personnages: [
          kayembe('assis', 'droite', 'Ntu ndala too ne dinda.'),
          tshibola('parle', 'gauche', 'Utu udia bimpe anyi ?', 'pagne'),
          mutombo('mange', 'gauche', null, 'tshirt')
        ],
        objets: ['mbabula', 'marmite', 'assiette'],
        recit: "Dimanche soir, dans la cuisine de la cour. Tshibola, qui revient de son stage au centre de santé, interroge son grand-père sur ses habitudes, comme on le lui a appris. Kaku Kayembe s'amuse de la voir jouer à l'infirmière.",
        echange: [
          E('Tshibola', 'Kaku, utu udia bimpe anyi ?', "Grand-père, tu manges bien, d'habitude ?"),
          E('Kaku Kayembe', 'Eyo. Ntu ndala too ne dinda.', "Oui. D'habitude, je dors jusqu'au matin."),
          E('Tshibola', 'Kadi utu unua makanya.', "Mais tu fumes, d'habitude.")
        ]
      },
      situations: [
        S("Le médecin demande à ta mère si toute la famille boit de l'eau propre. Elle répond que oui, d'habitude.", ['Tutu tunua mayi a bungi.', 'Tudi tunua mayi a bungi.', 'Batu banua maluvu.'], 0, "tutu : nous, d'habitude.", true),
        S("Un voisin demande si ton équipe et toi faites du sport. Tu réponds : oui, régulièrement.", ['Eyo, tutu tunaya manaya pa cibidilu.', 'Eyo, ndi mucioke.', 'Eyo, citu nnua maluvu to.'], 0, "Avec ton équipe : tutu… pa cibidilu, nous… régulièrement.", true),
        S("Tes cousins te taquinent parce que tu refuses toujours la bière aux fêtes. Tu t'expliques.", ['Citu nnua maluvu to.', 'Kaku utu unua makanya.', 'Utu udia bimpe anyi ?'], 0, 'citu… to : je ne… jamais.', true),
        S("Ta tante veut savoir si ton petit frère mange bien d'habitude. Tu lui poses la question.", ['Utu udia bimpe anyi ?', 'Udi udia bimpe.', 'Tutu tulala.'], 0, "utu : tu, d'habitude.")
      ]
    },
    {
      id: 'u31-l4', titre: 'La veille du match', type: 'dialogue',
      lex: [
        L('kudilama', 'kudilama', 'prendre soin de soi', 'verbe', { af: ['se garder', 'se préserver'], ex: ['Dilama bimpe.', 'Prends bien soin de toi.'], note: 'De kulama, garder, avec di- : « se garder soi-même ».' })
      ],
      dialogue: {
        contexte: "Vendredi soir, la veille de la finale du tournoi de Katoka. Mutombo a de nouveau son téléphone à la main. Tshibola s'assoit à côté de lui dans le salon.",
        personnes: { A: 'Tshibola', B: 'Mutombo' },
        repliques: [
          R('A', 'Mutombo, malaba udi unaya. Lala lukasa.', 'Mutombo, demain tu joues. Couche-toi tôt.', true),
          R('B', 'Ciena mucioke to, yaya.', "Je ne suis pas fatigué, grande sœur.", true),
          R('A', 'Mubidi udi ne dijinga dia dikisha.', 'Le corps a besoin de repos.'),
          R('B', 'Bimpe. Ndi nnua mayi kumpala.', "D'accord. Je bois de l'eau d'abord.", true),
          R('A', 'Wakadia anyi ?', 'Tu as mangé ?'),
          R('B', 'Eyo, ngakadia bidia ne matamba.', "Oui, j'ai mangé du bidia avec des feuilles de manioc."),
          R('A', 'Bimpe be. Dilama bimpe.', 'Très bien. Prends bien soin de toi.'),
          R('B', 'Tuasakidila, yaya. Shala bimpe.', 'Merci, grande sœur. Bonne nuit.')
        ]
      },
      exercices: [
        C('Pourquoi Tshibola veut-elle que Mutombo se couche tôt ?', ['Il joue la finale demain', 'Il a de la fièvre', 'Il doit aller au marché'], 0, '« Malaba udi unaya. »'),
        C('Que dit Mutombo au début ?', ["Qu'il n'est pas fatigué", "Qu'il a faim", "Qu'il a mal au pied"], 0, '« Ciena mucioke to. »'),
        C("Qu'a-t-il mangé ?", ['Du bidia avec des feuilles de manioc', 'Du pain', 'Rien du tout'], 0, '« Ngakadia bidia ne matamba. »'),
        C('Que boit-il avant de dormir ?', ["De l'eau", 'Du café', "De l'alcool"], 0, '« Ndi nnua mayi kumpala. »')
      ],
      scene: {
        decor: 'salon', moment: 'nuit', paysage: 'aucun',
        personnages: [
          tshibola('parle', 'droite', 'Dilama bimpe.', 'pagne'),
          mutombo('assis', 'gauche', 'Ciena mucioke to.', 'tshirt', 'telephone')
        ],
        objets: ['verre', 'eau', 'television'],
        recit: "Vingt-deux heures, au salon. La télévision est éteinte ; seul l'écran du téléphone de Mutombo éclaire son visage. Tshibola pose un verre d'eau sur la petite table."
      },
      situations: [
        S("Ta meilleure amie part en voyage à Kinshasa. Au moment de la quitter, tu lui souhaites de se ménager.", ['Dilama bimpe.', 'Ikisha kakese.', 'Ndi mucioke.'], 0, 'kudilama : prendre soin de soi.'),
        S("Ta sœur te demande si tu es épuisé. Tu te sens en forme.", ['Ciena mucioke to.', 'Ndi mucioke be.', 'Mubidi udi ne dijinga dia dikisha.'], 0, 'ciena mucioke to : je ne suis pas fatigué.', true),
        S("Le coach demande ce que tu as mangé avant le match.", ['Ngakadia bidia ne matamba.', 'Ndi nnua mayi kumpala.', 'Tutu tunaya manaya pa cibidilu.'], 0, 'ngakadia : j’ai mangé (le passé en -aka-).')
      ]
    }
  ]
};
