// Unité 14, version 2. Le feuilleton : Bahati, à Bukavu, avec son petit
// frère Byamungu et leur grand-mère Bibi Sifa. Un matin froid au-dessus du
// lac, une promenade au bord de l'eau face à l'île d'Idjwi, un cours sur les
// saisons, et une averse qui surprend le linge sur la corde.
import { P, E, S, L, p } from './h.mjs';

export const images = {
  jua: 'soleil', mvua: 'pluie', wingu: 'nuage', mlima: 'montagne', mti: 'arbre', ua: 'fleur',
};

const bahati = (pose, regard, bulle, tenue = 'pagne', tient = null) => P('Bahati', 'ado', 'f', tenue, 'cannelle', 'tresses', pose, regard, tient, bulle);
const byamungu = (pose, regard, bulle) => P('Byamungu', 'enfant', 'm', 'uniforme', 'cannelle', 'ras', pose, regard, null, bulle);
const sifa = (pose, regard, bulle, tient = null) => P('Bibi Sifa', 'aine', 'f', 'pagne', 'brun', 'foulard', pose, regard, tient, bulle);

export default [
  // l1 : Le temps qu'il fait
  {
    scene: {
      decor: 'parcelle', moment: 'matin', paysage: 'collines-lac',
      personnages: [
        byamungu('debout', 'droite', 'Kuna baridi sana!'),
        bahati('parle', 'gauche', 'Vaa koti lako.', 'uniforme'),
      ],
      objets: ['nuage', 'soleil'],
      recit: "Six heures et demie à Bukavu. La brume couvre encore le lac Kivu, et Byamungu, le petit frère de Bahati, grelotte devant la porte avant de partir à l'école.",
      echange: [
        E('Byamungu', 'Bahati, kuna baridi sana!', 'Bahati, il fait très froid !'),
        E('Bahati', 'Ndiyo. Vaa koti lako.', 'Oui. Mets ta veste.'),
        E('Byamungu', 'Angalia mawingu! Mvua inakuja?', 'Regarde les nuages ! La pluie arrive ?'),
        E('Bahati', 'Hapana, leo kuna jua.', "Non, aujourd'hui il y a du soleil."),
      ],
    },
    situations: [
      S("Ton cousin de Kinshasa demande quel temps il fait à Bukavu le matin. Il fait froid.", ['Kuna baridi asubuhi.', 'Leo kuna joto sana.', 'Jua ni kali sana.'], "Baridi : le froid. Joto, c'est la chaleur."),
      S("Le ciel s'assombrit au-dessus du lac. Tu préviens tes amis qui jouent dehors.", ['Mawingu ni meusi, mvua inakuja.', 'Leo kuna jua.', 'Upepo ni mkali leo.'], "Mawingu ni meusi : les nuages sont noirs. Mvua inakuja : la pluie arrive."),
      S("Ta mère veut étendre le linge et te demande s'il pleut. Il pleut.", ['Ndiyo, mvua inanyesha.', 'Hapana, leo kuna jua.', 'Ndiyo, kuna joto sana.'], "Mvua inanyesha : il pleut."),
    ],
    phrases: [
      p('Mvua imenyesha jana.', 'Il a plu hier.'),
      p('Hakuna jua leo.', "Il n'y a pas de soleil aujourd'hui."),
    ],
    plusLoin: [
      L('nyota', 'étoile'),
      L('ukungu', 'brouillard, brume'),
      L('mvua ya mawe', 'grêle'),
      L('upinde wa mvua', 'arc-en-ciel'),
      L('theluji', 'neige'),
    ],
  },
  // l2 : Collines, lac et forêt
  {
    scene: {
      decor: 'fleuve', moment: 'midi', paysage: 'collines-lac',
      personnages: [
        bahati('montre', 'droite', 'Kisiwa cha Idjwi kiko pale.'),
        byamungu('ecoute', 'gauche', 'Kuna miti mingi!'),
      ],
      objets: ['pirogue', 'arbre', 'montagne'],
      recit: "Samedi. Bahati emmène Byamungu au bord du lac. Derrière les pirogues des pêcheurs, on voit la grande île d'Idjwi, verte, couverte d'arbres.",
      echange: [
        E('Bahati', 'Angalia! Kisiwa cha Idjwi kiko pale.', "Regarde ! L'île d'Idjwi est là-bas."),
        E('Byamungu', 'Ni kikubwa! Kuna miti mingi!', "Elle est grande ! Il y a beaucoup d'arbres !"),
        E('Bahati', 'Ndiyo, na milima mingi pia.', 'Oui, et beaucoup de collines aussi.'),
      ],
    },
    situations: [
      S("Ton ami demande ce qu'on voit au milieu du lac Kivu.", ['Kisiwa cha Idjwi.', 'Msitu mkubwa.', 'Maua mazuri.'], "Kisiwa : l'île. Idjwi est la grande île du lac Kivu."),
      S("Tu montres à ta petite sœur les belles fleurs du jardin.", ['Angalia maua mazuri!', 'Angalia mawe mengi!', 'Angalia mti mrefu!'], "Maua : les fleurs, pluriel de ua."),
      S("Un visiteur demande pourquoi, à Bukavu, les rues montent et descendent sans arrêt.", ['Bukavu ina milima mingi.', 'Bukavu ina misitu mingi.', 'Bukavu ina maua mengi.'], "Milima : les collines. Mingi s'accorde avec milima, famille mi-."),
    ],
    phrases: [
      p('Mvua inanyesha msituni.', 'Il pleut dans la forêt.'),
      p('Watoto wengi wanacheza nje.', "Beaucoup d'enfants jouent dehors."),
    ],
    plusLoin: [
      L('bonde', 'vallée'),
      L('mwamba', 'rocher'),
      L('chemchemi', 'source'),
      L('pango', 'grotte'),
      L('volkano', 'volcan'),
      L('maporomoko ya maji', "chutes d'eau"),
    ],
  },
  // l3 : Les saisons et les mois
  {
    scene: {
      decor: 'salle-de-classe', moment: 'matin', paysage: 'collines-lac',
      personnages: [
        P('Mwalimu Kahindo', 'adulte', 'f', 'robe', 'brun', 'chignon', 'montre', 'droite', 'craie', 'Kiangazi kinaanza lini?'),
        bahati('parle', 'gauche', 'Mwezi wa sita, mwalimu.', 'uniforme'),
      ],
      objets: ['calendrier', 'tableau-noir'],
      recit: "Lundi, cours de géographie. La maîtresse a dessiné au tableau les douze mois de l'année et interroge la classe sur les saisons du Kivu.",
      echange: [
        E('Mwalimu Kahindo', 'Kiangazi kinaanza lini?', 'Quand commence la saison sèche ?'),
        E('Bahati', 'Mwezi wa sita, mwalimu.', 'En juin, maîtresse.'),
        E('Mwalimu Kahindo', 'Vizuri! Na masika?', 'Très bien ! Et la saison des pluies ?'),
        E('Bahati', 'Masika yanaanza mwezi wa tisa.', 'La saison des pluies commence en septembre.'),
      ],
    },
    situations: [
      S("Un camarade venu de Kinshasa demande quand commence la saison sèche au Kivu.", ['Kiangazi kinaanza mwezi wa sita.', 'Masika yanaanza mwezi wa tisa.', 'Msimu wa mvua ni mrefu.'], "Kiangazi : la saison sèche. Masika, c'est la saison des pluies."),
      S("On te demande ta place parmi les enfants de la famille. Tu es le deuxième.", ['Mimi ni mtoto wa pili.', 'Mimi ni mtoto wa kwanza.', 'Nina watoto wawili.'], "Wa pili : le deuxième. « Nina watoto wawili » voudrait dire que tu as deux enfants."),
      S("La maîtresse demande qui a fini l'exercice en premier. C'est toi.", ['Mimi ni wa kwanza!', 'Mimi ni wa pili!', 'Mimi ni wa tatu!'], "Wa kwanza : le premier."),
    ],
    phrases: [
      p('Darasa la tatu liko pale.', 'La classe de troisième année est là-bas.'),
    ],
  },
  // l4 : La pluie arrive ! (dialogue)
  {
    scene: {
      decor: 'parcelle', moment: 'midi', paysage: 'collines-lac',
      personnages: [
        sifa('montre', 'droite', 'Bahati, angalia mawingu!'),
        bahati('ecoute', 'gauche', 'Mvua inakuja.'),
      ],
      objets: ['nuage', 'pluie'],
      recit: "Deux heures de l'après-midi. Le vent se lève d'un coup sur la parcelle, le ciel devient noir au-dessus du lac, et le linge claque sur la corde.",
    },
    situations: [
      S("Le tonnerre gronde et ton petit frère joue encore dans la cour.", ['Ingia ndani, haraka!', 'Nenda nje, haraka!', 'Anika nguo, haraka!'], "Ingia ndani : rentre à l'intérieur. Avec l'orage, ce n'est pas le moment d'étendre le linge."),
      S("Il pleut, et ta grand-mère doit aller au marché.", ['Bibi, chukua mwavuli.', 'Bibi, anika nguo.', 'Bibi, radi!'], "Chukua mwavuli : prends le parapluie."),
      S("Le soleil brille depuis le matin. Ta mère te demande ce que tu fais du linge que tu viens de laver.", ['Ninaanika nguo.', 'Ninafua nguo.', 'Ninavaa nguo.'], "Kuanika : étendre au soleil. Kufua, c'est laver le linge : c'est déjà fait."),
    ],
  },
];
