// Unité 34, version 2. Le feuilleton : à Kolwezi, Kaponda, 20 ans, a fini
// l'école et rêve d'ouvrir son atelier de mécanique. Sa tante Mama Kafula
// l'écoute ; il apporte sa lettre au garage de Bwana Ngandu ; il fait des
// projets avec son ami Kabwe au petit restaurant ; puis, après son premier
// échec, son patron le convainc de ne pas abandonner.
import { P, E, S, L, p } from './h.mjs';

export const images = {};

const kaponda = (pose, regard, bulle, tenue = 'chemise') => P('Kaponda', 'adulte', 'm', tenue, 'ebene', 'courts', pose, regard, null, bulle);
const kafula = (pose, regard, bulle) => P('Mama Kafula', 'adulte', 'f', 'pagne', 'brun', 'foulard', pose, regard, null, bulle);
const ngandu = (pose, regard, bulle) => P('Bwana Ngandu', 'adulte', 'm', 'tshirt', 'cacao', 'casquette', pose, regard, null, bulle);
const kabwe = (pose, regard, bulle) => P('Kabwe', 'adulte', 'm', 'tshirt', 'cannelle', 'ras', pose, regard, null, bulle);

export default [
  // l1 : Mon rêve
  {
    scene: {
      decor: 'parcelle', moment: 'soir', paysage: 'terre-rouge',
      personnages: [
        kafula('assis', 'droite', 'Ndoto yako ni nini?'),
        kaponda('parle', 'gauche', 'Kuwa fundi wa pikipiki.'),
      ],
      objets: ['moto', 'chaise'],
      recit: "Le soir, à Kolwezi, dans la parcelle de sa tante. Kaponda a eu son diplôme il y a trois mois. Depuis, il passe ses journées à démonter la vieille moto de son oncle, les mains noires de graisse.",
      echange: [
        E('Mama Kafula', 'Kaponda, ndoto yako ni nini?', 'Kaponda, quel est ton rêve ?'),
        E('Kaponda', 'Ninataka kuwa fundi wa pikipiki, shangazi.', 'Je veux devenir mécanicien de motos, tata.'),
        E('Mama Kafula', 'Mpango mzuri. Lakini jikaze, maisha ni magumu.', "C'est un bon projet. Mais accroche-toi, la vie est dure."),
      ],
    },
    situations: [
      S("Ton professeur te demande ce que tu veux faire plus tard. Tu veux devenir couturière.", ['Ndoto yangu ni kuwa mshonaji.', 'Ndoto yangu ni kulala sana.', 'Sina maisha.'], "Ndoto yangu ni kuwa… : mon rêve, c'est d'être…"),
      S("Ton cousin trouve le travail scolaire trop dur et veut tout lâcher. Tu l'encourages.", ['Jikaze, utafaulu!', 'Lala, utafaulu!', 'Aca shule, utafaulu!'], "Kujikaza : faire des efforts, s'accrocher."),
      S("Ta grand-mère te demande ce qu'on apprend à l'école professionnelle.", ['Wanajifunza ufundi.', 'Wanajifunza kuceza.', 'Wanajifunza kulala.'], "Ufundi : le métier, le savoir-faire de l'artisan."),
    ],
    phrases: [
      p('Mpango wangu ni kufungua duka.', "Mon projet, c'est d'ouvrir une boutique."),
      p('Ujuzi ni mali.', "Le savoir, c'est une richesse."),
    ],
    plusLoin: [
      L('wakati ujao', "l'avenir (au Congo, on entend aussi wakati wenye kuja)"),
      L('kujitahidi', 'faire des efforts (la forme de Tanzanie)'),
      L('fundi mkubwa', 'maître artisan'),
      L('shule ya ufundi', 'école professionnelle'),
      L('malengo', 'buts, objectifs', { v: true }),
    ],
  },
  // l2 : Chercher du travail
  {
    scene: {
      decor: 'rue', moment: 'matin', paysage: 'terre-rouge',
      personnages: [
        kaponda('parle', 'droite', 'Ninatafuta kazi, bwana.'),
        ngandu('ecoute', 'gauche', null),
      ],
      objets: ['moto', 'boutique'],
      recit: "Lundi, huit heures. Kaponda a mis sa plus belle chemise. Devant le garage de Bwana Ngandu, au bord de la route, trois motos attendent sur leurs béquilles. Il tient une enveloppe à la main.",
      echange: [
        E('Kaponda', 'Habari, bwana. Ninatafuta kazi. Hii ni barua yangu.', 'Bonjour, monsieur. Je cherche du travail. Voici ma lettre.'),
        E('Bwana Ngandu', 'Una ujuzi gani?', 'Que sais-tu faire ?'),
        E('Kaponda', 'Ninajua kutengeneza pikipiki kidogo.', 'Je sais un peu réparer les motos.'),
        E('Bwana Ngandu', 'Sawa. Nitakuajiri kama mwanafunzi.', "D'accord. Je t'embauche comme apprenti.", { v: true }),
      ],
    },
    situations: [
      S("Tu entres dans un atelier de couture et tu expliques pourquoi tu es là.", ['Ninatafuta kazi.', 'Ninatafuta funguo.', 'Ninatafuta mwalimu.'], "Ninatafuta kazi : je cherche du travail."),
      S("Ton voisin n'a plus de travail depuis hier : il arrivait toujours en retard.", ['Wamemfukuza kazini.', 'Wamemwajiri kazini.', 'Wamempongeza kazini.'], "Kufukuza : renvoyer. Kuajiri, c'est embaucher : le contraire !"),
      S("Ta mère demande où est ton père à dix heures du matin, un mardi.", ['Iko kazini.', 'Iko kitandani.', 'Iko shuleni.'], "Kazini : au travail. Au Congo, iko sert aussi pour une personne."),
    ],
    phrases: [
      p('Wafanyakazi wanafika saa moja.', 'Les employés arrivent à sept heures.'),
      p('Andika barua kwa mkubwa wa kazi.', 'Écris une lettre au patron.'),
    ],
    plusLoin: [
      L('mwanafunzi wa kazi', 'apprenti', { v: true }),
      L('kibarua', 'travail journalier, petit boulot'),
      L('mshahara', 'salaire (unité 30)'),
      L('kuacishwa kazi', 'être renvoyé', { v: true }),
      L('cuo ca ufundi', 'institut technique', { v: true }),
    ],
  },
  // l3 : Si je trouve du travail…
  {
    scene: {
      decor: 'malewa', moment: 'midi', paysage: 'terre-rouge',
      personnages: [
        kabwe('parle', 'droite', 'Ukipata mshahara...'),
        kaponda('mange', 'gauche', 'Nitasaidia familia.', 'tshirt'),
      ],
      objets: ['assiette', 'table'],
      recit: "Samedi midi, dans un petit restaurant de la cité. Kaponda et son ami Kabwe partagent une assiette d'ugali et de poisson. Ils parlent de l'avenir comme si tout était déjà fait.",
      echange: [
        E('Kabwe', 'Ukipata mshahara, utafanya nini?', 'Si tu touches un salaire, tu feras quoi ?'),
        E('Kaponda', 'Nikipata mshahara, nitasaidia familia.', "Si je touche un salaire, j'aiderai ma famille."),
        E('Kaponda', 'Na nikiwa na feza nyingi, nitafungua gereji yangu.', "Et si j'ai beaucoup d'argent, j'ouvrirai mon garage."),
      ],
    },
    situations: [
      S("Ton amie a peur de son examen de couture. Tu lui dis que l'effort paiera.", ['Ukijikaza, utafaulu.', 'Ukilala, utafaulu.', 'Ulijikaza, ulifaulu.'], "U-ki-jikaza : si tu fais des efforts. Puis le futur."),
      S("Ton petit frère demande ce que tu feras si tu as de l'argent un jour.", ['Nikiwa na feza, nitanunua nyumba.', 'Nilikuwa na feza, ninanunua nyumba.', 'Sina feza, nitanunua nyumba.'], "Ni-ki-wa na : si j'ai."),
      S("Ton camarade a raté une fois et parle de tout arrêter. Tu lui conseilles de continuer.", ['Endelea, usiace!', 'Aca, usiendelee!', 'Lala, usiamke!'], "Kuendelea : continuer. Usiace : n'abandonne pas."),
    ],
    phrases: [
      p('Tukijikaza, tutafaulu pamoja.', 'Si nous faisons des efforts, nous réussirons ensemble.'),
    ],
  },
  // l4 : Ne pas abandonner (dialogue)
  {
    scene: {
      decor: 'rue', moment: 'soir', paysage: 'terre-rouge',
      personnages: [
        ngandu('parle', 'droite', 'Usiace kazi!'),
        kaponda('ecoute', 'gauche', 'Nimeshindwa, bwana.', 'tshirt'),
      ],
      objets: ['moto'],
      recit: "Deux semaines plus tard, au coucher du soleil. Le moteur de la moto du client ne démarre toujours pas. Kaponda range ses outils en silence. Bwana Ngandu essuie ses mains sur un chiffon et vient s'asseoir à côté de lui.",
    },
    situations: [
      S("Ton grand frère a échoué trois fois au permis de conduire. Tu l'encourages.", ['Vumilia, utafaulu!', 'Aca, hutafaulu!', 'Lala, umecoka!'], "Kuvumilia : tenir bon, persévérer."),
      S("Ton patron dit que lui aussi a raté souvent au début. Tu lui demandes s'il est sérieux.", ['Wewe? Ulishindwa mara nyingi?', 'Wewe? Unashinda kila siku?', 'Wewe? Utashindwa kesho?'], "Ulishindwa : tu as échoué (passé)."),
      S("Ta mère demande ce qu'il faut pour apprendre un métier. Tu reprends le mot du patron.", ['Ufundi unaomba uvumilivu.', 'Ufundi unaomba hasira.', 'Ufundi unaomba usingizi.'], "Uvumilivu : la persévérance, la patience."),
    ],
  },
];
