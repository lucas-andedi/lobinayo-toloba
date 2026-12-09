// Niveau 2, unité 13 : Les animaux (contrat §8).
// Feuilleton : Josué, un Kinois, passe les vacances chez son grand-père, Koko Bokele, dans un village au bord du fleuve, près de Mbandaka.
import { L, P, C, T, R } from './lib.mjs';

const tx = (texte) => ({ type: 'texte', texte });
const ast = (texte) => ({ type: 'astuce', texte });
const tab = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exs = (...l) => ({ type: 'exemples', exemples: l.map(([texte, fr, o]) => ({ texte, fr, ...(o ?? {}) })) });

export const fiches = [
  {
    id: 'g-animaux',
    titre: 'Une chèvre, des chèvres : le pluriel des noms d’animaux',
    resume: "Presque tous les noms d'animaux commencent par n- ou m- et prennent ba- au pluriel : mbwa → bambwa, ntaba → bantaba.",
    blocs: [
      tx("Relis la liste des animaux de cette unité : mbwa, ntaba, ngulu, ngombe, nyoka, nkema, ngando, nzoku, nkosi, nkoi, ndeke, ngungi, nzinzi, mpuku… Presque tous commencent par n- ou m- suivi d'une consonne. Ils appartiennent à la même famille de noms, et leur pluriel est le plus simple qui soit : on ajoute ba- devant."),
      tab(['Un', 'Des', 'Français'], [
        ['mbwa', 'bambwa', 'chien'],
        ['ntaba', 'bantaba', 'chèvre'],
        ['ngombe', 'bangombe', 'vache'],
        ['ndeke', 'bandeke', 'oiseau'],
        ['nyoka', 'banyoka', 'serpent'],
        ['ngungi', 'bangungi', 'moustique'],
        ['nyau', 'banyau', 'chat'],
        ['meme', 'bameme', 'mouton'],
      ]),
      tx("Les grammaires et la Bible écrivent souvent ce pluriel sans rien changer : « ntaba mibale », deux chèvres. À Kinshasa, on ajoute presque toujours ba- : « bantaba mibale ». Les deux sont justes ; c'est ba- que tu entendras dans la rue."),
      tx("Quelques animaux suivent d'autres familles. Libata, le canard, fait mabata, comme liputa fait maputa. Liki, l'œuf, fait maki. Et nyama veut dire à la fois « viande » et « animal » : au marché, c'est la viande ; dans la forêt, c'est la bête. Banyama : les animaux."),
      tx("Et le verbe ? Pour un animal, tu entendras a- comme pour une personne, et e- comme pour une chose : « mbwa aswi mwana », le chien a mordu l'enfant ; « ngombe ezali monene », la vache est grosse. Au pluriel, ba- ou e- : « bangungi baswi ngai » et « bangungi eswaki ngai » se disent tous les deux pour « les moustiques m'ont piqué »."),
      exs(
        ['Bantaba mibale bazali na lopango.', 'Il y a deux chèvres dans la parcelle.'],
        ['Mabata ezali na mai.', "Les canards sont dans l'eau."],
        ['Mbwa aswi mwana.', "Le chien a mordu l'enfant."],
        ['Banyama mingi bazali na zamba.', "Il y a beaucoup d'animaux dans la forêt."],
      ),
      ast("Un nom d'animal commence par n- ou m- ? Mets ba- devant pour le pluriel, et tu auras juste presque à chaque fois. Ne garde en tête que les exceptions en li- : libata → mabata."),
    ],
  },
];

export const images = {
  mbwa: 'chien', nyau: 'chat', ntaba: 'chevre', ngulu: 'cochon', ngombe: 'vache', nyoka: 'serpent', nkema: 'singe',
  ngando: 'crocodile', ndeke: 'oiseau', ngungi: 'moustique', liki: 'oeuf',
};

export const propres = ['Josué', 'Bokele', 'Bolumbu'];

export default {
  id: 'u13',
  titre: 'Les animaux',
  objectif: "Nommer les animaux de la parcelle, de la forêt et de la maison, et mettre leurs noms au pluriel.",
  grammaire: ['g-animaux'],
  culture: {
    titre: 'Les Léopards',
    texte: "Le léopard, nkoi, est l'animal du pouvoir au Congo. Les chefs coutumiers portaient sa peau, le président Mobutu ne sortait pas sans sa toque en peau de léopard, et la tête du léopard figure aujourd'hui sur les armoiries du pays. L'équipe nationale de football s'appelle les Léopards : quand elle joue, tout Kinshasa la suit devant les télévisions des terrasses.\n\nDans les parcelles de Kinshasa, beaucoup de familles élèvent quelques poules, des canards ou une chèvre, qui se promène librement dans la rue et rentre seule le soir. Dans de nombreuses familles, la dot du mariage comprend encore des chèvres. Et dans les villages de l'Équateur, le crocodile et le serpent ne sont pas des animaux de livres d'images : on apprend très tôt aux enfants à regarder où ils mettent les pieds au bord de l'eau.",
  },
  lecons: [
    {
      id: 'u13-l1', titre: 'Les animaux de la parcelle', type: 'vocabulaire',
      nouveaux: [
        L('mbwa', 'mbwa', 'chien', 'nom', { autresFr: ['chienne'], pluriel: 'bambwa', classe: '9/10 (pluriel en ba-)', ex: ['Mbwa azali kolela.', 'Le chien aboie.'] }),
        L('nyau', 'nyau', 'chat', 'nom', { autresFr: ['chatte'], pluriel: 'banyau', classe: '9/10 (pluriel en ba-)', note: "On l'écrit aussi nyawu ou niawu." }),
        L('ntaba', 'ntaba', 'chèvre', 'nom', { autresFr: ['bouc'], pluriel: 'bantaba', classe: '9/10 (pluriel en ba-)' }),
        L('ngulu', 'ngulu', 'cochon', 'nom', { autresFr: ['porc'], pluriel: 'bangulu', classe: '9/10 (pluriel en ba-)', note: "Le même mot pour l'animal et pour sa viande : « nyama ya ngulu », la viande de porc." }),
        L('ngombe', 'ngombe', 'vache', 'nom', { autresFr: ['bœuf', 'buffle'], pluriel: 'bangombe', classe: '9/10 (pluriel en ba-)' }),
        L('meme', 'meme', 'mouton', 'nom', { autresFr: ['brebis'], pluriel: 'bameme', classe: '9/10 (pluriel en ba-)', note: "On dit aussi mpate." }),
        L('libata', 'libata', 'canard', 'nom', { autresFr: ['cane'], pluriel: 'mabata', classe: '5/6 (li-/ma-)' }),
        L('kobokola', 'kobokola', 'élever', 'verbe', { autresFr: ['nourrir', 'éduquer'], ex: ['Koko abokolaka bantaba.', 'Grand-père élève des chèvres.'], note: "Pour les animaux comme pour les enfants : « abokoli bana mitano », elle a élevé cinq enfants." }),
      ],
      phrases: [
        P('Koko abokolaka bantaba mingi.', 'Grand-père élève beaucoup de chèvres.'),
        P('Mbwa na biso azali kolala.', 'Notre chien dort.'),
        P('Nyau azali kolya mbisi.', 'Le chat mange du poisson.'),
        P('Bangulu bazali na nzala.', 'Les cochons ont faim.'),
        P('Ngombe ezali monene mingi.', 'La vache est très grosse.'),
        P('Oyo nyama nini?', "C'est quel animal ?", { vfr: ["Qu'est-ce que c'est comme animal ?"] }),
      ],
      exercices: [],
    },
    {
      id: 'u13-l2', titre: 'Dans la forêt', type: 'vocabulaire',
      nouveaux: [
        L('zamba', 'zamba', 'forêt', 'nom', { autresFr: ['brousse', 'bois'], pluriel: 'bazamba', classe: '9/10 (pluriel en ba-)', note: "« Ya zamba » : sauvage. Mbwa ya zamba, « le chien de la forêt », c'est le loup." }),
        L('nyoka', 'nyoka', 'serpent', 'nom', { pluriel: 'banyoka', classe: '9/10 (pluriel en ba-)', note: "On l'écrit aussi nioka." }),
        L('nkema', 'nkema', 'singe', 'nom', { pluriel: 'bankema', classe: '9/10 (pluriel en ba-)', note: "On entend aussi makako, venu du français « macaque »." }),
        L('ngando', 'ngando', 'crocodile', 'nom', { autresFr: ['caïman'], pluriel: 'bangando', classe: '9/10 (pluriel en ba-)' }),
        L('nzoku', 'nzoku', 'éléphant', 'nom', { pluriel: 'banzoku', classe: '9/10 (pluriel en ba-)' }),
        L('nkosi', 'nkosi', 'lion', 'nom', { autresFr: ['lionne'], pluriel: 'bankosi', classe: '9/10 (pluriel en ba-)' }),
        L('nkoi', 'nkoi', 'léopard', 'nom', { autresFr: ['panthère'], pluriel: 'bankoi', classe: '9/10 (pluriel en ba-)', note: "On l'écrit aussi nkoyi. L'animal du pouvoir et de l'équipe nationale, les Léopards." }),
        L('ndeke', 'ndeke', 'oiseau', 'nom', { pluriel: 'bandeke', classe: '9/10 (pluriel en ba-)' }),
      ],
      phrases: [
        P('Banyama mingi bazali na zamba.', "Il y a beaucoup d'animaux dans la forêt."),
        P('Keba, nyoka!', 'Attention, un serpent !'),
        P('Nkema azali kolya likemba.', 'Le singe mange une banane.'),
        P('Ngando azali na mai.', "Le crocodile est dans l'eau."),
        P('Nkosi azali mokonzi ya zamba.', 'Le lion est le roi de la forêt.', { vfr: ['Le lion est le roi de la brousse.'] }),
        P('Nazali kobanga nyoka.', "J'ai peur des serpents."),
      ],
      exercices: [],
    },
    {
      id: 'u13-l3', titre: 'Un, deux, beaucoup', type: 'grammaire', fiche: 'g-animaux',
      nouveaux: [
        L('ngungi', 'ngungi', 'moustique', 'nom', { pluriel: 'bangungi', classe: '9/10 (pluriel en ba-)', note: "C'est lui qui donne le palu : dors sous la moustiquaire." }),
        L('nzinzi', 'nzinzi', 'mouche', 'nom', { pluriel: 'banzinzi', classe: '9/10 (pluriel en ba-)' }),
        L('nzoi', 'nzoi', 'abeille', 'nom', { autresFr: ['miel'], pluriel: 'banzoi', classe: '9/10 (pluriel en ba-)', note: "Le même mot désigne l'abeille et son miel. On l'écrit aussi nzoyi." }),
        L('mpuku', 'mpuku', 'rat', 'nom', { autresFr: ['souris'], pluriel: 'bampuku', classe: '9/10 (pluriel en ba-)' }),
        L('nkoba', 'nkoba', 'tortue', 'nom', { pluriel: 'bankoba', classe: '9/10 (pluriel en ba-)' }),
        L('koswa', 'koswa', 'mordre', 'verbe', { autresFr: ['piquer', 'faire mal'], formes: ['aswi', 'baswi', 'eswi', 'eswaki', 'akoswa', 'ekoswa'], ex: ['Mbwa aswi mwana.', "Le chien a mordu l'enfant."], note: "Pour le chien qui mord comme pour le moustique qui pique." }),
      ],
      phrases: [
        P('Bangungi bazali mingi na butu.', 'Il y a beaucoup de moustiques la nuit.'),
        P('Banzinzi bazali likolo ya bilei.', 'Il y a des mouches sur la nourriture.'),
        P('Ntaba moko, bantaba mibale.', 'Une chèvre, deux chèvres.'),
        P('Libata moko, mabata misato.', 'Un canard, trois canards.'),
        P('Mpuku azali na nse ya mbeto.', 'Il y a un rat sous le lit.'),
        P('Nkoba atambolaka malembe.', 'La tortue marche lentement.'),
        P('Banyama nyonso bazali kolala.', 'Tous les animaux dorment.'),
        P('Bangungi baswi ngai mingi.', "Les moustiques m'ont beaucoup piqué."),
      ],
      exercices: [
        T('Ntaba moko, ___ mibale.', 'Une chèvre, deux chèvres.', ['bantaba', 'mintaba', 'mantaba'], 0, "Ntaba commence par n- : au pluriel, on ajoute ba-."),
        C('Quel est le pluriel de libata (canard) ?', ['mabata', 'balibata', 'bibata'], 0, "Li- devient ma-, comme liputa → maputa."),
        C("« Banyama » veut dire :", ['les animaux', 'un animal', 'le boucher'], 0, "Nyama : la viande et l'animal. Avec ba-, ce sont les animaux."),
        T('Bangungi ___ mingi na butu.', 'Il y a beaucoup de moustiques la nuit.', ['bazali', 'azali', 'nazali'], 0, "Bangungi est au pluriel : ba-zali. On entend aussi ezali, comme pour les choses."),
        C('Comment dit-on « deux mouches » ?', ['banzinzi mibale', 'mibale banzinzi', 'nzinzi ya mibale'], 0, "Le nombre se place après le nom, comme un adjectif : banzinzi mibale."),
        T('Nkoba atambolaka ___.', 'La tortue marche lentement.', ['malembe', 'mbangu', 'noki'], 0, "Malembe : lentement. Mbangu et noki veulent dire vite, ce qui n'est pas le fort de la tortue."),
        C("Dans la Bible, tu lis « ntaba mibale », sans ba-. Est-ce une faute ?", ["Non : l'écrit garde souvent le nom sans changement", 'Oui : il faut toujours ba-', 'Oui : il faut dire mintaba'], 0, "Pour les noms en n- et m-, les livres laissent souvent le pluriel sans changement. Kinshasa ajoute ba-."),
        C('Pour dire « le chien a mordu l’enfant », on entend :', ['Mbwa aswi mwana.', 'Mwana aswi mbwa.', 'Mbwa aswi na mwana.'], 0, "Le sujet devant (mbwa), le complément derrière (mwana), sans na. « Mwana aswi mbwa », c'est l'enfant qui a mordu le chien !"),
      ],
    },
    {
      id: 'u13-l4', titre: 'Un serpent dans la nuit', type: 'dialogue',
      nouveaux: [
        L('koboma', 'koboma', 'tuer', 'verbe', { autresFr: ['détruire'], ex: ['Koko abomi nyoka.', 'Grand-père a tué le serpent.'] }),
        L('mokila', 'mokila', 'queue', 'nom', { pluriel: 'mikila', classe: '3/4 (mo-/mi-)', note: "À Kinshasa on dit souvent mukila." }),
        L('liki', 'liki', 'œuf', 'nom', { pluriel: 'maki', classe: '5/6 (li-/ma-)', note: "Au pluriel, maki : « maki ya nsoso », des œufs de poule." }),
      ],
      phrases: [],
      dialogue: {
        contexte: "Dix heures du soir, au village de Koko Bokele, au bord du fleuve. Tout le monde dort, quand le chien se met à aboyer sans s'arrêter derrière la case. Josué secoue son grand-père.",
        personnes: { A: 'Josué', B: 'Koko Bokele' },
        repliques: [
          R('A', 'Koko, mbwa azali kolela makasi!', 'Grand-père, le chien aboie fort !'),
          R('B', 'Keba! Ekoki kozala nyoka.', 'Attention ! Ça peut être un serpent.'),
          R('A', 'Nyoka? Azali wapi?', 'Un serpent ? Il est où ?'),
          R('B', 'Kuna, pembeni ya nsoso. Alingi kolya maki.', 'Là-bas, à côté des poules. Il veut manger les œufs.'),
          R('A', 'Nazali kobanga! Akoswa biso?', "J'ai peur ! Il va nous mordre ?"),
          R('B', 'Te. Pesa ngai mwinda, mpe kolanda ngai te.', 'Non. Donne-moi la lampe, et ne me suis pas.'),
          R('A', 'Koko, obomi ye?', "Grand-père, tu l'as tué ?"),
          R('B', 'Ee, nabomi ye. Tala mokila na ye!', "Oui, je l'ai tué. Regarde sa queue !"),
          R('A', 'Ezali molai mingi! Mbwa asalisi biso.', 'Elle est très longue ! Le chien nous a aidés.'),
          R('B', 'Ee, mbwa na biso azali na mayele.', 'Oui, notre chien est malin.'),
        ],
      },
      exercices: [
        C('Pourquoi le chien aboie-t-il ?', ['Un serpent rôde près des poules', 'Un voleur est entré', 'Il a faim'], 0, "« Ekoki kozala nyoka… pembeni ya nsoso » : c'est un serpent, à côté des poules."),
        C('Que veut manger le serpent ?', ['Les œufs', 'Le poisson', 'Le chien'], 0, "« Alingi kolya maki » : il veut manger les œufs."),
        C('Que fait Koko Bokele ?', ['Il tue le serpent', 'Il appelle les voisins', "Il s'enfuit dans la maison"], 0, "« Nabomi ye » : je l'ai tué."),
        C('Que pense Koko de son chien ?', ['Il est malin', 'Il est paresseux', 'Il aboie pour rien'], 0, "« Mbwa na biso azali na mayele » : notre chien est malin."),
      ],
    },
  ],
};
