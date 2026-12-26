// Niveau 4, unité 28 : Les émotions (contrat §13).
// Feuilleton : à Bandalungwa (Kinshasa), Ornella, 17 ans, attend les résultats de l'Exetat. Son petit frère Cédrick la taquine,
// sa grand-mère, Koko Mbuyi, la console pendant la nuit ; au matin, tout le monde court à l'école lire les listes.
// Mots et tournures relevés dans le corpus de textes traduits : komitungisa, mitungisi, kofanda nyee, kobondisa, libondisi,
// kolemba nzoto, mpisoli, nsoni, zuwa, kosepelisa, komibongisa, komituna, komibatela, elikya (« kobungisa elikya te »).
import { L, P, C, T, R } from './lib.mjs';

const tx = (texte) => ({ type: 'texte', texte });
const ast = (texte) => ({ type: 'astuce', texte });
const tab = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exs = (...l) => ({ type: 'exemples', exemples: l.map(([texte, fr, o]) => ({ texte, fr, ...(o ?? {}) })) });

export const fiches = [
  {
    id: 'g-reflechi',
    titre: "Je m'inquiète, prépare-toi : le réfléchi mi-",
    resume: "Pour dire qu'on fait l'action sur soi-même, on glisse mi- juste avant la racine du verbe : komitungisa, s'inquiéter ; namibongisi, je me suis préparé.",
    blocs: [
      tx("En français, « je me prépare » a besoin de « me ». En lingala, on glisse mi- dans le verbe, juste avant la racine : kobongisa, préparer ; komibongisa, se préparer. Ce mi- ne change jamais avec la personne : namibongisi, omibongisi, amibongisi, tomibongisi. Le même petit morceau vaut pour moi, toi, lui, nous, vous et eux."),
      tab(['Verbe', 'Avec mi-', 'Sens'], [
        ['kotungisa', 'komitungisa', "inquiéter → s'inquiéter"],
        ['kobongisa', 'komibongisa', 'préparer → se préparer'],
        ['kobatela', 'komibatela', 'protéger → se protéger'],
        ['kotuna', 'komituna', 'demander → se demander'],
        ['kosukola', 'komisukola', 'laver → se laver'],
      ]),
      tx("Avec mi-, le verbe se conjugue comme tous les autres : namitungisi, je me fais du souci ; azali komitungisa, il s'inquiète en ce moment ; tokomibongisa, nous nous préparerons. À l'impératif, mi- se met en tête : mibongisa ! prépare-toi ; bomibatela ! protégez-vous."),
      tx("Pour rassurer quelqu'un, Kinshasa dit « Komitungisa te ! », ne t'inquiète pas : l'infinitif suivi de te, comme pour tous les conseils de ce genre. Tu entendras aussi « Omitungisa te », plus doux."),
      exs(
        ['Komitungisa te, okolonga.', "Ne t'inquiète pas, tu vas réussir."],
        ['Namibongisi malamu.', 'Je me suis bien préparée.'],
        ['Nazali komituna soki nalongi.', "Je me demande si j'ai réussi."],
        ['Bomibatela na nzela.', 'Faites attention à vous en route.'],
      ),
      ast("Ne confonds pas mi- et -ana (unité 26). Mi- : chacun le fait sur lui-même, bamibateli, ils se sont protégés. -ana : l'un sur l'autre, basalisani, ils se sont entraidés."),
    ],
  },
];

export const images = {};

export const propres = ['Ornella', 'Cédrick', 'Mbuyi', 'Bandalungwa'];

export default {
  id: 'u28',
  titre: 'Les émotions',
  objectif: "Dire ce qu'on ressent, rassurer quelqu'un qui s'inquiète et partager une grande joie.",
  grammaire: ['g-reflechi'],
  culture: {
    titre: 'Rire et pleurer ensemble',
    texte: "À Kinshasa, une émotion se vit rarement seul. Quand une mauvaise nouvelle tombe, les voisins arrivent avant même qu'on les appelle : on s'assoit dans la parcelle, on se tait avec la famille, on reste tard. Pleurer fort devant tout le monde n'a rien de honteux, ni pour une femme ni pour un homme ; ce qui choquerait, ce serait de ne pas venir. Et pour consoler, on dit peu de mots : « komitungisa te », « kanga motema », une main sur l'épaule, une assiette posée devant celui qui n'a plus faim.\n\nLa joie aussi se partage tout de suite. Le jour où sortent les résultats de l'Exetat, les rues se remplissent de cris, de klaxons et de danses improvisées, et celui qui a réussi passe de bras en bras. On taquine beaucoup, même dans les moments difficiles : un petit frère qui se moque, une tante qui imite la tête qu'on faisait la veille. Faire rire quelqu'un qui a peur, c'est une façon très kinoise de le rassurer.",
  },
  lecons: [
    {
      id: 'u28-l1', titre: 'Ce que je ressens', type: 'vocabulaire',
      nouveaux: [
        L('koseka', 'koseka', 'rire', 'verbe', { autresFr: ['sourire'], note: "« Mwa koseka » : un sourire. « Kosala maseki » : plaisanter." }),
        L('mpisoli', 'mpisoli', 'larmes', 'nom', { autresFr: ['larme'], note: "« Kobimisa mpisoli » : verser des larmes. « Mpisoli ya esengo » : des larmes de joie." }),
        L('nsoni', 'nsoni', 'honte', 'nom', { autresFr: ['gêne', 'timidité'], note: "« Koyoka nsoni » : avoir honte, être gêné. On redouble pour la timidité : nsoninsoni." }),
        L('zuwa', 'zuwa', 'jalousie', 'nom', { autresFr: ['envie'], note: "« Kozala na zuwa » : être jaloux. « Koyokela moto zuwa » : être jaloux de quelqu'un." }),
        L('kosepelisa', 'kosepelisa', 'faire plaisir', 'verbe', { autresFr: ['rendre heureux', 'réjouir'], ex: ['Sango oyo esepelisi ngai.', 'Cette nouvelle me fait plaisir.'], note: "De kosepela, se réjouir (unité 20)." }),
        L('kobangisa', 'kobangisa', 'faire peur', 'verbe', { autresFr: ['effrayer', 'inquiéter'], note: "De kobanga, avoir peur (unité 11). « Likambo ya kobangisa » : une chose effrayante." }),
        L('kolemba-nzoto', 'kolemba nzoto', 'se décourager', 'verbe', { autresFr: ['perdre courage', 'être découragé'], ex: ['Alembi nzoto.', 'Il est découragé.'], note: "Mot à mot « fatiguer le corps ». Kolemba tout seul (unité 17), c'est se fatiguer." }),
      ],
      phrases: [
        P('Ornella azali koseka mingi.', 'Ornella rit beaucoup.'),
        P('Mpisoli ezali kobima na miso na ye.', 'Les larmes coulent de ses yeux.'),
        P('Nayoki nsoni mingi.', "J'ai très honte.", { vfr: ['Je suis très gênée.'] }),
        P('Cédrick azali na zuwa.', 'Cédrick est jaloux.'),
        P('Sango oyo esepelisi ngai mingi.', 'Cette nouvelle me fait très plaisir.'),
        P('Kobangisa leki na yo te!', 'Ne fais pas peur à ton petit frère !'),
        P('Alembi nzoto, alingi kotika kelasi.', "Il est découragé, il veut arrêter l'école."),
        P('Nazali na esengo mingi lelo.', "Je suis très heureuse aujourd'hui.", { vfr: ["Je suis très heureux aujourd'hui."] }),
        P('Nayoki mawa mpo na yo.', "J'ai de la peine pour toi."),
        P('Biso nyonso tosekaki makasi.', 'Nous avons tous beaucoup ri.'),
      ],
      exercices: [],
    },
    {
      id: 'u28-l2', titre: "Ne t'inquiète pas !", type: 'vocabulaire',
      nouveaux: [
        L('komitungisa', 'komitungisa', "s'inquiéter", 'verbe', { autresFr: ['se faire du souci', 'être stressé'], ex: ['Komitungisa te!', "Ne t'inquiète pas !"], note: "Kotungisa (unité 25), c'est inquiéter quelqu'un ; avec mi-, on s'inquiète soi-même." }),
        L('mitungisi', 'mitungisi', 'soucis', 'nom', { autresFr: ['inquiétudes', 'stress'], classe: '4 (mi-)', note: "Presque toujours au pluriel : « kozala na mitungisi », avoir des soucis." }),
        L('kofanda-nyee', 'kofanda nyee', 'rester calme', 'verbe', { autresFr: ['se calmer', 'se taire'], ex: ['Fanda nyee.', 'Calme-toi.'], note: "Nyee, c'est le silence tranquille. Selon le ton, « fanda nyee ! » veut dire « calme-toi » ou « tais-toi »." }),
        L('kobondisa', 'kobondisa', 'consoler', 'verbe', { autresFr: ['réconforter', 'apaiser'] }),
        L('libondisi', 'libondisi', 'réconfort', 'nom', { autresFr: ['consolation'], pluriel: 'mabondisi', classe: '5/6 (li-/ma-)', note: "« Kopesa libondisi » : apporter du réconfort." }),
        L('kopemisa', 'kopemisa', 'soulager', 'verbe', { autresFr: ['faire du bien', 'reposer'], note: "De kopema, se reposer (unité 7) : faire du bien à quelqu'un de fatigué ou de triste." }),
      ],
      phrases: [
        P('Ornella azali komitungisa mingi.', "Ornella s'inquiète beaucoup."),
        P('Komitungisa te, mwana na ngai.', "Ne t'inquiète pas, mon enfant."),
        P('Azali na mitungisi ebele.', 'Elle a beaucoup de soucis.'),
        P('Fanda nyee, kanisa malamu.', 'Calme-toi et réfléchis bien.'),
        P('Koko abondisi Ornella.', 'Grand-mère a consolé Ornella.'),
        P('Mai ya malili epemisi ngai.', "L'eau fraîche m'a fait du bien."),
        P('Tosengeli kobondisa ye.', 'Il faut la consoler.', { vfr: ['Il faut le consoler.'] }),
        P('Mitungisi epekisi ye kolala.', "Les soucis l'empêchent de dormir."),
        P('Nazwi libondisi epai ya koko.', "J'ai trouvé du réconfort auprès de grand-mère."),
        P('Pema mwa moke, fanda nyee.', 'Repose-toi un peu, reste calme.'),
      ],
      exercices: [],
    },
    {
      id: 'u28-l3', titre: 'Prépare-toi !', type: 'grammaire', fiche: 'g-reflechi',
      nouveaux: [
        L('komibongisa', 'komibongisa', 'se préparer', 'verbe', { autresFr: ["s'apprêter"], ex: ['Mibongisa noki!', 'Prépare-toi vite !'] }),
        L('komituna', 'komituna', 'se demander', 'verbe', { ex: ['Nazali komituna soki akoya.', "Je me demande s'il viendra."] }),
        L('komibatela', 'komibatela', 'se protéger', 'verbe', { autresFr: ['faire attention à soi', 'se méfier'], ex: ['Mibatela!', 'Fais attention à toi !'] }),
      ],
      phrases: [
        P('Namibongisi malamu mpo na Exetat.', "Je me suis bien préparée pour l'Exetat.", { vfr: ["Je me suis bien préparé pour l'Exetat."] }),
        P('Mibongisa, tokokende sikawa.', 'Prépare-toi, on part maintenant.'),
        P('Nazali komituna soki nalongi.', "Je me demande si j'ai réussi."),
        P('Bana bazali komibatela na mbula.', 'Les enfants se protègent de la pluie.'),
        P('Komitungisa te, okolonga.', "Ne t'inquiète pas, tu vas réussir."),
        P('Tomibongisa elongo mpo na feti.', 'Préparons-nous ensemble pour la fête.'),
        P('Bomibatela na bayibi!', 'Méfiez-vous des voleurs !'),
        P('Ozali komitungisa mpo na nini?', "Pourquoi est-ce que tu t'inquiètes ?"),
      ],
      exercices: [
        C('Comment dit-on « se préparer » ?', ['komibongisa', 'kobongisa', 'kobongisama'], 0, "Mi- avant la racine : komibongisa. Kobongisa, c'est préparer quelque chose ; kobongisama, être préparé."),
        T('___ te, okolonga.', "Ne t'inquiète pas, tu vas réussir.", ['Komitungisa', 'Kotungisa', 'Kotungisama'], 0, "Pour rassurer : komitungisa te. Kotungisa te voudrait dire « ne dérange pas »."),
        C('« Namibongisi » veut dire :', ['Je me suis préparé', "J'ai préparé le repas", 'Prépare-toi'], 0, "Na- (je) + mi- (moi-même) + bongis-i (c'est fait)."),
        T('Nazali ___ soki nalongi.', "Je me demande si j'ai réussi.", ['komituna', 'kotuna', 'kotunana'], 0, "Se demander : komituna. Kotuna, c'est poser la question à quelqu'un d'autre."),
        C('Pour dire « protège-toi ! » à un ami :', ['Mibatela!', 'Batela ngai!', 'Bomibatela!'], 0, "Mibatela : à une seule personne. Bomibatela s'adresse à plusieurs ; batela ngai, c'est « protège-moi »."),
        T('Bana, ___ mpo na kelasi!', "Les enfants, préparez-vous pour l'école !", ['bomibongisa', 'mibongisa', 'tomibongisa'], 0, "À plusieurs : bo- devant mi-. Tomibongisa voudrait dire « préparons-nous »."),
        C('Où se place mi- dans le verbe ?', ['Juste avant la racine', 'À la fin du verbe', 'Devant le préfixe na-'], 0, "Na-mi-bongis-i : d'abord la personne, puis mi-, puis la racine."),
      ],
    },
    {
      id: 'u28-l4', titre: 'Le jour des résultats', type: 'dialogue',
      nouveaux: [
        L('elikya', 'elikya', 'espoir', 'nom', { autresFr: ['espérance'], note: "« Kobungisa elikya te » : ne pas perdre espoir." }),
        L('kosekisa', 'kosekisa', 'faire rire', 'verbe', { note: "De koseka, rire : la finale -isa fait faire l'action (unité 30).", aVerifier: true }),
      ],
      phrases: [],
      dialogue: {
        contexte: "Mardi, huit heures, dans la cour de l'école à Bandalungwa. Les listes de l'Exetat viennent d'être affichées. Ornella n'ose pas regarder ; son petit frère Cédrick se faufile devant tout le monde.",
        personnes: { A: 'Ornella', B: 'Cédrick' },
        repliques: [
          R('B', 'Ornella! Nkombo na yo ezali awa!', 'Ornella ! Ton nom est là !'),
          R('A', 'Solo? Kokosa ngai te!', 'Vrai ? Ne me mens pas !'),
          R('B', 'Tala yo moko. Olongi!', 'Regarde toi-même. Tu as réussi !'),
          R('A', 'Mpisoli ya esengo ezali kobima!', 'Des larmes de joie me montent aux yeux !'),
          R('B', 'Kolela te! Ozali kosekisa ngai.', 'Ne pleure pas ! Tu me fais rire.'),
          R('A', 'Nazalaki komitungisa butu mobimba.', 'Je me suis inquiétée toute la nuit.'),
          R('B', 'Koko alobaki: kobungisa elikya te.', 'Grand-mère disait : ne perds pas espoir.'),
          R('A', 'Tokende kotala koko sikawa!', 'Allons voir grand-mère tout de suite !'),
          R('B', 'Kasi ngai, nazali na zuwa mwa moke.', 'Mais moi, je suis un peu jaloux.'),
          R('A', 'Yo mpe okolonga, leki na ngai!', 'Toi aussi tu réussiras, mon petit frère !'),
        ],
      },
      exercices: [
        C("Où est le nom d'Ornella ?", ['Sur la liste des résultats', 'Sur son cahier', 'Sur la porte de la maison'], 0, "« Nkombo na yo ezali awa ! », dit Cédrick devant les listes."),
        C('Pourquoi Ornella pleure-t-elle ?', ['De joie', 'De peur', 'De honte'], 0, "« Mpisoli ya esengo » : des larmes de joie."),
        C("Qu'a fait Ornella toute la nuit ?", ["Elle s'est inquiétée", 'Elle a dansé', 'Elle a étudié'], 0, "« Nazalaki komitungisa butu mobimba »."),
        C('Que ressent Cédrick, un peu ?', ['De la jalousie', 'De la colère', 'De la fatigue'], 0, "« Nazali na zuwa mwa moke » : il est un peu jaloux, mais il le dit en riant."),
      ],
    },
  ],
};
