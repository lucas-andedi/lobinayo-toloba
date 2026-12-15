// Unité 25, version 2. Le feuilleton : à Kalemie, Sudi, 16 ans, accompagne son
// père, Baba Kalunga, chauffeur de camion. Le camion s'enlise sur la piste, le
// port et ses baleinières, la route qu'on répare après les pluies, puis Sudi
// prend seul la baleinière de Moba.
import { P, E, S, L, p } from './h.mjs';

export const images = {
  daraja: 'pont',
};

const sudi = (pose, regard, bulle, tient = null) => P('Sudi', 'ado', 'm', 'tshirt', 'cannelle', 'courts', pose, regard, tient, bulle);
const kalunga = (pose, regard, bulle) => P('Baba Kalunga', 'adulte', 'm', 'chemise', 'ebene', 'casquette', pose, regard, null, bulle);
const kaseya = (pose, regard, bulle, tient = null) => P('Nahoza Kaseya', 'adulte', 'm', 'tshirt', 'brun', 'casquette', pose, regard, tient, bulle);

export default [
  // l1 : La piste en saison des pluies
  {
    scene: {
      decor: 'rue', moment: 'midi', paysage: 'collines-lac',
      personnages: [
        kalunga('montre', 'droite', 'Lori limekwama!'),
        sudi('parle', 'gauche', 'Baba, tufanye nini?'),
      ],
      objets: ['nuage', 'pluie'],
      recit: "Novembre, sur la piste qui quitte Kalemie vers l'intérieur. Il pleut depuis l'aube. Le camion de Baba Kalunga, chargé de sacs de ciment, s'est enfoncé jusqu'aux essieux dans la boue rouge.",
      echange: [
        E('Baba Kalunga', 'Lori limekwama katika matope!', 'Le camion est enlisé dans la boue !'),
        E('Sudi', 'Baba, tufanye nini?', "Papa, qu'est-ce qu'on fait ?"),
        E('Baba Kalunga', 'Tusubiri. Mvua inanyesha sana.', 'Attendons. Il pleut trop fort.'),
      ],
    },
    situations: [
      S("Le chauffeur roule trop vite sur une piste pleine de trous. Tu lui demandes de ralentir.", ['Dereva, polepole!', 'Dereva, haraka!', 'Dereva, asante!'], "Polepole : doucement. Haraka, c'est vite."),
      S("Ton père ne peut pas venir te chercher : sa voiture ne démarre plus. Tu l'expliques à ton professeur.", ['Gari lake limeharibika.', 'Gari lake ni jipya.', 'Gari lake limefika.'], "Kuharibika : tomber en panne."),
      S("En août, un voyageur demande comment est la piste en terre.", ['Barabara ina vumbi.', 'Barabara ina matope mengi.', 'Barabara ni ya lami.'], "En saison sèche, la piste en terre est pleine de vumbi, de poussière. La boue, matope, c'est pour la saison des pluies."),
    ],
    phrases: [
      p('Tunavuka daraja kwa miguu.', 'Nous traversons le pont à pied.'),
      p('Watu wanasubiri pembeni ya barabara.', 'Les gens attendent au bord de la route.'),
    ],
    plusLoin: [
      L('njia panda', 'carrefour'),
      L('mteremko', 'descente, pente'),
      L('mtaro', 'fossé, caniveau'),
      L('kivuko', 'bac, passage'),
      L('reli', 'voie ferrée'),
      L('gari la moshi', 'train'),
    ],
  },
  // l2 : Le port de Kalemie
  {
    scene: {
      decor: 'fleuve', moment: 'matin', paysage: 'collines-lac',
      personnages: [
        kaseya('porte', 'droite', 'Tunapakua samaki sasa.', 'poisson'),
        sudi('parle', 'gauche', 'Kiisha mutapakia nini?'),
      ],
      objets: ['bateau', 'bassine'],
      recit: "Six heures du matin, au port de Kalemie. Les baleinières de la nuit rentrent chargées de poisson. Sudi vient voir Nahoza Kaseya, le capitaine qui l'emmènera bientôt à Moba.",
      echange: [
        E('Nahoza Kaseya', 'Tunapakua samaki sasa.', 'Nous déchargeons le poisson maintenant.'),
        E('Sudi', 'Kiisha mutapakia nini?', 'Et ensuite, vous chargerez quoi ?'),
        E('Nahoza Kaseya', 'Unga na sukari kwa Moba.', 'De la farine et du sucre pour Moba.'),
      ],
    },
    situations: [
      S("Un ami de Kinshasa demande ce qu'il y a de l'autre côté du lac.", ['Ngambo ya ziwa ni Tanzania.', 'Ngambo ya ziwa ni Kinshasa.', 'Ziwa ni kama bahari.'], "Ngambo : l'autre rive. En face de Kalemie, c'est la Tanzanie."),
      S("Ta mère a peur que tu tombes à l'eau pendant le voyage. Tu la rassures.", ['Usiogope, ninajua kuogelea.', 'Ninaogopa maji, mama.', 'Sijui kuogelea, mama.'], "Ninajua kuogelea : je sais nager."),
      S("Des porteurs sortent les sacs de la baleinière. Tu décris ce qu'ils font.", ['Wanapakua mizigo.', 'Wanapakia mizigo.', 'Wanauzisha mizigo.'], "Kupakua : décharger. Kupakia, c'est le contraire, charger."),
    ],
    phrases: [
      p('Mashua imejaa abiria.', 'La baleinière est pleine de passagers.'),
      p('Tuliogelea ziwani jana.', 'Nous avons nagé dans le lac hier.'),
    ],
    plusLoin: [
      L('gati', 'quai, embarcadère'),
      L('nanga', 'ancre'),
      L('tanga', 'voile'),
      L('usukani', 'gouvernail, volant'),
      L('injini', 'moteur'),
    ],
  },
  // l3 : La route est réparée
  {
    scene: {
      decor: 'rue', moment: 'matin', paysage: 'collines-lac',
      personnages: [
        sudi('montre', 'droite', 'Barabara inatengenezwa!'),
        kalunga('parle', 'gauche', 'Mashimo yamezibwa.'),
      ],
      objets: ['route', 'pont'],
      recit: "Trois semaines plus tard, la pluie s'est arrêtée. Sur la piste, des ouvriers comblent les trous avec de la latérite, et un pont de béton remplace la vieille passerelle de bois.",
      echange: [
        E('Sudi', 'Baba, tazama! Barabara inatengenezwa!', 'Papa, regarde ! La route est en réparation !'),
        E('Baba Kalunga', 'Ndiyo. Mashimo yamezibwa.', 'Oui. Les trous ont été bouchés.'),
        E('Sudi', 'Na daraja limejengwa pia!', 'Et le pont a été construit aussi !'),
      ],
    },
    situations: [
      S("Un chauffeur demande pourquoi la route est fermée : des ouvriers y travaillent.", ['Barabara inatengenezwa.', 'Barabara inatengeneza.', 'Barabara iliharibika jana.'], "Inatengenezwa : elle est en train d'être réparée. Sans -w-, la route réparerait elle-même quelque chose."),
      S("On te demande quand le nouveau pont a été construit. C'était l'an dernier.", ['Lilijengwa mwaka jana.', 'Lilijenga mwaka jana.', 'Litajengwa mwaka jana.'], "Li-li-jeng-w-a : il a été construit. -ta- serait le futur."),
      S("Tu racontes que les passagers ont sorti le camion de la boue en le poussant.", ['Lori lilisukumwa na abiria.', 'Lori lilisukuma abiria.', 'Abiria walisukumwa na lori.'], "Le camion subit l'action : lilisukumwa ; na abiria dit qui a poussé."),
    ],
    phrases: [
      p('Samaki wanapakuliwa asubuhi.', 'Le poisson est déchargé le matin.'),
    ],
  },
  // l4 : La baleinière de Moba (dialogue)
  {
    scene: {
      decor: 'fleuve', moment: 'midi', paysage: 'collines-lac',
      personnages: [
        sudi('parle', 'droite', 'Mashua inaondoka lini?'),
        kaseya('ecoute', 'gauche', 'Leo saa kumi jioni.'),
      ],
      objets: ['bateau', 'pirogue'],
      recit: "Mercredi, en fin de matinée, sur le quai. La baleinière de Nahoza Kaseya se remplit de sacs de farine. Sudi, son sac sur l'épaule, vient demander l'heure du départ pour Moba.",
    },
    situations: [
      S("Tu veux savoir quand part le bateau.", ['Mashua inaondoka lini?', 'Mashua imefika lini?', 'Mashua iko wapi?'], "Kuondoka : partir. Kufika, c'est arriver."),
      S("Tu demandes combien de temps dure la traversée.", ['Safari ni ya muda gani?', 'Safari ni bei gani?', 'Safari inaanza lini?'], "Muda gani ? : combien de temps ?"),
      S("Le lac est agité. Tu demandes s'il y a des gilets de sauvetage.", ['Kuna jaketi la kuokolea?', 'Kuna samaki wengi?', 'Kuna tiketi ya Moba?'], "Jaketi la kuokolea : le gilet de sauvetage.", { v: true }),
    ],
  },
];
