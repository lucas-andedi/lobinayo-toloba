// Unité 21, version 2. Le feuilleton : à Lubumbashi, dans la commune de Kenya,
// Kabibi, 15 ans, vit le mariage de sa grande sœur Nehema avec Lwango : le jour
// de la dot chez l'oncle Sefu, la fête du soir (qui tombe le jour de son
// anniversaire), les cadeaux aux mariés, puis le diplôme de son cousin Tambwe.
import { P, E, S, L, p } from './h.mjs';

export const images = {};

const kabibi = (pose, regard, bulle, tient = null) => P('Kabibi', 'ado', 'f', 'pagne', 'brun', 'tresses', pose, regard, tient, bulle);
const nehema = (pose, regard, bulle, tient = null) => P('Nehema', 'adulte', 'f', 'robe', 'cacao', 'chignon', pose, regard, tient, bulle);
const lwango = (pose, regard, bulle) => P('Lwango', 'adulte', 'm', 'costume', 'ebene', 'ras', pose, regard, null, bulle);
const sefu = (pose, regard, bulle) => P('Mjomba Sefu', 'adulte', 'm', 'boubou', 'cannelle', 'courts', pose, regard, null, bulle);
const kalwa = (pose, regard, bulle) => P('Mzee Kalwa', 'aine', 'm', 'costume', 'ebene', 'gris', pose, regard, null, bulle);
const tambwe = (pose, regard, bulle, tient = null) => P('Tambwe', 'adulte', 'm', 'costume', 'noisette', 'courts', pose, regard, tient, bulle);

export default [
  // l1 : Le jour de la dot
  {
    scene: {
      decor: 'parcelle', moment: 'matin', paysage: 'terre-rouge',
      personnages: [
        sefu('salue', 'droite', 'Karibu, wazee!'),
        kalwa('parle', 'gauche', 'Tumeleta mali ya ndoa.'),
        kabibi('ecoute', 'gauche', null),
      ],
      objets: ['chevre', 'argent'],
      recit: "Samedi, dix heures, dans la commune de Kenya, à Lubumbashi. Les chaises sont alignées dans la parcelle de l'oncle Sefu : la famille de Lwango arrive pour la dot de Nehema, avec quatre chèvres attachées au portail.",
      echange: [
        E('Mjomba Sefu', 'Karibu, wazee!', 'Bienvenue, les anciens !'),
        E('Mzee Kalwa', 'Asante. Tumeleta mali ya ndoa.', 'Merci. Nous avons apporté la dot.'),
        E('Mjomba Sefu', 'Haya, tuhesabu pamoja.', "D'accord, comptons ensemble."),
        E('Kabibi', 'Mbuzi ine na feza!', "Quatre chèvres et de l'argent !"),
      ],
    },
    situations: [
      S("Ta cousine, qui vient de Kinshasa, te demande qui épouse ta grande sœur Nehema.", ['Lwango anaoa Nehema.', 'Nehema anaoa Lwango.', 'Lwango anaolewa na Nehema.'], "Kuoa se dit de l'homme, kuolewa de la femme : Lwango anaoa Nehema, ou Nehema anaolewa na Lwango."),
      S("Un voisin demande pourquoi tant de monde est assis dans votre parcelle ce matin.", ['Leo ni siku ya mali ya ndoa.', 'Leo ni siku yangu ya kuzaliwa.', 'Leo ni siku ya kazi.'], "Mali ya ndoa : la dot. C'est elle qui réunit les deux familles."),
      S("Tu montres à ton ami les deux familles qui rient ensemble après la dot.", ['Jamaa zote mbili zinafurahi.', 'Jamaa zote mbili zina hasira.', 'Jamaa zote mbili zimecoka.'], "Kufurahi : être content. Hasira, c'est la colère ; kucoka, être fatigué."),
    ],
    phrases: [
      p('Bwana arusi amevaa koti jipya.', 'Le marié porte une veste neuve.'),
      p('Mjomba anahesabu mbuzi na feza.', "L'oncle compte les chèvres et l'argent."),
    ],
    plusLoin: [
      L('mcumba', 'fiancé, fiancée'),
      L('mkwe', 'beau-père, belle-mère'),
      L('shemeji', 'beau-frère, belle-sœur'),
      L('pete', 'bague'),
      L('mahari', 'dot (en Tanzanie)'),
    ],
  },
  // l2 : La fête
  {
    scene: {
      decor: 'parcelle', moment: 'nuit', paysage: 'terre-rouge',
      personnages: [
        nehema('rit', 'droite', null),
        kabibi('parle', 'gauche', 'Ni siku yangu ya kuzaliwa!'),
        lwango('rit', 'gauche', 'Wageni wote, tuceze!'),
      ],
      objets: ['lampe', 'radio'],
      recit: "Le soir, la parcelle s'est transformée en salle de fête : des ampoules pendent du manguier, la musique monte. Au milieu de la danse, Kabibi annonce aux mariés qu'elle a quinze ans aujourd'hui.",
      echange: [
        E('Kabibi', 'Nehema, leo ni siku yangu ya kuzaliwa!', "Nehema, aujourd'hui, c'est mon anniversaire !"),
        E('Nehema', 'Kweli? Tuimbe pamoja!', 'Vraiment ? Chantons ensemble !'),
        E('Lwango', 'Wageni wote, tuceze!', 'Tous les invités, dansons !'),
      ],
    },
    situations: [
      S("Les invités du mariage entrent dans la parcelle. Tu les accueilles.", ['Karibu, wageni wetu!', 'Kwaheri, wageni wetu!', 'Pole, wageni wetu!'], "Karibu : bienvenue. Kwaheri, c'est pour dire au revoir ; pole, pour consoler."),
      S("Ton ami t'appelle à 20 h et demande ce qui se passe chez vous ce soir.", ['Leo jioni kuna karamu kubwa.', 'Leo jioni kuna mtihani.', 'Leo jioni hakuna kitu.'], "Karamu : la fête, le repas où l'on mange et boit ensemble."),
      S("On te demande ton âge le jour de tes quinze ans.", ['Nina miaka kumi na tano leo.', 'Nina miaka kumi na tano kesho.', 'Nina kumi na tano feza.'], "Nina miaka… : j'ai … ans. Leo, aujourd'hui, puisque c'est ton anniversaire."),
      S("Ta mère, debout au milieu de la cour, crie de joie à l'arrivée des mariés. Tu le racontes.", ['Mama anapiga vigelegele.', 'Mama anapiga ngoma.', 'Mama anapiga simu.'], "Kupiga vigelegele : pousser des youyous. Kupiga ngoma, c'est jouer du tambour."),
    ],
    phrases: [
      p('Bibi arusi anaimba wimbo mzuri.', 'La mariée chante une belle chanson.'),
      p('Sherehe ya ndoa ni kesho.', 'La cérémonie du mariage, c\'est demain.'),
    ],
    plusLoin: [
      L('muziki', 'musique'),
      L('vinywaji', 'boissons'),
      L('pombe', 'bière locale'),
      L('keki', 'gâteau'),
      L('mwaliko', 'invitation'),
      L('malinga', 'danse (de fête)', { v: true }),
    ],
  },
  // l3 : Je t'ai apporté un cadeau
  {
    scene: {
      decor: 'salon', moment: 'midi', paysage: 'terre-rouge',
      personnages: [
        kabibi('parle', 'droite', 'Nimekuletea zawadi.', 'pagne'),
        nehema('rit', 'gauche', 'Asante sana!'),
        lwango('ecoute', 'gauche', null),
      ],
      objets: ['table', 'television'],
      recit: "Le lendemain, chez les jeunes mariés. Kabibi arrive avec un paquet : un pagne qu'elle a acheté avec ses économies de six mois.",
      echange: [
        E('Kabibi', 'Nehema, nimekuletea zawadi.', "Nehema, je t'ai apporté un cadeau."),
        E('Nehema', 'Kitenge kizuri! Asante sana.', 'Un beau pagne ! Merci beaucoup.'),
        E('Lwango', 'Na mimi, nitakupikia wali!', 'Et moi, je vais te faire du riz !'),
      ],
    },
    situations: [
      S("Tu tends un paquet à ta grande sœur, qui vient de se marier.", ['Nimekuletea zawadi.', 'Umeniletea zawadi.', 'Nimeleta zawadi yangu.'], "Nime-ku-letea : je T'ai apporté. Umeniletea, c'est l'inverse : tu M'as apporté."),
      S("Ton amie te montre ses chaussures neuves. Tu lui expliques que c'est ton père qui t'a acheté les tiennes.", ['Baba alininunulia viatu vipya.', 'Baba alinunua viatu vyake.', 'Baba alikununulia viatu vipya.'], "Ali-ni-nunulia : il m'a acheté. Alikununulia, c'est « il t'a acheté »."),
      S("Ton cousin vient de réussir son examen d'État. Tu le félicites.", ['Hongera sana!', 'Samahani sana!', 'Pole sana!'], "Hongera : félicitations. Samahani : pardon ; pole : courage, désolé."),
    ],
    phrases: [
      p('Mjomba alituletea samaki.', "L'oncle nous a apporté du poisson."),
    ],
  },
  // l4 : Le diplôme de Tambwe (dialogue)
  {
    scene: {
      decor: 'cour-ecole', moment: 'midi', paysage: 'terre-rouge',
      personnages: [
        kabibi('salue', 'droite', 'Tambwe! Hongera sana!'),
        tambwe('rit', 'gauche', 'Nimemaliza cuo kikuu!', 'livre'),
      ],
      objets: ['ecole', 'fleur'],
      recit: "Samedi midi, devant les bâtiments de l'université de Lubumbashi. Les nouveaux diplômés sortent un à un, une couronne de fleurs sur la tête. Kabibi reconnaît son cousin Tambwe au milieu de la foule.",
    },
    situations: [
      S("Tu veux savoir si ton cousin a bien reçu son diplôme.", ['Umepata ceti cako?', 'Umepata kazi yako?', 'Umepata zawadi yako?'], "Ceti : le diplôme, le certificat."),
      S("Ta grand-mère pose la main sur la tête du nouveau diplômé. Que dit-elle ?", ['Mungu akubariki!', 'Mungu wangu!', 'Karibu sana!'], "Mungu akubariki : que Dieu te bénisse. « Mungu wangu ! » est un cri de surprise."),
      S("Tu annonces la fête de ce soir à ton cousin.", ['Jioni kuna karamu nyumbani.', 'Jana kulikuwa na karamu.', 'Jioni kuna mtihani shuleni.'], "Jioni : ce soir. Jana parle d'hier, la fête serait déjà passée."),
    ],
  },
];
