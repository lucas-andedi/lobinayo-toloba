// Unité 28, version 2. Le feuilleton : à Bukavu, quartier Nyawera, Mapendo,
// 17 ans, attend l'examen de fin d'études. Le soir, elle pleure d'inquiétude ;
// le lendemain, sa grand-mère Namegabe la calme au bord du lac ; elle explique
// à son petit frère pourquoi elle est à bout ; puis Bahizire, son ami de
// classe, court lui annoncer les résultats.
import { P, E, S, L, p } from './h.mjs';

export const images = {};

const mapendo = (pose, regard, bulle, tenue = 'robe') => P('Mapendo', 'ado', 'f', tenue, 'cacao', 'tresses', pose, regard, null, bulle);
const nabintu = (pose, regard, bulle) => P('Mama Nabintu', 'adulte', 'f', 'pagne', 'brun', 'foulard', pose, regard, null, bulle);
const namegabe = (pose, regard, bulle) => P('Bibi Namegabe', 'aine', 'f', 'pagne', 'ebene', 'gris', pose, regard, null, bulle);
const mirindi = (pose, regard, bulle) => P('Mirindi', 'enfant', 'm', 'tshirt', 'cannelle', 'ras', pose, regard, null, bulle);
const bahizire = (pose, regard, bulle) => P('Bahizire', 'ado', 'm', 'uniforme', 'brun', 'courts', pose, regard, null, bulle);

export default [
  // l1 : Ce que je ressens
  {
    scene: {
      decor: 'chambre', moment: 'soir', paysage: 'collines-lac',
      personnages: [
        nabintu('parle', 'droite', 'Kwa nini unalia?'),
        mapendo('assis', 'gauche', 'Nina wasiwasi, mama.'),
      ],
      objets: ['lampe', 'livre'],
      recit: "Neuf heures du soir, à Bukavu, dans le quartier de Nyawera. Lundi, Mapendo passe l'examen de fin d'études. Assise sur son lit au milieu de ses cahiers, elle a les yeux pleins de larmes quand sa mère pousse la porte.",
      echange: [
        E('Mama Nabintu', 'Mapendo, kwa nini unalia?', 'Mapendo, pourquoi tu pleures ?'),
        E('Mapendo', 'Nina wasiwasi juu ya mtihani, mama.', "Je stresse pour l'examen, maman."),
        E('Mama Nabintu', 'Usihangaike sana, mwanangu. Umesoma vizuri.', "Ne t'inquiète pas trop, mon enfant. Tu as bien étudié."),
      ],
    },
    situations: [
      S("Ton amie a les larmes aux yeux à la sortie du cours. Tu lui demandes pourquoi elle pleure.", ['Kwa nini unalia?', 'Kwa nini unaceka?', 'Kwa nini umecoka?'], "Kulia : pleurer. Kuceka, c'est rire ; kucoka, être fatigué."),
      S("Ton petit frère tremble avant sa piqûre au centre de santé. Tu le rassures.", ['Usihangaike, mdogo wangu.', 'Usikasirike, mdogo wangu.', 'Usiceke, mdogo wangu.'], "Usihangaike : ne t'inquiète pas. Usikasirike veut dire « ne te fâche pas »."),
      S("Ton père rentre sans dire bonjour, le visage fermé. Ta sœur demande ce qu'il a.", ['Baba amekasirika.', 'Baba amefurahi.', 'Baba amepona.'], "Amekasirika : il est fâché. Amefurahi, ce serait « il est content »."),
      S("Une camarade te demande comment tu te sens après ta fièvre. Tu vas mieux.", ['Ninajisikia vizuri sasa.', 'Ninajisikia vibaya sasa.', 'Nina wasiwasi sasa.'], "Ninajisikia vizuri : je me sens bien. Vibaya : mal."),
    ],
    phrases: [
      p('Tumehuzunika sana.', 'Nous sommes très tristes.'),
      p('Hisia zako ni muhimu.', 'Ce que tu ressens compte.', { vfr: ['Tes sentiments sont importants.'] }),
    ],
    plusLoin: [
      L('mahangaiko', "l'inquiétude, les soucis"),
      L('kasirani', 'colère (le mot de la rue, dans l\'Est)'),
      L('wivu', 'jalousie'),
      L('aibu', 'honte'),
      L('mshangao', 'surprise, étonnement'),
      L('upweke', 'solitude', { v: true }),
    ],
  },
  // l2 : Calme-toi
  {
    scene: {
      decor: 'parcelle', moment: 'matin', paysage: 'collines-lac',
      personnages: [
        namegabe('assis', 'droite', 'Pumua polepole.'),
        mapendo('assis', 'gauche', 'Ninaogopa, bibi.'),
      ],
      objets: ['arbre', 'chaise'],
      recit: "Le lendemain matin. Mapendo n'a presque pas dormi. Dans la cour, sa grand-mère Namegabe la fait asseoir à côté d'elle, sous le manguier, face au lac Kivu, et lui prend la main.",
      echange: [
        E('Bibi Namegabe', 'Kaa hapa, mwanangu. Pumua polepole.', "Assieds-toi ici, mon enfant. Respire doucement."),
        E('Mapendo', 'Ninaogopa, bibi. Moyo wangu hautulii.', "J'ai peur, grand-mère. Mon cœur ne se calme pas."),
        E('Bibi Namegabe', 'Tulia. Umesoma sana, utafaulu.', "Calme-toi. Tu as beaucoup étudié, tu réussiras."),
      ],
    },
    situations: [
      S("Ta petite sœur se réveille en pleurs après un cauchemar. Tu la prends dans tes bras.", ['Tulia, mdogo wangu.', 'Kimbia, mdogo wangu.', 'Amka, mdogo wangu.'], "Tulia : calme-toi. Au milieu de la nuit, on ne lui dit ni de courir ni de se lever."),
      S("Le père de ton ami est mort hier. Ta mère te demande où tu vas.", ['Ninaenda kumfariji rafiki yangu.', 'Ninaenda kumpongeza rafiki yangu.', 'Ninaenda kuceza na rafiki yangu.'], "Kufariji : consoler. Kupongeza, c'est féliciter : pas aujourd'hui."),
      S("Avant ton exposé, ton cœur bat très fort. Ton professeur te donne un conseil.", ['Pumua polepole.', 'Kimbia haraka.', 'Kula sana.'], "Kupumua : respirer. Polepole : doucement."),
      S("Ton oncle rentre du champ, épuisé. Tu lui proposes une chaise.", ['Kaa, upumuzike kidogo.', 'Amka, uende kazini.', 'Simama, ufanye kazi.'], "Kupumuzika : se reposer. Upumuzike : que tu te reposes."),
    ],
    phrases: [
      p('Moyo wangu umetulia sasa.', 'Maintenant, je suis apaisée.', { vfr: ["Mon cœur s'est calmé maintenant."] }),
      p('Watoto ni watulivu leo.', "Les enfants sont calmes aujourd'hui."),
    ],
    plusLoin: [
      L('faraja', 'réconfort, consolation'),
      L('utulivu', 'calme, sérénité'),
      L('kimya', 'silence'),
      L('kuliwaza', 'consoler', { v: true }),
    ],
  },
  // l3 : Je suis fâché parce que…
  {
    scene: {
      decor: 'salon', moment: 'soir', paysage: 'collines-lac',
      personnages: [
        mirindi('parle', 'droite', 'Kwa nini umekasirika?'),
        mapendo('parle', 'gauche', 'Sijakasirika. Nimecoka.'),
      ],
      objets: ['television', 'cahier'],
      recit: "Le soir, au salon. Le petit Mirindi a monté le son de la télévision et sa grande sœur lui a crié dessus. Il boude dans un fauteuil, puis vient lui demander ce qu'elle a.",
      echange: [
        E('Mirindi', 'Kwa nini umekasirika?', "Pourquoi tu es fâchée ?"),
        E('Mapendo', 'Sijakasirika, Mirindi. Nimecoka kwa sababu ya mtihani.', "Je ne suis pas fâchée, Mirindi. Je suis fatiguée à cause de l'examen."),
        E('Mirindi', 'Pole, dada.', 'Courage, grande sœur.'),
      ],
    },
    situations: [
      S("Ta mère te trouve assis seul dans le noir. Elle demande pourquoi tu es triste.", ['Kwa nini umehuzunika?', 'Kwa nini umefurahi?', 'Kwa nini umeshiba?'], "Umehuzunika : tu es triste. Kwa nini : pourquoi."),
      S("Ton ami croit que tu lui en veux. Tu le rassures : tu n'es pas fâché, juste fatigué.", ['Sijakasirika, nimecoka.', 'Nimekasirika sana.', 'Sijacoka, nimekasirika.'], "Si-ja-kasirika : je ne suis pas fâché. Nimecoka : je suis fatigué."),
      S("Ton professeur te demande pourquoi tu as l'air content. Tu as réussi ton examen.", ['Kwa sababu nimefaulu mtihani.', 'Kwa sababu nimecoka.', 'Kwa nini nimefaulu?'], "Kwa sababu : parce que. On répond à « kwa nini ? » par « kwa sababu… »."),
    ],
    phrases: [
      p('Mama ameshangaa sana.', 'Maman est très étonnée.'),
    ],
  },
  // l4 : Les résultats (dialogue)
  {
    scene: {
      decor: 'cour-ecole', moment: 'midi', paysage: 'collines-lac',
      personnages: [
        bahizire('montre', 'droite', 'Umefaulu!'),
        mapendo('rit', 'gauche', 'Nimeshangaa sana!', 'tshirt'),
      ],
      objets: ['ecole'],
      recit: "Trois semaines plus tard, devant le mur de l'école où l'on a collé les listes. Il y a foule. Bahizire a trouvé le nom de son amie avant elle et le montre du doigt.",
    },
    situations: [
      S("Ton cousin a peur d'ouvrir le message de ses résultats. Tu lui proposes de regarder avec lui.", ['Usihangaike, tuangalie pamoja.', 'Usihangaike, ulale sasa.', 'Usihangaike, tule pamoja.'], "Tuangalie pamoja : regardons ensemble."),
      S("Ta sœur pleure, mais elle sourit : elle a réussi. Ton petit frère ne comprend pas.", ['Analia kwa sababu amefurahi.', 'Analia kwa sababu amekasirika.', 'Analia kwa sababu ana njaa.'], "On peut pleurer de joie : amefurahi, elle est contente."),
      S("Ton amie t'annonce qu'elle a réussi. Tu n'en reviens pas.", ['Kweli? Nimeshangaa sana!', 'Kweli? Nimecoka sana!', 'Kweli? Nimekasirika sana!'], "Nimeshangaa : je suis étonné."),
    ],
  },
];
