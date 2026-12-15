// Unité 2, version 2. Le feuilleton : le premier jour d'Amani, arrivé de
// Kinshasa, dans un institut de Goma. On lui demande son nom, d'où il vient,
// les langues qu'il parle ; en classe, il fait la connaissance de Furaha.
import { P, E, S, L, p } from './h.mjs';

export const images = {};

const amani = (pose, regard, bulle, tient = null) => P('Amani', 'ado', 'm', 'uniforme', 'cannelle', 'courts', pose, regard, tient, bulle);
const paluku = (pose, regard, bulle, tient = null) => P('Paluku', 'ado', 'm', 'uniforme', 'ebene', 'ras', pose, regard, tient, bulle);
const furaha = (pose, regard, bulle, tient = null) => P('Furaha', 'ado', 'f', 'uniforme', 'brun', 'nattes', pose, regard, tient, bulle);

export default [
  // l1 : Je m'appelle…
  {
    scene: {
      decor: 'cour-ecole', moment: 'matin', paysage: 'volcan',
      personnages: [
        P('Papa Kambale', 'adulte', 'm', 'chemise', 'brun', 'ras', 'parle', 'droite', 'cahier', 'Wewe, unaitwa nani?'),
        amani('ecoute', 'gauche', 'Ninaitwa Amani.', 'cartable'),
        paluku('salue', 'gauche', 'Mimi ni Paluku.'),
      ],
      objets: [],
      recit: "Premier jour de classe dans un institut de Goma. Dans la cour en terre noire, Papa Kambale, le surveillant, inscrit les nouveaux élèves sur son cahier.",
      echange: [
        E('Papa Kambale', 'Wewe, unaitwa nani?', 'Toi, comment tu t\'appelles ?'),
        E('Amani', 'Ninaitwa Amani.', "Je m'appelle Amani."),
        E('Papa Kambale', 'Na yeye ni nani?', 'Et lui, qui est-ce ?'),
        E('Paluku', 'Mimi ni Paluku.', "Moi, c'est Paluku."),
      ],
    },
    situations: [
      S("Un nouveau camarade s'assoit à côté de toi. Tu veux connaître son nom.", ['Unaitwa nani?', 'Ninaitwa Amani.', 'Yeye ni nani?'], "« Unaitwa nani ? » : comment t'appelles-tu ? « Yeye ni nani ? » demande qui est une autre personne."),
      S("Le surveillant te demande ton nom. Tu t'appelles Neema.", ['Ninaitwa Neema.', 'Unaitwa Neema?', 'Anaitwa Neema.'], "Ni- dit « je » : ninaitwa. « Anaitwa », c'est « elle s'appelle »."),
      S("Une fille passe dans la cour. Tu demandes à ton voisin qui elle est.", ['Yeye ni nani?', 'Unaitwa nani?', 'Hapana, mimi ni Furaha.'], "Tu parles d'elle, pas à elle : « yeye ni nani ? », qui est-ce ?"),
      S("Quelqu'un t'appelle « Baraka », mais tu t'appelles Amani.", ['Hapana, mimi ni Amani.', 'Ndiyo, mimi ni Baraka.', 'Anaitwa Amani.'], "Tu corriges : « hapana », non, et tu donnes ton vrai nom."),
    ],
    phrases: [
      p('Wewe ni nani?', 'Qui es-tu ?', { vfr: ['Tu es qui ?'] }),
      p('Mimi ni Neema, yeye ni Amani.', "Moi, c'est Neema, et lui, c'est Amani."),
      p('Hapana, anaitwa Furaha.', "Non, elle s'appelle Furaha.", { vfr: ["Non, il s'appelle Furaha."] }),
      p('Unaitwa Amani?', "Tu t'appelles Amani ?"),
    ],
    plusLoin: [
      L('umri', 'âge'),
      L('kuzaliwa', 'naître'),
      L('kijana', 'jeune homme ; adolescent'),
      L('kitambulisho', "carte d'identité"),
      L('ukoo', 'clan ; famille, lignée'),
      L('kabila', 'ethnie, tribu'),
    ],
  },
  // l2 : D'où viens-tu ?
  {
    scene: {
      decor: 'cour-ecole', moment: 'matin', paysage: 'volcan',
      personnages: [
        paluku('parle', 'droite', 'Unatoka wapi, rafiki?'),
        amani('parle', 'gauche', 'Ninatoka Kinshasa.', 'cartable'),
      ],
      objets: ['ecole'],
      recit: "La cloche n'a pas encore sonné. Paluku et Amani attendent devant la salle de classe ; au loin, le Nyiragongo fume au-dessus de la ville.",
      echange: [
        E('Paluku', 'Unatoka wapi, rafiki?', "Tu viens d'où, l'ami ?"),
        E('Amani', 'Ninatoka Kinshasa. Na wewe?', 'Je viens de Kinshasa. Et toi ?'),
        E('Paluku', 'Mimi ninatoka Butembo, ninakaa Goma.', "Moi, je viens de Butembo, j'habite à Goma."),
      ],
    },
    situations: [
      S("Un passant te demande d'où tu viens. Tu es de Bukavu.", ['Ninatoka Bukavu.', 'Unatoka wapi?', 'Yeye anakaa Bukavu.'], "Tu réponds pour toi : ni-na-toka, je viens de."),
      S("Tu veux savoir dans quel quartier habite ta nouvelle amie.", ['Unakaa wapi?', 'Unatoka wapi?', 'Unaitwa nani?'], "« Unakaa wapi ? » : où habites-tu ? « Unatoka wapi ? » demande d'où elle vient, sa ville ou celle de sa famille."),
      S("Ton camarade dit : « Mimi ni mwanafunzi. » Toi aussi, tu es élève.", ['Mimi ni mwanafunzi pia.', 'Yeye ni mwanafunzi.', 'Hapana, mimi ni Amani.'], "« Pia », aussi, se met en fin de phrase : mimi ni mwanafunzi pia."),
      S("Un visiteur croit que Goma est un pays. Tu le corriges.", ['Hapana, Goma ni mji.', 'Ninatoka Goma.', 'Unakaa wapi?'], "Goma est une ville, « mji ». Le pays, « inci », c'est le Congo."),
    ],
    phrases: [
      p('Ninatoka Kalemie, ninakaa Goma.', "Je viens de Kalemie, j'habite à Goma."),
      p('Yeye ni rafiki.', "C'est un ami.", { vfr: ["C'est une amie."] }),
      p('Unatoka Bukavu pia?', 'Tu viens de Bukavu, toi aussi ?'),
    ],
    plusLoin: [
      L('kijiji', 'village'),
      L('mtaa', 'quartier ; rue'),
      L('mkoa', 'province, région'),
      L('mgeni', 'visiteur ; étranger'),
      L('mwenyeji', 'habitant du lieu'),
      L('anwani', 'adresse'),
    ],
  },
  // l3 : Je, tu, il… dans le verbe
  {
    scene: {
      decor: 'salle-de-classe', moment: 'matin', paysage: 'volcan',
      personnages: [
        P('Maman Masika', 'adulte', 'f', 'robe', 'brun', 'chignon', 'parle', 'droite', 'craie', 'Munasema luga gani?'),
        furaha('assis', 'gauche', 'Tunasema Kiswahili.'),
        amani('assis', 'gauche', 'Mimi ninasema Kifaransa.'),
      ],
      objets: ['tableau-noir', 'livre'],
      recit: "Huit heures. Maman Masika, la professeure, veut savoir quelles langues parlent ses élèves. Furaha répond pour toute la classe ; Amani lève la main.",
      echange: [
        E('Maman Masika', 'Munasema luga gani?', 'Quelles langues parlez-vous ?'),
        E('Furaha', 'Tunasema Kiswahili.', 'Nous parlons swahili.'),
        E('Amani', 'Mimi ninasema Kifaransa.', 'Moi, je parle français.'),
      ],
    },
    situations: [
      S("Ton camarade murmure quelque chose et tu n'as pas compris.", ['Unasema nini?', 'Unaitwa nani?', 'Ninasema Kifaransa.'], "« Unasema nini ? » : qu'est-ce que tu dis ?"),
      S("On te demande quelles langues tu parles. Tu parles swahili et français.", ['Ninasema Kiswahili na Kifaransa.', 'Wanasema Kiswahili na Kifaransa.', 'Unasema Kiswahili?'], "Ni- pour « je » : ninasema. Wa- parlerait d'« eux »."),
      S("Deux visiteurs entrent dans la cour de l'école. Tu leur demandes d'où ils viennent.", ['Nyinyi munatoka wapi?', 'Wao wanatoka wapi?', 'Wewe unatoka wapi?'], "Tu t'adresses à eux deux : nyinyi, mu-na-toka. « Wao wanatoka » parle d'eux à quelqu'un d'autre, « wewe » ne vise qu'une personne."),
      S("Un journaliste demande à toi et à ta sœur d'où vous venez. Vous venez de Kalemie.", ['Sisi tunatoka Kalemie.', 'Wao wanatoka Kalemie.', 'Nyinyi munatoka Kalemie.'], "Tu réponds pour vous deux : sisi, tu-na-toka, nous venons."),
    ],
    phrases: [
      p('Sisi tunasema Kiswahili.', 'Nous parlons swahili.'),
      p('Wao wanasema Kifaransa.', 'Ils parlent français.', { vfr: ['Elles parlent français.'] }),
      p('Nyinyi munasema luga gani?', 'Quelles langues parlez-vous ?', { vfr: ['Quelle langue parlez-vous ?'] }),
    ],
  },
  // l4 : Premier jour à Goma (dialogue)
  {
    scene: {
      decor: 'salle-de-classe', moment: 'matin', paysage: 'volcan',
      personnages: [
        furaha('parle', 'droite', 'Karibu sana, rafiki!'),
        amani('assis', 'gauche', 'Ninakaa Himbi.'),
      ],
      objets: ['cahier', 'stylo'],
      recit: "Le cours n'a pas commencé. Furaha, assise sur le même banc qu'Amani, se tourne vers le nouveau.",
    },
    situations: [
      S("On te demande si tu parles lingala. Tu le parles un peu.", ['Ndiyo, kidogo.', 'Hapana, mimi ni Furaha.', 'Ninakaa Himbi.'], "« Kidogo » : un peu. C'est la réponse honnête de celui qui se débrouille."),
      S("Un nouvel élève arrive de Kinshasa. Tu lui souhaites la bienvenue à Goma.", ['Karibu Goma!', 'Kwaheri, rafiki!', 'Ninatoka Goma.'], "« Karibu Goma ! » : bienvenue à Goma. « Kwaheri » se dit au départ."),
      S("Ton camarade t'a dit où il habite et te demande « Na wewe ? ». Tu habites à Himbi.", ['Ninakaa Himbi.', 'Unakaa wapi?', 'Ninatoka Kinshasa.'], "La question portait sur le quartier où tu habites : ninakaa, j'habite."),
    ],
  },
];
