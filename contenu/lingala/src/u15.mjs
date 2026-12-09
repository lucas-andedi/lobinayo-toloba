// Niveau 2, unité 15 : Fruits et produits des champs (contrat §8).
// Feuilleton : Mama Solange cultive un champ à Mont-Ngafula ; avec son fils Patou, elle récolte et va vendre au marché de Matete.
import { L, P, C, T, R } from './lib.mjs';

const tx = (texte) => ({ type: 'texte', texte });
const ast = (texte) => ({ type: 'astuce', texte });
const tab = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exs = (...l) => ({ type: 'exemples', exemples: l.map(([texte, fr, o]) => ({ texte, fr, ...(o ?? {}) })) });

export const fiches = [
  {
    id: 'g-pour',
    titre: 'Pour quelqu’un : la finale -ela',
    resume: "En changeant la fin du verbe en -ela, on fait l'action pour quelqu'un ou à quelqu'un : kosomba, acheter ; kosombela, acheter pour.",
    blocs: [
      tx("Le français ajoute des petits mots : acheter POUR maman, vendre À un client, apporter À grand-père. Le lingala, lui, change la fin du verbe : -a devient -ela. Kosomba, acheter ; kosombela, acheter pour quelqu'un. Koteka, vendre ; kotekela, vendre à quelqu'un. Une seule syllabe, et toute la phrase change de sens."),
      tab(['Verbe', 'Avec -ela', 'Exemple'], [
        ['kosomba (acheter)', 'kosombela (acheter pour)', 'nasombeli mama manga : j\'ai acheté des mangues pour maman'],
        ['koteka (vendre)', 'kotekela (vendre à)', 'atekeli ngai nguba : elle m\'a vendu des arachides'],
        ['kolamba (cuisiner)', 'kolambela (cuisiner pour)', 'koko alambeli biso fufu : grand-mère nous a fait du fufu'],
        ['komema (porter, apporter)', 'komemela (apporter à)', 'memela ngai mai : apporte-moi de l\'eau'],
        ['kosala (travailler)', 'kosalela (travailler pour)', 'asalelaka mokonzi : il travaille pour un patron'],
        ['kokoma (écrire)', 'kokomela (écrire à)', 'nakokomela yo : je t\'écrirai'],
      ]),
      tx("Après le verbe en -ela, on met d'abord la personne qui en profite, puis la chose : « nasombeli mama manga », mot à mot « j'ai acheté-pour maman des mangues ». C'est le même ordre que « pesa ngai mai » : la personne d'abord, la chose ensuite."),
      tx("Le verbe en -ela se conjugue comme les autres : nasombeli (je viens d'acheter pour), nasombelaki (j'ai acheté pour, hier), nakosombela (j'achèterai pour), asombelaka (il achète pour, d'habitude)."),
      exs(
        ['Nasombeli mama manga.', "J'ai acheté des mangues pour maman."],
        ['Mama atekeli ngai nguba.', "La maman m'a vendu des arachides."],
        ['Memela ngai mai.', "Apporte-moi de l'eau."],
        ['Nakosombela yo safu.', "Je t'achèterai des safous."],
      ),
      ast("Quand tu veux dire « pour quelqu'un » ou « à quelqu'un » après un verbe, pense -ela. Et tu as déjà vu le même jeu avec -isa, qui fait faire : kosala, faire ; kosalisa, aider ; kokita, descendre ; kokitisa, faire descendre, baisser le prix."),
    ],
  },
];

export const images = {
  manga: 'mangue', savoka: 'avocat', lilala: 'orange', ananasi: 'ananas', etabe: 'banane', nguba: 'arachide', lisangu: 'mais', moloni: 'cultivateur',
};

export const propres = ['Solange', 'Patou', 'Fifi', 'Ntumba', 'Mont-Ngafula'];

export default {
  id: 'u15',
  titre: 'Fruits et produits des champs',
  objectif: "Nommer les fruits et les produits des champs, parler de planter et de récolter, et acheter ou vendre pour quelqu'un.",
  grammaire: ['g-pour'],
  culture: {
    titre: 'Les champs dans la ville',
    texte: "Kinshasa est une ville immense, mais on y cultive partout. Dans les vallées, le long des rivières, des maraîchers font pousser les légumes-feuilles que tout le monde mange : biteku-teku, matembele, pondu. Sur les collines de la périphérie, à Mont-Ngafula ou vers Maluku, beaucoup de familles ont un champ de manioc, de maïs ou d'arachides, où l'on va le samedi, la houe sur l'épaule.\n\nDans les parcelles, le manguier donne l'ombre et les fruits ; à la saison des mangues, les enfants les font tomber avec des bâtons. Le safou, ce petit fruit violet qu'on ne trouve presque qu'en Afrique centrale, ne se mange pas cru : on le ramollit dans l'eau chaude ou sur la braise, avec une pincée de sel. Au marché, ce sont surtout les mamans qui vendent les récoltes, et qui savent mieux que personne le prix de chaque tas.",
  },
  lecons: [
    {
      id: 'u15-l1', titre: 'Les fruits', type: 'vocabulaire',
      nouveaux: [
        L('manga', 'manga', 'mangue', 'nom', { pluriel: 'bamanga', classe: '9/10 (pluriel en ba-)', note: "L'arbre, c'est « nzete ya manga », le manguier de la parcelle." }),
        L('savoka', 'savoka', 'avocat', 'nom', { pluriel: 'basavoka', classe: '9/10 (pluriel en ba-)', note: "Le fruit. Du français, comme avoka, qu'on entend aussi." }),
        L('lilala', 'lilala', 'orange', 'nom', { pluriel: 'malala', classe: '5/6 (li-/ma-)', note: "Le fruit. Au pluriel, malala." }),
        L('ananasi', 'ananasi', 'ananas', 'nom', { pluriel: 'bananasi', classe: '9/10 (pluriel en ba-)' }),
        L('payipayi', 'payipayi', 'papaye', 'nom', { pluriel: 'bapayipayi', classe: '9/10 (pluriel en ba-)' }),
        L('safu', 'safu', 'safou', 'nom', { pluriel: 'basafu', classe: '9/10 (pluriel en ba-)', note: "Le petit fruit violet qu'on ramollit dans l'eau chaude ou sur la braise avant de le manger." }),
        L('etabe', 'etabe', 'petite banane', 'nom', { autresFr: ['banane douce'], pluriel: 'bitabe', classe: '7/8 (e-/bi-)', note: "La banane qu'on mange crue, à ne pas confondre avec likemba, la banane plantain qu'on fait cuire." }),
        L('mbuma', 'mbuma', 'fruit', 'nom', { autresFr: ['graine'], pluriel: 'bambuma', classe: '9/10 (pluriel en ba-)', note: "« Mbuma nini ? » : quel fruit ?" }),
      ],
      phrases: [
        P('Manga oyo ezali motane.', 'Cette mangue est mûre.'),
        P('Nalingi kolya savoka na lipa.', "J'aime manger l'avocat avec du pain."),
        P('Malala ezali elengi mingi.', 'Les oranges sont très bonnes.'),
        P('Ntalo ya ananasi boni?', "Combien coûte l'ananas ?"),
        P('Bana balingi safu mingi.', 'Les enfants adorent les safous.'),
        P('Mbuma nini oyo?', "C'est quel fruit ?"),
      ],
      exercices: [],
    },
    {
      id: 'u15-l2', titre: 'Au champ', type: 'vocabulaire',
      nouveaux: [
        L('nguba', 'nguba', 'arachide', 'nom', { autresFr: ['cacahuète'], pluriel: 'banguba', classe: '9/10 (pluriel en ba-)' }),
        L('lisangu', 'lisangu', 'maïs', 'nom', { autresFr: ['grain de maïs', 'épi de maïs'], pluriel: 'masangu', classe: '5/6 (li-/ma-)', note: "On parle surtout au pluriel, masangu : le maïs." }),
        L('kolona', 'kolona', 'planter', 'verbe', { autresFr: ['semer', 'cultiver'], ex: ['Mama alonaka masangu.', 'Maman plante du maïs.'] }),
        L('kobuka', 'kobuka', 'récolter', 'verbe', { autresFr: ['cueillir', 'casser'], ex: ['Tokobuka nguba lobi.', 'Nous récolterons les arachides demain.'], note: "Cueillir un fruit, récolter, et aussi casser : « abuki kopo », il a cassé le verre." }),
        L('moloni', 'moloni', 'cultivateur', 'nom', { autresFr: ['cultivatrice', 'jardinier'], pluriel: 'baloni', classe: '1/2 (mo-/ba-)', note: "Celui qui plante : vient de kolona." }),
        L('nkongo', 'nkongo', 'houe', 'nom', { pluriel: 'bankongo', classe: '9/10 (pluriel en ba-)', aVerifier: true }),
        L('ndunda', 'ndunda', 'légume', 'nom', { autresFr: ['légumes'], pluriel: 'bandunda', classe: '9/10 (pluriel en ba-)', note: "Surtout les légumes-feuilles qu'on cuit en sauce." }),
        L('kokola', 'kokola', 'grandir', 'verbe', { autresFr: ['pousser', 'croître'], ex: ['Masangu ekoli malamu.', 'Le maïs a bien poussé.'], note: "Pour une plante comme pour un enfant : « mwana akoli », l'enfant a grandi." }),
      ],
      phrases: [
        P('Mama alonaka masangu.', 'Maman plante du maïs.', { vfr: ['Maman cultive du maïs.'] }),
        P('Tokobuka nguba lobi.', 'Nous récolterons les arachides demain.'),
        P('Moloni azali kosala na elanga.', 'Le cultivateur travaille au champ.'),
        P('Pesa ngai nkongo.', 'Donne-moi la houe.'),
        P('Elanga na biso ezali mosika.', 'Notre champ est loin.'),
        P('Masangu ekoli malamu.', 'Le maïs a bien poussé.'),
      ],
      exercices: [],
    },
    {
      id: 'u15-l3', titre: 'Pour toi, pour moi', type: 'grammaire', fiche: 'g-pour',
      nouveaux: [
        L('komema', 'komema', 'porter', 'verbe', { autresFr: ['apporter', 'emporter', 'transporter'], ex: ['Mema katini oyo.', 'Porte ce seau.'] }),
        L('komemela', 'komemela', 'apporter à', 'verbe', { autresFr: ['porter pour'], ex: ['Memela ngai mai.', "Apporte-moi de l'eau."] }),
        L('kosombela', 'kosombela', 'acheter pour', 'verbe', { ex: ['Nasombeli mama manga.', "J'ai acheté des mangues pour maman."] }),
        L('kotekela', 'kotekela', 'vendre à', 'verbe', { ex: ['Atekeli ngai nguba.', "Elle m'a vendu des arachides."] }),
        L('kolambela', 'kolambela', 'cuisiner pour', 'verbe', { autresFr: ['préparer à manger pour'], ex: ['Koko alambeli biso fufu.', 'Grand-mère nous a fait du fufu.'] }),
      ],
      phrases: [
        P('Nasombeli mama manga.', "J'ai acheté des mangues pour maman."),
        P('Mama atekeli ngai nguba.', "La maman m'a vendu des arachides."),
        P('Memela ngai mai.', "Apporte-moi de l'eau."),
        P('Koko alambeli biso fufu.', 'Grand-mère nous a fait du fufu.', { vfr: ['Grand-mère nous a préparé du fufu.'] }),
        P('Nakosombela yo safu.', "Je t'achèterai des safous."),
        P('Mema katini oyo.', 'Porte ce seau.'),
        P('Okomemela koko masangu?', 'Tu apporteras du maïs à grand-père ?'),
      ],
      exercices: [
        C("Comment dit-on « acheter pour quelqu'un » ?", ['kosombela', 'kosomba', 'kosombisa'], 0, "La finale -ela ajoute « pour quelqu'un » : kosomba → kosombela."),
        T('___ mama manga.', "J'ai acheté des mangues pour maman.", ['Nasombeli', 'Nasombi', 'Natekeli'], 0, "Nasombeli : j'ai acheté pour. Nasombi tout seul ne dit pas pour qui, et natekeli, c'est « j'ai vendu à »."),
        C("« Mama atekeli ngai nguba » veut dire :", ["La maman m'a vendu des arachides", "J'ai vendu des arachides à la maman", "La maman m'a acheté des arachides"], 0, "a- (elle) + tekel- (vendre à) + ngai (moi) : elle m'a vendu."),
        T('___ ngai mai, nabondeli yo.', "Apporte-moi de l'eau, s'il te plaît.", ['Memela', 'Mema', 'Memi'], 0, "Pour apporter À quelqu'un : memela. Mema tout seul, c'est porter."),
        C("Dans « Koko alambeli biso fufu », qui mange le fufu ?", ['nous', 'grand-mère', 'personne'], 0, "Alambeli biso : elle a cuisiné POUR nous. Biso, ceux qui en profitent, vient juste après le verbe."),
        C('Quel est le bon ordre ?', ['Nasombeli mama manga.', 'Nasombeli manga mama.', 'Mama nasombeli manga.'], 0, "Après le verbe en -ela : la personne d'abord (mama), la chose ensuite (manga)."),
        T('Lobi, nakosombela ___ safu.', "Demain, je t'achèterai des safous.", ['yo', 'ngai', 'bango'], 0, "« Pour toi » : yo, juste après le verbe."),
        C("Que veut dire « kosalela mokonzi » ?", ['travailler pour un patron', 'faire travailler un patron', 'travailler comme un patron'], 0, "Kosala + -ela : travailler pour quelqu'un."),
      ],
    },
    {
      id: 'u15-l4', titre: 'Vendre sa récolte', type: 'dialogue',
      nouveaux: [
        L('mosombi', 'mosombi', 'client', 'nom', { autresFr: ['cliente', 'acheteur'], pluriel: 'basombi', classe: '1/2 (mo-/ba-)', note: "Celui qui achète : vient de kosomba." }),
        L('saki', 'saki', 'sac', 'nom', { autresFr: ['sachet', 'sacoche'], pluriel: 'basaki', classe: '9/10 (pluriel en ba-)', note: "« Saki ya makala » : un sac de charbon." }),
        L('ndambo', 'ndambo', 'moitié', 'nom', { autresFr: ['partie', 'morceau'], pluriel: 'bandambo', classe: '9/10 (pluriel en ba-)', ex: ['Pesa ngai ndambo.', 'Donne-moi la moitié.'] }),
        L('ebele', 'ebele', 'beaucoup', 'adverbe', { autresFr: ['une grande quantité', 'plein'], ex: ['Bato ebele bazali na zando.', 'Il y a plein de monde au marché.'], note: "Encore plus fort que mingi : « ebele ya bato », une foule de gens." }),
      ],
      phrases: [],
      dialogue: {
        contexte: "Jeudi matin, au marché de Matete. Mama Solange est arrivée de son champ de Mont-Ngafula avec des sacs d'arachides et de maïs. Mama Ntumba, qui tient un petit restaurant, veut acheter en grande quantité.",
        personnes: { A: 'Mama Solange', B: 'Mama Ntumba' },
        repliques: [
          R('B', 'Mbote, mama. Nguba oyo ezali sika?', 'Bonjour, maman. Ces arachides sont fraîches ?'),
          R('A', 'Ee! Tobukaki yango lobi na elanga.', 'Oui ! On les a récoltées hier au champ.'),
          R('B', 'Saki moko ntalo boni?', 'Combien le sac ?'),
          R('A', 'Nkoto ntuku mibale.', 'Vingt mille francs.'),
          R('B', 'Eleki mingi! Kitisa mwa moke.', "C'est trop cher ! Baisse un peu."),
          R('A', 'Soki osombi ebele, nakokitisa.', "Si tu en achètes beaucoup, je baisserai."),
          R('B', 'Nakosomba ndambo ya nguba nyonso.', 'Je prends la moitié de toutes les arachides.'),
          R('A', 'Malamu! Nakotekela yo masangu mpe?', 'Très bien ! Je te vends du maïs aussi ?'),
          R('B', 'Lelo te. Memela ngai basaki na motuka.', "Pas aujourd'hui. Porte-moi les sacs jusqu'à la voiture."),
          R('A', 'Mwana na ngai akomemela yo.', 'Mon fils va te les porter.'),
        ],
      },
      exercices: [
        C('Que vend Mama Solange ?', ['Des arachides et du maïs', 'Des pagnes', 'Du poisson salé'], 0, "Elle parle de nguba (arachides) et de masangu (maïs)."),
        C('Quand les arachides ont-elles été récoltées ?', ['Hier', 'La semaine dernière', "Ce matin"], 0, "« Tobukaki yango lobi » : on les a récoltées hier."),
        C('Pourquoi Mama Solange accepte-t-elle de baisser le prix ?', ['La cliente achète beaucoup', 'Les arachides sont vieilles', 'La cliente est sa sœur'], 0, "« Soki osombi ebele, nakokitisa » : si tu achètes beaucoup, je baisserai."),
        C("Qui portera les sacs jusqu'à la voiture ?", ['Le fils de Mama Solange', 'Mama Ntumba', 'Un chauffeur de taxi'], 0, "« Mwana na ngai akomemela yo » : mon fils va te les porter."),
      ],
    },
  ],
};
