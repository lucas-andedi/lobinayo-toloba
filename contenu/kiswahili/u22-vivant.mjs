// Unité 22, version 2. Le feuilleton : Shabani, 14 ans, vit à Kindu, dans le
// quartier de Kasuku. Il passe les vacances au village de son grand-père
// Selemani, au bord du Lualaba, puis Babu vient voir la ville ; enfin sa cousine
// Aisha arrive à Kindu et cherche la maison toute seule.
import { P, E, S, L, p } from './h.mjs';

export const images = {};

const shabani = (pose, regard, bulle, tient = null) => P('Shabani', 'ado', 'm', 'tshirt', 'cacao', 'ras', pose, regard, tient, bulle);
const selemani = (pose, regard, bulle) => P('Babu Selemani', 'aine', 'm', 'chemise', 'ebene', 'gris', pose, regard, null, bulle);
const lumbu = (pose, regard, bulle) => P('Mzee Lumbu', 'aine', 'm', 'boubou', 'brun', 'gris', pose, regard, null, bulle);
const aisha = (pose, regard, bulle, tient = null) => P('Aisha', 'ado', 'f', 'pagne', 'brun', 'nattes', pose, regard, tient, bulle);
const amisi = (pose, regard, bulle, tient = null) => P('Mama Amisi', 'adulte', 'f', 'pagne', 'cannelle', 'foulard', pose, regard, tient, bulle);

export default [
  // l1 : Le village de Babu Selemani
  {
    scene: {
      decor: 'parcelle', moment: 'soir', paysage: 'fleuve',
      personnages: [
        selemani('salue', 'droite', 'Karibu kijijini!'),
        shabani('serre-main', 'droite', null),
        lumbu('parle', 'gauche', 'Mimi ni mkuu wa kijiji.'),
      ],
      objets: ['maison', 'palmier'],
      recit: "Fin juillet, en fin d'après-midi, dans un village au bord du Lualaba, à deux heures de pirogue de Kindu. Shabani descend de la pirogue avec son sac. Son grand-père l'attend devant la case, avec le chef du village.",
      echange: [
        E('Babu Selemani', 'Karibu kijijini, mjukuu wangu!', 'Bienvenue au village, mon petit-fils !'),
        E('Shabani', 'Asante, babu.', 'Merci, grand-père.'),
        E('Mzee Lumbu', 'Mimi ni mkuu wa kijiji.', 'Moi, je suis le chef du village.'),
      ],
    },
    situations: [
      S("Un camarade de Kindu te demande où habite ton grand-père.", ['Babu anaishi kijijini.', 'Babu anaishi mjini.', 'Babu anaenda shuleni.'], "Kijijini : au village. Mjini, c'est en ville."),
      S("Tu présentes à ta petite sœur le vieil homme qui règle les affaires du village.", ['Ni mkuu wa kijiji.', 'Ni mwalimu wa shule.', 'Ni mganga wa kijiji.'], "Mkuu wa kijiji : le chef du village."),
      S("Ta cousine te demande où l'on prend l'eau à boire au village.", ['Tunacukua maji kisimani.', 'Tunacukua maji dukani.', 'Tunanunua maji sokoni.'], "Kisima : le puits. Au village, on ne l'achète pas, on va au puits."),
    ],
    phrases: [
      p('Kuna visima viwili kijijini.', 'Il y a deux puits au village.'),
      p('Tunapanda mahindi bustanini.', 'Nous plantons du maïs dans le potager.'),
    ],
    plusLoin: [
      L('kitongoji', 'hameau'),
      L('wakaaji', 'habitants'),
      L('kiongozi', 'dirigeant, guide'),
      L('vijana', 'les jeunes'),
      L('kilima', 'colline'),
      L('mfereji', 'rigole, caniveau'),
    ],
  },
  // l2 : Mon quartier à Kindu
  {
    scene: {
      decor: 'rue', moment: 'midi', paysage: 'fleuve',
      personnages: [
        selemani('montre', 'droite', 'Kelele nyingi sana!'),
        shabani('parle', 'gauche', 'Tuvuke pamoja, babu.'),
      ],
      objets: ['moto', 'boutique'],
      recit: "Fin août, Babu Selemani accompagne Shabani en ville. Dans la grande rue de Kasuku, les motos klaxonnent, la musique sort des boutiques. Le vieil homme s'arrête au bord de la route, un peu perdu.",
      echange: [
        E('Babu Selemani', 'Kelele nyingi sana mjini!', 'Que de bruit en ville !'),
        E('Shabani', 'Ndiyo, babu. Tuvuke pamoja.', 'Oui, grand-père. Traversons ensemble.'),
        E('Babu Selemani', 'Nyumba za gorofa! Ni kubwa sana.', 'Des immeubles ! Ils sont vraiment grands.'),
      ],
    },
    situations: [
      S("À la radio, on te demande dans quel quartier tu habites.", ['Ninaishi katika mtaa wa Kasuku.', 'Ninaishi katika kijiji cetu.', 'Ninatoka Kasuku kesho.'], "Mtaa : le quartier."),
      S("Ton grand-père veut traverser une rue pleine de motos. Tu lui proposes de traverser avec toi.", ['Tuvuke pamoja, babu.', 'Tukae pamoja, babu.', 'Tule pamoja, babu.'], "Kuvuka : traverser. Tuvuke : traversons."),
      S("Ton ami demande pourquoi vous faites vos devoirs à la lampe à huile.", ['Mtaa wetu hauna umeme.', 'Mtaa wetu una kelele nyingi.', 'Mtaa wetu una miti mingi.'], "Umeme : l'électricité, le courant. Hauna : il n'a pas."),
    ],
    phrases: [
      p('Umeme umerudi!', 'Le courant est revenu !'),
      p('Kuna magari mengi barabarani.', 'Il y a beaucoup de voitures sur la route.'),
    ],
    plusLoin: [
      L('posta', 'poste'),
      L('hoteli', 'hôtel, restaurant'),
      L('jimbo', 'province'),
      L('wilaya', 'territoire, district'),
      L('mji mkuu', 'chef-lieu, capitale'),
    ],
  },
  // l3 : Devant, derrière, à côté
  {
    scene: {
      decor: 'parcelle', moment: 'matin', paysage: 'fleuve',
      personnages: [
        shabani('parle', 'droite', 'Kisima kiko wapi?'),
        aisha('montre', 'gauche', 'Kiko nyuma ya nyumba.', null),
      ],
      objets: ['seau', 'arbre'],
      recit: "Le premier matin au village, Shabani doit aller chercher de l'eau. Sa cousine Aisha, qui connaît chaque sentier, lui montre le chemin du doigt.",
      echange: [
        E('Shabani', 'Aisha, kisima kiko wapi?', 'Aisha, où est le puits ?'),
        E('Aisha', 'Kiko nyuma ya nyumba.', 'Il est derrière la maison.'),
        E('Shabani', 'Na bustani ya babu?', 'Et le potager de grand-père ?'),
        E('Aisha', 'Iko kando ya mto.', 'Il est au bord de la rivière.'),
      ],
    },
    situations: [
      S("Ta mère cherche le chat. Tu l'as vu dormir sous le lit.", ['Paka iko cini ya kitanda.', 'Paka iko juu ya kitanda.', 'Paka iko nyuma ya nyumba.'], "Cini ya : sous. Juu ya, c'est sur."),
      S("Un visiteur cherche l'école. Elle se trouve entre le marché et l'église.", ['Shule iko kati ya soko na kanisa.', 'Shule iko mbali na soko.', 'Shule iko nyuma ya kanisa.'], "Kati ya … na … : entre … et …"),
      S("Tu expliques qu'il y a une boutique juste à côté de chez toi.", ['Kuna duka pembeni ya nyumba yetu.', 'Hakuna duka mtaani kwetu.', 'Duka liko mbali na nyumba yetu.'], "Pembeni ya : à côté de. Hakuna : il n'y a pas."),
    ],
    phrases: [
      p('Nyumba yetu iko karibu na shule.', "Notre maison est près de l'école."),
    ],
  },
  // l4 : Où est la maison de Shabani ? (dialogue)
  {
    scene: {
      decor: 'marche', moment: 'matin', paysage: 'fleuve',
      personnages: [
        aisha('parle', 'droite', 'Nyumba ya Shabani iko wapi?'),
        amisi('montre', 'gauche', 'Nenda moja kwa moja.'),
      ],
      objets: ['poisson', 'bassine'],
      recit: "Lundi matin, au marché central de Kindu. Aisha est venue seule du village pour la rentrée. Elle s'approche d'une vendeuse de poisson fumé pour demander son chemin.",
    },
    situations: [
      S("Tu arrives dans un quartier inconnu et tu cherches la maison de ton oncle.", ['Nyumba ya mjomba iko wapi?', 'Nyumba ya mjomba ni nzuri.', 'Mjomba anaishi kijijini.'], "… iko wapi ? : où est … ?"),
      S("La vendeuse t'a dit de tourner à gauche au tournant. Tu répètes pour être sûre.", ['Kwenye kona, kushoto?', 'Kwenye kona, kulia?', 'Moja kwa moja, mama?'], "Kushoto : à gauche. Kulia, c'est à droite."),
      S("Un ami part pour Kisangani. Tu lui souhaites bonne route.", ['Safari njema!', 'Karibu sana!', 'Hongera sana!'], "Safari njema : bon voyage. Karibu accueille quelqu'un qui arrive."),
    ],
  },
];
