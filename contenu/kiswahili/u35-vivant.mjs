// Unité 35, version 2. Le feuilleton : à Kindu, au bord du Lualaba, Mama
// Mauwa et sa fille Fatuma accueillent de nouveaux voisins ; la musique de
// Bwana Omari empêche tout le monde de dormir ; Babu Kasongo, l'ancien du
// quartier, réunit les deux familles ; puis Omari tient sa parole.
import { P, E, S, L, p } from './h.mjs';

export const images = {};

const mauwa = (pose, regard, bulle, tient = null) => P('Mama Mauwa', 'adulte', 'f', 'pagne', 'cacao', 'foulard', pose, regard, tient, bulle);
const fatuma = (pose, regard, bulle, tient = null) => P('Fatuma', 'ado', 'f', 'robe', 'brun', 'tresses', pose, regard, tient, bulle);
const omari = (pose, regard, bulle) => P('Bwana Omari', 'adulte', 'm', 'tshirt', 'ebene', 'casquette', pose, regard, null, bulle);
const kasongo = (pose, regard, bulle) => P('Babu Kasongo', 'aine', 'm', 'boubou', 'ebene', 'gris', pose, regard, null, bulle);

export default [
  // l1 : Les nouveaux voisins
  {
    scene: {
      decor: 'parcelle', moment: 'soir', paysage: 'fleuve',
      personnages: [
        mauwa('porte', 'droite', 'Karibuni, majirani!', 'marmite'),
        fatuma('salue', 'droite', null),
        omari('serre-main', 'gauche', 'Asante kwa wema wako.'),
      ],
      objets: ['maison', 'poisson'],
      recit: "Cinq heures du soir, à Kindu. Une famille vient d'emménager dans la parcelle voisine : Bwana Omari, sa femme et leurs trois enfants. Mama Mauwa passe le portail avec une marmite de poisson et de riz, suivie de sa fille Fatuma.",
      echange: [
        E('Mama Mauwa', 'Karibuni katika mtaa wetu, majirani!', 'Bienvenue dans notre quartier, voisins !'),
        E('Bwana Omari', 'Asante sana, mama. Asante kwa wema wako.', 'Merci beaucoup, madame. Merci pour votre gentillesse.'),
        E('Mama Mauwa', 'Jirani ni ndugu. Tugawane cakula hiki.', 'Le voisin est un frère. Partageons ce repas.'),
      ],
    },
    situations: [
      S("Une nouvelle famille vient d'arriver dans ta rue. Tu vas les saluer.", ['Karibuni katika mtaa wetu!', 'Kwaheri, tutaonana!', 'Mumefika wapi?'], "Kukaribisha : souhaiter la bienvenue. Karibuni : bienvenue à vous."),
      S("Ta mère n'a plus de seau : le sien est percé. Tu vas chez la voisine.", ['Ninaomba kuazima ndoo yako.', 'Ninaomba kuuzisha ndoo yako.', 'Ninaomba kuvunja ndoo yako.'], "Kuazima : emprunter (un objet qu'on rendra)."),
      S("Ta grand-mère est malade. Tu dis à ton ami où tu vas après l'école.", ['Ninaenda kumtembelea bibi.', 'Ninaenda kumfukuza bibi.', 'Ninaenda kumcekelea bibi.'], "Kutembelea : rendre visite."),
      S("Ta voisine a gardé ton petit frère toute la journée. Tu la remercies.", ['Asante kwa wema wako.', 'Asante kwa kelele yako.', 'Asante kwa takataka yako.'], "Wema : la bonté, la gentillesse."),
    ],
    phrases: [
      p('Majirani wanasaidiana sana hapa.', "Ici, les voisins s'entraident beaucoup."),
      p('Mtaa wetu una watu wa huruma.', 'Notre quartier a des gens au bon cœur.'),
    ],
    plusLoin: [
      L('ujirani', 'voisinage'),
      L('mgeni', 'invité, étranger (unité 21)'),
      L('ukarimu', 'hospitalité, générosité', { v: true }),
      L('kusaidiana', "s'entraider (unité 26)"),
      L('fazili', 'faveur, bienfait'),
    ],
  },
  // l2 : Le bruit
  {
    scene: {
      decor: 'rue', moment: 'nuit', paysage: 'fleuve',
      personnages: [
        fatuma('parle', 'droite', 'Mama, siwezi kulala!'),
        mauwa('parle', 'droite', 'Punguza sauti, tafazali!'),
        omari('ecoute', 'gauche', null),
      ],
      objets: ['radio', 'lune'],
      recit: "Trois semaines plus tard, onze heures du soir. Chez Bwana Omari, la radio hurle de la rumba jusqu'à minuit, et devant son portail s'entassent des sacs d'ordures. Fatuma, qui a un devoir demain, n'arrive pas à dormir.",
      echange: [
        E('Mama Mauwa', 'Samahani kwa kukusumbua, jirani. Punguza sauti, tafazali.', 'Pardon de te déranger, voisin. Baisse le son, s\'il te plaît.'),
        E('Bwana Omari', 'Ni nyumba yangu! Nyamaza, mama.', "C'est ma maison ! Tais-toi, madame."),
        E('Mama Mauwa', 'Sitaki mabishano. Lakini majirani wote wanalalamika.', 'Je ne veux pas de dispute. Mais tous les voisins se plaignent.'),
      ],
    },
    situations: [
      S("Tu dois frapper chez un voisin à dix heures du soir. Tu commences poliment.", ['Samahani kwa kukusumbua.', 'Unanisumbua sana!', 'Nyamaza sasa!'], "Samahani kwa kukusumbua : pardon de te déranger. Les deux autres sont justes, mais trop durs pour commencer."),
      S("Ton petit frère crie pendant que le bébé dort.", ['Nyamaza, mtoto analala!', 'Imba, mtoto analala!', 'Kimbia, mtoto analala!'], "Kunyamaza : se taire."),
      S("Deux voisins se crient dessus pour une histoire de poule. Ta mère demande ce qui se passe.", ['Wanabishana juu ya kuku.', 'Wanagawana kuku.', 'Wanakaribisha kuku.'], "Kubishana : se disputer."),
    ],
    phrases: [
      p('Takataka zinaleta magonjwa.', 'Les ordures apportent des maladies.'),
      p('Sitaki mabishano na jirani.', 'Je ne veux pas de dispute avec le voisin.'),
    ],
    plusLoin: [
      L('mzozo', 'conflit', { v: true }),
      L('kuvumiliana', 'se supporter, être patients l\'un avec l\'autre', { v: true }),
      L('mfereji', 'caniveau, rigole', { v: true }),
      L('kelele za usiku', 'tapage nocturne'),
      L('mkuu wa mtaa', 'chef de quartier, chef d\'avenue'),
    ],
  },
  // l3 : Une personne qui a bon cœur
  {
    scene: {
      decor: 'parcelle', moment: 'matin', paysage: 'fleuve',
      personnages: [
        kasongo('assis', 'droite', 'Tuzungumuze kwa heshima.'),
        mauwa('ecoute', 'gauche', null),
        omari('ecoute', 'gauche', null),
      ],
      objets: ['chaise', 'arbre'],
      recit: "Dimanche matin, sous le grand manguier de Babu Kasongo, l'ancien que tout le quartier respecte. Il a fait asseoir Mama Mauwa et Bwana Omari face à face. Personne ne parle avant lui.",
      echange: [
        E('Babu Kasongo', 'Mama Mauwa ni mtu mwenye huruma. Bwana Omari ni mtu mwenye kazi nyingi.', 'Mama Mauwa a bon cœur. Bwana Omari travaille beaucoup.'),
        E('Babu Kasongo', 'Tunataka majirani wenye amani.', 'Nous voulons des voisins qui vivent en paix.'),
        E('Bwana Omari', 'Babu, ninaahidi: muziki utaisha saa ine usiku.', "Grand-père, je promets : la musique s'arrêtera à dix heures du soir.", { v: true }),
      ],
    },
    situations: [
      S("Ta tante aide tous les malades du quartier. Tu la décris à ton ami.", ['Ni mtu mwenye huruma.', 'Ni mtu mwenye kelele.', 'Ni mtu mwenye kiburi.'], "Mwenye huruma : qui a de la compassion."),
      S("Le monsieur à qui appartient ta maison vient chercher le loyer. Tu préviens ta mère.", ['Mwenye nyumba amefika.', 'Mgeni wa nyumba amefika.', 'Mtoto wa nyumba amefika.'], "Mwenye nyumba : le propriétaire."),
      S("Un livreur cherche ta maison. Elle a une porte rouge.", ['Ni nyumba yenye mlango mwekundu.', 'Ni nyumba mwenye mlango mwekundu.', 'Ni nyumba wenye mlango mwekundu.'], "Nyumba est de la famille n- : yenye."),
    ],
    phrases: [
      p('Watu wenye kiburi hawana marafiki.', "Les gens orgueilleux n'ont pas d'amis."),
    ],
  },
  // l4 : Tenir sa parole (dialogue)
  {
    scene: {
      decor: 'parcelle', moment: 'matin', paysage: 'fleuve',
      personnages: [
        mauwa('porte', 'droite', 'Hii ni sufuria yako.', 'marmite'),
        omari('parle', 'gauche', 'Nimetimiza ahadi yangu.'),
      ],
      objets: ['seau'],
      recit: "Samedi suivant, sept heures du matin. Entre les deux parcelles, Bwana Omari, pieds nus dans la boue, vide le caniveau à la pelle. Depuis une semaine, sa musique s'arrête à dix heures. Mama Mauwa arrive avec une marmite.",
    },
    situations: [
      S("Ton voisin avait promis de réparer la clôture, et il l'a fait. Tu le remercies.", ['Asante, umetimiza ahadi yako.', 'Pole, umevunja ahadi yako.', 'Asante, umesahau ahadi yako.'], "Kutimiza ahadi : tenir sa promesse."),
      S("Ton ami t'avait dit qu'il viendrait t'aider, et il est là. Tu le complimentes.", ['Wewe ni mtu mwenye neno moja.', 'Wewe ni mtu mwenye maneno mengi.', 'Wewe ni mtu mwenye kelele.'], "Mwenye neno moja : un homme de parole. Mwenye maneno mengi, c'est un bavard !"),
      S("Tu rends à ta voisine la marmite que tu lui avais empruntée.", ['Hii ni sufuria yako, asante.', 'Nipe sufuria yako, tafazali.', 'Sufuria yako imepotea.'], "On rend ce qu'on a emprunté, et on remercie."),
    ],
  },
];
