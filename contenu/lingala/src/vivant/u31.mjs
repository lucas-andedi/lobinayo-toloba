// Unité 31, version vivante : Benny, 16 ans, sa tante Mama Néné et Coach Serge, à Kisangani.
// Le réveil à dix heures, l'entraînement au bord du fleuve, le seau à robinet à l'entrée du terrain, puis le matin de la finale.
import { R, Pe, Sc, Q, M } from '../lib.mjs';

export default {
  'u31-l1': {
    scene: Sc('chambre', 'matin', 'aucun', [
      Pe('Benny', 'ado', 'm', 'sport', 'brun', 'ras', 'allonge', 'droite', null, 'Nazali naino na mpongi…'),
      Pe('Mama Néné', 'adulte', 'f', 'pagne', 'cacao', 'foulard', 'parle', 'gauche', null, 'Benny! Olamuki te?'),
    ], ['lit', 'moustiquaire', 'horloge'],
    "Dix heures du matin à Kisangani. Benny a regardé un match sur le téléphone de son cousin jusqu'à deux heures. Sa tante, Mama Néné, ouvre grand la fenêtre et la lumière tombe sur le lit.",
    [
      R('Mama Néné', 'Benny! Olamuki te?', "Benny ! Tu n'es pas réveillé ?"),
      R('Benny', 'Nazali naino na mpongi…', "J'ai encore sommeil…"),
      R('Mama Néné', 'Olalaki na ngonga nini?', "Tu t'es couché à quelle heure ?"),
      R('Benny', 'Ngonga mibale ya butu.', 'À deux heures du matin.'),
    ]),
    situations: [
      Q("Pendant le cours de l'après-midi, tes yeux se ferment tout seuls. Ton voisin te demande ce qui se passe.",
        ['Nazali na mpongi.', 'Nazali na nzala.', 'Nazali na ndoto.'],
        "Mpongi : le sommeil. Nzala, c'est la faim."),
      Q("Ce matin, tu racontes à ta sœur que tu as vu en dormant un serpent dans la cuisine.",
        ['Nalotaki ndoto ya kobangisa.', 'Nalotaki ndoto ya kitoko.', 'Nalalaki mpongi malamu.'],
        "Kolota ndoto : faire un rêve. Un serpent dans la cuisine, c'est plutôt un rêve qui fait peur !"),
      Q("Ton père rentre épuisé d'une longue journée au chantier. Tu le dis à ta mère.",
        ['Azali na bolembu.', 'Azali na esengo.', 'Azali na mpongi te.'],
        "Bolembu : la fatigue."),
    ],
    plusLoin: [
      M('kolongwa na mpongi', 'se réveiller, sortir du sommeil'),
      M('kolembisa', 'fatiguer, épuiser'),
      M('moloti', 'le rêveur'),
      M('bolangi', "l'ivresse"),
    ],
  },

  'u31-l2': {
    scene: Sc('fleuve', 'matin', 'fleuve', [
      Pe('Coach Serge', 'adulte', 'm', 'sport', 'ebene', 'courts', 'montre', 'droite', null, 'Mela mai mingi!'),
      Pe('Benny', 'ado', 'm', 'sport', 'brun', 'ras', 'court', 'gauche', null, null),
    ], ['eau', 'ballon'],
    "Six heures du matin, sur la rive du fleuve. L'équipe court depuis vingt minutes ; Benny traîne derrière, tout essoufflé. Coach Serge l'attend avec une bouteille d'eau.",
    [
      R('Coach Serge', 'Mela mai mingi!', "Bois beaucoup d'eau !"),
      R('Benny', 'Nazali na bolembu.', 'Je suis fatigué.'),
      R('Coach Serge', 'Lya malamu, lala noki, mpe komela likaya te.', 'Mange bien, couche-toi tôt, et ne fume pas.'),
    ]),
    situations: [
      Q("Ton oncle tousse chaque matin depuis des années à cause de la cigarette. Tu le supplies.",
        ['Tika likaya, noko!', 'Mela likaya, noko!', 'Somba likaya, noko!'],
        "Kotika likaya : arrêter de fumer."),
      Q("Un homme titube dans la rue en parlant tout seul. Ton petit frère demande ce qu'il a.",
        ['Alangwi.', 'Alembi.', 'Alali.'],
        "Kolangwa : s'enivrer. Il n'est ni fatigué ni endormi."),
      Q("Ta petite sœur met cinq cuillères de sucre dans son thé. Tu la préviens.",
        ['Sukali mingi ebebisaka mino.', 'Mai mingi ebebisaka mino.', 'Ndunda ebebisaka mino.'],
        "Trop de sucre abîme les dents. L'eau et les légumes, eux, ne font pas de mal !"),
    ],
    plusLoin: [
      M('molangwi', "l'ivrogne"),
      M('tumbako', 'le tabac à chiquer'),
      M('mosuni', 'la chair, le muscle'),
      M('kokitisa kilo', 'maigrir'),
    ],
  },

  'u31-l3': {
    scene: Sc('terrain-foot', 'midi', 'fleuve', [
      Pe('Coach Serge', 'adulte', 'm', 'sport', 'ebene', 'courts', 'montre', 'droite', null, 'Sukola maboko liboso ya kolya!'),
      Pe('Benny', 'ado', 'm', 'sport', 'brun', 'ras', 'debout', 'gauche', 'savon', null),
    ], ['seau', 'pain', 'banane'],
    "Midi, à la pause. Les joueurs se jettent sur le pain et les bananes, mais Coach Serge bloque le passage : à l'entrée du terrain, il y a un seau à robinet et un morceau de savon.",
    [
      R('Coach Serge', 'Sukola maboko liboso ya kolya!', 'Lavez-vous les mains avant de manger !'),
      R('Benny', 'Nasukolaki yango nsima ya lisano.', "Je les ai lavées après l'entraînement."),
      R('Coach Serge', 'Sukola lisusu. Sabuni ebomaka mikrobe.', 'Lave-les encore. Le savon tue les microbes.'),
    ]),
    situations: [
      Q("Ton petit frère revient de jouer dans la boue et attrape une mangue.",
        ['Sukola maboko liboso ya kolya!', 'Sukola maboko nsima ya kolya!', 'Lya liboso ya kosakana!'],
        "D'abord se laver les mains, ensuite manger : liboso ya kolya."),
      Q("Ta mère te demande quand tu iras chercher l'eau. Tu iras en rentrant de l'école.",
        ['Nsima ya kelasi.', 'Liboso ya kelasi.', 'Na kelasi.'],
        "Nsima ya kelasi : après l'école."),
      Q("Ton cousin veut aller courir juste après le gros repas de dimanche.",
        ['Pema liboso, nsima okopota.', 'Pota liboso, nsima okolya.', 'Lala liboso ya kolya.'],
        "D'abord se reposer, ensuite courir : liboso, puis nsima."),
    ],
  },

  'u31-l4': {
    scene: Sc('terrain-foot', 'matin', 'fleuve', [
      Pe('Coach Serge', 'adulte', 'm', 'sport', 'ebene', 'courts', 'parle', 'droite', null, 'Benny, olali malamu?'),
      Pe('Benny', 'ado', 'm', 'sport', 'brun', 'ras', 'rit', 'gauche', 'ballon', 'Namibongisi kala!'),
    ], ['seau'],
    "Le jour de la finale, à sept heures. Le soleil est encore bas sur le fleuve. Benny est arrivé le premier, et pour une fois il n'a pas les yeux gonflés de sommeil."),
    situations: [
      Q("Ta grand-mère de 80 ans marche encore chaque jour jusqu'au marché. Tu dis à ton ami :",
        ['Azali na nzoto kolongono.', 'Azali na bolembu mingi.', 'Azali na mpongi.'],
        "Nzoto kolongono : en bonne santé."),
      Q("Le coach demande si tu as bu avant de venir. Tu as bu deux verres d'eau.",
        ['Ee, nameli mai.', 'Ee, nameli masanga.', 'Ee, nameli likaya.'],
        "Avant un match, c'est l'eau qu'il faut, ni alcool ni cigarette !"),
      Q("Ton ami dit que l'argent compte plus que tout. Toi, tu penses à ton grand-père malade.",
        ['Bokolongono ezali bozwi ya solo.', 'Mbongo ezali bozwi ya solo.', 'Bolembu ezali bozwi ya solo.'],
        "Bokolongono : la santé, la vraie richesse."),
    ],
  },
};
