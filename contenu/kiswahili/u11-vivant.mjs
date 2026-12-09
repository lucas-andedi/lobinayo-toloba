// Unité 11, version 2. Le feuilleton : Riziki, à Uvira, au bord du lac
// Tanganyika. Un voleur au marché de sa tante Mama Nabintu, un début de feu
// dans la cuisine, son petit frère Baraka qui tombe du manguier, puis qui se
// perd dans la foule du marché.
import { P, E, S, L, p } from './h.mjs';

export const images = {
  polisi: 'policier', simu: 'telephone', moto: 'feu', gari: 'voiture',
};

const riziki = (pose, regard, bulle, tient = null) => P('Riziki', 'ado', 'f', 'tshirt', 'cacao', 'tresses', pose, regard, tient, bulle);
const baraka = (pose, regard, bulle) => P('Baraka', 'enfant', 'm', 'tshirt', 'cacao', 'ras', pose, regard, null, bulle);
const mugisho = (pose, regard, bulle) => P('Mzee Mugisho', 'aine', 'm', 'chemise', 'brun', 'gris', pose, regard, null, bulle);
const afande = (pose, regard, bulle) => P('Afande Bisimwa', 'adulte', 'm', 'chemise', 'brun', 'casquette', pose, regard, null, bulle);

export default [
  // l1 : Au voleur !
  {
    scene: {
      decor: 'marche', moment: 'midi', paysage: 'collines-lac',
      personnages: [
        P('Mama Nabintu', 'adulte', 'f', 'pagne', 'ebene', 'foulard', 'parle', 'droite', null, 'Ameiba simu yangu!'),
        riziki('montre', 'droite', 'Mwizi! Mwizi!'),
        afande('court', 'gauche', 'Anakimbia wapi?'),
      ],
      objets: ['tomate', 'bassine'],
      recit: "Midi, au marché d'Uvira. Riziki aide sa tante, Mama Nabintu, à vendre ses tomates. Un garçon attrape le téléphone posé sur l'étal et file entre les parasols.",
      echange: [
        E('Riziki', 'Mwizi! Mwizi!', 'Au voleur ! Au voleur !'),
        E('Mama Nabintu', 'Ameiba simu yangu!', 'Il a volé mon téléphone !'),
        E('Afande Bisimwa', 'Anakimbia wapi?', "Il s'enfuit par où ?"),
        E('Riziki', 'Pale! Anakimbia haraka!', 'Là-bas ! Il court vite !'),
      ],
    },
    situations: [
      S("Un garçon arrache le sac d'une dame et s'enfuit. Tu cries pour alerter la rue.", ['Mwizi! Mwizi!', 'Polisi anakuja haraka.', 'Simu yangu iko wapi?'], "« Mwizi ! » : au voleur ! C'est le cri qui fait se retourner toute la rue."),
      S("Tu fouilles ton sac : ton téléphone n'y est plus.", ['Simu yangu iko wapi?', 'Simu yako iko wapi?', 'Wezi wanaiba simu sokoni.'], "C'est ton téléphone à toi : simu yangu. « Simu yako », ce serait celui de l'autre."),
      S("Ta mère accourt et te demande ce qui se passe. Un voleur vient de prendre ton téléphone.", ['Mwizi ameiba simu yangu!', 'Kimbia haraka!', 'Polisi anakuja haraka.'], "« Ameiba » : il a volé. C'est ce que maman veut savoir ; « Kimbia haraka ! » lui dirait de courir."),
      S("Le voleur a disparu. Tu vois un policier arriver en courant et tu rassures ta tante.", ['Polisi anakuja haraka.', 'Mwizi! Mwizi!', 'Mwizi ameiba simu yangu.'], "Polisi anakuja haraka : le policier arrive vite."),
    ],
    phrases: [
      p('Polisi wako sokoni.', 'Les policiers sont au marché.'),
      p('Wezi wawili wanakimbia.', "Deux voleurs s'enfuient."),
    ],
    plusLoin: [
      L('kelele', 'bruit, cris'),
      L('jambazi', 'bandit'),
      L('mlinzi', 'gardien'),
      L('kituo cha polisi', 'poste de police'),
      L('kufukuza', 'poursuivre, chasser'),
      L('mfuko', 'sac ; poche'),
      L('kuokoa', 'sauver'),
    ],
  },
  // l2 : Au feu !
  {
    scene: {
      decor: 'cuisine-cour', moment: 'soir', paysage: 'collines-lac',
      personnages: [
        baraka('montre', 'droite', 'Moto! Moto!'),
        riziki('porte', 'droite', 'Hatari! Baraka, kimbia!', 'seau'),
        mugisho('court', 'gauche', 'Zimeni moto haraka!'),
      ],
      objets: ['mbabula', 'feu', 'marmite'],
      recit: "Le soir, dans la cour de Riziki. Un pagne posé trop près du mbabula a pris feu. Baraka crie, et Mzee Mugisho, le voisin, passe le portail en courant.",
      echange: [
        E('Baraka', 'Moto! Moto!', 'Au feu ! Au feu !'),
        E('Riziki', 'Hatari! Baraka, kimbia!', 'Danger ! Baraka, sauve-toi !'),
        E('Mzee Mugisho', 'Zimeni moto haraka!', 'Éteignez le feu, vite !'),
      ],
    },
    situations: [
      S("De la fumée sort de la cuisine du voisin et des flammes montent.", ['Moto! Moto!', 'Mwizi! Mwizi!', 'Kuna ajali barabarani.'], "« Moto ! » : au feu ! « Mwizi ! », c'est pour un voleur."),
      S("Ton petit frère veut traverser la grande route en courant.", ['Hatari! Usikimbie!', 'Kimbia haraka!', 'Mtoto ameanguka.'], "« Hatari ! » : danger ! Usikimbie : ne cours pas. « Kimbia haraka », ce serait le pousser à courir."),
      S("Au marché, tu racontes que tu as vu un accident sur la route.", ['Kuna ajali barabarani.', 'Gari la polisi linakuja.', 'Barabara hii ni nzuri.'], "« Kuna ajali » : il y a un accident."),
      S("Le feu est encore petit et deux voisins arrivent avec de l'eau. Tu leur dis de l'éteindre vite.", ['Zimeni moto haraka!', 'Zima moto haraka!', 'Moto! Moto!'], "Ils sont deux : l'impératif prend -eni, zimeni. « Zima » ne s'adresse qu'à une personne."),
    ],
    phrases: [
      p('Watu wanaita polisi.', 'Les gens appellent la police.'),
      p('Mtoto, usianguke!', 'Petit, ne tombe pas !', { vfr: ['Mon enfant, ne tombe pas !'] }),
      p('Gari la polisi linakuja.', 'La voiture de police arrive.'),
    ],
    plusLoin: [
      L('moshi', 'fumée'),
      L('zimamoto', 'pompiers'),
      L('majivu', 'cendres'),
      L('kiberiti', 'allumette'),
      L('kuchoma', 'brûler, griller'),
      L('gari la wagonjwa', 'ambulance'),
    ],
  },
  // l3 : Aide-moi ! L'objet dans le verbe
  {
    scene: {
      decor: 'parcelle', moment: 'midi', paysage: 'collines-lac',
      personnages: [
        baraka('assis', 'droite', 'Nimeumia mguu!'),
        riziki('parle', 'gauche', 'Usiogope, nitakusaidia.'),
        mugisho('montre', 'gauche', 'Damu inatoka.'),
      ],
      objets: ['arbre', 'mangue'],
      recit: "Le lendemain. Baraka a voulu attraper une mangue tout en haut du manguier, et la branche a cédé. Il est assis par terre, le genou en sang.",
      echange: [
        E('Baraka', 'Dada, nisaidie! Nimeumia mguu!', "Grande sœur, aide-moi ! Je me suis blessé à la jambe !"),
        E('Riziki', 'Usiogope, nitakusaidia.', "N'aie pas peur, je vais t'aider."),
        E('Mzee Mugisho', 'Damu inatoka. Mguu umevunjika?', 'Ça saigne. La jambe est cassée ?'),
        E('Baraka', 'Hapana, ni kidonda kidogo.', "Non, c'est une petite plaie."),
      ],
    },
    situations: [
      S("Tu es tombé de vélo et ta jambe saigne. Tu demandes de l'aide à un passant.", ['Nisaidie, tafadhali!', 'Nitakusaidia.', 'Usiogope!'], "Nisaidie : aide-moi. « Nitakusaidia », c'est toi qui proposerais ton aide."),
      S("Ta petite sœur tremble encore après le feu dans la cuisine. Tu la rassures.", ['Usiogope!', 'Hatari!', 'Moto! Moto!'], "Usiogope : n'aie pas peur. Crier « Hatari ! » la ferait trembler encore plus."),
      S("Au téléphone, la voix de ta tante coupe sans arrêt. Tu vérifies qu'elle t'entend.", ['Unanisikia?', 'Ninakusikia.', 'Mama anakuita.'], "Unanisikia ? : tu m'entends ? « Ninakusikia », c'est la réponse : je t'entends."),
      S("Le policier te demande ce que le voleur t'a fait. Il t'a frappé.", ['Mwizi alinipiga.', 'Nilimpiga mwizi.', 'Mwizi alimpiga.'], "A-li-ni-piga : il m'a frappé. « Nilimpiga mwizi », c'est toi qui l'aurais frappé."),
    ],
    phrases: [
      p('Mguu wake umevunjika.', 'Sa jambe est cassée.'),
      p('Damu inatoka.', 'Ça saigne.'),
    ],
  },
  // l4 : Perdu au marché (dialogue)
  {
    scene: {
      decor: 'marche', moment: 'soir', paysage: 'collines-lac',
      personnages: [
        riziki('parle', 'droite', 'Afande, nisaidie tafadhali!'),
        afande('ecoute', 'gauche', 'Unatafuta nani?'),
      ],
      objets: ['bassine'],
      recit: "Six heures du soir, le marché d'Uvira se vide. Riziki a laissé Baraka une minute près de l'étal de sa tante : il n'y est plus. Elle court vers l'afande qui passe.",
    },
    situations: [
      S("Tu ne vois plus ta petite sœur dans la foule du marché. Tu préviens un policier.", ['Afande, mdogo wangu amepotea!', 'Afande, mwizi ameiba simu yangu!', 'Afande, kuna ajali barabarani.'], "Amepotea : il, elle s'est perdu(e). Mdogo wangu : mon petit frère, ma petite sœur."),
      S("Un policier te demande qui tu cherches. C'est ton petit frère.", ['Ninamtafuta mdogo wangu.', 'Ninakutafuta.', 'Mdogo wangu ananitafuta.'], "Ni-na-m-tafuta : je le cherche. « Ninakutafuta », c'est « je te cherche »."),
      S("Tu as retrouvé ton téléphone sous le lit. Ta mère te demande s'il est toujours perdu.", ['Hapana, nimepata simu yangu.', 'Ndiyo, simu yangu imepotea.', 'Mwizi ameiba simu yangu.'], "Nimepata : j'ai trouvé. Kupata, trouver, est le contraire de kupotea."),
      S("Ton petit cousin s'est perdu avec toi et il pleure. Tu lui dis que vous allez chercher sa maman ensemble.", ['Usiogope, tutamtafuta mama pamoja.', 'Mama amepotea.', 'Ninakutafuta.'], "Tutamtafuta : nous allons la chercher. Pamoja : ensemble."),
    ],
  },
];
