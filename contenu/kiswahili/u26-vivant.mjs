// Unité 26, version 2. Le feuilleton : à Goma, Vumilia, 14 ans, son frère
// Mumbere, joueur de l'institut Mwanga, et leur petit voisin Kakule. Les jeux
// du soir dans la parcelle de Babu Mbusa, le match du samedi, une bagarre à
// l'entraînement, puis la finale du tournoi des écoles.
import { P, E, S, L, p } from './h.mjs';

export const images = {};

const vumilia = (pose, regard, bulle, tenue = 'tshirt') => P('Vumilia', 'ado', 'f', tenue, 'cacao', 'nattes', pose, regard, null, bulle);
const mumbere = (pose, regard, bulle, tient = null) => P('Mumbere', 'ado', 'm', 'sport', 'brun', 'ras', pose, regard, tient, bulle);
const kakule = (pose, regard, bulle, tenue = 'tshirt') => P('Kakule', 'enfant', 'm', tenue, 'ebene', 'courts', pose, regard, null, bulle);
const mbusa = (pose, regard, bulle) => P('Babu Mbusa', 'aine', 'm', 'chemise', 'ebene', 'gris', pose, regard, null, bulle);

export default [
  // l1 : Les jeux de la cour
  {
    scene: {
      decor: 'parcelle', moment: 'soir', paysage: 'volcan',
      personnages: [
        kakule('parle', 'droite', 'Tuceze mcezo wa kuficama!'),
        vumilia('court', 'gauche', 'Ni zamu yangu!'),
        mbusa('assis', 'gauche', 'Kakule, njoo tuceze kisolo.'),
      ],
      objets: ['arbre', 'chaise'],
      recit: "Cinq heures du soir, dans la parcelle de Babu Mbusa, à Goma. Le Nyiragongo fume au loin. Vumilia saute à la corde, Kakule veut jouer à cache-cache, et le grand-père a sorti sa planche de kisolo.",
      echange: [
        E('Kakule', 'Tuceze mcezo wa kuficama!', 'Jouons à cache-cache !'),
        E('Vumilia', 'Hapana, ni zamu yangu kuruka kamba.', "Non, c'est mon tour de sauter à la corde."),
        E('Babu Mbusa', 'Kakule, njoo tuceze kisolo.', 'Kakule, viens jouer au kisolo avec moi.'),
      ],
    },
    situations: [
      S("Tes amis s'ennuient. Tu proposes de jouer à cache-cache.", ['Tuceze mcezo wa kuficama!', 'Tuceze kisolo!', 'Turuke kamba!'], "Mcezo wa kuficama : cache-cache. Kisolo se joue avec des graines, kamba avec une corde."),
      S("Ton amie a fini de sauter. Tu dis que c'est à toi.", ['Ni zamu yangu sasa.', 'Ni zamu yako sasa.', 'Ni mcezo wangu.'], "Zamu : le tour. Zamu yangu : mon tour."),
      S("Ton grand-père t'invite à jouer au jeu des graines sur la planche creusée.", ['Tuceze kisolo, babu!', 'Turuke kamba, babu!', 'Tukimbie mbio, babu!'], "Le kisolo : la planche à trous et les graines."),
    ],
    phrases: [
      p('Nani ameshinda?', 'Qui a gagné ?'),
      p('Tunaficama nyuma ya nyumba.', 'Nous nous cachons derrière la maison.'),
    ],
    plusLoin: [
      L('kange', 'jeu de filles : sauts, jambes et mains', { v: true }),
      L('mcezo wa mbio', 'course à pied'),
      L('mashindano', 'compétition'),
      L('mazoezo', 'exercices, entraînement'),
      L('bingwa', 'champion'),
      L('bao', 'jeu de plateau (en Tanzanie)'),
    ],
  },
  // l2 : Le match de football
  {
    scene: {
      decor: 'terrain-foot', moment: 'midi', paysage: 'volcan',
      personnages: [
        vumilia('parle', 'droite', 'Mumbere, unaenda wapi?'),
        mumbere('porte', 'gauche', 'Ninaenda uwanjani.', 'ballon'),
      ],
      objets: ['ballon'],
      recit: "Samedi midi. Mumbere sort de la maison en maillot, le ballon sous le bras. Son école joue contre celle du quartier voisin, sur le terrain de cendre noire au pied du volcan.",
      echange: [
        E('Vumilia', 'Mumbere, unaenda wapi?', 'Mumbere, où vas-tu ?'),
        E('Mumbere', 'Ninaenda uwanjani. Leo tuna mcezo.', "Je vais au stade. Aujourd'hui, on a un match."),
        E('Vumilia', 'Funga goli mbili!', 'Marque deux buts !'),
      ],
    },
    situations: [
      S("L'arbitre porte le sifflet à sa bouche. Tu expliques à ton petit frère ce qu'il fait.", ['Mwamuzi anapiga filimbi.', 'Mwamuzi anafunga goli.', 'Mwamuzi anaceza kabumbu.'], "Kupiga filimbi : siffler. L'arbitre ne marque pas de buts."),
      S("Ton équipe a gagné deux buts à un. Tu l'annonces à ta mère.", ['Tumeshinda goli mbili kwa moja!', 'Tumeshindwa goli mbili kwa moja.', 'Tumeshinda goli moja kwa mbili.'], "Kushinda : gagner ; kushindwa : perdre. Ton équipe d'abord : mbili kwa moja."),
      S("Un voisin demande le résultat de l'équipe adverse, qui a été battue.", ['Timu yao imeshindwa.', 'Timu yao imeshinda.', 'Timu yao imefika.'], "Imeshindwa : elle a perdu."),
    ],
    phrases: [
      p('Mpira uko wapi?', 'Où est le ballon ?'),
      p('Wacezaji wamecoka sana.', 'Les joueurs sont très fatigués.'),
    ],
    plusLoin: [
      L('jezi', 'maillot'),
      L('mlinda mlango', 'gardien de but'),
      L('penalti', 'penalty'),
      L('shabiki', 'supporter'),
      L('kandanda', 'football (en Tanzanie)'),
    ],
  },
  // l3 : L'un contre l'autre
  {
    scene: {
      decor: 'terrain-foot', moment: 'soir', paysage: 'volcan',
      personnages: [
        mumbere('parle', 'droite', 'Samahani, babu.'),
        mbusa('montre', 'gauche', 'Musipigane! Saidianeni!'),
        kakule('ecoute', 'gauche', null, 'sport'),
      ],
      objets: ['ballon'],
      recit: "Mardi soir, à l'entraînement. Mumbere et Kakule se disputent le ballon, puis se poussent. Babu Mbusa, qui entraîne les jeunes du quartier, siffle et les sépare.",
      echange: [
        E('Babu Mbusa', 'Musipigane! Saidianeni!', 'Ne vous battez pas ! Entraidez-vous !'),
        E('Mumbere', 'Samahani, babu.', 'Pardon, grand-père.'),
        E('Kakule', 'Tutasaidiana, babu.', 'Nous allons nous entraider, grand-père.'),
      ],
    },
    situations: [
      S("Deux joueurs de ton équipe se bousculent pendant l'entraînement.", ['Musipigane! Tusaidiane!', 'Pigeni mpira!', 'Tumeshinda!'], "Musipigane : ne vous battez pas. Tusaidiane : entraidons-nous."),
      S("Tu quittes tes amis après le match. Vous vous reverrez demain.", ['Tutaonana kesho!', 'Tulionana jana!', 'Karibu kesho!'], "Tutaonana : nous nous verrons. Tulionana, c'est au passé : nous nous sommes vus."),
      S("Le directeur annonce que deux écoles vont s'affronter samedi.", ['Shule mbili zitashindana Jumamosi.', 'Shule mbili zilishinda Jumamosi.', 'Shule mbili zitasaidiana Jumamosi.'], "Kushindana : s'affronter, rivaliser. -ta- : le futur."),
    ],
    phrases: [
      p('Tusaidiane, rafiki zangu!', 'Entraidons-nous, mes amis !'),
    ],
  },
  // l4 : Allez, Mwanga ! (dialogue)
  {
    scene: {
      decor: 'terrain-foot', moment: 'midi', paysage: 'volcan',
      personnages: [
        vumilia('rit', 'droite', 'Mwanga, Mwanga!'),
        kakule('parle', 'gauche', 'Mumbere amefunga goli!'),
      ],
      objets: ['ballon'],
      recit: "Samedi, la finale du tournoi des écoles. La tribune de bois est pleine. Vumilia et Kakule crient le nom de l'institut Mwanga à chaque ballon de Mumbere.",
    },
    situations: [
      S("Ton équipe entre sur le terrain. Tu entraînes les supporters à crier avec toi.", ['Tushangilie timu yetu!', 'Tuondoke sasa!', 'Tukae cini!'], "Kushangilia : encourager, acclamer."),
      S("Le match se termine sur un score d'un partout.", ['Ni sare.', 'Tumeshinda.', 'Tumeshindwa.'], "Sare : match nul. Personne n'a gagné ni perdu.", { v: true }),
      S("Ton cousin a marqué le but de la victoire. Tu le félicites.", ['Hongera, umeshinda!', 'Pole, umeshindwa.', 'Tutaonana kesho.'], "Hongera : bravo, félicitations. Pole, c'est pour consoler celui qui a perdu."),
    ],
  },
];
