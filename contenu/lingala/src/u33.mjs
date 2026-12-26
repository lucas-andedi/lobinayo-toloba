// Niveau 4, unité 33 : Téléphone et écrans (contrat §13).
// Feuilleton : à Kintambo (Kinshasa), Prince, 15 ans, n'a plus ni batterie ni crédit ; il passe ses nuits sur les vidéos de foot.
// Son grand-père, Koko Elonga, vient d'avoir son premier smartphone et veut voir les photos que sa petite-fille Sandrine lui envoie.
// Mots et tournures relevés dans le corpus de textes traduits : internet, video, kominanola, elilingi (bililingi), liloba (maloba),
// boye, koyanola, kokanga (kanga televizyo), kofungola. Les mots du téléphone (mesaje, batri, kredi) portent aVerifier.
import { L, P, C, T, R } from './lib.mjs';

const tx = (texte) => ({ type: 'texte', texte });
const ast = (texte) => ({ type: 'astuce', texte });
const tab = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exs = (...l) => ({ type: 'exemples', exemples: l.map(([texte, fr, o]) => ({ texte, fr, ...(o ?? {}) })) });

export const fiches = [
  {
    id: 'g-relatif',
    titre: "Le message que tu m'as envoyé : oyo, qui et que",
    resume: "Oyo, placé après le nom, introduit ce qu'on en dit : moto oyo abengaki, la personne qui a appelé ; mesaje oyo otindaki, le message que tu as envoyé.",
    blocs: [
      tx("Tu connais oyo, « ce, cette » : telefone oyo, ce téléphone. Le même petit mot sert de « qui » et de « que ». Pose le nom, puis oyo, puis la phrase qui le décrit, avec son verbe conjugué : moto oyo abengaki ngai, la personne qui m'a appelé. Le verbe garde son préfixe normal : a- si c'est la personne qui agit, o- si c'est toi, na- si c'est moi."),
      tab(['Lingala', 'Français'], [
        ['moto oyo abengaki ngai', "la personne qui m'a appelé"],
        ['mesaje oyo otindaki', 'le message que tu as envoyé'],
        ['video oyo nazali kotala', 'la vidéo que je regarde'],
        ['baninga oyo bayaki', 'les amis qui sont venus'],
        ['esika oyo tofandi', 'là où nous habitons'],
        ['ntango oyo telefone ekufaki', "quand le téléphone s'est éteint"],
      ]),
      tx("Pour savoir si oyo veut dire « qui » ou « que », regarde le préfixe du verbe. Dans « moto oyo abengaki ngai », a- renvoie à la personne : c'est elle qui appelle. Dans « mesaje oyo otindaki », o- renvoie à toi : c'est toi qui envoies, le message est envoyé. Avec esika (l'endroit) et ntango (le moment), oyo veut dire « où » et « quand »."),
      tx("Kinshasa emploie oyo partout, au singulier comme au pluriel. Dans les livres, tu liras aussi baoyo pour des personnes au pluriel (bato baoyo bayaki) : c'est une forme plus ancienne, que Kinshasa remplace par oyo."),
      exs(
        ['Moto oyo abengaki ngai azali koko.', "La personne qui m'a appelé, c'est grand-père."],
        ['Mesaje oyo otindaki esepelisi ngai.', "Le message que tu as envoyé m'a fait plaisir."],
        ['Esika oyo tofandi, internet ezali te.', "Là où nous habitons, il n'y a pas internet."],
        ['Loba boye: mbote koko!', 'Dis comme ça : bonjour grand-père !'],
      ),
      ast("Oyo tout seul peut aussi vouloir dire « celui qui » : « Oyo abengaki azali nani ? », celui qui a appelé, c'est qui ? Pratique quand on ne sait pas encore de qui on parle."),
    ],
  },
];

export const images = { televizyo: 'television' };

export const propres = ['Prince', 'Sandrine', 'Elonga'];

export default {
  id: 'u33',
  titre: 'Téléphone et écrans',
  objectif: "Parler de son téléphone, des messages, du crédit et d'internet, décrire ce qu'on regarde, et savoir poser le téléphone.",
  grammaire: ['g-relatif'],
  culture: {
    titre: 'Le kiosque, la cabine et le groupe de famille',
    texte: "À Kinshasa, le téléphone a précédé l'électricité dans bien des maisons. Le crédit s'achète par petites sommes au kiosque du coin ou auprès des vendeurs ambulants qui crient le nom des réseaux. Quand le courant est coupé, on va charger sa batterie dans une cabine qui tourne au groupe électrogène, pour quelques centaines de francs, et on attend en bavardant. Le téléphone sert aussi de porte-monnaie : on paie, on reçoit, on envoie l'argent au village avec le mobile money.\n\nChaque famille a son groupe de messages, où les oncles envoient les nouvelles, les tantes les photos des mariages, et les grands-parents des messages vocaux, parce qu'écrire sur ce petit écran les fatigue. Les parents, eux, s'inquiètent des nuits que les ados passent sur les vidéos et les réseaux sociaux. Dans beaucoup de maisons, une règle est apparue : pas de téléphone à table.",
  },
  lecons: [
    {
      id: 'u33-l1', titre: 'Mon téléphone', type: 'vocabulaire',
      nouveaux: [
        L('mesaje', 'mesaje', 'message', 'nom', { autresFr: ['texto', 'SMS'], pluriel: 'bamesaje', note: "Du français, comme la plupart des mots du téléphone. « Kotinda mesaje » : envoyer un message.", aVerifier: true }),
        L('batri', 'batri', 'batterie', 'nom', { autresFr: ['pile'], pluriel: 'babatri', note: "« Batri esili » : la batterie est vide.", aVerifier: true }),
        L('kredi', 'kredi', 'crédit', 'nom', { autresFr: ['unités'], note: "Le crédit du téléphone. Beaucoup disent aussi « unités ».", aVerifier: true }),
        L('nimero', 'nimero', 'numéro', 'nom', { pluriel: 'banimero', ex: ['Pesa ngai nimero na yo.', 'Donne-moi ton numéro.'] }),
        L('koyanola', 'koyanola', 'répondre', 'verbe', { ex: ['Yanola!', 'Réponds !'] }),
      ],
      phrases: [
        P('Prince atindi ngai mesaje.', "Prince m'a envoyé un message."),
        P('Batri ya telefone esili.', 'La batterie du téléphone est vide.'),
        P('Nazali na kredi te.', "Je n'ai pas de crédit."),
        P('Pesa ngai nimero na yo.', 'Donne-moi ton numéro.'),
        P('Nakobeta yo telefone na mpokwa.', "Je t'appellerai ce soir."),
        P('Abengi, kasi nayanoli te.', "Il a appelé, mais je n'ai pas répondu."),
        P('Telefone ekufi, batri esili.', "Le téléphone s'est éteint, la batterie est vide."),
        P('Nasombi kredi ya nkoto moko.', "J'ai acheté du crédit pour mille francs."),
        P('Yanola, mama azali kobenga yo!', "Réponds, maman t'appelle !"),
        P('Nimero oyo ezali ya nani?', "C'est le numéro de qui ?"),
      ],
      exercices: [],
    },
    {
      id: 'u33-l2', titre: 'Internet et écrans', type: 'vocabulaire',
      nouveaux: [
        L('internet', 'internet', 'internet', 'nom', { note: "« Basite internet ya kosolola na baninga » : les réseaux sociaux, mot à mot « les sites internet pour bavarder avec les amis »." }),
        L('video', 'video', 'vidéo', 'nom', { pluriel: 'bavideo' }),
        L('kominanola', 'kominanola', 'se divertir', 'verbe', { autresFr: ['divertissement', "s'amuser"], note: "Avec mi- (unité 28). Le mot sert aussi de nom : « kominanola ya malamu », un bon divertissement." }),
        L('elilingi', 'elilingi', 'image', 'nom', { autresFr: ['photo', 'dessin'], pluriel: 'bililingi', classe: '7/8 (e-/bi-)' }),
        L('televizyo', 'televizyo', 'télévision', 'nom', { pluriel: 'batelevizyo', note: "Beaucoup disent simplement « télé ».", aVerifier: true }),
      ],
      phrases: [
        P('Prince azali kotala video butu mobimba.', 'Prince regarde des vidéos toute la nuit.'),
        P('Internet ezali te lelo.', "Il n'y a pas internet aujourd'hui."),
        P('Kobungisa ntango na telefone te.', 'Ne perds pas ton temps sur le téléphone.'),
        P('Tala elilingi oyo!', 'Regarde cette image !'),
        P('Koko alingi kotala televizyo.', 'Grand-père aime regarder la télévision.'),
        P('Kominanola ezali malamu, kasi na ndelo.', "Se divertir, c'est bien, mais avec mesure."),
        P('Abetaki foto ya ebale.', 'Il a pris une photo du fleuve.', { aVerifier: true }),
        P('Azali kotinda bililingi na baninga.', 'Il envoie des images à ses amis.'),
        P('Miso na ye ezali kolemba.', 'Ses yeux sont fatigués.'),
        P('Televizyo ezali kosala te.', 'La télévision ne marche pas.'),
      ],
      exercices: [],
    },
    {
      id: 'u33-l3', titre: 'Le message que tu as envoyé', type: 'grammaire', fiche: 'g-relatif',
      nouveaux: [
        L('liloba', 'liloba', 'mot', 'nom', { autresFr: ['parole'], pluriel: 'maloba', classe: '5/6 (li-/ma-)', note: "Au pluriel, maloba : les paroles, ce qu'on dit." }),
        L('boye', 'boye', 'ainsi', 'adverbe', { autresFr: ['comme ça', 'comme ceci'], ex: ['Loba boye.', 'Dis comme ça.'], note: "Annonce souvent ce qui va être dit : « alobi boye : … », il a dit ceci : …" }),
      ],
      phrases: [
        P('Moto oyo abengaki ngai azali koko.', "La personne qui m'a appelé, c'est grand-père."),
        P('Mesaje oyo otindaki esepelisi ngai.', "Le message que tu as envoyé m'a fait plaisir."),
        P('Video oyo ozali kotala ezali nini?', "C'est quoi, la vidéo que tu regardes ?"),
        P('Baninga oyo bayaki lobi bazali awa.', 'Les amis qui sont venus hier sont là.'),
        P('Tanga maloba oyo akomi.', "Lis les mots qu'il a écrits."),
        P('Loba boye: mbote koko!', 'Dis comme ça : bonjour grand-père !'),
        P('Ntango oyo telefone ekufaki, nazalaki na nzela.', "Quand le téléphone s'est éteint, j'étais en route."),
        P('Esika oyo tofandi, internet ezali te.', "Là où nous habitons, il n'y a pas internet."),
      ],
      exercices: [
        T('Moto ___ abengaki ngai azali koko.', "La personne qui m'a appelé, c'est grand-père.", ['oyo', 'ya', 'na'], 0, "Oyo après le nom : « la personne qui »."),
        C('« Mesaje oyo otindaki » veut dire :', ['le message que tu as envoyé', 'envoie ce message', 'le message qui est arrivé'], 0, "O- : c'est toi qui as envoyé ; le message, lui, est envoyé."),
        C('Dans « Baninga oyo bayaki », qui est venu ?', ['Les amis', 'Moi', 'Toi'], 0, "Ba- renvoie aux amis : ce sont eux qui sont venus."),
        T('___ oyo tofandi, internet ezali te.', "Là où nous habitons, il n'y a pas internet.", ['Esika', 'Ntango', 'Moto'], 0, "Esika oyo : l'endroit où, là où."),
        C('Comment dit-on « dis comme ça » ?', ['Loba boye', 'Loba oyo', 'Loba lisusu'], 0, "Boye : ainsi, comme ça. Loba lisusu : redis-le."),
        C('Pour dire « le moment où », on dit :', ['ntango oyo', 'esika oyo', 'moto oyo'], 0, "Ntango : le moment, le temps."),
        T('Tanga maloba oyo ___.', "Lis les mots qu'il a écrits.", ['akomi', 'okomi', 'nakomi'], 0, "A- : c'est lui qui a écrit. Okomi voudrait dire « que tu as écrits »."),
      ],
    },
    {
      id: 'u33-l4', titre: 'Pas de téléphone à table', type: 'dialogue',
      nouveaux: [
        L('kofungola', 'kofungola', 'ouvrir', 'verbe', { autresFr: ['allumer (un appareil)'], ex: ['Fungola ekuke.', 'Ouvre la porte.'], note: "Le contraire de kokanga, fermer, éteindre (unité 11)." }),
      ],
      phrases: [],
      dialogue: {
        contexte: "Dimanche soir à Kintambo. Toute la famille dîne au salon. Prince a son téléphone sous la table ; Koko Elonga, qui a reçu le sien la semaine dernière, l'a laissé dans sa chambre.",
        personnes: { A: 'Koko Elonga', B: 'Prince' },
        repliques: [
          R('A', 'Prince, kanga telefone na yo. Tozali kolya.', 'Prince, éteins ton téléphone. On mange.'),
          R('B', 'Mwa moke, koko. Nazali kotanga mesaje.', 'Une seconde, grand-père. Je lis un message.'),
          R('A', 'Mesaje oyo ekoki kozela.', 'Ce message peut attendre.'),
          R('B', 'Ee, koko. Nakangi yango.', "D'accord, grand-père. Je l'ai éteint."),
          R('A', 'Malamu. Nsima ya kolya, lakisa ngai likambo moko.', 'Bien. Après le repas, montre-moi quelque chose.'),
          R('B', 'Likambo nini?', 'Quoi donc ?'),
          R('A', 'Ndenge ya kofungola foto oyo Sandrine atindaki.', 'Comment ouvrir les photos que Sandrine a envoyées.'),
          R('B', 'Ezali mpasi te, koko!', "Ce n'est pas difficile, grand-père !"),
          R('A', 'Mpo na yo, ezali mpasi te. Mpo na ngai…', "Pour toi, ce n'est pas difficile. Pour moi…"),
          R('B', 'Tokosala yango elongo, malembe malembe.', 'On le fera ensemble, tout doucement.'),
        ],
      },
      exercices: [
        C('Que demande Koko Elonga à Prince au début ?', ["D'éteindre son téléphone", "D'acheter du crédit", 'De lui passer le sel'], 0, "« Kanga telefone na yo. Tozali kolya. »"),
        C("Qu'est-ce que Prince était en train de faire ?", ['Lire un message', 'Regarder un match', 'Appeler un ami'], 0, "« Nazali kotanga mesaje »."),
        C('Que veut apprendre le grand-père ?', ['Ouvrir les photos de Sandrine', 'Envoyer de l’argent', 'Regarder la télévision'], 0, "« Ndenge ya kofungola foto oyo Sandrine atindaki »."),
        C('Comment Prince va-t-il l’aider ?', ['Ensemble, tout doucement', 'En le faisant à sa place', 'Demain, à l’école'], 0, "« Tokosala yango elongo, malembe malembe »."),
      ],
    },
  ],
};
