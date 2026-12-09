// Unité 9, version 2. Le feuilleton : le dimanche de Kalala, à Mbuji-Mayi.
// L'église le matin avec sa mère, le soir chez sa grand-mère qui lui demande
// son âge, le retour à la maison où son père veut tout savoir, et le lundi à
// l'école, avant son voyage à Kananga.
import { P, Pe, E, S, M } from './h.mjs';

export const images = { diba: 'horloge' };

const kalala = (pose, regard, bulle = null, tenue = 'chemise') => Pe('Kalala', 'ado', 'm', tenue, 'noisette', 'courts', pose, regard, null, bulle);
const ngoyi = (pose, regard, bulle = null) => Pe('Mamu Ngoyi', 'adulte', 'f', 'pagne', 'cacao', 'foulard', pose, regard, null, bulle);

export default [
  // l1 : Le jour, la semaine, l'année
  {
    scene: {
      decor: 'salon', moment: 'soir', paysage: 'terre-rouge',
      personnages: [
        Pe('Kaku', 'aine', 'f', 'pagne', 'brun', 'gris', 'assis', 'droite', null, 'Udi ne bidimu bungi kayi ?'),
        kalala('assis', 'gauche', 'Ndi ne bidimu dikumi ne itanu.')
      ],
      objets: ['horloge', 'television'],
      recit: "Dimanche soir, chez la grand-mère de Kalala, à Mbuji-Mayi. Le repas est fini. Kaku, assise dans son vieux fauteuil, regarde son petit-fils comme si elle le découvrait.",
      echange: [
        E('Kaku', 'Udi ne bidimu bungi kayi ?', 'Quel âge as-tu ?', true),
        E('Kalala', 'Ndi ne bidimu dikumi ne itanu.', "J'ai quinze ans."),
        E('Kaku', 'Kale mvua mu Kananga.', "Autrefois, j'étais à Kananga.", true)
      ]
    },
    situations: [
      S("Tu as peur d'arriver en retard à l'école. Tu demandes l'heure à un passant.", ['Diba kayi ?', 'Udi ne bidimu bungi kayi ?', 'Lelu ndi mu Mbujimayi.'], 0, "diba, c'est le soleil, l'heure et la montre : « Diba kayi ? », quelle heure ? La deuxième question demande l'âge du passant, et la troisième phrase lui apprend seulement où tu es."),
      S("Le nouveau maître te demande ton âge. Tu as quinze ans.", ['Ndi ne bidimu dikumi ne itanu.', 'Ndi ne bidimu dikumi ne ibidi.', 'Cidimu cidi ne ngondo dikumi ne ibidi.'], 0, "bidimu, les années ; dikumi ne itanu, dix et cinq, quinze. Dikumi ne ibidi, c'est douze."),
      S("Ta petite sœur demande combien de jours compte une semaine.", ['Lumingu ludi ne matuku muanda mutekete.', 'Cidimu cidi ne ngondo dikumi ne ibidi.', 'Diba kayi ?'], 0, "lumingu, la semaine, et matuku muanda mutekete, sept jours. L'autre phrase parle des mois de l'année."),
      S("Tu racontes à tes amis qu'autrefois, quand tu étais petit, tu vivais à Kananga.", ['Kale mvua mu Kananga.', 'Lelu ndi mu Mbujimayi.', 'Makelela ne malaba.'], 0, "kale, autrefois, et mvua, j'étais. Lelu, c'est aujourd'hui.", true)
    ],
    phrases: [
      P('Lelu ndi mu Kananga.', "Aujourd'hui, je suis à Kananga."),
      P('Ndi ne bidimu dikumi.', "J'ai dix ans.")
    ],
    plusLoin: [
      M('difuku', 'jour (autre mot que dituku)'),
      M('mvula', 'la pluie'),
      M('mutoto', 'étoile'),
      M('diulu', 'le ciel (même écriture que le nez, autre mélodie)'),
      M('kashidi', 'pour toujours', true)
    ]
  },
  // l2 : Les jours de la semaine
  {
    scene: {
      decor: 'eglise', moment: 'matin', paysage: 'terre-rouge',
      personnages: [
        ngoyi('parle', 'droite', 'Lelu ndituku kayi, Kalala ?'),
        kalala('rit', 'gauche', 'Lelu tudi mu dialumingu !')
      ],
      objets: ['livre'],
      recit: "Dimanche, huit heures. Kalala, en chemise repassée, marche vers l'église avec sa mère. Mamu Ngoyi le taquine : la semaine passée, il a confondu tous les jours.",
      echange: [
        E('Mamu Ngoyi', 'Lelu ndituku kayi, Kalala ?', "Quel jour sommes-nous, Kalala ?"),
        E('Kalala', 'Lelu tudi mu dialumingu !', "Aujourd'hui, c'est dimanche !"),
        E('Mamu Ngoyi', 'Eyo ! Mu dialumingu tudi tuya ku ekeleziya.', "Oui ! Le dimanche, nous allons à l'église.")
      ]
    },
    situations: [
      S("Un ami t'invite à jouer au foot samedi. Tu lui dis que le samedi, tu vas au marché.", ['Mu disambombo ndi nya ku cisalu.', 'Mu dialumingu tudi tuya ku ekeleziya.', 'Lelu tudi mu dimue.'], 0, "disambombo, le jour six, samedi. Dialumingu, c'est dimanche."),
      S("Ta voisine a perdu le fil des jours. Elle te demande quel jour on est : c'est lundi.", ['Lelu tudi mu dimue.', 'Lelu ndituku kayi ?', 'Dibidi, disatu, dinayi.'], 0, "dimue, le jour un, lundi. « Lelu ndituku kayi ? », c'est sa question à elle."),
      S("Tu sors d'une longue fièvre et tu ne sais plus quel jour on est.", ['Lelu ndituku kayi ?', 'Lelu tudi mu dimue.', 'Diba kayi ?'], 0, "« Lelu ndituku kayi ? », aujourd'hui, c'est quel jour ? « Diba kayi ? » demande l'heure."),
      S("Un camarade de Kinshasa demande ce que fait ta famille le dimanche.", ['Mu dialumingu tudi tuya ku ekeleziya.', 'Mu disambombo ndi nya ku cisalu.', 'Ditanu, disambombo, dialumingu.'], 0, "dialumingu, dimanche : ce jour-là, vous allez à l'église.")
    ],
    phrases: [
      P('Lelu tudi mu ditanu.', "Aujourd'hui, c'est vendredi.", { vf: ['Nous sommes vendredi.'] }),
      P('Mu disatu tudi tuya ku cisalu.', 'Le mercredi, nous allons au marché.'),
      P('Dimue, dibidi, disatu.', 'Lundi, mardi, mercredi.'),
      P('Lelu tudi mu disambombo.', "Aujourd'hui, c'est samedi.", { vf: ['Nous sommes samedi.'] })
    ],
    plusLoin: [
      M('lubingu', 'semaine (autre façon de dire lumingu)'),
      M('dialubingu', 'dimanche (autre façon de dire dialumingu)'),
      M('matuku', 'les jours (pluriel de dituku)'),
      M('Nzambi', 'Dieu'),
      M('kusambila', 'prier', true),
      M('kutendelela', 'adorer, prier')
    ]
  },
  // l3 : Le passé : ngakaya
  {
    scene: {
      decor: 'salon', moment: 'nuit', paysage: 'terre-rouge',
      personnages: [
        Pe('Tatu Kazadi', 'adulte', 'm', 'chemise', 'ebene', 'courts', 'assis', 'droite', null, 'Nuakaya kuepi ?'),
        kalala('parle', 'gauche', 'Tuakaya kudi kaku.'),
        ngoyi('rit', 'gauche')
      ],
      objets: ['lampe', 'television'],
      recit: "Dimanche soir, tard. Tatu Kazadi rentre d'un voyage de deux jours et trouve sa femme et son fils au salon. Il veut tout savoir de leur journée.",
      echange: [
        E('Tatu Kazadi', 'Nuakaya kuepi ?', 'Où êtes-vous allés ?'),
        E('Kalala', 'Tuakaya kudi kaku.', 'Nous sommes allés chez grand-mère.'),
        E('Tatu Kazadi', 'Nuakadia cinyi ?', "Qu'est-ce que vous avez mangé ?"),
        E('Kalala', 'Tuakadia bidia ne nzolo.', 'Nous avons mangé du bidia avec du poulet.')
      ]
    },
    situations: [
      S("Ton ami demande ce que tu as fait hier. Tu es allé au marché.", ['Makelela ngakaya ku cisalu.', 'Malaba nenye ku cisalu.', 'Ndi nya ku cisalu.'], 0, "ngakaya, avec -aka-, c'est le passé : je suis allé. Nenye est un futur, et ndi nya, un présent."),
      S("Tu rentres et trouves ton petit frère en train de se lécher les doigts. Tu lui demandes ce qu'il a mangé.", ['Wakadia cinyi ?', 'Udi udia cinyi ?', 'Wakamba cinyi ?'], 0, "wakadia, tu as mangé. « Udi udia » demande ce qu'il mange maintenant, et wakamba, ce qu'il a dit."),
      S("Ton père demande si tu es allé au marché comme prévu. Tu n'y es pas allé.", ['Ciakaya ku cisalu to.', 'Ngakaya ku cisalu.', 'Kakaya ku cisalu to.'], 0, "Au passé négatif, « je » se dit cia- : ciakaya… to. Kakaya, c'est pour « il »."),
      S("Ta tante veut savoir si ta sœur et toi avez vu votre cousin Kalala à l'église. Vous l'avez vu.", ['Tuakamona Kalala ku ekeleziya.', 'Bakamona Kalala ku ekeleziya.', 'Ngakaya ku ekeleziya.'], 0, "Ta sœur et toi, c'est « nous » : tuakamona, nous avons vu. Bakamona, ce serait « ils ont vu ».")
    ],
    phrases: [
      P('Tuakadia bidia ne nzolo.', 'Nous avons mangé du bidia avec du poulet.')
    ]
  },
  // l4 : Le week-end de Kalala
  {
    scene: {
      decor: 'cour-ecole', moment: 'matin', paysage: 'terre-rouge',
      personnages: [
        Pe('Mbuyi', 'ado', 'm', 'uniforme', 'cacao', 'ras', 'parle', 'droite', null, 'Waya bimpe ! Netumonangane.'),
        kalala('parle', 'gauche', 'Nempingane mu disambombo.', 'uniforme')
      ],
      objets: ['cartable', 'ecole'],
      recit: "Lundi matin, devant l'école, à Mbuji-Mayi. Les élèves attendent la cloche. Mbuyi rejoint son ami Kalala et lui demande comment s'est passé son dimanche."
    },
    situations: [
      S("Un camarade te demande ce que tu feras demain. Tu pars en voyage à Kananga.", ['Malaba nenye ku luendu ku Kananga.', 'Makelela ngakaya ku Kananga.', 'Ndi nya ku cisalu.'], 0, "nenye, j'irai : avec ce futur, malaba veut dire demain. Avec ngakaya, un passé, la phrase parlerait d'hier."),
      S("Ton ami part pour une semaine. Tu veux savoir quel jour il reviendra.", ['Neupingane dituku kayi ?', 'Wakaya kuepi ?', 'Lelu ndituku kayi ?'], 0, "neupingane, tu reviendras : le ne- du début annonce le futur. « Wakaya kuepi ? » demande où il est allé.", true),
      S("Ta grand-mère demande quand tu rentreras de Kananga. Tu rentres samedi.", ['Nempingane mu disambombo.', 'Ngakaya ku ekeleziya.', 'Mu dialumingu tudi tuya ku ekeleziya.'], 0, "nempingane, je reviendrai, mu disambombo, samedi."),
      S("Ton ami raconte qu'il est allé à l'église hier avec sa mère. Tu veux savoir ce qu'il a fait ensuite.", ['Pashishe wakenza cinyi ?', 'Malaba neuye kuepi ?', 'Udi uya kuepi ?'], 0, "pashishe, ensuite, et wakenza, tu as fait (le a de -aka- se fond avec enza). Les deux autres parlent de demain et de maintenant.", true)
    ]
  }
];
