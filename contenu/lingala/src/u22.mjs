// Niveau 3, unité 22 : Le village et le quartier (contrat §10).
// Feuilleton : Chadrack, de Kingasani (Kinshasa), passe les vacances chez son grand-père, Koko Ekofo, à Bolenge près de Mbandaka ;
// puis sa cousine Bolumbu l'accompagne à Kinshasa et découvre la ville.
// Vocabulaire du programme national (livre de 3e année, « Libota-Mboka », « Engumba » ; guide de 1re année, « Ngonga ya mangbele ») :
// mboka, kapita ya mboka, sambole, bwanya, engumba, magazini, masuwa, Mbandaka.
import { L, P, C, T, R } from './lib.mjs';

const tx = (texte) => ({ type: 'texte', texte });
const ast = (texte) => ({ type: 'astuce', texte });
const tab = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exs = (...l) => ({ type: 'exemples', exemples: l.map(([texte, fr, o]) => ({ texte, fr, ...(o ?? {}) })) });

export const fiches = [
  {
    id: 'g-situer',
    titre: 'Près du marché, de l’autre côté du fleuve : se situer',
    resume: "Pene na (près de), mosika na (loin de), liboso ya (devant), nsima ya (derrière), katikati ya (au milieu de), ngambo ya (de l'autre côté de) ; et « il y a » se dit ezali na.",
    blocs: [
      tx("Pour expliquer où tu habites, où est la source du village ou le marché du quartier, il te faut deux choses : des mots pour placer un lieu par rapport à un autre, et une façon de dire « il y a ». Tu connais déjà na (à, dans) et likolo ya, na nse ya (sur, sous). Voici la suite."),
      tab(['Lingala', 'Français', 'Exemple'], [
        ['pene na', 'près de', 'pene na zando'],
        ['mosika na', 'loin de', 'mosika na mboka'],
        ['liboso ya', 'devant', 'liboso ya ndako'],
        ['nsima ya', 'derrière', 'nsima ya ndako ya Nzambe'],
        ['katikati ya', 'au milieu de, entre', 'katikati ya kartie'],
        ['na ngambo ya', "de l'autre côté de", 'na ngambo ya ebale'],
        ['pembeni ya', 'à côté de, au bord de', 'pembeni ya nzela'],
      ]),
      tx("Remarque que pene et mosika se construisent avec na, et les autres avec ya. Le lieu se met ensuite avec kozala : « ndako na biso ezali pene na zando », notre maison est près du marché."),
      tx("« Il y a » se dit ezali na, mot à mot « c'est avec » : « na mboka, ezali na liziba moko », au village, il y a une source. Au négatif, te à la fin : « na kartie na biso, magazini ezali te », dans notre quartier, il n'y a pas de magasin. Pour une habitude, -aka : « na zando, ezalaka na bato ebele », au marché, il y a toujours beaucoup de monde."),
      exs(
        ['Ndako na biso ezali pene na zando.', 'Notre maison est près du marché.'],
        ['Mboka na biso ezali na ngambo ya ebale.', 'Notre village est de l’autre côté du fleuve.'],
        ['Na mboka, ezali na liziba moko.', 'Au village, il y a une source.'],
        ['Kelasi ezali nsima ya ndako ya Nzambe.', "L'école est derrière l'église."],
      ),
      ast("Pour décrire ton quartier, commence par le grand repère que tout le monde connaît (le marché, l'église, le rond-point), puis place le reste par rapport à lui. C'est ainsi qu'on explique le chemin à Kinshasa, où beaucoup de rues n'ont pas de nom affiché."),
    ],
  },
];

export const images = {
  mbila: 'palmier', magazini: 'boutique',
};

export const propres = ['Chadrack', 'Ekofo', 'Bolenge', 'Kingasani'];

export default {
  id: 'u22',
  titre: 'Le village et le quartier',
  objectif: "Décrire son village ou son quartier, parler du chef et des anciens, de la ville, et dire où se trouvent les lieux.",
  grammaire: ['g-situer'],
  culture: {
    titre: 'Mboka : le village, et chez soi',
    texte: "En lingala, mboka veut dire à la fois le village, le pays et la ville où l'on vit. Un Kinois qui dit « nakei na mboka » peut parler du village de ses parents, qu'il n'a parfois jamais vu. Car la plupart des familles de Kinshasa viennent d'ailleurs : de l'Équateur, du Kasaï, du Bandundu, du Kongo-Central. Pendant les grandes vacances, beaucoup d'enfants partent « au village » chez un grand-parent.\n\nLà-bas, la journée suit le soleil : on va puiser l'eau à la source, on ramasse le bois pour le feu, on aide aux champs. Le village a son chef, qu'on va saluer en arrivant, et ses anciens, qui règlent les disputes sous l'arbre à palabres. Le soir, sans courant, on s'assoit autour du feu pour les contes et les devinettes. En ville, le quartier a aussi son chef, le chef de quartier, et chacun s'y repère par les marchés, les églises, les arrêts de bus et les magasins plutôt que par les noms des rues.",
  },
  lecons: [
    {
      id: 'u22-l1', titre: 'Au village', type: 'vocabulaire',
      nouveaux: [
        L('kapita', 'kapita', 'chef du village', 'nom', { autresFr: ['chef'], pluriel: 'bakapita', classe: '9/10 (pluriel en ba-)', note: "« Kapita ya mboka » : le chef du village, comme dans le guide de 1re année. On dit aussi mokonzi ya mboka." }),
        L('mobange', 'mobange', 'vieillard', 'nom', { autresFr: ['ancien', 'personne âgée'], pluriel: 'mibange', note: "Le pluriel est mibange. Les mibange ya mboka, ce sont les anciens qui conseillent le chef." }),
        L('nkoni', 'nkoni', 'bois de chauffage', 'nom', { autresFr: ['bois'], pluriel: 'bankoni', classe: '9/10 (pluriel en ba-)' }),
        L('kotoka', 'kotoka', 'puiser', 'verbe', { ex: ['Kende kotoka mai.', "Va puiser de l'eau."], note: "Se dit surtout de l'eau : kotoka mai. Avec motoki (la sueur), il veut dire transpirer." }),
        L('liziba', 'liziba', 'source', 'nom', { autresFr: ['fontaine', "point d'eau"], pluriel: 'maziba', classe: '5/6 (li-/ma-)' }),
        L('mbila', 'mbila', 'palmier à huile', 'nom', { autresFr: ['palmier', 'noix de palme'], pluriel: 'bambila', classe: '9/10 (pluriel en ba-)', note: "De lui viennent l'huile de palme (mafuta ya mbila), le vin de palme et les noix de la sauce moambe." }),
        L('sambole', 'sambole', 'devinette', 'nom', { autresFr: ['jeu de devinettes'], note: "Le jeu du soir avec le grand-père, dans le livre de lecture de 3e année : il pose une devinette, les enfants cherchent la réponse.", aVerifier: true }),
      ],
      phrases: [
        P('Kapita ya mboka ayambi biso.', 'Le chef du village nous a accueillis.'),
        P('Mibange bafandi na nse ya nzete.', "Les anciens sont assis sous l'arbre."),
        P('Na ntongo, tokendeki kotoka mai na liziba.', "Le matin, nous sommes allés puiser de l'eau à la source."),
        P('Liziba ezali mosika te.', "La source n'est pas loin."),
        P('Bana bamemi nkoni na ndako.', 'Les enfants ont rapporté le bois à la maison.'),
        P('Mama apelisi moto na nkoni.', 'Maman a allumé le feu avec du bois.'),
        P('Mbila ezali ebele na mboka.', 'Il y a beaucoup de palmiers au village.'),
        P('Na mpokwa, tosakanaka sambole na koko.', 'Le soir, nous jouons aux devinettes avec grand-père.'),
        P('Mobange oyo ayebi makambo mingi.', 'Ce vieil homme sait beaucoup de choses.'),
        P('Mboka na biso ezali kimia.', 'Notre village est calme.'),
      ],
      exercices: [],
    },
    {
      id: 'u22-l2', titre: 'Mon quartier en ville', type: 'vocabulaire',
      nouveaux: [
        L('engumba', 'engumba', 'ville', 'nom', { autresFr: ['cité'], pluriel: 'bingumba', classe: '7/8 (e-/bi-)', note: "Le mot des livres d'école. Dans la rue, à Kinshasa, on dit plus souvent mboka, et « na ville » pour le centre." }),
        L('kartie', 'kartie', 'quartier', 'nom', { pluriel: 'bakartie', note: "Du français « quartier ». « Bato ya kartie » : les gens du quartier.", aVerifier: true }),
        L('magazini', 'magazini', 'magasin', 'nom', { autresFr: ['boutique'], pluriel: 'bamagazini', note: 'Le mot du livre de lecture de 3e année.' }),
        L('kotonga', 'kotonga', 'construire', 'verbe', { autresFr: ['bâtir', 'coudre', 'tresser'], ex: ['Tata azali kotonga ndako.', 'Papa construit une maison.'], note: "Bâtir une maison, mais aussi tresser (kotonga suki, kotonga kitunga) et coudre." }),
        L('makelele', 'makelele', 'bruit', 'nom', { autresFr: ['vacarme', 'tapage'], classe: '6 (ma-)', note: "« Bosala makelele te ! » : ne faites pas de bruit !" }),
        L('robine', 'robine', 'robinet', 'nom', { pluriel: 'barobine', note: "Du français. « Mai ya robine » : l'eau du robinet.", aVerifier: true }),
      ],
      phrases: [
        P('Nafandaka na kartie ya Kingasani.', "J'habite le quartier de Kingasani."),
        P('Kinshasa ezali engumba monene.', 'Kinshasa est une grande ville.'),
        P('Na kartie na biso, makelele ezali mingi.', 'Dans notre quartier, il y a beaucoup de bruit.'),
        P('Tata azali kotonga ndako ya sika.', 'Papa construit une nouvelle maison.'),
        P('Magazini ezali pene na ndako na biso.', 'Le magasin est près de chez nous.'),
        P('Nasombaki mungwa na magazini.', "J'ai acheté du sel au magasin."),
        P('Lelo, robine ezali na mai te.', "Aujourd'hui, il n'y a pas d'eau au robinet."),
        P('Bosala makelele te!', 'Ne faites pas de bruit !'),
        P('Engumba eleki mboka na makelele.', 'La ville est plus bruyante que le village.'),
        P('Mama atongaki suki na ngai.', "Maman m'a tressé les cheveux."),
      ],
      exercices: [],
    },
    {
      id: 'u22-l3', titre: 'Où est-ce ?', type: 'grammaire', fiche: 'g-situer',
      nouveaux: [
        L('ngambo', 'ngambo', 'autre côté', 'nom', { autresFr: ['rive', 'côté'], ex: ['Na ngambo ya ebale.', "De l'autre côté du fleuve."] }),
        L('ndelo', 'ndelo', 'limite', 'nom', { autresFr: ['frontière', 'bord'], pluriel: 'bandelo', ex: ['Ndelo ya mboka.', 'La limite du village.'] }),
      ],
      phrases: [
        P('Ndako na biso ezali pene na zando.', 'Notre maison est près du marché.'),
        P('Liziba ezali mosika na mboka te.', "La source n'est pas loin du village."),
        P('Kelasi ezali nsima ya ndako ya Nzambe.', "L'école est derrière l'église."),
        P('Mboka na biso ezali na ngambo ya ebale.', "Notre village est de l'autre côté du fleuve."),
        P('Na mboka, ezali na liziba moko.', 'Au village, il y a une source.'),
        P('Na kartie na biso, magazini ezali te.', "Dans notre quartier, il n'y a pas de magasin."),
        P('Zando ezali katikati ya kartie.', 'Le marché est au milieu du quartier.'),
        P('Ndelo ya mboka ezali pene na ebale.', 'La limite du village est près du fleuve.'),
      ],
      exercices: [
        C('Comment dit-on « près du marché » ?', ['pene na zando', 'mosika na zando', 'nsima ya zando'], 0, "Pene na : près de. Mosika na : loin de. Nsima ya : derrière."),
        T('Kelasi ezali ___ ya ndako ya Nzambe.', "L'école est derrière l'église.", ['nsima', 'liboso', 'katikati'], 0, "Nsima ya : derrière. Liboso ya serait devant ; katikati ya, au milieu de."),
        T('Na mboka, ezali ___ liziba moko.', 'Au village, il y a une source.', ['na', 'ya', 'te'], 0, "« Il y a » : ezali na."),
        C('« Na ngambo ya ebale » veut dire :', ["De l'autre côté du fleuve", 'Au milieu du fleuve', 'Sous le fleuve'], 0, "Ngambo : l'autre côté, l'autre rive."),
        T('Zando ezali ___ ya kartie.', 'Le marché est au milieu du quartier.', ['katikati', 'ngambo', 'ndelo'], 0, "Katikati ya : au milieu de."),
        C("Pour dire « il n'y a pas de magasin », on dit :", ['Magazini ezali te.', 'Magazini ezali.', 'Magazini te ezali.'], 0, "La négation te se met à la toute fin : magazini ezali te."),
        T('Liziba ezali ___ na mboka te.', "La source n'est pas loin du village.", ['mosika', 'nsima', 'liboso'], 0, "Mosika na : loin de. Avec te à la fin : pas loin."),
        C('« Ndelo ya mboka » veut dire :', ['La limite du village', 'Le chef du village', 'La source du village'], 0, "Ndelo : la limite, la frontière. Le chef, c'est kapita ; la source, liziba."),
      ],
    },
    {
      id: 'u22-l4', titre: 'Ville ou village ?', type: 'dialogue',
      nouveaux: [
        L('kobosana', 'kobosana', 'oublier', 'verbe', { ex: ['Nakobosana yo te.', "Je ne t'oublierai pas."] }),
        L('bwanya', 'bwanya', 'sagesse', 'nom', { classe: '14 (bo-)', note: "Le mot du livre de 3e année : les devinettes du grand-père donnent « nsai mpe bwanya », la joie et la sagesse." }),
      ],
      phrases: [],
      dialogue: {
        contexte: "Le dernier soir des vacances, à Kingasani. Bolumbu, la cousine du village, repart demain matin en bateau pour Mbandaka. Assis devant la parcelle, les deux cousins comparent la ville et le village.",
        personnes: { A: 'Bolumbu', B: 'Chadrack' },
        repliques: [
          R('A', 'Chadrack, olingi engumba to mboka?', 'Chadrack, tu préfères la ville ou le village ?'),
          R('B', 'Nalingi mboka. Kimia ezali mingi.', "Je préfère le village. C'est tellement calme."),
          R('A', 'Kasi na engumba, magazini ezali ebele!', 'Mais en ville, il y a plein de magasins !'),
          R('B', 'Ee, kasi makelele mpe ebele!', 'Oui, mais plein de bruit aussi !'),
          R('A', 'Na mboka, tomelaka mai ya liziba.', "Au village, on boit l'eau de la source."),
          R('B', 'Mpe na mpokwa, tosakanaka sambole na koko.', 'Et le soir, on joue aux devinettes avec grand-père.'),
          R('A', 'Sambole ya koko epesaka bwanya.', 'Les devinettes de grand-père rendent sage.'),
          R('B', 'Solo. Nakobosana mboka te.', "C'est vrai. Je n'oublierai pas le village."),
          R('A', 'Mpe ngai, nakobosana Kinshasa te!', "Et moi, je n'oublierai pas Kinshasa !"),
          R('B', 'Bongo, mobu oyo ekoya, ozonga!', "Alors, l'année prochaine, reviens !"),
        ],
      },
      exercices: [
        C('Que préfère Chadrack ?', ['Le village', 'La ville', 'Il ne sait pas'], 0, "« Nalingi mboka. Kimia ezali mingi » : il aime le calme du village."),
        C("Qu'est-ce qui plaît à Bolumbu en ville ?", ['Les nombreux magasins', 'Le calme', "L'eau de la source"], 0, "« Na engumba, magazini ezali ebele ! »"),
        C('Que donnent les devinettes du grand-père, selon Bolumbu ?', ['La sagesse', "De l'argent", 'Le sommeil'], 0, "« Sambole ya koko epesaka bwanya » : elles rendent sage."),
        C('Que demande Chadrack à la fin ?', ["Que Bolumbu revienne l'an prochain", 'Que Bolumbu reste à Kinshasa', "D'aller au village demain"], 0, "« Mobu oyo ekoya, ozonga ! » : l'année prochaine, reviens !"),
      ],
    },
  ],
};
