// Unité 33, version vivante : Prince, 15 ans, sa grande sœur Sandrine et leur grand-père, Koko Elonga, à Kintambo (Kinshasa).
// Le téléphone vide devant le kiosque, la nuit sur les vidéos, les messages lus à grand-père, puis le dîner sans écran.
import { R, Pe, Sc, Q, M } from '../lib.mjs';

export default {
  'u33-l1': {
    scene: Sc('rue', 'midi', 'fleuve', [
      Pe('Prince', 'ado', 'm', 'tshirt', 'cacao', 'casquette', 'parle', 'droite', 'telephone', 'Batri esili, kredi mpe esili!'),
      Pe('Sandrine', 'ado', 'f', 'robe', 'miel', 'chignon', 'rit', 'gauche', null, 'Somba kredi liboso!'),
    ], ['boutique'],
    "Midi à Kintambo, devant le kiosque de crédit. Prince secoue son téléphone comme si ça allait le rallumer : plus de batterie, plus un franc de crédit, et le message de Glody toujours sans réponse.",
    [
      R('Prince', 'Batri esili, kredi mpe esili!', 'Plus de batterie, et plus de crédit !'),
      R('Sandrine', 'Okotinda mesaje ndenge nini?', 'Comment tu vas envoyer ton message ?'),
      R('Prince', 'Pesa ngai telefone na yo, yaya!', 'Prête-moi ton téléphone, grande sœur !'),
      R('Sandrine', 'Somba kredi liboso!', "Achète d'abord du crédit !"),
    ]),
    situations: [
      Q("Ton nouvel ami veut t'appeler ce soir, mais il n'a pas ton numéro.",
        ['Nakopesa yo nimero na ngai.', 'Nakopesa yo batri na ngai.', 'Nakopesa yo kredi na ngai.'],
        "Nimero : le numéro. Ta batterie ou ton crédit ne lui serviront à rien !"),
      Q("Ta mère t'a écrit il y a une heure. Elle se fâche : tu ne réponds jamais.",
        ['Limbisa, nakoyanola sikawa.', 'Limbisa, nakoyanola lobi.', 'Limbisa, batri ezali malamu.'],
        "Koyanola : répondre. Lui répondre demain ne la calmera pas."),
      Q("Tu ne peux pas appeler ton père : il ne reste plus un franc sur ton téléphone.",
        ['Nazali na kredi te.', 'Nazali na nimero te.', 'Nazali na mesaje te.'],
        "Kredi : le crédit."),
    ],
    plusLoin: [
      M('kobeta telefone', 'appeler au téléphone'),
      M('kokanga telefone', 'éteindre le téléphone'),
      M('apareyi', "l'appareil"),
      M('mobile money', "l'argent envoyé par téléphone"),
    ],
  },

  'u33-l2': {
    scene: Sc('salon', 'nuit', 'aucun', [
      Pe('Prince', 'ado', 'm', 'tshirt', 'cacao', 'ras', 'assis', 'droite', 'telephone', 'Video ya masano, koko.'),
      Pe('Koko Elonga', 'aine', 'm', 'chemise', 'ebene', 'gris', 'parle', 'gauche', null, 'Ozali kotala nini?'),
    ], ['television', 'lampe'],
    "Une heure du matin. Toute la maison dort, sauf Prince, dont le visage s'éclaire en bleu dans le noir. Koko Elonga, qui s'est levé pour boire, le trouve sur le canapé.",
    [
      R('Koko Elonga', 'Ozali kotala nini na butu oyo?', "Qu'est-ce que tu regardes à cette heure-ci ?"),
      R('Prince', 'Video ya masano, koko.', 'Des vidéos de foot, grand-père.'),
      R('Koko Elonga', 'Kobungisa ntango na yo te. Kende kolala.', 'Ne perds pas ton temps. Va dormir.'),
    ]),
    situations: [
      Q("Ton petit frère regarde des dessins animés depuis quatre heures d'affilée. Tu lui dis :",
        ['Kobungisa ntango na yo te!', 'Tala video mosusu!', 'Internet ezali malamu!'],
        "Kobungisa ntango : perdre son temps."),
      Q("Le réseau ne marche pas et ta vidéo ne se charge pas. Tu te plains à ta sœur.",
        ['Internet ezali te.', 'Televizyo ezali te.', 'Elilingi ezali te.'],
        "C'est internet qui manque."),
      Q("Tu montres à ton ami une photo très drôle sur ton téléphone.",
        ['Tala elilingi oyo!', 'Tala televizyo oyo!', 'Tala internet oyo!'],
        "Elilingi : l'image, la photo."),
    ],
    plusLoin: [
      M('basite internet ya kosolola na baninga', 'les réseaux sociaux'),
      M('ordinatere', "l'ordinateur"),
      M('filme', 'le film'),
      M('radio', 'la radio'),
    ],
  },

  'u33-l3': {
    scene: Sc('salon', 'soir', 'aucun', [
      Pe('Koko Elonga', 'aine', 'm', 'chemise', 'ebene', 'gris', 'assis', 'droite', 'telephone', 'Moto oyo abengaki ngai?'),
      Pe('Prince', 'ado', 'm', 'tshirt', 'cacao', 'ras', 'montre', 'gauche', null, 'Ezali Sandrine.'),
    ], ['lampe'],
    "Le lendemain soir. Le téléphone neuf de Koko Elonga a sonné trois fois pendant sa sieste. Il le tend à Prince en le tenant à bout de bras, comme un animal qui pourrait mordre.",
    [
      R('Koko Elonga', 'Moto oyo abengaki ngai azali nani?', "Qui est la personne qui m'a appelé ?"),
      R('Prince', 'Ezali Sandrine. Tanga mesaje oyo atindaki.', "C'est Sandrine. Lis le message qu'elle a envoyé."),
      R('Koko Elonga', 'Tanga yango boye, malembe.', 'Lis-le comme ça, doucement.'),
    ]),
    situations: [
      Q("Tu veux savoir qui était l'homme venu voir ton père ce matin.",
        ['Moto oyo ayaki na ntongo azali nani?', 'Moto oyo akoya lobi azali nani?', 'Esika oyo ayaki ezali wapi?'],
        "Moto oyo ayaki : la personne qui est venue."),
      Q("Ton ami t'a envoyé un message pour ton anniversaire, et ça t'a touché. Tu le lui dis.",
        ['Mesaje oyo otindaki esepelisi ngai.', 'Mesaje oyo nakotinda esepelisi ngai.', 'Mesaje oyo otindaki ebangisi ngai.'],
        "Otindaki : que tu as envoyé. Nakotinda voudrait dire « que j'enverrai »."),
      Q("Ton petit cousin ne sait pas comment saluer grand-mère au téléphone. Tu lui montres.",
        ['Loba boye: mbote koko!', 'Loba boye: tikala malamu!', 'Loba boye: limbisa ngai!'],
        "Boye : comme ça. Pour saluer, mbote."),
    ],
  },

  'u33-l4': {
    scene: Sc('salon', 'soir', 'aucun', [
      Pe('Koko Elonga', 'aine', 'm', 'chemise', 'ebene', 'gris', 'parle', 'droite', null, 'Kanga telefone na yo.'),
      Pe('Prince', 'ado', 'm', 'tshirt', 'cacao', 'ras', 'mange', 'gauche', 'telephone', 'Nakangi yango.'),
    ], ['table', 'assiette', 'riz'],
    "Dimanche soir, le dîner. Sur la table, du riz, du poisson et des feuilles de manioc. Sous la table, l'écran de Prince clignote."),
    situations: [
      Q("Pendant le repas, ton père répond à des messages. Ta mère lui dit :",
        ['Kanga telefone, tozali kolya.', 'Fungola telefone, tozali kolya.', 'Somba kredi, tozali kolya.'],
        "Kokanga : fermer, éteindre. Kofungola, c'est l'inverse."),
      Q("Ta grand-mère n'arrive pas à ouvrir les photos que tu lui as envoyées. Tu la rassures.",
        ['Ezali mpasi te, tokosala yango elongo.', 'Ezali mpasi mingi, tika yango.', 'Fungola yango yo moko.'],
        "Ezali mpasi te : ce n'est pas difficile."),
      Q("Ton ami t'appelle pendant que tu manges avec ta famille. Tu lui écris :",
        ['Nakobenga yo nsima ya kolya.', 'Nakobenga yo liboso ya kolya.', 'Nabengaki yo lobi.'],
        "Nsima ya kolya : après le repas (unité 31)."),
    ],
  },
};
