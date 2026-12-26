// Unité 31, version 2. Le feuilleton : à Kisangani, au bord du fleuve,
// Asumani, 16 ans, avant-centre de l'équipe du quartier. Il veille trop tard
// et n'a plus de force à l'entraînement ; à une fête, l'oncle Hamadi boit et
// fume ; sa grande sœur Salama, élève infirmière, compare et conseille ; puis
// Asumani convainc l'oncle d'arrêter la cigarette.
import { P, E, S, L, p } from './h.mjs';

export const images = {
  sabuni: 'savon',
};

const asumani = (pose, regard, bulle, tenue = 'sport') => P('Asumani', 'ado', 'm', tenue, 'ebene', 'ras', pose, regard, null, bulle);
const salama = (pose, regard, bulle, tenue = 'blouse') => P('Salama', 'adulte', 'f', tenue, 'cacao', 'tresses', pose, regard, null, bulle);
const hamadi = (pose, regard, bulle) => P('Mjomba Hamadi', 'adulte', 'm', 'chemise', 'brun', 'casquette', pose, regard, null, bulle);

export default [
  // l1 : Dormir, manger, bouger
  {
    scene: {
      decor: 'terrain-foot', moment: 'soir', paysage: 'fleuve',
      personnages: [
        salama('parle', 'droite', 'Ulilala saa ngapi?', 'robe'),
        asumani('assis', 'gauche', 'Sina nguvu leo.'),
      ],
      objets: ['ballon', 'eau'],
      recit: "Six heures du soir, sur le terrain de terre près de la Tshopo. Asumani, l'avant-centre de l'équipe, s'est assis au milieu de l'entraînement, à bout de souffle. Sa grande sœur Salama, venue le chercher, lui tend une bouteille d'eau.",
      echange: [
        E('Asumani', 'Sina nguvu leo, dada.', "Je n'ai pas de force aujourd'hui."),
        E('Salama', 'Ulilala saa ngapi jana?', "Tu t'es couché à quelle heure hier ?"),
        E('Asumani', 'Saa saba usiku. Nina usingizi sana.', "À une heure du matin. J'ai très sommeil."),
      ],
    },
    situations: [
      S("Ton petit frère bâille sans arrêt devant ses devoirs. Ta mère demande ce qu'il a.", ['Ana usingizi.', 'Ana njaa.', 'Ana hasira.'], "Usingizi : le sommeil. Ana usingizi : il a sommeil."),
      S("Ton ami veut perdre du ventre avant la saison de football. Tu lui donnes un conseil.", ['Fanya mazoezo kila siku.', 'Kula sukari kila siku.', 'Lala mcana kila siku.'], "Kufanya mazoezo : faire du sport."),
      S("Demain, vous partez à l'aube pour Ubundu. Ta tante te dit d'aller dormir.", ['Lala mapema leo.', 'Amka mapema leo.', 'Lala mcana leo.'], "Lala mapema : couche-toi tôt."),
    ],
    phrases: [
      p('Mazoezo yanaleta nguvu.', 'Le sport donne de la force.'),
      p('Linda afya yako.', 'Prends soin de ta santé.'),
    ],
    plusLoin: [
      L('ucovu', 'fatigue, épuisement'),
      L('lishe', 'alimentation, nutrition'),
      L('vitamini', 'vitamine'),
      L('kukonda', 'maigrir'),
      L('kusinzia', 'somnoler, s\'assoupir', { v: true }),
      L('mboga za majani', 'légumes verts', { v: true }),
    ],
  },
  // l2 : Alcool, tabac et mains propres
  {
    scene: {
      decor: 'parcelle', moment: 'nuit', paysage: 'fleuve',
      personnages: [
        hamadi('assis', 'droite', null),
        salama('parle', 'gauche', 'Nawa mikono kwanza!', 'pagne'),
        asumani('ecoute', 'gauche', null, 'tshirt'),
      ],
      objets: ['savon', 'bassine', 'radio'],
      recit: "Samedi soir, on fête les fiançailles d'une cousine dans la parcelle. La radio joue fort. L'oncle Hamadi en est à sa troisième bière et allume cigarette sur cigarette. Salama fait le tour des invités avec la cuvette avant le repas.",
      echange: [
        E('Salama', 'Asumani, nawa mikono kwa sabuni kwanza!', "Asumani, lave-toi d'abord les mains au savon !"),
        E('Asumani', 'Sawa. Lakini mjomba amelewa tena.', "D'accord. Mais l'oncle est encore ivre."),
        E('Salama', 'Ndiyo. Pombe na sigara zinaharibu afya yake.', "Oui. L'alcool et la cigarette abîment sa santé."),
      ],
    },
    situations: [
      S("Un grand de ton quartier te tend un verre de bière à la fête. Tu refuses poliment.", ['Hapana asante, sinywi pombe.', 'Ndiyo asante, nina kiu sana.', 'Nipe tena, tafazali.'], "Sinywi pombe : je ne bois pas d'alcool."),
      S("Ta petite sœur revient des toilettes et court vers le plat de riz.", ['Nawa mikono kwa sabuni!', 'Oga kwa maji baridi!', 'Osha sahani kwanza!'], "Kunawa mikono : se laver les mains. Kuoga, c'est le corps entier ; kuosha, la vaisselle."),
      S("Ton voisin tousse dès le matin et fume deux paquets par jour. Ta mère explique pourquoi.", ['Anavuta sigara sana.', 'Anakunywa maji sana.', 'Anafanya mazoezo sana.'], "Kuvuta sigara : fumer."),
      S("Ton ami de 15 ans veut goûter l'alcool de son oncle. Tu lui donnes un conseil.", ['Epuka pombe, wewe ni mtoto.', 'Kunywa pombe kidogo tu.', 'Nunua pombe nyingine.'], "Kuepuka : éviter."),
    ],
    phrases: [
      p('Pombe haileti nguvu.', "L'alcool ne donne pas de force."),
      p('Sabuni iko wapi?', 'Où est le savon ?'),
    ],
    plusLoin: [
      L('mlevi', 'ivrogne'),
      L('ulevi', 'alcoolisme, ivresse'),
      L('moshi', 'fumée'),
      L('tumbaku', 'tabac', { v: true }),
      L('bangi', 'chanvre, cannabis', { v: true }),
    ],
  },
  // l3 : L'eau vaut mieux que la bière
  {
    scene: {
      decor: 'centre-de-sante', moment: 'matin', paysage: 'fleuve',
      personnages: [
        salama('parle', 'droite', 'Maji ni bora!'),
        asumani('ecoute', 'gauche', null),
      ],
      objets: ['eau', 'verre'],
      recit: "Lundi matin, Asumani passe voir sa sœur au centre de santé où elle fait son stage. Sur le mur de la salle d'attente, une affiche montre un verre d'eau, une bouteille de bière et un paquet de cigarettes.",
      echange: [
        E('Asumani', 'Dada, ni nini bora, maji ao soda?', "Grande sœur, qu'est-ce qui est meilleur, l'eau ou le soda ?"),
        E('Salama', 'Maji ni bora kuliko soda na pombe.', "L'eau vaut mieux que le soda et l'alcool."),
        E('Salama', 'Na ni bora kulala mapema, Asumani!', "Et il vaut mieux se coucher tôt, Asumani !"),
      ],
    },
    situations: [
      S("Ta cousine hésite entre un jus sucré et de l'eau. Tu la conseilles.", ['Maji ni bora kuliko sukari.', 'Sukari ni bora kuliko maji.', 'Maji na sukari ni mbaya.'], "Ce qui est meilleur vient en premier, puis kuliko."),
      S("On te demande qui est le plus grand de ta classe. C'est toi.", ['Mimi ni mrefu kuliko wote.', 'Mimi ni mfupi kuliko wote.', 'Mimi ni mrefu kama wote.'], "Mrefu kuliko wote : le plus grand de tous."),
      S("Ton grand frère boit tous les soirs jusqu'à ne plus marcher droit. Tu lui parles.", ['Usinywe pombe kupita kiasi.', 'Kunywa pombe zaidi ya leo.', 'Ni bora kunywa pombe mapema.'], "Kupita kiasi : à l'excès."),
    ],
    phrases: [
      p('Ni bora kunawa mikono.', 'Il vaut mieux se laver les mains.'),
    ],
  },
  // l4 : L'oncle Hamadi (dialogue)
  {
    scene: {
      decor: 'parcelle', moment: 'matin', paysage: 'fleuve',
      personnages: [
        asumani('parle', 'droite', 'Mjomba, unakohoa sana.'),
        hamadi('assis', 'gauche', 'Ni sigara ya mwisho.'),
      ],
      objets: ['arbre', 'chaise'],
      recit: "Dimanche matin. Asumani rentre de son footing le long du fleuve, en sueur. Sous le manguier, l'oncle Hamadi tousse longuement, une cigarette entre les doigts.",
    },
    situations: [
      S("Ton père dit que sa cigarette de ce soir est la dernière. Tu lui rappelles qu'il l'a dit hier.", ['Ulisema hivyo jana pia!', 'Utasema hivyo kesho pia!', 'Ninasema hivyo leo pia!'], "Ulisema : tu as dit (passé, -li-)."),
      S("Ton oncle veut arrêter de fumer. Tu le félicites.", ['Vizuri! Aca sigara leo.', 'Vizuri! Vuta sigara leo.', 'Vizuri! Nunua sigara leo.'], "Kuaca : arrêter. Aca sigara : arrête la cigarette."),
      S("Tu proposes à ton oncle de venir faire du sport avec toi demain.", ['Kesho tufanye mazoezo pamoja.', 'Kesho tulale mcana pamoja.', 'Kesho tunywe pombe pamoja.'], "Tufanye mazoezo : faisons du sport."),
    ],
  },
];
