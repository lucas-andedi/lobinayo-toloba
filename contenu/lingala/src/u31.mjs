// Niveau 4, unité 31 : Prendre soin de soi (contrat §13).
// Feuilleton : à Kisangani, Benny, 16 ans, milieu de terrain de l'équipe du quartier, regarde les matchs jusqu'au milieu de la nuit.
// Sa tante, Mama Néné, le réveille à dix heures ; Coach Serge lui parle de sommeil, d'eau, de nourriture et d'hygiène avant la finale.
// Mots et tournures relevés dans le corpus de textes traduits : mpongi, bolembu, ndoto, kolota ndoto, kotika likaya, kolangwa masanga,
// bopeto, kosukola maboko, nzoto kolongono.
import { L, P, C, T, R } from './lib.mjs';

const tx = (texte) => ({ type: 'texte', texte });
const ast = (texte) => ({ type: 'astuce', texte });
const tab = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exs = (...l) => ({ type: 'exemples', exemples: l.map(([texte, fr, o]) => ({ texte, fr, ...(o ?? {}) })) });

export const fiches = [
  {
    id: 'g-avant-apres',
    titre: 'Avant de manger, après le match : liboso ya et nsima ya',
    resume: "Liboso ya veut dire « avant », nsima ya « après » ; on les fait suivre d'un nom (nsima ya kelasi) ou d'un verbe à l'infinitif (liboso ya kolya).",
    blocs: [
      tx("Tu connais liboso, devant, d'abord, et nsima, après, ensuite. Ajoute ya, et ils deviennent « avant » et « après » quelque chose. Ce qui suit peut être un nom : liboso ya lisano, avant le match ; nsima ya kelasi, après l'école. Ou un verbe, toujours à l'infinitif avec ko- : liboso ya kolya, avant de manger ; nsima ya kosakana, après avoir joué."),
      tab(['Lingala', 'Français'], [
        ['liboso ya kolya', 'avant de manger'],
        ['nsima ya kolya', 'après avoir mangé'],
        ['liboso ya kolala', 'avant de dormir'],
        ['nsima ya kosakana', 'après avoir joué'],
        ['liboso ya lisano', 'avant le match'],
        ['nsima ya kelasi', "après l'école"],
      ]),
      tx("Le verbe après liboso ya ou nsima ya ne change jamais, quelle que soit la personne : c'est le verbe principal qui porte na-, o-, a-. « Nakokende kopota nsima ya kelasi », j'irai courir après l'école ; « Sukola maboko liboso ya kolya », lave-toi les mains avant de manger."),
      tx("Tout seuls, liboso et nsima servent à mettre les actions en ordre : liboso, mela mai ; nsima, pema. D'abord, bois de l'eau ; ensuite, repose-toi."),
      exs(
        ['Sukola maboko liboso ya kolya.', 'Lave-toi les mains avant de manger.'],
        ['Pema mwa moke nsima ya kolya.', 'Repose-toi un peu après avoir mangé.'],
        ['Liboso ya kolala, sukola mino.', 'Avant de dormir, brosse-toi les dents.'],
        ["Nsima ya kelasi, nakokende kopota.", "Après l'école, j'irai courir."],
      ),
      ast("Le français dit « avant de manger » mais « après avoir mangé » ; le lingala est plus simple : le même infinitif dans les deux cas, kolya. Seul le petit mot change."),
    ],
  },
];

export const images = { sukali: 'sucre' };

export const propres = ['Benny', 'Néné', 'Serge'];

export default {
  id: 'u31',
  titre: 'Prendre soin de soi',
  objectif: "Parler du sommeil et de la fatigue, du sport et de la nourriture, de l'alcool et du tabac, et des gestes d'hygiène.",
  grammaire: ['g-avant-apres'],
  culture: {
    titre: 'Courir avant le soleil',
    texte: "À Kisangani comme à Kinshasa, la chaleur décide de l'heure du sport. Dès cinq heures et demie, les bords du fleuve se remplissent de joueurs qui courent par petits groupes, de mamans qui marchent vite, de jeunes qui font des pompes sur le sable. À neuf heures, il fait déjà trop chaud. Le soir, les terrains de quartier reprennent vie jusqu'à la nuit, avec des matchs où l'on joue souvent pieds nus.\n\nPrendre soin de soi passe aussi par des gestes simples. Depuis les épidémies de choléra et d'Ebola, beaucoup de parcelles, d'écoles et de boutiques ont à l'entrée un seau à robinet et un morceau de savon : on se lave les mains en arrivant. L'eau qu'on boit se fait bouillir ou se filtre. Et les parents se méfient de deux ennemis vendus à chaque coin de rue : la cigarette, achetée à l'unité, et les alcools forts en sachet, que des ados boivent en cachette.",
  },
  lecons: [
    {
      id: 'u31-l1', titre: 'Dormir et se reposer', type: 'vocabulaire',
      nouveaux: [
        L('mpongi', 'mpongi', 'sommeil', 'nom', { ex: ['Nazali na mpongi.', "J'ai sommeil."], note: "« Kolala mpongi » : dormir pour de bon. « Mpongi ekangi ngai » : le sommeil m'a pris." }),
        L('bolembu', 'bolembu', 'fatigue', 'nom', { autresFr: ['faiblesse'], classe: '14 (bo-)', note: "De kolemba, se fatiguer (unité 17)." }),
        L('ndoto', 'ndoto', 'rêve', 'nom', { pluriel: 'bandoto', classe: '9/10 (pluriel en ba-)' }),
        L('kolota', 'kolota', 'rêver', 'verbe', { ex: ['Nalotaki ndoto.', "J'ai fait un rêve."], note: "On dit presque toujours « kolota ndoto », rêver un rêve." }),
      ],
      phrases: [
        P('Benny azali na mpongi.', 'Benny a sommeil.'),
        P('Alalaki mpongi te butu mobimba.', "Il n'a pas fermé l'œil de la nuit."),
        P('Nazali na bolembu mingi.', 'Je suis très fatigué.', { vfr: ['Je suis très fatiguée.'] }),
        P('Nalotaki ndoto ya kitoko.', "J'ai fait un beau rêve."),
        P('Lala noki, lobi ozali na lisano.', 'Couche-toi tôt, demain tu as un match.'),
        P('Ndoto yango ebangisaki ngai.', "Ce rêve m'a fait peur."),
        P('Kopema ezali malamu mpo na nzoto.', 'Se reposer, c’est bon pour le corps.'),
        P('Alamukaki na ngonga zomi.', "Il s'est réveillé à dix heures."),
        P('Mpongi ekangi ngai na kelasi.', "Le sommeil m'a pris en classe."),
        P('Bolembu na ye esili.', 'Sa fatigue est passée.'),
      ],
      exercices: [],
    },
    {
      id: 'u31-l2', titre: 'Bouger et bien manger', type: 'vocabulaire',
      nouveaux: [
        L('likaya', 'likaya', 'cigarette', 'nom', { autresFr: ['tabac'], pluriel: 'makaya', classe: '5/6 (li-/ma-)', note: "On « boit » la cigarette : « komela likaya », fumer. « Kotika likaya » : arrêter de fumer." }),
        L('kolangwa', 'kolangwa', "s'enivrer", 'verbe', { autresFr: ['être ivre', 'se soûler'], ex: ['Alangwi.', 'Il est ivre.'], note: "Molangwi : l'ivrogne." }),
        L('sukali', 'sukali', 'sucre', 'nom', { aVerifier: true }),
        L('kilo', 'kilo', 'kilo', 'nom', { pluriel: 'bakilo', note: "« Kozwa kilo » : prendre du poids ; « kokitisa kilo » : en perdre.", aVerifier: true }),
      ],
      phrases: [
        P('Benny asalaka masano mokolo na mokolo.', 'Benny fait du sport tous les jours.'),
        P('Komela likaya te, ebebisaka nzoto.', 'Ne fume pas, ça abîme le corps.'),
        P('Noko atiki likaya.', "L'oncle a arrêté de fumer."),
        P('Moto oyo alangwi.', 'Cet homme est ivre.'),
        P('Komela masanga mingi koleka te.', "Ne bois pas trop d'alcool."),
        P('Sukali mingi ebebisaka mino.', 'Trop de sucre abîme les dents.'),
        P('Lya ndunda mpe mbuma.', 'Mange des légumes et des fruits.'),
        P('Mela mai mingi na ntango ya molunge.', "Bois beaucoup d'eau quand il fait chaud."),
        P('Azwi kilo mibale.', 'Il a pris deux kilos.'),
        P('Kopota mbangu esalisaka motema.', 'Courir fait du bien au cœur.'),
      ],
      exercices: [],
    },
    {
      id: 'u31-l3', titre: 'Avant de manger', type: 'grammaire', fiche: 'g-avant-apres',
      nouveaux: [
        L('bopeto', 'bopeto', 'propreté', 'nom', { autresFr: ['hygiène'], classe: '14 (bo-)', note: "De peto, propre (unité 12)." }),
        L('mikrobe', 'mikrobe', 'microbes', 'nom', { note: "Du français ; on le dit surtout au pluriel.", aVerifier: true }),
      ],
      phrases: [
        P('Sukola maboko liboso ya kolya.', 'Lave-toi les mains avant de manger.'),
        P('Sukola maboko nsima ya kosakana.', 'Lave-toi les mains après avoir joué.'),
        P('Mela mai liboso ya lisano.', "Bois de l'eau avant le match."),
        P('Pema mwa moke nsima ya kolya.', 'Repose-toi un peu après avoir mangé.'),
        P('Bopeto ebatelaka nzoto.', 'La propreté protège le corps.'),
        P('Sabuni ebomaka mikrobe.', 'Le savon tue les microbes.'),
        P('Nsima ya kelasi, nakokende kopota.', "Après l'école, j'irai courir."),
        P('Liboso ya kolala, sukola mino.', 'Avant de dormir, brosse-toi les dents.'),
      ],
      exercices: [
        T('Sukola maboko ___ kolya.', 'Lave-toi les mains avant de manger.', ['liboso ya', 'nsima ya', 'tii'], 0, "Liboso ya : avant. Nsima ya voudrait dire « après avoir mangé »."),
        T('Pema mwa moke ___ kolya.', 'Repose-toi un peu après avoir mangé.', ['nsima ya', 'liboso ya', 'banda'], 0, "Nsima ya : après."),
        C('« Nsima ya kelasi » veut dire :', ["Après l'école", "Avant l'école", "Pendant l'école"], 0, "Nsima : après."),
        C('Après liboso ya, le verbe se met :', ["à l'infinitif, avec ko-", 'au passé, avec -aki', 'au futur'], 0, "Liboso ya kolya, nsima ya kosakana : toujours l'infinitif."),
        T('Mela mai liboso ya ___.', "Bois de l'eau avant le match.", ['lisano', 'kolala', 'kelasi'], 0, "Lisano : le jeu, le match. Liboso ya kolala, ce serait avant de dormir."),
        C('Comment dit-on « avant de dormir » ?', ['liboso ya kolala', 'nsima ya kolala', 'banda kolala'], 0, "Liboso ya + infinitif."),
        C('« Bopeto » veut dire :', ['la propreté', 'la fatigue', 'le sommeil'], 0, "Bo- + peto (propre) : la propreté. Bolembu, la fatigue ; mpongi, le sommeil."),
      ],
    },
    {
      id: 'u31-l4', titre: 'Le matin de la finale', type: 'dialogue',
      nouveaux: [
        L('nzoto-kolongono', 'nzoto kolongono', 'bonne santé', 'expression', { autresFr: ['en bonne santé', 'en forme'], ex: ['Nazali na nzoto kolongono.', 'Je suis en bonne santé.'] }),
        L('bokolongono', 'bokolongono', 'santé', 'nom', { classe: '14 (bo-)', aVerifier: true }),
      ],
      phrases: [],
      dialogue: {
        contexte: "Samedi, sept heures du matin, au terrain de Kisangani. La finale du tournoi de quartier commence à neuf heures. Coach Serge passe en revue ses joueurs, un par un.",
        personnes: { A: 'Benny', B: 'Coach Serge' },
        repliques: [
          R('B', 'Benny, olali malamu?', 'Benny, tu as bien dormi ?'),
          R('A', 'Ee! Nalalaki na ngonga libwa.', "Oui ! Je me suis couché à neuf heures."),
          R('B', 'Malamu. Omeli mai liboso ya koya?', "Bien. Tu as bu de l'eau avant de venir ?"),
          R('A', 'Ee, mpe nalei loso na madesu.', "Oui, et j'ai mangé du riz aux haricots."),
          R('B', 'Masanga te, likaya te?', "Pas d'alcool, pas de cigarette ?"),
          R('A', 'Te! Nalingi kozala na nzoto kolongono.', 'Non ! Je veux être en pleine forme.'),
          R('B', 'Solo. Bokolongono ezali bozwi ya solo.', "C'est vrai. La santé, c'est la vraie richesse."),
          R('A', 'Lelo tokolonga!', "Aujourd'hui, on va gagner !"),
          R('B', 'Liboso ya lisano, sukola elongi mpe mibongisa.', 'Avant le match, lave-toi le visage et prépare-toi.'),
          R('A', 'Namibongisi kala!', 'Je suis prêt depuis longtemps !'),
        ],
      },
      exercices: [
        C("À quelle heure Benny s'est-il couché ?", ['À neuf heures', 'À deux heures du matin', 'À minuit'], 0, "« Nalalaki na ngonga libwa »."),
        C("Qu'a-t-il mangé ?", ['Du riz aux haricots', 'Du pain sucré', 'Rien du tout'], 0, "« Nalei loso na madesu »."),
        C('Pourquoi refuse-t-il l’alcool et la cigarette ?', ['Il veut être en pleine forme', "Il n'a pas d'argent", 'Le coach le regarde'], 0, "« Nalingi kozala na nzoto kolongono »."),
        C('Que dit le coach de la santé ?', ["C'est la vraie richesse", "C'est une affaire de chance", "Ça ne compte pas pour un match"], 0, "« Bokolongono ezali bozwi ya solo »."),
      ],
    },
  ],
};
