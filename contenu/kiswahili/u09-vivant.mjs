// Unité 9, version 2. Le feuilleton : une semaine de Grâce et d'Ilunga, à
// Lubumbashi (on retrouve Ilunga et sa mère de l'unité 5). Les jours de
// classe, les projets du week-end, le dimanche soir, et le récit du lundi.
import { P, E, S, L, p } from './h.mjs';

export const images = { mpira: 'ballon' };

const grace = (pose, regard, bulle, tient = null) => P('Grâce', 'ado', 'f', 'uniforme', 'noisette', 'tresses', pose, regard, tient, bulle);
const ilunga = (pose, regard, bulle, tenue = 'uniforme', tient = null) => P('Ilunga', 'ado', 'm', tenue, 'cacao', 'ras', pose, regard, tient, bulle);

export default [
  // l1 : Les jours
  {
    scene: {
      decor: 'salle-de-classe', moment: 'matin', paysage: 'terre-rouge',
      personnages: [
        grace('ecrit', 'droite', 'Leo ni Jumatano?', 'cahier'),
        ilunga('assis', 'gauche', 'Hapana, leo ni Alhamisi.'),
      ],
      objets: ['tableau-noir', 'calendrier'],
      recit: "Sept heures et demie, dans une école de Lubumbashi. Avant l'arrivée du professeur, Grâce écrit la date en haut de sa page et hésite sur le jour.",
      echange: [
        E('Grâce', 'Leo ni Jumatano?', "On est mercredi aujourd'hui ?"),
        E('Ilunga', 'Hapana, leo ni Alhamisi.', "Non, aujourd'hui c'est jeudi."),
        E('Grâce', 'Kesho ni Ijumaa!', "Demain, c'est vendredi !"),
      ],
    },
    situations: [
      S("Ta petite sœur demande quel jour on est. C'est lundi.", ['Leo ni Jumatatu.', 'Kesho ni Jumatatu.', 'Leo ni Jumanne.'], "Leo : aujourd'hui. Lundi : Jumatatu. « Jumanne », c'est mardi."),
      S("Ton ami croit qu'on est jeudi, mais on est mercredi. Tu le corriges.", ['Leo ni Jumatano, si Alhamisi.', 'Leo ni Alhamisi, si Jumatano.', 'Wiki ina siku saba.'], "Mercredi, c'est Jumatano ; jeudi, Alhamisi. « Si » : ce n'est pas."),
      S("Tu annonces à ta mère que tu pars à Bukavu jeudi.", ['Alhamisi ninakwenda Bukavu.', 'Ijumaa ninakwenda Bukavu.', 'Leo ni Alhamisi.'], "Jeudi : Alhamisi. « Ijumaa », c'est vendredi."),
    ],
    phrases: [
      p('Leo ni Ijumaa.', "Aujourd'hui, c'est vendredi."),
      p('Kesho ninakwenda Goma.', 'Demain, je vais à Goma.'),
      p('Wiki ijayo ninakwenda Bukavu.', 'La semaine prochaine, je vais à Bukavu.'),
      p('Jumanne tunakula maharagwe.', 'Le mardi, nous mangeons des haricots.'),
    ],
    plusLoin: [
      L('kesho kutwa', 'après-demain'),
      L('dakika', 'minute'),
      L('tarehe', 'date'),
      L('sikukuu', 'jour de fête, jour férié'),
      L('mwaka jana', "l'année dernière"),
    ],
  },
  // l2 : Le week-end
  {
    scene: {
      decor: 'cour-ecole', moment: 'midi', paysage: 'terre-rouge',
      personnages: [
        ilunga('parle', 'droite', 'Anarudi lini?', 'uniforme', 'cartable'),
        grace('parle', 'gauche', 'Bibi yangu anakuja Jumamosi.'),
      ],
      objets: ['ecole'],
      recit: "Vendredi midi, la sortie des cours. Dans la cour en terre rouge, Ilunga et Grâce parlent de ce qu'ils vont faire du week-end.",
      echange: [
        E('Ilunga', 'Jumamosi ninacheza na kaka yangu.', 'Samedi, je joue avec mon grand frère.'),
        E('Grâce', 'Bibi yangu anakuja Jumamosi.', 'Ma grand-mère vient samedi.'),
        E('Ilunga', 'Anarudi lini?', 'Elle repart quand ?'),
        E('Grâce', 'Jumapili jioni.', 'Dimanche soir.'),
      ],
    },
    situations: [
      S("Ton cousin va partir en voyage, mais tu ne sais pas quand.", ['Unasafiri lini?', 'Unakwenda wapi?', 'Ninasafiri kesho.'], "« Lini ? » : quand ? « Wapi ? » demanderait où."),
      S("Tu dis à ton ami que tu rentres à Goma demain.", ['Ninarudi Goma kesho.', 'Ninarudi Goma Jumapili.', 'Unasafiri lini?'], "Kurudi : rentrer. Kesho : demain."),
      S("Dimanche matin, la voisine voit toute ta famille en habits de fête et demande où vous allez.", ['Tunakwenda kanisani.', 'Tunakwenda sokoni.', 'Watoto wanacheza.'], "Le dimanche matin, en habits de fête : à l'église, « kanisani »."),
      S("À Bukavu, du haut de la colline, tu dis à ton ami que tu vois le lac.", ['Ninaona ziwa Kivu.', 'Mto Kongo ni mrefu.', 'Ninarudi Goma kesho.'], "Kuona : voir. Ninaona ziwa Kivu, je vois le lac Kivu."),
    ],
    phrases: [
      p('Jumamosi ninarudi nyumbani.', 'Samedi, je rentre à la maison.'),
      p('Tunaona mto Kongo.', 'Nous voyons le fleuve Congo.'),
      p('Watoto wanacheza Jumapili.', 'Les enfants jouent le dimanche.'),
      p('Mama anarudi lini?', 'Quand maman rentre-t-elle ?', { vfr: ['Maman rentre quand ?'] }),
    ],
    plusLoin: [
      L('likizo', 'vacances, congé'),
      L('kutembea', 'marcher ; se promener'),
      L('kuogelea', 'nager'),
      L('kuimba', 'chanter'),
      L('muziki', 'musique'),
    ],
  },
  // l3 : Hier, demain, déjà
  {
    scene: {
      decor: 'parcelle', moment: 'soir', paysage: 'terre-rouge',
      personnages: [
        P('Maman Kabedi', 'adulte', 'f', 'pagne', 'brun', 'foulard', 'parle', 'droite', null, 'Ilunga, umekula?'),
        ilunga('debout', 'gauche', 'Ndiyo, nimemaliza.', 'tshirt'),
      ],
      objets: ['lampe', 'assiette'],
      recit: "Dimanche soir. Ilunga rentre tard, les pieds pleins de poussière rouge. Sa mère, Maman Kabedi, pense déjà à la rentrée du lendemain.",
      echange: [
        E('Maman Kabedi', 'Ilunga, umekula?', 'Ilunga, tu as mangé ?'),
        E('Ilunga', 'Ndiyo, nimemaliza.', "Oui, j'ai fini."),
        E('Maman Kabedi', 'Kesho ni Jumatatu. Utaamka asubuhi sana!', "Demain, c'est lundi. Tu te lèveras très tôt !"),
        E('Ilunga', 'Haya, mama.', "D'accord, maman."),
      ],
    },
    situations: [
      S("Ta mère demande si tu as mangé. Tu n'as pas encore mangé.", ['Bado, mama.', 'Nimeshiba, mama.', 'Nimemaliza, mama.'], "« Bado » : pas encore. « Nimemaliza », ce serait « j'ai fini »."),
      S("Tu racontes à ton ami que tu es allé au marché hier.", ['Jana nilikwenda sokoni.', 'Kesho nitakwenda sokoni.', 'Ninakwenda sokoni.'], "Hier : jana, et le passé en -li- : ni-li-kwenda."),
      S("Ton père demande si tu as fini tes devoirs. C'est fait.", ['Nimemaliza, baba.', 'Bado, baba.', 'Nitamaliza, baba.'], "« Nimemaliza » : j'ai fini, c'est fait. « Nitamaliza », je finirai."),
      S("On te demande si ton oncle est venu hier. Il n'est pas venu.", ['Hakuja jana.', 'Hatakuja kesho.', 'Amefika.'], "Passé négatif : ha- + -ku- + ja, hakuja. « Hatakuja kesho » parle de demain."),
    ],
    phrases: [
      p('Tulikwenda kanisani Jumapili.', "Dimanche, nous sommes allés à l'église."),
      p('Nitakuwa nyumbani kesho.', 'Je serai à la maison demain.'),
    ],
  },
  // l4 : Le match de dimanche (dialogue)
  {
    scene: {
      decor: 'cour-ecole', moment: 'matin', paysage: 'terre-rouge',
      personnages: [
        grace('parle', 'droite', 'Mazembe ilishinda?'),
        ilunga('rit', 'gauche', null, 'uniforme', 'ballon'),
      ],
      objets: ['ecole'],
      recit: "Lundi matin, devant l'école. Ilunga arrive avec un ballon sous le bras et un grand sourire : le week-end a été bon.",
    },
    situations: [
      S("Ton ami te propose de jouer au foot samedi prochain. Tu acceptes.", ['Ndiyo, nitakuja!', 'Nilicheza mpira.', 'Sikuangalia.'], "« Nitakuja » : je viendrai. Le futur en -ta-."),
      S("Lundi, tu veux savoir ce que ton amie a fait samedi.", ['Ulifanya nini Jumamosi?', 'Utafanya nini Jumamosi?', 'Unafanya nini Jumamosi?'], "Samedi est passé : u-li-fanya, tu as fait. « Utafanya », ce serait le samedi qui vient."),
      S("Tu n'as pas vu le match. On te demande le score.", ['Sikuangalia.', 'Tuliangalia mechi.', 'Mazembe ilishinda.'], "« Sikuangalia » : je n'ai pas regardé. Tu ne peux pas donner le score."),
    ],
  },
];
