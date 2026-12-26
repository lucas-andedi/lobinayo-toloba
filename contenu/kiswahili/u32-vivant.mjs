// Unité 32, version 2. Le feuilleton : à Uvira, quartier Kalundu, au bord du
// lac Tanganyika, Neema, 16 ans, son père Baba Bulambo et sa mère Mama Sifa.
// Neema rentre trop tard du terrain et se fait gronder ; le dimanche, sa mère
// propose qu'on se parle ; Neema raconte à son amie Riziki ce que ses parents
// lui demandent ; puis elle demande la permission d'aller à la fête.
import { P, E, S, L, p } from './h.mjs';

export const images = {};

const neema = (pose, regard, bulle, tenue = 'tshirt') => P('Neema', 'ado', 'f', tenue, 'brun', 'tresses', pose, regard, null, bulle);
const bulambo = (pose, regard, bulle) => P('Baba Bulambo', 'adulte', 'm', 'chemise', 'ebene', 'courts', pose, regard, null, bulle);
const sifa = (pose, regard, bulle) => P('Mama Sifa', 'adulte', 'f', 'pagne', 'cacao', 'foulard', pose, regard, null, bulle);
const riziki = (pose, regard, bulle) => P('Riziki', 'ado', 'f', 'robe', 'cannelle', 'nattes', pose, regard, null, bulle);

export default [
  // l1 : Les règles de la maison
  {
    scene: {
      decor: 'parcelle', moment: 'nuit', paysage: 'collines-lac',
      personnages: [
        bulambo('parle', 'droite', 'Nimekuonya mara mbili!'),
        neema('ecoute', 'gauche', null, 'sport'),
      ],
      objets: ['lampe', 'porte'],
      recit: "Huit heures du soir, à Uvira. Neema pousse doucement le portail, son sac de sport sur l'épaule. Son père l'attend sous la lampe de la véranda, les bras croisés.",
      echange: [
        E('Baba Bulambo', 'Neema, saa ngapi sasa? Nimekuonya mara mbili!', "Neema, il est quelle heure ? Je t'ai prévenue deux fois !"),
        E('Neema', 'Samahani, baba. Nimecelewa kwa sababu ya mazoezo.', "Pardon, papa. Je suis en retard à cause de l'entraînement."),
        E('Baba Bulambo', 'Sheria ya nyumba ni hii: urudi kabla ya usiku.', "La règle de la maison, c'est ça : rentrer avant la nuit."),
      ],
    },
    situations: [
      S("Tu veux aller jouer chez ta cousine. Tu demandes d'abord à ta mère.", ['Mama, ninaomba ruhusa.', 'Mama, nimekuonya.', 'Mama, utapata azabu.'], "Ninaomba ruhusa : je demande la permission. Les deux autres, c'est la mère qui pourrait les dire !"),
      S("Ton petit frère a encore jeté ses habits par terre. Ton père le menace gentiment.", ['Utapata azabu!', 'Utapata zawadi!', 'Utapata ruhusa!'], "Azabu : la punition. Zawadi, c'est le cadeau."),
      S("Ta grand-mère te raconte qu'elle a toujours écouté ses parents. Tu dis ce que font les enfants sages.", ['Wanatii wazazi wao.', 'Wanadanganya wazazi wao.', 'Wanacekelea wazazi wao.'], "Kutii : obéir."),
      S("Ton oncle t'a donné une bonne idée pour tes études. Tu le remercies.", ['Asante kwa shauri zuri.', 'Asante kwa azabu yako.', 'Asante kwa sheria mbaya.'], "Shauri : le conseil."),
    ],
    phrases: [
      p('Vijana wanapenda uhuru.', 'Les jeunes aiment la liberté.'),
      p('Sheria hii ni ngumu.', 'Cette règle est dure.'),
    ],
    plusLoin: [
      L('mashauri', 'des conseils'),
      L('kuasi', 'désobéir, se rebeller', { v: true }),
      L('ukaidi', 'désobéissance, entêtement', { v: true }),
      L('malezi', 'éducation (des enfants)', { v: true }),
      L('mtoto mtiifu', 'enfant obéissant', { v: true }),
    ],
  },
  // l2 : Parler ensemble
  {
    scene: {
      decor: 'salon', moment: 'midi', paysage: 'collines-lac',
      personnages: [
        sifa('parle', 'droite', 'Tuzungumuze pamoja.'),
        neema('ecoute', 'gauche', null, 'robe'),
        bulambo('assis', 'gauche', null),
      ],
      objets: ['table', 'radio'],
      recit: "Dimanche, après le repas. Depuis jeudi, Neema et son père ne se parlent presque plus. Mama Sifa éteint la radio et les fait asseoir tous les deux au salon.",
      echange: [
        E('Mama Sifa', 'Sasa, tuzungumuze pamoja, kwa heshima.', 'Maintenant, parlons ensemble, avec respect.'),
        E('Neema', 'Baba, sikutaka kuonyesha kiburi.', "Papa, je ne voulais pas être insolente."),
        E('Baba Bulambo', 'Najua. Na ninakujivunia, Neema. Lakini usiku ni hatari.', "Je sais. Et je suis fier de toi, Neema. Mais la nuit, c'est dangereux."),
      ],
    },
    situations: [
      S("Ta mère a vu ton bulletin : tu es premier de ta classe. Elle le dit à la voisine.", ['Ninajivunia mwanangu.', 'Nimekasirika na mwanangu.', 'Nimemkataza mwanangu.'], "Kujivunia : être fier de."),
      S("Ton frère répond à son père en levant les yeux au ciel. Ta mère le reprend.", ['Usiwe na kiburi!', 'Usiwe na hofu!', 'Usiwe na njaa!'], "Kiburi : l'insolence, l'orgueil."),
      S("Ton amie a raté son examen. Elle veut tout abandonner. Tu l'encourages.", ['Nitakutia moyo kila siku.', 'Nitakucekelea kila siku.', 'Nitakuonya kila siku.'], "Kutia moyo : encourager."),
    ],
    phrases: [
      p('Tumeamua kuzungumuza kila Jumapili.', 'Nous avons décidé de parler chaque dimanche.'),
      p('Wazazi wanatutia moyo.', 'Nos parents nous encouragent.'),
    ],
    plusLoin: [
      L('kuelewana', 'se comprendre l\'un l\'autre', { v: true }),
      L('mazungumuzo', 'conversation, discussion', { v: true }),
      L('kusifu', 'faire l\'éloge de, féliciter'),
      L('kijana mwenye heshima', 'jeune poli, respectueux'),
    ],
  },
  // l3 : Papa m'a dit de rentrer tôt
  {
    scene: {
      decor: 'rue', moment: 'soir', paysage: 'collines-lac',
      personnages: [
        riziki('parle', 'droite', 'Utakuja Jumamosi?'),
        neema('parle', 'gauche', 'Baba amenikataza.'),
      ],
      objets: ['telephone'],
      recit: "Mercredi, à la sortie de l'école. Riziki distribue des petits papiers d'invitation pour son anniversaire. Neema soupire en lisant l'heure : sept heures du soir.",
      echange: [
        E('Riziki', 'Neema, utakuja Jumamosi?', 'Neema, tu viendras samedi ?'),
        E('Neema', 'Sijui. Baba ameniambia nisitoke usiku.', "Je ne sais pas. Papa m'a dit de ne pas sortir le soir."),
        E('Riziki', 'Mwombe ruhusa kwa heshima.', 'Demande-lui la permission poliment.'),
      ],
    },
    situations: [
      S("Ton amie te demande pourquoi tu ne restes pas jouer. Ta mère t'a dit de rentrer tôt.", ['Mama ameniambia nirudi mapema.', 'Mama ameniambia nicelewe.', 'Mama anataka kurudi mapema.'], "Ameniambia nirudi : elle m'a dit de rentrer. La troisième dirait que c'est maman qui veut rentrer."),
      S("Ton père te laisse aller au match. Tu l'annonces à tes copains.", ['Baba ameniruhusu niende.', 'Baba amenikataza nisiende.', 'Baba ameniambia nibaki.'], "Kuruhusu : permettre. Kukataza, c'est interdire."),
      S("Tu demandes à ta sœur de t'aider à porter l'eau.", ['Ninakuomba unisaidie.', 'Ninakuomba nikusaidie.', 'Ninakuomba usinisaidie.'], "U-ni-saidi-e : que tu m'aides. Nikusaidie, ce serait « que je t'aide »."),
    ],
    phrases: [
      p('Mama ameniambia nisaidie jikoni.', "Maman m'a dit d'aider à la cuisine."),
    ],
  },
  // l4 : La fête de samedi (dialogue)
  {
    scene: {
      decor: 'salon', moment: 'soir', paysage: 'collines-lac',
      personnages: [
        neema('parle', 'droite', 'Ninaomba ruhusa, baba.'),
        bulambo('assis', 'gauche', 'Tunaweza kuzungumuza.'),
      ],
      objets: ['table', 'lampe'],
      recit: "Jeudi soir. Le repas est fini, la lampe à pétrole éclaire la table. Neema a répété sa phrase toute la journée. Elle prend une grande inspiration.",
    },
    situations: [
      S("Ton père te demande à quelle heure tu rentreras de la fête. Tu proposes neuf heures.", ['Saa tatu usiku.', 'Saa tatu asubuhi.', 'Kesho mcana.'], "Saa tatu usiku : neuf heures du soir."),
      S("Ta mère te laisse partir, mais tu dois rentrer avant la nuit. Tu t'engages.", ['Ninakuahidi, mama.', 'Ninakukataza, mama.', 'Ninakuonya, mama.'], "Kuahidi : promettre."),
      S("Ton père a dit non, mais tu veux en discuter calmement.", ['Samahani, baba, tunaweza kuzungumuza?', 'Kwa nini, baba? Sitaki!', 'Sawa, nitaenda tu.'], "Une demande polie pour discuter ouvre plus de portes qu'un « pourquoi ? » sec."),
    ],
  },
];
