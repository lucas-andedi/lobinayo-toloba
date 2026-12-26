// Niveau 4, unité 34 : Projets et avenir (contrat §13).
// Feuilleton : à Matadi, Rodrigue, 20 ans, diplômé sans travail depuis deux ans, veut devenir couturier et ouvrir son atelier.
// Sa tante, Mama Makiese, le soutient ; Papa Kiala, le tailleur du quartier près du port, le prend à l'essai. La première chemise est ratée.
// Mots et tournures relevés dans le corpus de textes traduits : mokano (mikano), kokoma (devenir), likoki, boyekoli, boyebi, libaku,
// patro, molende, masini, koyika mpiko, kozongela.
import { L, P, C, T, R } from './lib.mjs';

const tx = (texte) => ({ type: 'texte', texte });
const ast = (texte) => ({ type: 'astuce', texte });
const tab = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exs = (...l) => ({ type: 'exemples', exemples: l.map(([texte, fr, o]) => ({ texte, fr, ...(o ?? {}) })) });

export const fiches = [
  {
    id: 'g-but',
    titre: 'Pour réussir, pour que tu réussisses : mpo na et mpo ete',
    resume: "Mpo na + infinitif dit le but quand le sujet ne change pas (nazali koyekola mpo na kolonga) ; mpo ete, ou mpo tout seul, + subjonctif quand il change ou qu'on insiste (mpo ozwa mosala).",
    blocs: [
      tx("Un projet, c'est d'abord un but. Pour le dire, le lingala emploie mpo, le mot que tu connais dans mpo na nini, pourquoi. Deux constructions : mpo na suivi de l'infinitif, mpo ete suivi du subjonctif."),
      tab(['Construction', 'Exemple', 'Sens'], [
        ['mpo na + ko-', 'Nazali koyekola mpo na kolonga.', "J'étudie pour réussir."],
        ['mpo na + ko-', 'Abombaka mbongo mpo na kosomba masini.', 'Il économise pour acheter une machine.'],
        ['mpo ete + subjonctif', 'Nalingi oyekola mpo ete okoma mosoni.', 'Je veux que tu apprennes pour devenir couturier.'],
        ['mpo + subjonctif', 'Sala makasi mpo ozwa mosala.', 'Travaille dur pour trouver du travail.'],
      ]),
      tx("Mpo na + infinitif est la forme la plus simple : celui qui agit et celui qui atteint le but sont la même personne. Quand on veut nommer la personne du but, on passe au subjonctif, sans ko-, avec son préfixe : mpo ozwa, pour que tu obtiennes ; mpo akoma, pour qu'il devienne. Mpo ete et mpo tout seul disent la même chose ; mpo seul est plus rapide, et Kinshasa l'emploie sans arrêt."),
      tx("Mpo na suivi d'un nom veut dire « pour » au sens de « destiné à » : mpo na yo, pour toi ; mpo na mosala, pour le travail. Et mpo na nini ? reste la grande question : pourquoi ?"),
      exs(
        ['Nazali koyekola mpo na kolonga.', "J'étudie pour réussir."],
        ['Sala makasi mpo ozwa mosala.', 'Travaille dur pour trouver du travail.'],
        ['Mpo na kolonga, osengeli koyika mpiko.', 'Pour réussir, tu dois persévérer.'],
        ['Akweyaki, kasi abandaki lisusu.', 'Il a échoué, mais il a recommencé.'],
      ),
      ast("Repère le ko- : après mpo na, il est toujours là (mpo na kolonga) ; après mpo ete, il disparaît et la personne apparaît (mpo ete olonga). Ko- ou une personne, jamais les deux."),
    ],
  },
];

export const images = {};

export const propres = ['Rodrigue', 'Makiese', 'Kiala'];

export default {
  id: 'u34',
  titre: 'Projets et avenir',
  objectif: "Parler de ses projets et de son but, chercher du travail, se présenter à un patron, échouer, recommencer et persévérer.",
  grammaire: ['g-but'],
  culture: {
    titre: "L'apprentissage chez le patron",
    texte: "Beaucoup de jeunes Congolais sortent de l'école avec un diplôme et ne trouvent pas d'emploi de bureau. Alors on apprend un métier sur le tas : on se présente chez un tailleur, un mécanicien, une coiffeuse, un menuisier, et on devient son apprenti. Le patron ne paie presque rien au début ; l'apprenti balaie l'atelier, regarde, fait les petites tâches, puis, au bout de quelques mois, touche à la machine. Au bout d'un ou deux ans, il peut s'installer à son compte, souvent avec l'aide de la famille ou d'un likelemba pour acheter son premier outil.\n\nÀ Matadi, la ville du grand port, les métiers tournent autour des bateaux, des camions et du commerce, mais les ateliers de couture du quartier ne manquent jamais de clients : uniformes scolaires à la rentrée, tenues de mariage, pagnes à coudre pour les fêtes. Ceux qui réussissent racontent tous la même chose : les premiers essais ratés, les clients perdus, et le jour où l'on a décidé de ne pas abandonner.",
  },
  lecons: [
    {
      id: 'u34-l1', titre: 'Mes projets', type: 'vocabulaire',
      nouveaux: [
        L('mokano', 'mokano', 'but', 'nom', { autresFr: ['objectif', 'projet', 'décision'], pluriel: 'mikano', classe: '3/4 (mo-/mi-)', note: "« Kotia mikano » : se fixer des objectifs." }),
        L('kokoma-devenir', 'kokoma', 'devenir', 'verbe', { autresFr: ['arriver'], ex: ['Nalingi kokoma monganga.', 'Je veux devenir médecin.'], note: "Même forme que kokoma, écrire (unité 10), mais un autre verbe : la phrase dit lequel. « Akomi mosoni » : il est devenu couturier." }),
        L('likoki', 'likoki', 'capacité', 'nom', { autresFr: ['possibilité', 'moyen'], pluriel: 'makoki', classe: '5/6 (li-/ma-)', note: "De kokoka, pouvoir. « Kozala na likoki ya… » : être capable de…" }),
        L('boyebi', 'boyebi', 'savoir', 'nom', { autresFr: ['connaissances'], classe: '14 (bo-)', note: "De koyeba, savoir." }),
        L('libaku', 'libaku', 'occasion', 'nom', { autresFr: ['chance'], pluriel: 'mabaku', classe: '5/6 (li-/ma-)', note: "« Kozwa libaku ya… » : avoir l'occasion de…" }),
        L('mwango', 'mwango', 'projet', 'nom', { autresFr: ['plan'], pluriel: 'myango', classe: '3/4 (mo-/mi-)', aVerifier: true }),
      ],
      phrases: [
        P('Mokano na ngai ezali kokoma mosoni.', "Mon but, c'est de devenir couturier."),
        P('Nalingi kofungola ndako ya mosala na ngai.', 'Je veux ouvrir mon propre atelier.'),
        P('Ozali na likoki ya kolonga.', 'Tu as la capacité de réussir.', { vfr: ['Tu es capable de réussir.'] }),
        P('Boyebi ezali bozwi.', 'Le savoir est une richesse.'),
        P('Libaku oyo ekozonga te.', 'Cette occasion ne reviendra pas.'),
        P('Mwango na ye ezali monene.', 'Son projet est ambitieux.'),
        P('Rodrigue akomi mosoni ya malamu.', 'Rodrigue est devenu un bon couturier.'),
        P('Kanisa malamu mikano na yo.', 'Réfléchis bien à tes objectifs.'),
        P('Azwi libaku ya koyekola mosala.', "Il a eu l'occasion d'apprendre un métier."),
        P('Nakokoma nani mikolo ekoya?', 'Que deviendrai-je plus tard ?'),
      ],
      exercices: [],
    },
    {
      id: 'u34-l2', titre: 'Chercher du travail', type: 'vocabulaire',
      nouveaux: [
        L('patro', 'patro', 'patron', 'nom', { autresFr: ['employeur', 'patronne'], pluriel: 'bapatro' }),
        L('molende', 'molende', 'ardeur', 'nom', { autresFr: ['zèle', 'énergie au travail'], note: "« Kozala na molende » : être travailleur, plein d'énergie." }),
        L('masini', 'masini', 'machine', 'nom', { pluriel: 'bamasini', note: "« Masini ya kosona » : la machine à coudre." }),
        L('atelie', 'atelie', 'atelier', 'nom', { pluriel: 'baatelie', note: "Du français. On dit aussi « ndako ya mosala ».", aVerifier: true }),
      ],
      phrases: [
        P('Rodrigue azali koluka mosala.', 'Rodrigue cherche du travail.'),
        P('Patro ayambi ye na atelie.', "Le patron l'a reçu à l'atelier."),
        P('Nayebi kosalela masini ya kosona.', 'Je sais utiliser la machine à coudre.'),
        P('Sala mosala na molende.', 'Travaille avec ardeur.'),
        P('Patro alingi bato ya molende.', 'Le patron aime les gens travailleurs.'),
        P('Atelie ezali pene na libongo.', "L'atelier est près du port."),
        P('Nakomi mokanda epai ya patro.', "J'ai écrit une lettre au patron."),
        P('Masini oyo ebebi.', 'Cette machine est en panne.'),
        P('Patro atuni ngai soki nayebi kosona.', "Le patron m'a demandé si je sais coudre."),
        P('Lobi nakobanda mosala!', 'Demain, je commence le travail !'),
      ],
      exercices: [],
    },
    {
      id: 'u34-l3', titre: 'Pour réussir', type: 'grammaire', fiche: 'g-but',
      nouveaux: [
        L('koyika-mpiko', 'koyika mpiko', 'persévérer', 'verbe', { autresFr: ['tenir bon', 'endurer'], ex: ['Yika mpiko!', 'Tiens bon !'], note: "Avec mpiko, le courage (unité 20)." }),
      ],
      phrases: [
        P('Nazali koyekola mpo na kolonga.', "J'étudie pour réussir."),
        P('Abombaka mbongo mpo na kosomba masini.', 'Il économise pour acheter une machine.'),
        P('Sala makasi mpo ozwa mosala.', 'Travaille dur pour trouver du travail.'),
        P('Nalingi oyekola mpo ete okoma mosoni.', 'Je veux que tu apprennes pour devenir couturier.'),
        P('Yika mpiko, okolonga.', 'Persévère, tu réussiras.'),
        P('Akweyaki, kasi abandaki lisusu.', 'Il a échoué, mais il a recommencé.'),
        P('Mpo na kolonga, osengeli koyika mpiko.', 'Pour réussir, tu dois persévérer.'),
        P('Makiese asalisaki ye mpo akoma mosoni.', "Makiese l'a aidé à devenir couturier."),
      ],
      exercices: [
        T('Nazali koyekola ___ kolonga.', "J'étudie pour réussir.", ['mpo na', 'banda', 'tii'], 0, "Mpo na + infinitif : le but."),
        T('Sala makasi mpo ___ mosala.', 'Travaille dur pour trouver du travail.', ['ozwa', 'kozwa', 'ozwi'], 0, "Après mpo tout seul, le subjonctif : o- + zwa. Ozwi voudrait dire « tu as trouvé »."),
        C('« Mpo na kosomba masini » veut dire :', ['pour acheter une machine', 'après avoir acheté une machine', "parce qu'il a acheté une machine"], 0, "Mpo na + infinitif : le but de l'action."),
        T('___ mpiko, okolonga.', 'Persévère, tu réussiras.', ['Yika', 'Tika', 'Kanga'], 0, "Koyika mpiko : tenir bon, persévérer."),
        C('Quelle phrase veut dire « pour que tu deviennes couturier » ?', ['mpo ete okoma mosoni', 'mpo na okoma mosoni', 'mpo ete okomaki mosoni'], 0, "Mpo ete + subjonctif ; mpo na se fait suivre de l'infinitif avec ko-."),
        C('« Akweyaki, kasi abandaki lisusu » veut dire :', ['Il a échoué, mais il a recommencé', 'Il est tombé et il est resté par terre', 'Il a réussi du premier coup'], 0, "Kokweya : tomber, et aussi échouer. Kobanda lisusu : recommencer."),
        C('« Mpo na nini ? » veut dire :', ['pourquoi ?', 'pour qui ?', 'pour quand ?'], 0, "Mot à mot « pour quoi ? »."),
      ],
    },
    {
      id: 'u34-l4', titre: 'La première chemise', type: 'dialogue',
      nouveaux: [
        L('kozongela', 'kozongela', 'refaire', 'verbe', { autresFr: ['reprendre', 'revenir sur', 'répéter'], ex: ['Zongela yango.', 'Refais-le.'], note: "De kozonga, revenir : revenir à une chose pour la recommencer." }),
      ],
      phrases: [],
      dialogue: {
        contexte: "Trois semaines plus tard, à l'atelier de Papa Kiala, près du port de Matadi. Rodrigue vient de terminer seul sa première chemise. Le patron la tient à bout de bras devant la fenêtre.",
        personnes: { A: 'Rodrigue', B: 'Papa Kiala' },
        repliques: [
          R('B', 'Rodrigue, tala semisi oyo osoni.', 'Rodrigue, regarde la chemise que tu as cousue.'),
          R('A', 'Ee, patro. Ezali mabe?', 'Oui, patron. Elle est ratée ?'),
          R('B', 'Loboko moko eleki mosusu na bolai!', "Une manche est plus longue que l'autre !"),
          R('A', 'Nayoki nsoni mingi. Nakweyi.', "J'ai très honte. J'ai échoué."),
          R('B', 'Te. Zongela yango, okokoka.', 'Non. Refais-la, tu y arriveras.'),
          R('A', 'Nakozongela yango lelo na mpokwa.', 'Je la referai ce soir.'),
          R('B', 'Ngai mpe nakweyaki mbala ebele liboso ya kolonga.', "Moi aussi, j'ai échoué bien des fois avant de réussir."),
          R('A', 'Solo, patro?', 'Vraiment, patron ?'),
          R('B', 'Solo. Moto oyo ayikaka mpiko akomaka mosoni ya malamu.', 'Vraiment. Celui qui persévère devient un bon couturier.'),
          R('A', 'Bongo nakoyika mpiko!', 'Alors je persévérerai !'),
        ],
      },
      exercices: [
        C("Qu'est-ce qui ne va pas avec la chemise ?", ["Une manche est plus longue que l'autre", 'Elle est trop petite', 'Il manque un bouton'], 0, "« Loboko moko eleki mosusu na bolai ! »"),
        C('Que conseille le patron ?', ['De la refaire', "D'arrêter la couture", 'De la vendre quand même'], 0, "« Zongela yango, okokoka »."),
        C("Qu'avoue Papa Kiala ?", ["Il a souvent échoué avant de réussir", "Il n'a jamais échoué", "Il n'aime pas coudre"], 0, "« Ngai mpe nakweyaki mbala ebele liboso ya kolonga »."),
        C('Que décide Rodrigue à la fin ?', ['De persévérer', 'De changer de métier', 'De rentrer chez sa tante'], 0, "« Bongo nakoyika mpiko ! »"),
      ],
    },
  ],
};
