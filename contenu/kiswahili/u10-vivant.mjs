// Unité 10, version 2. Le feuilleton : Furaha et Pascal, élèves à Kindu, au
// bord du Lualaba. Un stylo perdu en classe, les métiers des parents à la
// récréation, Furaha qui fait la classe aux petits du quartier, et l'examen
// d'État qui approche.
import { P, E, S, L, p } from './h.mjs';

export const images = {
  shule: 'ecole', mwalimu: 'enseignant', kitabu: 'livre', daftari: 'cahier', kalamu: 'stylo',
  mkulima: 'cultivateur', mvuvi: 'pecheur', dereva: 'chauffeur',
};

const furaha = (pose, regard, bulle, tenue = 'uniforme', tient = null) => P('Furaha', 'ado', 'f', tenue, 'ebene', 'nattes', pose, regard, tient, bulle);
const pascal = (pose, regard, bulle, tient = null) => P('Pascal', 'ado', 'm', 'uniforme', 'brun', 'ras', pose, regard, tient, bulle);

export default [
  // l1 : À l'école
  {
    scene: {
      decor: 'salle-de-classe', moment: 'matin', paysage: 'fleuve',
      personnages: [
        pascal('debout', 'droite', 'Kalamu yangu iko wapi?', 'cartable'),
        furaha('montre', 'gauche', 'Iko pale, karibu na kitabu.'),
      ],
      objets: ['stylo', 'livre', 'cahier', 'tableau-noir'],
      recit: "Lundi, sept heures et demie, dans une école de Kindu. Pascal fouille son cartable : son stylo a disparu, et le professeur entre dans cinq minutes.",
      echange: [
        E('Pascal', 'Kalamu yangu iko wapi?', 'Où est mon stylo ?'),
        E('Furaha', 'Iko pale, karibu na kitabu.', 'Il est là-bas, près du livre.'),
        E('Pascal', 'Asante! Mwalimu anakuja.', 'Merci ! Le professeur arrive.'),
      ],
    },
    situations: [
      S("Tu ne trouves plus ton stylo dans ton sac.", ['Kalamu yangu iko wapi?', 'Kalamu yako iko wapi?', 'Ninaandika katika daftari langu.'], "C'est ton stylo à toi : kalamu yangu. « Kalamu yako », ce serait celui de l'autre."),
      S("Ta mère te demande ce que tu fais, penché sur un livre.", ['Ninasoma kitabu.', 'Ninaandika kitabu.', 'Ninakwenda shuleni.'], "Kusoma : lire. « Ninaandika kitabu » voudrait dire que tu écris un livre."),
      S("Un visiteur demande d'où vient ton professeur. Il vient de Kindu.", ['Mwalimu wetu anatoka Kindu.', 'Mwalimu wetu anakaa Kindu.', 'Mwanafunzi anatoka Kindu.'], "« Anatoka » : il vient de. « Anakaa », il habite."),
      S("Un voisin te demande si tu vas à l'école tous les jours. C'est le cas.", ['Ndiyo, ninakwenda shuleni kila siku.', 'Ndiyo, ninasoma kitabu.', 'Mwalimu wetu anatoka Kindu.'], "Kila siku : tous les jours ; shuleni : à l'école."),
    ],
    phrases: [
      p('Kitabu changu ni kikubwa.', 'Mon livre est gros.', { vfr: ['Mon livre est grand.'] }),
      p('Mwalimu anaandika.', 'Le professeur écrit.'),
      p('Daftari langu liko wapi?', 'Où est mon cahier ?'),
      p('Wanafunzi wanasoma vitabu.', 'Les élèves lisent des livres.'),
    ],
    plusLoin: [
      L('ubao', 'tableau (noir)'),
      L('chaki', 'craie'),
      L('kifutio', 'gomme'),
      L('mkoba', 'sac, cartable'),
      L('somo', 'leçon'),
      L('swali', 'question'),
      L('jibu', 'réponse'),
    ],
  },
  // l2 : Les métiers
  {
    scene: {
      decor: 'cour-ecole', moment: 'matin', paysage: 'fleuve',
      personnages: [
        pascal('parle', 'droite', 'Baba yangu ni mfanyabiashara.'),
        P('Salama', 'ado', 'f', 'uniforme', 'cannelle', 'tresses', 'parle', 'gauche', null, 'Baba yangu ni mvuvi.'),
        furaha('ecoute', 'gauche', 'Mama yangu ni mwalimu.'),
      ],
      objets: ['ecole'],
      recit: "La récréation. Assis sur le muret de la cour, Pascal, Salama et Furaha remplissent la fiche que le préfet a distribuée : nom, adresse, métier des parents.",
      echange: [
        E('Salama', 'Baba yako anafanya kazi gani?', 'Ton père fait quel travail ?'),
        E('Pascal', 'Baba yangu ni mfanyabiashara.', 'Mon père est commerçant.'),
        E('Salama', 'Baba yangu ni mvuvi.', 'Mon père est pêcheur.'),
        E('Furaha', 'Mama yangu ni mwalimu.', 'Ma mère est enseignante.'),
      ],
    },
    situations: [
      S("Un nouvel ami veut savoir le métier de ton père. Il est pêcheur.", ['Baba yangu ni mvuvi.', 'Baba yangu ni mkulima.', 'Baba yako ni mvuvi?'], "Le pêcheur, c'est « mvuvi » ; « mkulima », le cultivateur."),
      S("Tu veux savoir quel travail fait ton voisin.", ['Unafanya kazi gani?', 'Ninajifunza Kiswahili.', 'Mama ni mfanyabiashara sokoni.'], "« Unafanya kazi gani ? » : tu fais quel travail ?"),
      S("Un cousin venu de Kinshasa te demande ce que tu fais au cours du soir.", ['Ninajifunza Kifaransa.', 'Ninafundisha Kifaransa.', 'Mwalimu anafundisha Kifaransa.'], "Kujifunza : apprendre, pour soi. Kufundisha : enseigner aux autres."),
    ],
    phrases: [
      p('Dereva anakwenda Goma.', 'Le chauffeur va à Goma.'),
      p('Wavuvi wanakaa karibu na mto.', 'Les pêcheurs habitent près du fleuve.', { vfr: ['Les pêcheurs habitent près de la rivière.'] }),
      p('Mkulima anafanya kazi asubuhi.', 'Le cultivateur travaille le matin.'),
    ],
    plusLoin: [
      L('fundi', 'artisan ; mécanicien'),
      L('seremala', 'menuisier'),
      L('mshonaji', 'couturier'),
      L('muuguzi', 'infirmier, infirmière'),
      L('mpishi', 'cuisinier'),
      L('askari', 'soldat ; policier'),
      L('mhandisi', 'ingénieur'),
    ],
  },
  // l3 : Les consignes du professeur
  {
    scene: {
      decor: 'parcelle', moment: 'soir', paysage: 'fleuve',
      personnages: [
        furaha('parle', 'droite', 'Fungueni vitabu vyenu!', 'pagne', 'livre'),
        P('Juma', 'enfant', 'm', 'tshirt', 'cacao', 'ras', 'assis', 'gauche', 'cahier', 'Furaha, rudia tafadhali.'),
        P('Asha', 'enfant', 'f', 'robe', 'miel', 'nattes', 'assis', 'gauche', 'cahier', null),
      ],
      objets: ['chaise', 'lampe'],
      recit: "Le soir, dans la cour de sa mère, Furaha aide les petits du voisinage à faire leurs devoirs. Juma et Asha sont assis devant elle, leurs cahiers sur les genoux.",
      echange: [
        E('Furaha', 'Fungueni vitabu vyenu!', 'Ouvrez vos livres !'),
        E('Juma', 'Furaha, rudia tafadhali.', "Furaha, répète s'il te plaît."),
        E('Furaha', 'Sikilizeni! Fungueni vitabu vyenu.', 'Écoutez ! Ouvrez vos livres.'),
      ],
    },
    situations: [
      S("Tu es le professeur. Tu veux que toute la classe ouvre ses livres.", ['Fungueni vitabu vyenu.', 'Fungua kitabu chako.', 'Funga mlango.'], "À plusieurs, l'impératif finit en -eni : fungueni. « Fungua kitabu chako » ne vise qu'un élève."),
      S("Tu n'as pas entendu ce que le professeur a dit. Tu lui demandes de répéter.", ['Mwalimu, rudia tafadhali.', 'Sikiliza, tafadhali.', 'Funga mlango.'], "Kurudia : répéter. Rudia ! : répète !"),
      S("Le vent fait claquer la porte. Tu demandes à ton frère de la fermer.", ['Funga mlango.', 'Fungua mlango.', 'Usifunge mlango.'], "Kufunga : fermer. « Fungua », c'est ouvrir ; « usifunge », ne ferme pas."),
      S("Ta petite sœur commence à écrire sur la table. Tu l'arrêtes.", ['Usiandike sasa!', 'Andikeni katika madaftari yenu.', 'Sikiliza, tafadhali.'], "Pour défendre à une personne : usi- … -e. Usiandike : n'écris pas."),
    ],
    phrases: [
      p('Sikilizeni mwalimu wenu.', 'Écoutez votre professeur.'),
      p('Fungua mlango, tafadhali.', "Ouvre la porte, s'il te plaît."),
    ],
  },
  // l4 : Plus tard, je serai… (dialogue)
  {
    scene: {
      decor: 'cour-ecole', moment: 'midi', paysage: 'fleuve',
      personnages: [
        furaha('parle', 'droite', 'Pole sana! Utafaulu, Pascal.', 'uniforme', 'cahier'),
        pascal('rit', 'gauche', 'Asante! Na wewe pia utafaulu.', 'cartable'),
      ],
      objets: ['ecole'],
      recit: "Midi, la sortie des cours à Kindu. Furaha et Pascal traînent un peu dans la cour : l'examen d'État approche, et chacun pense à ce qu'il fera après.",
    },
    situations: [
      S("Ton amie te confie qu'elle a peur de l'examen. Tu l'encourages.", ['Utafaulu!', 'Mtihani ni mgumu.', 'Ninasoma usiku.'], "« Utafaulu » : tu réussiras. Lui rappeler que l'examen est difficile ne l'aidera pas."),
      S("On te demande quel métier tu veux faire plus tard. Tu veux être médecin.", ['Ninataka kuwa daktari.', 'Ninataka kuwa mwalimu.', 'Mimi ni daktari.'], "« Ninataka kuwa… » : je veux être… « Mimi ni daktari » dirait que tu l'es déjà."),
      S("Tu veux faire le même métier que ta mère, qui est enseignante.", ['Ninataka kuwa mwalimu, kama mama yangu.', 'Ninataka kuwa daktari.', 'Mama yangu ni mwalimu.'], "« Kama mama yangu » : comme ma mère."),
    ],
  },
];
