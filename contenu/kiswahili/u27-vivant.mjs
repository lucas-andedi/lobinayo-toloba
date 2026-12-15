// Unité 27, version 2. Le feuilleton : à Likasi, la famille de Mama Mujinga.
// Banza, 14 ans, tousse depuis lundi ; le lendemain, au centre de santé, c'est
// la journée de vaccination de son petit frère Nkulu ; l'infirmier Mbayo
// explique l'ordonnance ; puis Nkulu attrape le paludisme.
import { P, E, S, L, p } from './h.mjs';

export const images = {
  candarua: 'moustiquaire',
};

const banza = (pose, regard, bulle) => P('Banza', 'ado', 'm', 'tshirt', 'brun', 'courts', pose, regard, null, bulle);
const mujinga = (pose, regard, bulle) => P('Mama Mujinga', 'adulte', 'f', 'pagne', 'cacao', 'foulard', pose, regard, null, bulle);
const nkulu = (pose, regard, bulle) => P('Nkulu', 'enfant', 'm', 'tshirt', 'cannelle', 'ras', pose, regard, null, bulle);
const mbayo = (pose, regard, bulle) => P('Bwana Mbayo', 'adulte', 'm', 'blouse', 'ebene', 'ras', pose, regard, null, bulle);
const kapenda = (pose, regard, bulle) => P('Mganga Kapenda', 'adulte', 'f', 'blouse', 'brun', 'chignon', pose, regard, null, bulle);

export default [
  // l1 : Banza est malade
  {
    scene: {
      decor: 'chambre', moment: 'nuit', paysage: 'terre-rouge',
      personnages: [
        mujinga('parle', 'droite', 'Banza, una nini?'),
        banza('allonge', 'gauche', 'Nina homa na kikohozi.'),
      ],
      objets: ['moustiquaire', 'lampe'],
      recit: "Onze heures du soir, à Likasi. Dans la chambre des garçons, Banza tousse sans arrêt. Sa mère allume la lampe et pose la main sur son front : il est brûlant.",
      echange: [
        E('Mama Mujinga', 'Banza, una nini?', "Banza, qu'est-ce que tu as ?"),
        E('Banza', 'Nina homa na kikohozi, mama.', "J'ai de la fièvre et je tousse, maman."),
        E('Mama Mujinga', 'Kesho tutaenda kituo ca afya.', 'Demain, nous irons au centre de santé.'),
      ],
    },
    situations: [
      S("Ton ami demande pourquoi tu as le nez qui coule et la voix enrouée.", ['Nina mafua.', 'Nina njaa.', 'Nina furaha.'], "Mafua : le rhume. Njaa, c'est la faim."),
      S("Tu expliques à l'infirmier que ton petit frère rend tout ce qu'il mange.", ['Anatapika sana.', 'Anakohoa sana.', 'Anahara sana.'], "Kutapika : vomir. Kukohoa, c'est tousser ; kuhara, avoir la diarrhée."),
      S("Ta grand-mère se tient la tête depuis le matin. Tu expliques ce qu'elle a.", ['Ana maumivu ya kicwa.', 'Ana maumivu ya tumbo.', 'Ana kikohozi.'], "Maumivu ya kicwa : le mal de tête."),
    ],
    phrases: [
      p('Magonjwa mengi yanatoka kwa ucafu.', 'Beaucoup de maladies viennent de la saleté.'),
      p('Kunywa maji safi!', "Bois de l'eau propre !"),
    ],
    plusLoin: [
      L('kipindupindu', 'choléra'),
      L('surua', 'rougeole'),
      L('kifua kikuu', 'tuberculose'),
      L('upele', 'gale, boutons'),
      L('tetekuwanga', 'varicelle'),
    ],
  },
  // l2 : Au centre de santé
  {
    scene: {
      decor: 'centre-de-sante', moment: 'matin', paysage: 'terre-rouge',
      personnages: [
        mujinga('parle', 'droite', 'Leo kuna canjo?'),
        nkulu('ecoute', 'droite', null),
        mbayo('parle', 'gauche', 'Ndiyo. Tumpime kwanza.'),
      ],
      objets: ['chaise'],
      recit: "Le lendemain, huit heures, au centre de santé du quartier. Le banc est plein de mamans avec leurs bébés : c'est le jour de la vaccination. Mama Mujinga a emmené Banza, et aussi le petit Nkulu, qui doit recevoir son vaccin.",
      echange: [
        E('Bwana Mbayo', 'Karibu kituo ca afya, mama.', 'Bienvenue au centre de santé, madame.'),
        E('Mama Mujinga', 'Leo kuna canjo ya watoto?', "Il y a la vaccination des enfants aujourd'hui ?"),
        E('Bwana Mbayo', 'Ndiyo. Tumpime Nkulu kwanza kwa mizani.', "Oui. Pesons d'abord Nkulu sur la balance."),
      ],
    },
    situations: [
      S("À l'entrée, une dame demande si c'est bien ici qu'on soigne les malades du quartier.", ['Ndiyo, ni kituo ca afya.', 'Ndiyo, ni ofisi ya serkali.', 'Ndiyo, ni duka la dawa.'], "Kituo ca afya : le centre de santé."),
      S("L'infirmier glisse un petit tube sous le bras de ton frère. Ta mère demande ce qu'il fait.", ['Anapima homa.', 'Anampima kwa mizani.', 'Anampiga sindano.'], "Avec le kipimo ca homa, le thermomètre, il prend la température."),
      S("Après une semaine de médicaments, ta tante demande de tes nouvelles. Tu vas bien.", ['Sasa nimepona.', 'Sasa ninaumwa sana.', 'Sasa nina homa.'], "Kupona : guérir. Nimepona : je suis guéri."),
      S("Ton voisin attend toujours trop longtemps avant de se soigner. Tu lui cites le dicton.", ['Afya ni mali.', 'Haraka haraka haina baraka.', 'Pole pole ndio mwendo.'], "Afya ni mali : la santé, c'est la richesse. Les deux autres proverbes conseillent de prendre son temps : pas ici !"),
    ],
    phrases: [
      p('Wagonjwa wanasubiri nje.', 'Les malades attendent dehors.'),
      p('Afya yako ni nzuri.', 'Ta santé est bonne.'),
    ],
    plusLoin: [
      L('zahanati', 'dispensaire'),
      L('maabara', 'laboratoire'),
      L('kliniki', 'clinique'),
      L('mjamzito', 'femme enceinte'),
    ],
  },
  // l3 : Depuis quand ?
  {
    scene: {
      decor: 'centre-de-sante', moment: 'midi', paysage: 'terre-rouge',
      personnages: [
        mbayo('parle', 'droite', 'Unakohoa tangu lini?'),
        banza('ecoute', 'gauche', 'Tangu Jumatatu.'),
      ],
      objets: ['verre', 'eau'],
      recit: "C'est le tour de Banza. Bwana Mbayo l'écoute respirer, note quelque chose dans un cahier, puis lui tend une petite enveloppe de comprimés.",
      echange: [
        E('Bwana Mbayo', 'Unakohoa tangu lini?', 'Tu tousses depuis quand ?'),
        E('Banza', 'Tangu Jumatatu.', 'Depuis lundi.'),
        E('Bwana Mbayo', 'Meza kidonge mara tatu kwa siku.', 'Avale un comprimé trois fois par jour.'),
      ],
    },
    situations: [
      S("L'infirmier te demande depuis quand tu as de la fièvre. Elle a commencé hier.", ['Tangu jana.', 'Kesho asubuhi.', 'Mara tatu kwa siku.'], "Tangu jana : depuis hier."),
      S("Tu expliques l'ordonnance à ta mère : un comprimé, trois fois par jour.", ['Kidonge kimoja mara tatu kwa siku.', 'Kidonge kimoja kwa siku tatu.', 'Vidonge vitatu mara moja.'], "Mara tatu kwa siku : trois fois par jour. Kwa siku tatu, c'est « pendant trois jours »."),
      S("Ton petit frère s'assoit pour manger sans s'être lavé les mains.", ['Osha mikono kabla ya kula!', 'Osha mikono baada ya kula!', 'Kula kabla ya kuosha mikono!'], "Kabla ya : avant. On se lave les mains AVANT de manger."),
    ],
    phrases: [
      p('Nimeumwa kwa siku tatu.', 'Je suis malade depuis trois jours.'),
    ],
  },
  // l4 : Le paludisme de Nkulu (dialogue)
  {
    scene: {
      decor: 'centre-de-sante', moment: 'matin', paysage: 'terre-rouge',
      personnages: [
        kapenda('parle', 'droite', 'Mtoto ana nini?'),
        mujinga('parle', 'gauche', 'Ana homa kali.'),
        nkulu('assis', 'gauche', null),
      ],
      objets: ['moustiquaire'],
      recit: "Trois semaines plus tard. Cette fois, c'est Nkulu qui a de la fièvre et qui vomit. Mama Mujinga le porte jusqu'au centre de santé, où Mganga Kapenda, l'infirmière, les reçoit tout de suite.",
    },
    situations: [
      S("L'infirmière demande depuis quand ta petite sœur est malade. Ça a commencé avant-hier soir.", ['Tangu juzi usiku.', 'Mara mbili kwa siku.', 'Baada ya kula.'], "Tangu juzi usiku : depuis avant-hier soir."),
      S("L'infirmière annonce que ton frère a le paludisme. Tu demandes comment lui donner le médicament.", ['Nimpe dawa namna gani?', 'Nimpe cakula gani?', 'Dawa iko wapi?'], "Nimpe : que je lui donne. Namna gani : comment."),
      S("Ta voisine demande comment protéger ses enfants du paludisme.", ['Walale cini ya candarua kila usiku.', 'Walale juu ya mkeka kila usiku.', 'Wanywe cai kila usiku.'], "Candarua : la moustiquaire. C'est le moustique, la nuit, qui donne le paludisme."),
    ],
  },
];
